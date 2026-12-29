import java.util.Arrays;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Semaphore;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.locks.LockSupport;

/**
 * Zero-dependency Java 21 benchmark modeling HikariCP connection pool sizing,
 * pool starvation, @Transactional external-call leaks, and jdk.ThreadPark events.
 *
 * Uses Semaphore (AQS -> LockSupport.parkNanos) so OpenJDK JFR records real
 * jdk.ThreadPark events without requiring any external JARs or running database.
 *
 * Modes:
 *   right      - 80 workers, pool=8,  4 ms DB work (healthy right-sized pool)
 *   leak       - 80 workers, pool=8,  4 ms DB work + 36 ms HTTP call HELD inside checkout
 *   oversized  - 80 workers, pool=80, 4 ms DB work + simulated DB contention penalty
 *
 * Run with JFR:
 *   java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=pool-right.jfr,settings=profile,dumponexit=true jvm/lab/PoolLab.java right
 *   java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=pool-leak.jfr,settings=profile,dumponexit=true jvm/lab/PoolLab.java leak
 *   java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=pool-oversized.jfr,settings=profile,dumponexit=true jvm/lab/PoolLab.java oversized
 */
public class PoolLab {
    private static final int WORKERS = 80;
    private static final int TOTAL_REQUESTS = 400;
    private static final long ACQUIRE_TIMEOUT_MS = 250;
    private static final int OPTIMAL_DB_SLOTS = 8;

    public static void main(String[] args) throws InterruptedException {
        String mode = args.length > 0 ? args[0] : "right";
        int poolSize = "oversized".equals(mode) ? 80 : 8;
        boolean holdExternalHttp = "leak".equals(mode);
        boolean simulateDbContention = "oversized".equals(mode);

        Semaphore pool = new Semaphore(poolSize, false);
        AtomicInteger activeInDb = new AtomicInteger(0);
        AtomicInteger timeouts = new AtomicInteger(0);
        AtomicInteger completed = new AtomicInteger(0);
        AtomicLong totalWaitNanos = new AtomicLong(0);
        long[] latenciesMs = new long[TOTAL_REQUESTS];
        AtomicInteger nextIdx = new AtomicInteger(0);

        ExecutorService exec = Executors.newFixedThreadPool(WORKERS);
        CountDownLatch startGate = new CountDownLatch(1);
        CountDownLatch done = new CountDownLatch(TOTAL_REQUESTS);

        for (int r = 0; r < TOTAL_REQUESTS; r++) {
            exec.submit(() -> {
                try {
                    startGate.await();
                    long t0 = System.nanoTime();
                    boolean acquired = pool.tryAcquire(ACQUIRE_TIMEOUT_MS, TimeUnit.MILLISECONDS);
                    long waitNs = System.nanoTime() - t0;
                    totalWaitNanos.addAndGet(waitNs);

                    if (!acquired) {
                        timeouts.incrementAndGet();
                        latenciesMs[nextIdx.getAndIncrement()] = (System.nanoTime() - t0) / 1_000_000L;
                        return;
                    }

                    try {
                        int concurrent = activeInDb.incrementAndGet();
                        long dbMs = 4;
                        if (simulateDbContention && concurrent > OPTIMAL_DB_SLOTS) {
                            // Models Postgres lock/context-switch thrash when too many active queries compete
                            dbMs += (concurrent - OPTIMAL_DB_SLOTS) * 2L;
                        }
                        sleepMs(dbMs);

                        if (holdExternalHttp) {
                            // Anti-pattern: HTTP call executed while still holding the DB connection!
                            sleepMs(36);
                        }
                    } finally {
                        activeInDb.decrementAndGet();
                        pool.release();
                    }

                    completed.incrementAndGet();
                    latenciesMs[nextIdx.getAndIncrement()] = (System.nanoTime() - t0) / 1_000_000L;
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                } finally {
                    done.countDown();
                }
            });
        }

        long wallStart = System.nanoTime();
        startGate.countDown();
        done.await();
        long wallMs = (System.nanoTime() - wallStart) / 1_000_000L;
        exec.shutdown();

        int count = nextIdx.get();
        long[] sorted = Arrays.copyOf(latenciesMs, count);
        Arrays.sort(sorted);
        long p50 = percentile(sorted, 0.50);
        long p95 = percentile(sorted, 0.95);
        long p99 = percentile(sorted, 0.99);
        long avgWaitMs = (totalWaitNanos.get() / Math.max(1, count)) / 1_000_000L;
        double rps = (completed.get() * 1000.0) / Math.max(1, wallMs);

        System.out.printf(
                "PoolLab mode=%-9s | pool=%2d | ok=%3d | timeout=%3d | wall=%4d ms | rps=%6.1f | avgWait=%3d ms | p50=%3d ms | p95=%3d ms | p99=%3d ms%n",
                mode, poolSize, completed.get(), timeouts.get(), wallMs, rps, avgWaitMs, p50, p95, p99);
    }

    private static void sleepMs(long ms) {
        LockSupport.parkNanos(TimeUnit.MILLISECONDS.toNanos(ms));
    }

    private static long percentile(long[] sorted, double p) {
        if (sorted.length == 0) return 0;
        int idx = (int) Math.min(sorted.length - 1, Math.ceil(sorted.length * p) - 1);
        return sorted[Math.max(0, idx)];
    }
}

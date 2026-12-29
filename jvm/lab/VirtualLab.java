import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.locks.ReentrantLock;

/**
 * Zero-dependency Java 21 benchmark comparing Platform Threads vs. Virtual Threads,
 * plus carrier-thread pinning (synchronized) and the ReentrantLock fix.
 *
 * Notice pinned/unpinned use a PER-TASK lock object so there is ZERO logical lock
 * contention. The slowdown in `pinned` mode comes strictly from Java 21 pinning
 * each carrier OS thread during Thread.sleep() inside synchronized!
 *
 * Modes:
 *   platform  - Fixed pool of 100 platform threads (Tomcat-style bound)
 *   virtual   - Virtual threads per task (clean unmounting, zero pinning)
 *   pinned    - Virtual threads with per-task synchronized around blocking I/O
 *   unpinned  - Virtual threads with per-task ReentrantLock around blocking I/O
 *
 * Run with JFR:
 *   java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=/tmp/vt-platform.jfr,settings=profile,dumponexit=true jvm/lab/VirtualLab.java platform
 *   java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=/tmp/vt-virtual.jfr,settings=profile,dumponexit=true jvm/lab/VirtualLab.java virtual
 *   java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=/tmp/vt-pinned.jfr,settings=profile,dumponexit=true jvm/lab/VirtualLab.java pinned
 *   java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=/tmp/vt-unpinned.jfr,settings=profile,dumponexit=true jvm/lab/VirtualLab.java unpinned
 */
public class VirtualLab {
    private static final int TASKS = 600;
    private static final long IO_MS = 25;
    private static final int PLATFORM_POOL = 100;

    public static void main(String[] args) throws InterruptedException {
        String mode = args.length > 0 ? args[0] : "virtual";
        int cores = Runtime.getRuntime().availableProcessors();
        AtomicLong completed = new AtomicLong(0);
        CountDownLatch done = new CountDownLatch(TASKS);

        long t0 = System.nanoTime();
        try (ExecutorService exec = "platform".equals(mode)
                ? Executors.newFixedThreadPool(PLATFORM_POOL)
                : Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < TASKS; i++) {
                exec.submit(() -> {
                    try {
                        switch (mode) {
                            case "pinned" -> {
                                Object perTaskLock = new Object();
                                synchronized (perTaskLock) {
                                    sleepIo(IO_MS);
                                }
                            }
                            case "unpinned" -> {
                                ReentrantLock perTaskLock = new ReentrantLock();
                                perTaskLock.lock();
                                try {
                                    sleepIo(IO_MS);
                                } finally {
                                    perTaskLock.unlock();
                                }
                            }
                            default -> sleepIo(IO_MS);
                        }
                        completed.incrementAndGet();
                    } finally {
                        done.countDown();
                    }
                });
            }
            done.await();
        }
        long wallMs = (System.nanoTime() - t0) / 1_000_000L;
        double rps = (completed.get() * 1000.0) / Math.max(1, wallMs);
        System.out.printf(
                "VirtualLab mode=%-8s | cores=%2d | tasks=%3d | io=%2d ms | wall=%4d ms | rps=%7.1f%n",
                mode, cores, completed.get(), IO_MS, wallMs, rps);
    }

    private static void sleepIo(long ms) {
        try {
            Thread.sleep(ms);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}

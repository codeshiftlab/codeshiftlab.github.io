import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * Zero-dependency Java 21 GC benchmark for comparing G1GC vs Generational ZGC
 * with Java Flight Recorder (JFR) and JDK Mission Control (JMC).
 *
 * Run with G1GC (from jvm/lab/):
 *   java -Xms2g -Xmx2g -XX:+UseG1GC \
 *     -XX:StartFlightRecording=filename=g1gc.jfr,settings=profile,dumponexit=true \
 *     GcLab.java
 *
 * Run with Generational ZGC (Java 21):
 *   java -Xms2g -Xmx2g -XX:+UseZGC -XX:+ZGenerational \
 *     -XX:StartFlightRecording=filename=zgc.jfr,settings=profile,dumponexit=true \
 *     GcLab.java
 *
 * (Generational ZGC became the default in Java 23 via JEP 474; non-generational
 *  mode was removed in Java 24 via JEP 490, so omit -XX:+ZGenerational on 23+.)
 */
public class GcLab {
    // Live working set retained in old generation (forces realistic GC marking work)
    private static final List<byte[]> LIVE_CACHE = new ArrayList<>();
    private static final int LIVE_SLOTS = 2_000;
    private static final int LIVE_OBJ_BYTES = 128 * 1024; // 250 MiB retained total

    // Simulated request burst parameters
    private static final int WARMUP_REQS = 8_000;
    private static final int MEASURED_REQS = 150_000;
    private static final int CHURN_KB_PER_REQ = 256; // temporary garbage per request

    public static void main(String[] args) {
        String gcName = System.getProperty("gc.label", detectGcName());
        System.out.printf("GcLab starting | GC=%s | Java=%s | Heap max=%d MB%n",
                gcName,
                System.getProperty("java.version"),
                Runtime.getRuntime().maxMemory() / (1024 * 1024));

        // 1. Populate 250 MiB live cache (stays reachable throughout the run)
        for (int i = 0; i < LIVE_SLOTS; i++) {
            byte[] block = new byte[LIVE_OBJ_BYTES];
            block[0] = (byte) i;
            LIVE_CACHE.add(block);
        }

        // 2. Warm up JIT compiler and young generation
        for (int i = 0; i < WARMUP_REQS; i++) {
            simulateRequest(i);
        }

        // 3. Measure per-request latency (includes any GC stop-the-world pauses)
        long[] latenciesNs = new long[MEASURED_REQS];
        long startAll = System.nanoTime();
        for (int i = 0; i < MEASURED_REQS; i++) {
            long t0 = System.nanoTime();
            simulateRequest(i);
            latenciesNs[i] = System.nanoTime() - t0;
        }
        long elapsedMs = (System.nanoTime() - startAll) / 1_000_000L;

        // 4. Report percentiles
        Arrays.sort(latenciesNs);
        double reqPerSec = (MEASURED_REQS * 1000.0) / Math.max(1, elapsedMs);
        System.out.printf("Done in %d ms (%.0f req/s) | liveCache=%d MB%n",
                elapsedMs, reqPerSec, (LIVE_SLOTS * LIVE_OBJ_BYTES) / (1024 * 1024));
        System.out.printf("Latency (ms) | p50=%.3f | p95=%.3f | p99=%.3f | p99.9=%.3f | max=%.3f%n",
                pct(latenciesNs, 0.50),
                pct(latenciesNs, 0.95),
                pct(latenciesNs, 0.99),
                pct(latenciesNs, 0.999),
                latenciesNs[latenciesNs.length - 1] / 1_000_000.0);
    }

    private static void simulateRequest(int i) {
        // Allocate short-lived garbage (mimics JSON parsing, DTOs, stream buffers)
        byte[] scratch = new byte[CHURN_KB_PER_REQ * 1024];
        scratch[0] = (byte) (i & 0xFF);
        scratch[scratch.length - 1] = (byte) ((i >> 8) & 0xFF);

        // Occasionally churn one long-lived cache slot (creates cross-gen references)
        if (i % 10 == 0) {
            byte[] replacement = new byte[LIVE_OBJ_BYTES];
            replacement[0] = scratch[0];
            LIVE_CACHE.set(i % LIVE_SLOTS, replacement);
        }

        // Prevent dead-code elimination by touching computed byte
        if (scratch[0] == 123 && scratch[scratch.length - 1] == 123 && i == -1) {
            System.out.println("unreachable");
        }
    }

    private static double pct(long[] sortedNs, double p) {
        int idx = (int) Math.min(sortedNs.length - 1, Math.ceil(p * sortedNs.length) - 1);
        return sortedNs[idx] / 1_000_000.0;
    }

    private static String detectGcName() {
        return java.lang.management.ManagementFactory.getGarbageCollectorMXBeans()
                .stream()
                .map(b -> b.getName())
                .reduce((a, b) -> a + ", " + b)
                .orElse("unknown");
    }
}

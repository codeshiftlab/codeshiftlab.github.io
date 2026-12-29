/**
 * Zero-dependency Java 21 benchmark demonstrating JIT Warmup, Tiered Compilation
 * (Interpreter -> C1 -> C2), and how container CPU limits affect JVM ergonomics.
 *
 * Modes (controlled by JVM flags, printed clearly for JFR comparisons):
 *   tiered       - default JVM (Interpreter -> C1 -> C2)
 *   c1only       - -XX:TieredStopAtLevel=1 (fast startup, lower peak throughput)
 *   interpreted  - -Xint (pure bytecode interpreter, zero JIT)
 *   limited2cpu  - -XX:ActiveProcessorCount=2 (models a 2-vCPU Kubernetes pod)
 *
 * Run with JFR:
 *   java -Xms256m -Xmx256m -XX:StartFlightRecording=filename=/tmp/jit-tiered.jfr,settings=profile,dumponexit=true jvm/lab/WarmupLab.java tiered
 *   java -Xms256m -Xmx256m -XX:TieredStopAtLevel=1 -XX:StartFlightRecording=filename=/tmp/jit-c1.jfr,settings=profile,dumponexit=true jvm/lab/WarmupLab.java c1only
 *   java -Xms256m -Xmx256m -XX:ActiveProcessorCount=2 jvm/lab/WarmupLab.java limited2cpu
 *   java -Xms256m -Xmx256m -Xint jvm/lab/WarmupLab.java interpreted
 */
public class WarmupLab {
    private static final int BATCHES = 8;
    private static final int OPS_PER_BATCH = 8_000_000;

    public static void main(String[] args) {
        String label = args.length > 0 ? args[0] : "tiered";
        int ops = "interpreted".equals(label) ? 500_000 : OPS_PER_BATCH;

        System.out.printf("WarmupLab mode=%s | visibleCPUs=%d | maxHeapMB=%d | opsPerBatch=%d%n",
                label,
                Runtime.getRuntime().availableProcessors(),
                Runtime.getRuntime().maxMemory() / (1024 * 1024),
                ops);

        long sink = 0;
        for (int b = 1; b <= BATCHES; b++) {
            long t0 = System.nanoTime();
            long batchSum = 0;
            for (int i = 0; i < ops; i++) {
                batchSum += hotMix(i + b);
            }
            long ns = System.nanoTime() - t0;
            sink ^= batchSum;
            double ms = ns / 1_000_000.0;
            double mops = (ops / 1_000_000.0) / Math.max(0.0001, ns / 1_000_000_000.0);
            System.out.printf("  batch=%d | time=%7.2f ms | throughput=%7.1f M ops/s%n", b, ms, mops);
        }
        System.out.printf("done sink=%d%n", sink);
    }

    // Pure CPU loop: great target for C1 compilation and C2 inlining + unrolling
    private static long hotMix(int x) {
        long v = x * 0x9E3779B97F4A7C15L;
        v ^= (v >>> 30);
        v *= 0xBF58476D1CE4E5B9L;
        v ^= (v >>> 27);
        v *= 0x94D049BB133111EBL;
        v ^= (v >>> 31);
        return v;
    }
}

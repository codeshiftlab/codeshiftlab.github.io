/**
 * Zero-dependency Java 21 benchmark for Allocation Rate, Escape Analysis,
 * and Object Churn (designed for JFR + JDK Mission Control).
 *
 * Modes:
 *   before      - allocates fresh byte[], String[], boxed Integer, regex Matcher per request
 *   after       - reuses ThreadLocal scratch buffer, primitives, StringBuilder (minimal churn)
 *   escape      - creates a tiny Pair(a, b) inside a tight loop (tests JIT Escape Analysis)
 *
 * Run with JFR:
 *   java -Xms1g -Xmx1g -XX:+UseG1GC -XX:StartFlightRecording=filename=churn-before.jfr,settings=profile,dumponexit=true jvm/lab/ChurnLab.java before
 *   java -Xms1g -Xmx1g -XX:+UseG1GC -XX:StartFlightRecording=filename=churn-after.jfr,settings=profile,dumponexit=true jvm/lab/ChurnLab.java after
 *   java -Xms1g -Xmx1g -XX:+DoEscapeAnalysis  -XX:StartFlightRecording=filename=ea-on.jfr,settings=profile,dumponexit=true jvm/lab/ChurnLab.java escape
 *   java -Xms1g -Xmx1g -XX:-DoEscapeAnalysis  -XX:StartFlightRecording=filename=ea-off.jfr,settings=profile,dumponexit=true jvm/lab/ChurnLab.java escape
 */
public class ChurnLab {
    private static final int WARMUP = 50_000;
    private static final int REQS = 500_000;
    private static final int ESCAPE_ITERS = 50_000_000;

    private static final String SAMPLE = "ALERT,CRITICAL,WARD-4,BED-12,HR-142";
    private static final ThreadLocal<byte[]> BUF_POOL = ThreadLocal.withInitial(() -> new byte[4096]);
    private static final ThreadLocal<StringBuilder> SB_POOL = ThreadLocal.withInitial(() -> new StringBuilder(128));

    static final class Pair {
        final int a;
        final int b;
        Pair(int a, int b) { this.a = a; this.b = b; }
    }

    public static void main(String[] args) {
        String mode = args.length > 0 ? args[0] : "before";
        long sink = 0;

        if ("escape".equals(mode)) {
            // Warm up JIT C2 compiler
            for (int i = 0; i < 1_000_000; i++) sink += computePair(i);
            long t0 = System.nanoTime();
            for (int i = 0; i < ESCAPE_ITERS; i++) sink += computePair(i);
            long ms = (System.nanoTime() - t0) / 1_000_000L;
            System.out.printf("ChurnLab mode=escape | iters=%d | time=%d ms | sink=%d%n",
                    ESCAPE_ITERS, ms, sink);
            return;
        }

        // Warmup
        for (int i = 0; i < WARMUP; i++) {
            sink += "after".equals(mode) ? handleAfter(i) : handleBefore(i);
        }

        long t0 = System.nanoTime();
        for (int i = 0; i < REQS; i++) {
            sink += "after".equals(mode) ? handleAfter(i) : handleBefore(i);
        }
        long ms = (System.nanoTime() - t0) / 1_000_000L;
        System.out.printf("ChurnLab mode=%s | reqs=%d | time=%d ms | throughput=%.0f req/s | sink=%d%n",
                mode, REQS, ms, (REQS * 1000.0) / Math.max(1, ms), sink);
    }

    // Wasteful hot path: fresh 4 KiB buffer, String.split (regex), boxed Integer sum, String.format
    private static long handleBefore(int i) {
        byte[] tmp = new byte[4096];
        tmp[0] = (byte) i;
        String[] parts = SAMPLE.split(","); // compiles/allocates array + substrings
        Integer sum = 0;                    // boxed Integer churn!
        for (int k = 0; k < 10; k++) {
            sum = sum + (i + k);
        }
        String msg = String.format("id=%d tag=%s sum=%d", i, parts[1], sum);
        return tmp[0] + msg.length();
    }

    // Lean hot path: reused ThreadLocal buffer, primitive int math, reused StringBuilder
    private static long handleAfter(int i) {
        byte[] tmp = BUF_POOL.get();
        tmp[0] = (byte) i;
        int firstComma = SAMPLE.indexOf(',');
        int secondComma = SAMPLE.indexOf(',', firstComma + 1);
        int sum = 0;                        // pure primitive on stack/register
        for (int k = 0; k < 10; k++) {
            sum += (i + k);
        }
        StringBuilder sb = SB_POOL.get();
        sb.setLength(0);
        sb.append("id=").append(i).append(" tag=").append(SAMPLE, firstComma + 1, secondComma).append(" sum=").append(sum);
        return tmp[0] + sb.length();
    }

    // Non-escaping object: JIT C2 scalar-replaces Pair into two CPU registers
    private static int computePair(int i) {
        Pair p = new Pair(i, i + 7);
        return p.a ^ p.b;
    }
}

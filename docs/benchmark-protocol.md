# Benchmark protocol

1. Record commit SHA, SDK/runtime, k6 version, OS, CPU, RAM and power mode. Use Release builds.
2. Verify functional equivalence with smoke tests.
3. Run only one variant at a time, with identical dataset size, request mix, concurrency and duration. Stop unrelated workloads.
4. Warm up separately for each run (10 seconds in the provided script, followed by a 30-second measurement scenario). Exclude warm-up metrics using the scenario tag.
5. Repeat at least five times, alternating variant order. Preserve raw JSON summaries and logs. Record actual throughput, p50, p95, p99, errors and resource utilisation.
6. Report median and variability across runs, not only the best result. Record memory trade-offs and startup costs separately. Investigate errors before attributing latency changes to optimisation.

The provided k6 scenario uses closed-loop virtual users, so achieved throughput may vary between variants. For equal offered load, introduce a constant-arrival-rate experiment and report dropped iterations.

Do not infer production performance from this synthetic workload. No target improvement is assumed.

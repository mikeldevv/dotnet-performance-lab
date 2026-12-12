# .NET API Performance Lab

A reproducible performance-engineering reference project for investigating API latency, throughput, allocation and caching trade-offs. The focus is the experimental method, not a predetermined improvement percentage.

**Status:** bootstrap. Two comparable in-memory query paths and a deterministic dataset are implemented. No measured benchmark results are published.

## Experimental design

```mermaid
flowchart LR
    K[k6 workload] --> A[Baseline scan]
    K --> B[Pre-indexed lookup]
    A --> D[Deterministic dataset]
    B --> D
    K --> R[Raw result summaries]
```

Both endpoints return the same record for the same ID. The baseline searches a sequence; the indexed variant uses a dictionary built once at startup. This isolates lookup cost but does not represent database or distributed-cache performance.

## Local setup

Requires .NET 10 SDK; k6 is optional for load tests.

```sh
dotnet run -c Release --project src/Performance.Api --urls http://localhost:5082
```

In a second terminal:

```sh
bash scripts/smoke.sh
k6 run -e VARIANT=baseline --summary-export=baseline.json benchmarks/lookup.js
k6 run -e VARIANT=indexed --summary-export=indexed.json benchmarks/lookup.js
```

Run each variant in isolation, alternate execution order and repeat. See the [benchmark protocol](docs/benchmark-protocol.md) before interpreting results. Do not compare measurements taken on different machines or under different workload settings.

## Roadmap

| Experiment | Status |
| --- | --- |
| Linear scan vs indexed lookup | Starter implemented |
| Output equivalence and missing IDs | Smoke checks included |
| k6 workload | Included; execution pending |
| EF Core queries and PostgreSQL indexes | Planned |
| Redis caching and invalidation | Planned |
| BenchmarkDotNet allocation measurements | Planned |
| Published benchmark evidence | Pending measurement |

- [Architecture](docs/architecture.md)
- [Benchmark protocol](docs/benchmark-protocol.md)
- [ADR 001: isolate variables](docs/adr/001-experiment-design.md)
- [Results template](docs/results-template.md)

This API is for local synthetic experiments, not production traffic.

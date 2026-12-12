# Architecture

The service generates 100,000 synthetic records at startup, then creates a dictionary keyed by ID. Both endpoints read the same immutable records. Baseline performs a linear scan; indexed performs a dictionary lookup. Response shape and status codes are identical. Startup allocation and memory footprint are deliberately outside request latency measurements and should be evaluated separately.

The load generator issues deterministic IDs across the dataset, validates returned IDs and records latency and errors. No external infrastructure is required for the first experiment.

Future experiments use PostgreSQL with equivalent schemas and controlled indexing, then Redis with explicit hit/miss and invalidation workloads. Do not compare a warm cache with an uncontrolled cold database and attribute the difference to one optimisation.

# ADR 001 — Isolate one optimisation at a time

Status: accepted.

Decision: start with equivalent endpoints and a deterministic in-memory dataset. Compare a sequence scan to a dictionary index before introducing network or database variables.

Alternatives: build a full database and Redis stack immediately (more realistic but harder to isolate); microbenchmark only (does not include HTTP overhead).

Consequences: the first experiment is limited to lookup and HTTP overhead. An index costs memory and startup work. Subsequent experiments must independently measure database and cache behaviour.

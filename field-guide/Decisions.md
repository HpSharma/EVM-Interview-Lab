# Choosing components under constraints

Use a row only when the relevant lesson is reached. Explain the mechanism using a small example. Ask the learner to defend a choice under a changed constraint and stop for the answer. These are starting heuristics. Use the linked readings on each day for the underlying behavior.

| Problem | A useful first choice | When to change it | Cost or counterexample |
|---|---|---|---|
| Read order status | HTTPS GET with access checks and modest polling | Use server-sent events for frequent one-way updates, WebSockets for two-way interaction | Long connections need reconnect, backpressure and a way to recover missed updates. |
| Static assets versus balances | CDN for versioned scripts, authoritative lookup for a debit | Cache public metadata or bounded-staleness reads | Reusing a private response across tenants is a data disclosure. Add scope to keys and enforce access independently. |
| Traffic spikes | Load-balanced stateless replicas | Queue background work when users can accept pending status | A queue trades instant replies for lag. More replicas cannot fix a saturated database. |
| Protect a dependency | Admission limits by tenant, bounded queue and retry budget | Token buckets permit controlled bursts. A circuit breaker sheds repeated dependency failures | Rate limits need fairness. A hard cutoff can harm recovery traffic. |
| Uncertain write result | Scoped idempotency key and payload comparison | Add downstream keys and reconciliation across service boundaries | Two legitimate purchases can have the same amount. One process lock cannot coordinate other replicas. |
| Financial invariants | SQL transaction, unique constraints and conditional update | Use explicit locks or serializable isolation plus retries for multi-row conflicts | Long transactions hold resources. External calls can outlive the commit boundary. |
| Flexible query shape | Indexed relational tables first when relationships matter | Use a document projection for aggregate reads or a search index for retrieval | Extra projections need a freshness policy and rebuild path. |
| Growing volume | Measure queries and improve indexes before sharding | Replicas help read-heavy traffic. Partition when one writer or dataset becomes limiting | Replicas lag. A dominant tenant breaks naive tenant sharding. |
| Duplicate events | Inbox record plus effect in a single transaction | Pair with outbox to publish reliably across a database and broker | Publish can repeat. A crash after an external call still needs a downstream contract. |
| Competing updates | Optimistic version comparison for rare conflicts | Serialize operations on a hot account when retries become excessive | Coordination sacrifices throughput. Define behavior on lock or lease expiry. |
| Availability tradeoff | For an uncertain balance, deny or defer a debit | Serve a clearly dated snapshot when stale reads are acceptable | CAP concerns partitions. Latency and replica lag still matter in normal operation. |
| Service boundaries | Modular service with clear ports | Split independently scaling or independently owned units | Network contracts create versioning, partial failure and operations work. |
| Changing business rules | Pure function and explicit union of states | Strategy for interchangeable rules, adapter for provider differences, injected clock for time | Patterns introduce indirection. Name the concrete change they make easier. |
| Reliability | Measure availability, latency, correctness and data freshness separately | Add backlog age, per-provider failure and reconciliation discrepancy alerts | Average latency can hide tail behavior. A green HTTP response can hide stale data. |
| Disaster recovery | Backups, verified restores and replay checkpoints | Multi-zone or multi-region failover when recovery objectives demand it | New writers can conflict. Show who can write during failover and how to fence the old leader. |

## Two short reasoning drills

**Load.** Assume 2 million reads per day, 5× peak and 10 KB per response. The average is about 23.15 requests per second. Peak is about 116, giving roughly 1.16 MB/s of response bodies before overhead. Ask what changes if each request makes two uncached provider calls. Have the learner state units and which limit they would measure first.

**Race.** A worker checks if an ID exists, then inserts a result. Another worker checks between those two instructions. Ask the learner to diagram the interleaving and locate the enforcement point. A useful follow-up is a successful provider operation followed by a process crash before local commit. Ask how to distinguish that from a failed operation.

## Whiteboard discipline

Name the user-visible rule before drawing a component. For each new box give a reason, one cost and a failure case. For one arrow specify the interface, timeout, accepted data, authority, duplicate behavior and test. These prompts keep HLD and LLD connected.

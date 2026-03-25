# Architecture Overview

SolidState is organized into layered planes so each subsystem can evolve independently.

## Layered Planes

- L5 Client API plane: gRPC, HTTP/REST, watch streams.
- L4 KV Engine plane: key semantics, transactions, TTL, data structures.
- L3 State Machine plane: command application, snapshot replay and rebuild.
- L2 Raft Core plane: election, replication, quorum commit, membership change.
- L1 Persistence plane: WAL, LSM levels, snapshot files, manifests.
- L0 Network plane: peer transport, stream control, TLS, backpressure.

## Node Anatomy

Each node runs the same binary and can become leader, follower, candidate, or pre-candidate at runtime.

Main components:

- RaftNode: term, vote, role, commit index, apply index.
- RaftLog: in-memory buffer plus persistent WAL.
- StateMachine: deterministic command application.
- KVStore: MVCC key space over LSM storage.
- SnapshotManager: generation, transfer, restore.
- MembershipManager: safe joint-consensus configuration changes.
- AdminServer: health, metrics, cluster debug views.

## Recommended Topologies

- 3 nodes: minimum HA, tolerates 1 failure.
- 5 nodes: production default, tolerates 2 failures.
- 7 nodes: larger clusters with stronger failure tolerance.

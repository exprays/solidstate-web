# Storage Engine

The storage engine is optimized for sustained writes, low-latency reads, and safe recovery.

## Core Building Blocks

- Write-Ahead Log (WAL): append-only durable journal.
- Memtable: in-memory sorted write buffer.
- LSM-tree levels: compacted sorted files for scalable storage.
- MVCC revisions: point-in-time reads and deterministic replay.

## Snapshot Lifecycle

- Snapshot trigger by log growth and compaction strategy.
- State machine export to compressed snapshot artifacts.
- Log truncation only after snapshot durability is guaranteed.
- InstallSnapshot streaming for lagging peers.

## Compaction Strategy

- Multi-level compaction with overlap-aware merging.
- Garbage collection of obsolete MVCC versions.
- Bandwidth-aware throttling to protect foreground latency.

## Durability and Recovery

On restart, the node restores from the latest valid snapshot and replays remaining WAL entries in order.

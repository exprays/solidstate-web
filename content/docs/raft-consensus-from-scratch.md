# Raft Consensus from Scratch

SolidState implements Raft directly in Go with explicit control of correctness and performance details.

## Election Model

- Pre-vote phase prevents disruptive term inflation during partial partitions.
- Election timeout is randomized and can be adaptively tuned per cluster conditions.
- Candidate persists term and votedFor before responding or requesting votes.
- Leader writes a no-op entry on election to establish authority in current term.

## Log Replication

- AppendEntries replication is pipelined to reduce idle follower round trips.
- Batching combines small writes to improve throughput while preserving order.
- Commit index advances only when a majority has replicated an entry from the current term.

## Safety Rules

- Leader completeness and log matching are enforced through term/index checks.
- Quorum-based commit drives state machine application.
- Old term entries are never considered committed by replica count alone.

## Membership Changes

SolidState uses joint consensus to safely move between configurations.

- Step 1: enter C_old,new where both majorities are required.
- Step 2: commit C_new and complete transition.

This avoids split-majority leader election hazards.

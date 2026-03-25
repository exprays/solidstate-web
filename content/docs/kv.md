# SolidState KV Overview

SolidState KV is a production-grade distributed key-value store implemented fully in Go.

It combines a Raft consensus core, a layered storage engine, and multi-protocol APIs for service discovery, coordination, and high-throughput application storage.

## Core Principles

- Raft from scratch (no external consensus library).
- Storage-first architecture: WAL + LSM-tree + MVCC snapshots.
- Protocol flexibility: gRPC and HTTP/REST plus RACK for internal async communication.
- Operational visibility: tracing, metrics, structured logs, and admin endpoints.

## Important Protocol Note

SolidState does not use Redis RESP as its primary serialization protocol.

It uses RACK (Reliable Async Communication Kit), a native serialization and transport strategy designed for low-latency, high-throughput, fault-tolerant cluster communication.

## What to Read Next

- Distributed KV Store with Raft Consensus
- Architecture Overview
- Raft Consensus (From Scratch)
- Storage Engine
- RACK Protocol (Reliable Async Communication Kit)
- Konsole Client Terminal

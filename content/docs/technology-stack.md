# Technology Stack

SolidState is implemented fully in Go.

## Runtime and Core

- Go for all core services and client tooling.
- gRPC for strongly typed service APIs.
- Protobuf for schema-driven serialization.

## Storage and Data

- WAL-based durability for consensus and storage pipelines.
- LSM-tree storage organization for sustained write performance.
- MVCC revisions for transactional and snapshot-friendly semantics.

## Operations

- OpenTelemetry for traces and metrics.
- Structured logging for distributed debugging.
- Containerized deployment for reproducible operations.

## Extensibility

- Wasm plugin hooks for custom processing stages.
- Protocol adapters for external client compatibility while preserving RACK internals.

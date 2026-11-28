# SyncSpace System Architecture & Contracts

## 1. Team Ownership
- **Member 1 (Frontend & Local-First Engine):** React + TypeScript + TipTap editor + Yjs + IndexedDB (/client)
- **Member 2 (Security, Auth & Versioning):** JWT Auth + Role-Based Access Control + PostgreSQL Snapshot History (/server)
- **Member 3 (Team Lead / Real-Time Sync & Integration):** Node.js WebSocket Gateway + Yjs Sync + Redis Pub/Sub (/server & repo integration)

## 2. PostgreSQL Database Schema (Owned by Member 2)
- **users**: id (UUID PK), email (VARCHAR UNIQUE), password_hash (TEXT), ull_name (VARCHAR), created_at (TIMESTAMP)
- **workspaces**: id (UUID PK), 
ame (VARCHAR), owner_id (UUID FK -> users.id), created_at (TIMESTAMP)
- **workspace_members**: workspace_id (UUID FK), user_id (UUID FK), ole (ENUM: 'OWNER', 'EDITOR', 'VIEWER')
- **documents**: id (UUID PK), workspace_id (UUID FK), 	itle (VARCHAR), ydoc_state (BYTEA), updated_at (TIMESTAMP)
- **document_snapshots**: id (UUID PK), document_id (UUID FK), snapshot_data (BYTEA), created_by (UUID FK), created_at (TIMESTAMP)

## 3. WebSocket Event Contract (Owned by Team Lead)
- **Connection URL:** ws://localhost:4000/sync/:documentId?token=<JWT>
- **Protocol:** y-websocket binary protocol
  - MSG_SYNC (0): Carries Yjs SyncStep1, SyncStep2, and incremental Update binary payloads.
  - MSG_AWARENESS (1): Carries live user cursor position, selection range, user name, and color.
- **Authorization Rule:** Server validates JWT on upgrade and checks workspace_members.role. Connections with VIEWER role are allowed to receive MSG_SYNC updates, while incoming Update payloads from VIEWER sockets are dropped.

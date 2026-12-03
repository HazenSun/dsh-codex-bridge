---
'@dsh-codex-bridge/protocol': minor
'@dsh-codex-bridge/config': patch
'@dsh-codex-bridge/mcp-server': patch
---

Use Zod 4.6.7 for protocol and configuration validation and generate the v1alpha1 draft-07 JSON Schemas with its native exporter. TypeScript consumers that compose the exported validators should use Zod 4. Existing wire records and partial Profile updates retain their validation rules.

---
'@dsh-codex-bridge/cli': patch
'@dsh-codex-bridge/config': patch
'@dsh-codex-bridge/mcp-server': patch
'@dsh-codex-bridge/task-engine': patch
---

Update the MCP client and server SDK to 1.32.1 and align the configuration reader with the CLI on YAML 2.9.1.

Persist the final task status and result in the same write so readers receive the completed result as soon as the task reaches its terminal state.

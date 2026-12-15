# VKG × Network Operations & Dynamic Ontology Demo

Interactive 3D showcase demonstrating **Dynamic Ontology (OWL 2 RL + VKG) × Batfish Formal Verification** vs. a **Traditional AI Agent** on an enterprise dual-link Cisco IOS network.

## Live Demo (GitHub Pages)

- Chinese: https://gohmadein.github.io/vkg-netops-demo/
- English: https://gohmadein.github.io/vkg-netops-demo/en/

## Highlights

- **3-Column Non-Obstructive 3D Workspace**: Collapsible left & right comparison docks sit outside the Three.js 4-layer VKG viewport (`Data Sources` → `OBDA Mappings` → `Virtual Knowledge Graph` → `OWL 2 RL Ontology`).
- **5-Step Guided Camera Tour**: Smoothly zooms across the 5 native Cisco IOS routers (`PARTNER`, `EDGE-PRIMARY`, `WAN-BACKUP`, `CORE-OFFICE`, `DC-GW`) and core assets (`Portal Web`, `Core Database`, `Risk Control Cache`).
- **Dual-Agent Comparison**:
  - **Traditional AI Agent (Batfish 2/3)**: Misses idle backup `WAN-BACKUP`, returns raw CLI snippets, and suffers N-1 failover breach (visualized with live crimson particles).
  - **Dynamic Ontology + Batfish + Agent (Batfish 3/3)**: Infers `:SecurityBoundary` via OWL axioms, executes constrained `act:HardenSecurityBoundary`, verifies Normal + N-1 states, and applies live to the 3D sandbox.

## Local Development

```bash
npm install
npm run dev
```

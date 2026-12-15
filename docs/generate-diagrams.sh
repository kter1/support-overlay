#!/usr/bin/env bash
set -euo pipefail

mkdir -p docs

# Generate Mermaid PNG (requires mermaid CLI)
# Install once:
#   npm i -D @mermaid-js/mermaid-cli

npx mmdc -i docs/architecture.mmd -o docs/architecture-diagram.png

echo "Generated docs/architecture-diagram.png"

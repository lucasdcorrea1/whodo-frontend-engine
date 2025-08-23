#!/bin/sh
set -euo pipefail

# Gera /app/public/runtime-env.js com TODAS as vars que começam com NEXT_PUBLIC_
node - <<'NODE'
const fs = require('fs');
const path = require('path');

const pub = {};
for (const [k, v] of Object.entries(process.env)) {
  if (k.startsWith('NEXT_PUBLIC_')) pub[k] = v ?? '';
}

fs.mkdirSync('/app/public', { recursive: true });
fs.writeFileSync('/app/public/runtime-env.js', 'window.__ENV = ' + JSON.stringify(pub) + ';');
NODE

# Entrega o processo ao comando real (Node/Next)
exec "$@"

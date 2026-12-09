#!/usr/bin/env bash
set -euo pipefail

sudo apt-get update
sudo apt-get install -y --no-install-recommends sqlite3 postgresql-client
npm ci
npm run check:toolchain

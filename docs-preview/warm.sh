#!/bin/bash
set -u
mint dev --no-open --port 3000 --telemetry false < /dev/null > /tmp/warm.log 2>&1 &
pid=$!
for _ in $(seq 1 90); do
  if curl -fsS --max-time 20 http://localhost:3000/ 2>/dev/null | grep -q 'shadow software'; then
    echo "Preview works"; kill "$pid"; wait "$pid" 2>/dev/null; rm -f /tmp/warm.log; exit 0
  fi
  kill -0 "$pid" 2>/dev/null || break
  sleep 2
done
echo "mint dev did not serve the docs:"; tail -c 3000 /tmp/warm.log; exit 1

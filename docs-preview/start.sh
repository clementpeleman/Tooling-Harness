#!/bin/bash
# nginx is the only public listener; mint dev stays on localhost. If either stops, the container stops and is restarted.
set -u
nginx -c /etc/nginx/nginx.conf -g 'daemon off;' &
mint dev --no-open --port 3000 --telemetry false < /dev/null &
wait -n
exit 1

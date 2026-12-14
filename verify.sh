#!/bin/sh
set -e
cd "$(dirname "$0")"
rm -rf /tmp/makefun-dead-phone-excuse-out
MAKEFUN_OUTPUT_DIR=/tmp/makefun-dead-phone-excuse-out node main.ts
cat /tmp/makefun-dead-phone-excuse-out/entry.txt

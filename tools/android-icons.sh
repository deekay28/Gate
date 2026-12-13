#!/usr/bin/env bash
# Replaces Capacitor's default launcher icons with the GateMentor icon (run after `npx cap add android`).
set -euo pipefail
res=android/app/src/main/res
for d in "$res"/mipmap-*dpi; do
  for f in ic_launcher.png ic_launcher_round.png ic_launcher_foreground.png; do
    [ -f "$d/$f" ] && cp www/icons/icon-192.png "$d/$f"
  done
done
rm -rf "$res/mipmap-anydpi-v26"   # use the plain PNG icons instead of the adaptive template
echo "Android icons replaced"

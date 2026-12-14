#!/usr/bin/env bash
# 배포 직전 한 번 실행: 환경변수에서 지도 설정 파일(assets/mc-map-config.js)을 생성합니다.
#   MAPBOX_TOKEN=pk.xxxxx ./tools/inject-map-config.sh        → Mapbox GL JS + Mapbox dark 스타일
#   (MAPBOX_TOKEN 없음)                                         → MapLibre GL + OpenFreeMap(키 불필요)
# 토큰은 소스 파일에 커밋하지 마세요. 공개용 토큰(pk.)은 브라우저에 노출되므로 Mapbox 계정에서 URL 제한을 꼭 설정하세요.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=assets/mc-map-config.js
if [ -n "${MAPBOX_TOKEN:-}" ]; then
  printf "window.MC_NETWORK = window.MC_NETWORK || {};\nwindow.MC_NETWORK.map = Object.assign({ provider: 'auto', mapboxToken: '%s' }, window.MC_NETWORK.map || {});\n" "$MAPBOX_TOKEN" > "$OUT"
  echo "Mapbox 토큰이 $OUT 에 기록되었습니다(이 파일은 저장소에 올리지 마세요)."
else
  printf "window.MC_NETWORK = window.MC_NETWORK || {};\nwindow.MC_NETWORK.map = Object.assign({ provider: 'auto', mapboxToken: '' }, window.MC_NETWORK.map || {});\n" > "$OUT"
  echo "MAPBOX_TOKEN 이 없어 MapLibre + OpenFreeMap(키 불필요) 모드로 설정했습니다."
fi

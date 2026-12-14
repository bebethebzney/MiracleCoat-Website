/* 지도 설정 (기본값). 토큰은 여기에 직접 쓰지 말고 tools/inject-map-config.sh 로 환경변수(MAPBOX_TOKEN)에서 생성하세요. */
window.MC_NETWORK = window.MC_NETWORK || {};
window.MC_NETWORK.map = Object.assign({ provider: 'auto', mapboxToken: '' }, window.MC_NETWORK.map || {});

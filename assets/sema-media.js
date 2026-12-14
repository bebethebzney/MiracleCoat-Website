/* SEMA 영상 경로 — 메인 페이지(#sema)와 About Us(SEMA SHOW)가 함께 읽는 단일 설정 파일입니다.
   · 2026 영상을 바꿀 때는 아래 y2026 의 경로만 바꾸면 두 페이지에 모두 반영됩니다(파일은 media/sema2026/ 에 두세요).
   · src1080: 데스크톱 · src720: 모바일(760px 이하, 선택) · poster: 영상 로드 전/움직임 줄이기용 이미지(선택)
   · ratio: 영상의 가로/세로 비율(예: '16/9' 가로, '9/16' 세로). w1080/h1080, w720/h720 은 각 파일의 실제 픽셀 크기입니다.
   · 현재 y2026 은 2026sema.mp4(3840×2160, 16:9)를 웹용으로 변환한 영상입니다(편집 없음, 음소거). */
window.SEMA_MEDIA = {
  y2025: {
    src1080: 'media/miracle-hero-1080.mp4', src720: 'media/miracle-hero-720.mp4', poster: 'media/hero-poster.jpg',
    ratio: '16/9', w1080: 1920, h1080: 1080, w720: 1280, h720: 720
  },
  y2026: {
    src1080: 'media/sema2026/sema2026-1080.mp4', src720: 'media/sema2026/sema2026-720.mp4', poster: 'media/sema2026/sema2026-poster.webp',
    ratio: '16/9', w1080: 1920, h1080: 1080, w720: 1280, h720: 720
  }
};

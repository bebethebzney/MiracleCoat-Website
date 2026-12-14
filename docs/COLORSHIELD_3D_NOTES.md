# ColorShield 3D 컬러 인터랙션 (V248, 모델은 V250에서 교체) — 분석·구현 문서

## 1. 레퍼런스 영상(화면 기록 2026-12-08 9:56)에서 분석한 인터랙션
레이아웃·UI·차량 구도는 가져오지 않고 **기능 원리만** 반영했습니다.
- **색 선택**: 하단 스와치 줄에서 색 하나를 클릭 → 선택 즉시 차량 색이 바뀜. 전체 색 목록은 별도 패널(효과/색 계열/세부 색)에서도 선택.
- **전환**: 차량 형태·카메라는 그대로, 도장면 색만 짧은 시간에 교체(페이드 계열). 선택한 색은 스와치에 링으로 표시.
- **표시 정보**: 선택한 색 이름이 차량 옆에 항상 표시.
- **질감 전환**: Gloss ↔ Matte 토글(레퍼런스 제품의 기능). 이번 작업은 ColorShield 샘플 영상에서 질감 구분을 확인할 수 없어 **질감 토글은 만들지 않았습니다**(임의 기능 추가 방지).
- **회전**: 3D 차량을 마우스/터치로 돌려볼 수 있는 구조(360° 아이콘).
- **반응**: 입력 후 즉시 반응(색은 즉시 시작, 회전은 포인터를 따라감).

## 2. 추출한 색상 (22색)
영상 2개(IMG_5009, IMG_5010)에서 샘플을 약 0.3~1초 간격으로 검토해, 카드에 **인쇄된 제품명·코드**(예: `MC 1020 Dragon Plum`)를 그대로 사용했습니다. 이름은 새로 만든 것이 아니라 영상 속 카드 표기입니다.

| 코드 | 이름 | HEX | RGB | 질감(육안 추정) | 대표 프레임 |
|---|---|---|---|---|---|
| MC 1000 | Crystal White | `#E1E6DC` | 225, 230, 220 | gloss | IMG_5009 6.0s |
| MC 1001 | White | `#E4E6E0` | 228, 230, 224 | gloss | IMG_5009 11s |
| MC 1002 | White Metallic | `#EDF0EC` | 237, 240, 236 | metallic | IMG_5009 12s |
| MC 1003 | Milk White | `#EEF4F4` | 238, 244, 244 | gloss | IMG_5009 16.5s |
| MC 1004 | Starlight White | `#C8D9ED` | 200, 217, 237 | pearl | IMG_5009 20s |
| MC 1010 | Champagne | `#EFD4B4` | 239, 212, 180 | gloss | IMG_5009 25s |
| MC 1011 | Vanilla Latte | `#E0C18F` | 224, 193, 143 | gloss | IMG_5009 26s |
| MC 1012 | Mango Wood | `#DAAF68` | 218, 175, 104 | gloss | IMG_5009 28s |
| MC 1013 | Ivory Gold | `#DAAF59` | 218, 175, 89 | metallic | IMG_5009 29.7s |
| MC 1014 | Baby Pink | `#EDE7EF` | 237, 231, 239 | gloss | IMG_5010 3.5s |
| MC 1015 | Nude Pink | `#F1BBAD` | 241, 187, 173 | gloss | IMG_5010 5.5s |
| MC 1016 | Princess Pink | `#EDC5C9` | 237, 197, 201 | gloss | IMG_5010 8.5s |
| MC 1017 | Dragonfruit | `#D3B3CA` | 211, 179, 202 | metallic | IMG_5010 12s |
| MC 1018 | Coffee Metallic | `#AF99DB` | 175, 153, 219 | metallic | IMG_5010 19s |
| MC 1020 | Dragon Plum | `#DF2E68` | 223, 46, 104 | gloss | IMG_5010 20s |
| MC 1021 | Royal Burgundy | `#AC2C5D` | 172, 44, 93 | gloss | IMG_5010 24s |
| MC 1022 | Italian Red | `#C70E0E` | 199, 14, 14 | gloss | IMG_5010 28s |
| MC 1023 | Ruby Metallic | `#BC0E29` | 188, 14, 41 | metallic | IMG_5010 30s |
| MC 1024 | Sinanju Red | `#B72D3A` | 183, 45, 58 | gloss | IMG_5010 32s |
| MC 1025 | Red Coral | `#B53F4F` | 181, 63, 79 | metallic | IMG_5010 37s |
| MC 1026 | Sangria | `#873C46` | 135, 60, 70 | gloss | IMG_5010 38s |
| MC 1030 | Tangerine Orange | `#E5620E` | 229, 98, 14 | gloss | IMG_5010 4.5s |

- **HEX/RGB는 공식 색상값이 아니라 영상에서 추정한 값입니다.** 조명·반사·카메라 노출의 영향을 받습니다.
- **측정 방법**: ① iPhone 영상이 HLG(HDR, BT.2020)라 일반 변환 시 색이 틀어져서, HLG→SDR(BT.709) 톤매핑으로 변환 ② 카드 면에서 하이라이트(반사)·그림자 픽셀을 제외한 중간 밝기 구간의 중앙값을 대표색으로 사용 ③ 프레임별 책상(흰색) 밝기로 노출 차이를 보정(±5% 내) ④ 변환 중 채널 값이 0으로 잘린 색(MC 1022·1023·1030)은 3D/UI에 쓸 때 해당 채널을 최소 14로 보정(실제 페인트에 값 0인 채널은 없음). CSV에는 보정 전·후 값을 모두 적어 두었습니다.
- 대표 프레임에서 **초록 사각형이 색을 측정한 영역**입니다 (`docs/colorshield-frames/`). MC 1030은 색 영역(색상 조건) 기반이라 사각형이 없습니다.
- **흰색 계열**(1000/1001/1002/1003, 1014)은 흰 책상과 구분이 어려워 서로 차이가 작고 오차가 큽니다. 특히 MC 1004 Starlight White는 펄(무지개빛 반사) 소재라 단일 HEX로 표현이 제한됩니다.
- MC 1018 Coffee Metallic은 보는 각도에 따라 짙은 보라 ↔ 연보라로 변하는 필름입니다(영상 18초/19초 비교). 대표색은 연보라 쪽입니다.
- **제외한 것**: Miracle Phantom Gloss/Satin(검정)은 ColorShield가 아닌 Phantom 제품이라 제외. 영상 내 연하늘색 시트는 라벨이 한 번도 보이지 않아 이름·코드를 알 수 없어 제외(만들어 넣지 않음). MC 1019, 1027~1029 등은 영상에 나오지 않아 포함하지 않았습니다.

## 3. 3D 모델 분석 (Mercedes-Benz GLS 580)
- 폴더: `.obj`(30.8MB), `.fbx`(12.8MB), `.blend`(57.4MB). **MTL과 텍스처는 없음**(OBJ가 가리키는 `.mtl` 파일 누락). `.blend`에 재질 정보가 있어 그 파일로 분석.
- 단일 메시(버텍스 332,922 / 삼각형 361,236) + **재질 슬롯 23개(사용 17개)** 로 부위가 분리됨.
- **차체 도장면 = `Polar_White` 한 재질(106,558면)**. 지붕·후드·도어·휀더·범퍼 상단이 모두 여기 포함됨(재질 ID 색칠 렌더로 확인).
- 그 외: `Color_M01~M04`(크롬/금속 트림·휠), `Color_M08`(검정 트림), `Color_A07/A08`(테일램프 적색), `Lights_Glass`, `WindowsTint`(유리), `ChromeBlack_Windows`(필러/미러캡), `Tyres`, `Grille`, `Interior`, `UnderCarriage` 등. → **차체 외 재질은 하나도 건드리지 않고, `Polar_White` 재질 값만 바꿉니다.**
- 원본 `.obj/.fbx/.blend`는 수정하지 않았고(작업용 복사본/읽기 전용 로드), 웹용 파일은 별도로 만들었습니다. 원본은 용량 때문에 ZIP에는 넣지 않았습니다(사용자 보관본 유지).

## 4. 웹 적용 방식
- 변환: Blender로 불필요한 바닥 원판 2개 제거 → GLB → `gltfpack`으로 meshopt 압축·정점 양자화·약 17% 삼각형 감량(361,236 → 약 299,000. 휠 형상이 깨지지 않는 한계까지만).
  - 파일: `assets/cs3d-model.js` (GLB 1.2 MiB를 base64로 담은 스크립트, 약 1.6 MiB). 원본 GLB는 `tools/colorshield-3d/gls-web.glb`
- 로딩: V249부터 `.glb`를 `fetch`로 읽지 않고 스크립트로 불러옵니다(HTML을 더블클릭해 file:// 로 열어도 동작).
- 렌더: three.js(번들 `assets/cs3d.js`, 약 575KB / gzip 약 151KB). 섹션이 화면 근처(700px 전)에 오면 그때 한 번 불러옵니다. 모델은 **1회 로드**, 색 변경은 차체 재질의 색·금속감·거칠기 값만 0.5초간 보간.
- 차체 재질: MeshPhysical(클리어코트 1.0 + 색상별 금속감/거칠기 + 펄은 간섭색). 환경광은 코드로 만든 스튜디오 소프트박스 환경맵(외부 이미지·CDN 없음).
- 성능: 필요할 때만 렌더(드래그·전환·관성 중), 화면 밖이면 정지, 모바일 해상도 비율 상한 1.5(PC 2). WebGL을 못 쓰면 안내 문구만 표시.
- 조작: 좌우 드래그(마우스·터치, 세로 스크롤은 그대로), 차량 포커스 후 ← →, 스와치 ← → ↑ ↓ Home End.

## 5. 한계
- 3D 모델은 레퍼런스 영상의 차량이 아닌 **제공받은 GLS 모델**이며, 도장 외 재질(유리·휠·트림)은 `.blend`의 기본 색을 기반으로 한 **간이 재질**입니다.
- 색은 영상 추정값(공식 아님). 질감(Gloss/Metallic/Pearl)은 육안 분류이며 실제 필름 스펙이 아닙니다.
- 이 작업 환경에는 실제 GPU가 없어(소프트웨어 렌더) **실기기 FPS·발열은 측정하지 못했습니다.** 로드 속도·구조(1.2MB, 307k 삼각형, 드로우콜 약 20)만 확인했습니다.
- 이전 19색 사진 프레임(`media/colorshield-color/`)은 새 기능 확인 후 삭제했으며, 백업(`65_V247_before_colorshield3d`)에 남아 있습니다.


## 6. V250 — 모델 교체: ColorShield_SUV.obj
- 입력: `ColorShield_SUV.obj`(정점 1,264 · 면 751 · 삼각형 환산 2,250), `vehicle.mtl`(재질 10종), `README.txt` (원본은 `tools/colorshield-3d/source-obj/`).
- 구조: 오브젝트 1개(`ColorShield_SUV`), `usemtl` 10개. 텍스처·UV·법선 없음(`vt`/`vn` 0). 좌표: X=폭, Y=높이, Z=길이(전방 +Z).
- 재질별 삼각형: body_silver 48 · glass 10 · roof_trim 12 · tire 624 · rim 1,008 · hub 368 · dark_trim 72 · grille 12 · lamp 48 · chrome 48.
- 색상 변경 대상: `body_silver` 만. 나머지 9개 재질은 MTL 의 Kd(기본색)·d(유리 투명도 0.78)를 그대로 쓰고, Ns/Ks 는 PBR 값으로 옮김(glass r0.04 · tire r0.86 · rim m0.85/r0.26 · hub m0.70/r0.34 · dark_trim r0.55 · grille m0.45/r0.40 · lamp r0.10 · chrome m1/r0.10 · roof_trim m0.55/r0.30). 값은 `tools/colorshield-3d/cs3d.src.js` 의 `PBR` 표.
- 웹 적용: OBJ/MTL 원문을 `window.PX_CS3D_OBJ` 로 내장 → three.js `OBJLoader.parse` (fetch 없음, file:// 가능). 법선이 없어 `toCreasedNormals(40°)` 로 음영 계산. 차량을 길이 4.6 단위로 정규화, 타이어 바닥 y=0.
- 한계: 2D 이미지 한 장에서 만든 단순화 모델이라 형태가 각지고 휠 아치·내부 디테일이 없음(휠이 차체 폭보다 바깥으로 나와 있음). 더 정밀한 모델이 생기면 같은 방식으로 교체 가능. 실제 기기 FPS는 측정하지 못함(GPU 없는 환경).


## 7. V251 — 모델 교체: untitled3.obj
- 파일: `untitled3.obj` 80MB (Blender 2.91 내보내기). 정점 510,325 · 법선 439,565 · UV 528,400 · 면 518,205 → 삼각형 환산 1,012,832. `mtllib untitled3.mtl` 참조하나 MTL·텍스처는 첨부되지 않음(UV 는 있으나 이미지 없음). 함께 첨부된 `image.jpg`(물방울 사진)는 모델 텍스처가 아니어서 사용하지 않음.
- 크기: 폭 2.66 × 높이 2.25 × 길이 6.35 (모델 단위, 전방 +Z, 원점은 차량 중앙에서 약간 벗어남). 웹에서는 길이 4.6 단위로 정규화하고 타이어 바닥을 y=0에 맞춤.
- 구조: 오브젝트 29개, 재질 20종. 배경 돔 `Circle_Circle.001`(109×34×109, 606 삼각형)은 차량이 아니므로 제외.
- 재질 역할(렌더 하이라이트로 확인): CAR_PAINT_GRAY=차체 도장(색상 변경 대상, 약 7.6만 삼각형 / 오브젝트 Plane·Cube.001) · nikel_detal=크롬 · Material=스타 엠블럼 · far_wiwa_=그릴 살 · Material.001=범퍼 흡기구 · Material.002=헤드램프 내부 · Material.003=블랙 플라스틱(휠 아치·스커트 등. 40만 삼각형 규모의 고밀도 오브젝트 Cube.000/Cube.003 포함, 용도 미확인) · Material.004/013/014=브레이크 디스크·캘리퍼 · Material.005/orqa_far=후미등 · Material.007=후면 유리 · yon_oyna/orqa_yna=유리 · Material.009=알로이 휠 · Material.010=타이어 · bakavoy_oyna=사이드미러 거울.
- 후면 유리(Material.007)는 면 방향이 안쪽이라 양면 렌더링으로 표시.
- 경량화: gltfpack `-cc -km -si 0.25 -se 0.01` → 약 16.6만 삼각형(원본의 16%), GLB 680KB. 형태 육안 비교상 외형은 유지되고, 고밀도 메시·휠 내부 등 미세 디테일은 단순화됨.
- 한계: 원본 재질 값을 알 수 없어 재질 색·질감은 추정. 실제 기기 FPS·발열 미측정(GPU 없는 환경).


## 8. V252 — 모델 교체: Range Rover Sport 2018
- 입력: GLB 24.3MB(삼각형 약 523,384, 노드 7개: 차체 1 · 휠 4 · 브레이크 2, 재질 14종, 텍스처 9장), 동일 모델의 FBX·.blend 도 첨부됨.
- 재질(이름 그대로, 일부는 끝에 공백): Car Paint(차체 도장·색상 변경 대상) · Plastic · Glass · Trasnsparent Glass(반투명) · Yellow Glass · Mirror · Metalic · Carbon(카본 텍스처) · Black Metal · Red Metal · Head Light · Tail Light · Reflectors(텍스처) · Tyre(타이어 텍스처).
- 크기 4.87(길이, X) × 1.80(높이) × 2.17(폭). 전방 +X → 뷰어에서 -90° 회전. 단위 스케일은 길이 4.6 으로 정규화, 타이어 바닥 y=0.
- 원본의 KHR_materials_clearcoat/specular/ior/emissive_strength 는 그대로 유지(three.js GLTFLoader 지원).
- 한계: 실제 기기 FPS·발열 미측정(GPU 없는 환경). 텍스처 축소로 타이어 측면 문구 등은 선명도가 낮아질 수 있음.


## 9. V253 — 실내 구조 추가
- 분석(Range Rover Sport GLB): 외장은 단일 껍데기(도어·루프 두께 없음, 레이캐스트 시 좌우 외피 한 겹씩만 충돌). 실내는 y≈0.32 의 평평한 바닥판뿐. 후륜 휠하우스는 도장 재질의 상자형 면(내측면 |dx|≈0.47, 상단은 반경 약 0.45 원통 아치, 중심 z≈-1.33)이 실내에 노출. 창유리(`Glass`)는 불투명·고반사라 어차피 내부가 보이지 않았으나, 도어 틈·휠 아치·후미등 부근으로 뒤쪽이 비쳐 보임.
- 치수(뷰어 좌표, 전방 +z, 중심 x=0.33): 바닥 y≈0.32~0.39 · 루프 안쪽 y≈1.78 · 윈드실드 하단 y≈1.28(z≈1.1) · 창유리 안쪽면은 높이 1.3→1.7 에서 중심 거리 0.84→0.73 로 약 16° 안쪽 기울기 · 앞 휠 z=1.61, 뒤 휠 z=-1.33(휠 중심 y=0.43).
- 실내 구성과 재질(블랙/다크 그레이): Int_Seat #26262b · Int_Dash #141416 · Int_Trim #303034 · Int_Carpet #101012 · Int_Metal(금속) · Int_Screen(글로시 블랙) · Int_Liner #08080a(차폐/라이너) · Int_Head(헤드라이너). 시트는 베벨+서브디비전으로 입체 형태, 대시는 단면 프로파일을 폭 방향으로 압출한 입체 형태.
- 충돌 검증: 실내 포함/미포함을 24개 시점(고도 12°·45°·-8°, 방위 0~315°)에서 같은 카메라로 렌더해 비교(창유리·외장은 불투명로 고정). 최초에는 B/C/D 필러·A필러 트림이 유리 밖으로 비침 → 유리 기울기에 맞춰 재배치하고 D 필러 제거. 이후 남은 차이는 도어 이음매의 가는 선, 휠 아치 안쪽, 후미등 안쪽(= 의도한 어두운 내장이 보이는 부분)뿐.
- 성능: 외장 15.8만 + 실내 약 3.4만 = 약 19.2만 삼각형, 실내 GLB 117KB(gltfpack -cc). 실내는 외장 로드 후 비동기로 파싱되며, 실패해도 외장은 그대로 표시.
- 한계: 실내는 "간략한 입체 모델링" 수준(시트 봉제선·버튼 등 미세 디테일 없음). 실제 기기 FPS·발열 미측정(GPU 없는 환경).

## 10. V254 — 컬러 선택 정리 + 신규 40색 추가
- 화면 정리: 컬러 선택 영역에서 HEX·RGB 값 텍스트를 제거하고 컬러명 + `MC ****` 코드만 표시. 스와치 aria-label/title 에서도 HEX 제거(컬러명 + 코드). 색상 데이터(hex)는 3D 적용용으로 그대로 보존.
- 신규 색상 출처: `IMG_5012.MOV`(1920×1080 HLG/BT.2020, 154.5초). 1초 간격 프레임에서 카드에 인쇄된 `MC ****` 코드와 컬러명을 읽고, 카드 평면 영역의 중앙값(톤맵 후, 테이블 흰색 기준 보정)을 색으로 사용. 기존 22색과 신규끼리 CIE Lab 색차(ΔE76)가 약 6.5 이하이면 중복으로 보고 제외.
- 추가 40색(코드 · 이름): MC1031 Orange Metallic, MC1032 Orange Fire, MC1035 Submarine Yellow, MC1040 Tiffany Fireworks, MC1041 Army Green, MC1042 Grand Prix Green, MC1043 Moss Green, MC1044 Sprite Gray, MC1045 Pear Green, MC1046 Lime Green, MC1047 Leaf Green, MC1048 Pastel Green, MC1049 Pastel Blue, MC1050 Mint Blue, MC1051 Miracle Blue, MC1052 Pine Green, MC1055 Pearl Khaki, MC1056 Khaki Metallic, MC1057 Verdita, MC1058 Dark Emerald, MC1059 Midnight Green, MC1062 Malachite, MC1064 SSB Blue, MC1065 Igloo, MC1069 Dark Teal, MC1070 Nardo Blue, MC1071 Neptune Blue, MC1073 Blue Velvet, MC1075 Tanzanite, MC1076 Electric Blue, MC1077 Blue Moonlight, MC1078 Sapphire, MC1079 Dory Blue, MC1080 Deep Teal, MC1081 Aegir Blue, MC1082 Gunmetal, MC1084 Steel Blue, MC1085 Pastel Purple, MC1086 Unicorn Purple, MC1087 Wild Orchid
- 제외(거의 동일): MC1036(=1035), MC1054(=1049), MC1060(=1058), MC1061(=1057), MC1066·1067(=1065), MC1072(=1064), MC1074(=1073), MC1083(=1059). 영상에서 라벨이 확인되지 않은 MC1053·1063·1068 은 넣지 않음.
- 카드 글자가 흐려 MC1057 Verdita, MC1087 Wild Orchid 는 최선으로 읽은 이름. 금속·펄 카드는 보는 각도·조명에 따라 색이 크게 달라 대표 구간의 근사값이며 공식 색상값이 아님(`[TBC]`).
- 신규 스와치는 우상단 점 + "New colors" 구분선으로 기존 22색과 구분. 신규도 기존과 같이 차체 `Car Paint` 재질만 변경.

## 11. V256
- 딜러 메인(`home()`): 데이터는 `window.MCD`(dealer-accounts.js)만 사용. 진행 중 주문 = status Processing+Shipped, 미결 클레임 = Approved/Declined 제외, 배송 열은 `arrives`/`received` 값이 있을 때만 표시.
- 모바일(≤640px)에서 최근 주문 표는 행 단위 스택 레이아웃으로 전환(`.dp-ord`).
- ColorShield `hint`는 영문 두 문장(`\n` 구분)으로 교체.

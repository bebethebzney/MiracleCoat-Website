#!/usr/bin/env python3
"""폴더 안 모든 HTML 의 내부 링크(href/src/poster/video source)와 #앵커를 검사합니다.
사용: 이 폴더에서  python3 tools/check-links.py   (오류가 없으면 'OK' 로 끝납니다)
JS 가 만들어 주는 링크(제품 상세 페이지 하단 목록 등)는 브라우저 테스트로 따로 확인합니다."""
import re, os, sys, glob
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.chdir(root)
files = sorted(glob.glob('*.html'))
ids = {f: set(re.findall(r'\bid="([^"]+)"', open(f, encoding='utf-8').read())) for f in files}
bad = 0
for f in files:
    s = open(f, encoding='utf-8').read()
    s = re.sub(r'<script\b[^>]*>(?:(?!</script>).)*</script>', lambda m: m.group(0) if 'src=' in m.group(0)[:200] else '', s, flags=re.S)
    for m in re.finditer(r'(?:href|src|poster)="([^"]*)"', s):
        u = m.group(1)
        if not u or re.match(r'(https?:|mailto:|tel:|data:|javascript:|//|#$)', u) or "'" in u or '+' in u:
            continue
        path, _, frag = u.partition('#')
        path = path.split('?')[0]
        if path and not os.path.exists(path):
            print('MISSING FILE', f, '->', u); bad += 1; continue
        if frag and frag not in ('cookie-settings', 'dealer-portal'):  # 이 둘은 JS 가 처리(쿠키 설정 창 / Dealer Portal 이동)
            t = path or f
            if t.endswith('.html') and frag not in ids.get(t, set()):
                print('MISSING ANCHOR', f, '->', u); bad += 1
print('OK' if not bad else '%d problem(s)' % bad)
sys.exit(1 if bad else 0)

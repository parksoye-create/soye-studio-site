# 소-예 사진관 — 홈페이지

경기도 군포 산본, 소-예 사진관의 공식 홈페이지입니다.
서버 없이 정적 파일만으로 동작하며 GitHub Pages에서 제공됩니다.

- 라이브: https://parksoye-create.github.io/soye-studio-site/

## 구성

| 페이지 | 설명 |
| --- | --- |
| 사진관 소개 | 사진 한 장과 짧은 소개, 예약 버튼으로 이루어진 인트로 (바로 상품·가격으로 이어짐) |
| 상품·가격 | 연말 한정 크리스마스 상품을 맨 위에, 이어서 스튜디오 상품과 출장 스냅 상품. 카드마다 대표 사진 |
| 포트폴리오 | 스튜디오 촬영 갤러리 (4:5 세로 비율 타일 · 제목 + 블로그 보기) |
| 돌잔치·출장 | 돌잔치·홈스냅·야외스냅 갤러리와 출장 스냅 안내 |
| 후기 | 네이버 방문자 리뷰 요약과 실제 리뷰 인용 |
| 예약 안내 | 진행 순서 4단계, 자주 묻는 질문 8가지, 이용 안내 |
| 오시는 길 | 주소·전화·영업시간·주차·교통 안내 |

스튜디오 포트폴리오 타일을 누르면 해당 촬영의 네이버 블로그 글로 이동합니다.
항목을 추가할 때는 `index.html`의 `#portfolio` 안 `gallery`에 `tile` 링크 블록을 하나씩 붙이면 됩니다.
(사진은 `assets/photos/`에 4:5 = 1080×1350 영문 파일명으로 저장)

## 폴더 구조

```
.
├── index.html          # 페이지 전체
├── styles.css          # 디자인 (색·타이포·레이아웃·반응형)
├── script.js           # 모바일 메뉴, 아코디언, 가격 카드 펼침, 등장 효과
└── assets/
    ├── logo-mark.png       # 심볼 로고
    ├── logo-drawing.png    # 헤더용 일러스트
    ├── logo-wordmark.png   # 워드마크
    └── photos/             # 촬영본 (파일명은 영문·숫자만 사용)
```

## 디자인

| 역할 | 값 | 사용 |
| --- | --- | --- |
| 메인(포인트) | `#FAD5D5` | 버튼·배지·강조 |
| 보조 핑크 | `#FDEDED` | 카드 배경·은은한 면 |
| 짙은 로즈 | `#A9615D` | 작은 라벨·링크 텍스트 |
| 잉크 | `#2C2523` | 본문 글자 |
| 종이 | `#FFFDFB` | 기본 배경 (SVG 노이즈 그레인 오버레이) |

- 사진은 모두 직각(모서리 라운드 없음)으로 통일했습니다.
- 서체: 제목 Gowun Batang · 본문 Gowun Dodum · 영문 라벨 Cormorant Garamond (Google Fonts).

## 수정 방법

1. `index.html`에서 문구·사진 경로를 고칩니다.
2. 새 사진은 `assets/photos/`에 **영문·숫자 파일명**으로 넣습니다. (한글·공백 파일명은 GitHub Pages에서 깨질 수 있습니다.)
3. `main` 브랜치에 푸시하면 GitHub Pages가 1~2분 안에 자동으로 다시 올립니다.

```bash
git add -A
git commit -m "내용 수정"
git push origin main
```

## 문의

- 네이버 예약 https://booking.naver.com/booking/6/bizes/1392789
- 카카오톡 채널 http://pf.kakao.com/_Zkvxfn
- 네이버 블로그 https://blog.naver.com/party_ddoye

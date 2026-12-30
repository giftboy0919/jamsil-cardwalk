# 잠실 카드워크 (Next.js)

잠실 거리를 걸으며 한 주를 보내면, 에이전트가 내 소비에 맞는 롯데카드를 추천하는 게임입니다.
게임 본체는 `public/game/index.html` 한 파일이고, Next.js 페이지(`app/page.jsx`)가 이 파일을 화면 가득 띄웁니다.
3D 엔진(three.js 0.160.0)도 `public/game/three.module.js`에 들어 있어서 외부 CDN 없이 돌아갑니다.

## 로컬에서 실행

Node.js 18.18 이상이 필요합니다 (권장: 20 또는 22 LTS).

```bash
npm install
npm run dev        # 개발 모드 → http://localhost:3000
```

배포와 같은 상태로 확인하려면:

```bash
npm run build
npm start          # http://localhost:3000
```

## Vercel 배포

### 방법 1. GitHub 연결 (추천)

1. GitHub에 새 저장소를 만들고 이 폴더를 올립니다.
   ```bash
   git remote add origin https://github.com/<내 아이디>/jamsil-cardwalk.git
   git push -u origin main
   ```
2. https://vercel.com/new 에서 그 저장소를 **Import** 합니다.
3. Framework Preset이 **Next.js**로 잡히는지 확인하고 **Deploy**를 누릅니다. 다른 설정은 바꿀 필요가 없습니다.
4. 이후에는 `git push`만 하면 자동으로 다시 배포됩니다.

### 방법 2. Vercel CLI

```bash
npm i -g vercel
vercel login
vercel          # 미리보기 배포 (질문은 모두 Enter)
vercel --prod   # 정식 주소로 배포
```

## 게임을 고쳤을 때

`public/game/index.html`만 바꾸면 됩니다. JupyterHub에서 데이터로 다시 만든 게임 파일을 쓰려면,
`jamsil_cardwalk.html`을 이 경로에 덮어쓰고 그 안의 three.js 주소를 `./three.module.js`로 바꾸세요.

```
https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js  →  ./three.module.js
```

## 데이터

게임 안에는 롯데카드 거래데이터의 **업종·연령대별 집계값**만 들어 있고, 원본 거래 행은 없습니다.
카드 혜택·이미지 출처: 카드고릴라 카드 상세 페이지 (2026년 11월 수집). 롯데카드 공식 서비스가 아닌 과제 프로토타입입니다.

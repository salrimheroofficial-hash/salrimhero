# 살림히어로 LinkHub

GitHub와 Netlify에 바로 배포할 수 있는 정적 링크 페이지입니다. 별도의 설치나 빌드가 필요 없습니다.

## 상품 추가 방법

`products.js`의 `PRODUCTS` 목록 마지막에 아래 내용을 복사해 추가하세요. 바로 앞 상품 뒤에 쉼표(`,`)가 있어야 합니다.

```javascript
{
  no: 3,
  name: "상품명",
  category: "생활",
  badge: "NEW",
  description: "상품을 소개하는 짧은 문장",
  link: "https://link.coupang.com/a/쿠팡링크"
}
```

- `category`: `주방`, `욕실`, `건강`, `차량`, `생활` 중 하나
- `badge`: `NEW`, `BEST`, 또는 배지가 필요 없으면 빈 문자열 `""`
- `no`: 영상에서 안내한 고유 번호

## GitHub에 올리기

1. GitHub에서 `salrimhero` 저장소를 만듭니다.
2. 이 폴더 안의 모든 파일과 `assets` 폴더를 저장소 최상단에 업로드합니다.
3. 아래의 **Commit changes**를 눌러 저장합니다.

> ZIP 파일 자체를 저장소에 올리는 것이 아니라, ZIP을 먼저 푼 뒤 그 안의 파일을 올려야 합니다.

## Netlify 연결하기

1. Netlify에서 **Add new site → Import an existing project**를 선택합니다.
2. GitHub와 연결하고 `salrimhero` 저장소를 고릅니다.
3. Build command는 비워 두고, Publish directory에는 `.`을 입력합니다.
4. **Deploy site**를 누릅니다.

이후 GitHub의 `products.js`를 수정하고 저장하면 Netlify가 자동으로 새 버전을 배포합니다.

## 파일 안내

- `index.html`: 페이지 내용과 기본 구조
- `style.css`: 색상과 화면 디자인
- `script.js`: 검색, 카테고리 필터, 상품 표시 기능
- `products.js`: 상품 목록 — 평소에는 이 파일만 수정
- `assets/`: 추후 로고나 상품 이미지를 넣을 수 있는 자리

## 확인하기

`index.html`을 더블클릭하면 컴퓨터에서 바로 미리 볼 수 있습니다. 배포 전 No.1/No.2 버튼이 각각 올바른 쿠팡 페이지로 이동하는지 확인해 주세요.

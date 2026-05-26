# 디자인 토큰 매핑 테이블

> Figma 변수명 ↔ CSS custom property 매핑.
> Claude Code가 Figma 디자인 구현 시 이 문서를 참조합니다.
> 토큰 추가/변경 시 이 문서도 업데이트하세요.

## 네이밍 규칙

- Figma `/` → CSS `-` 변환. 예: `color/text/primary` → `--color-text-primary`
- 모든 토큰은 소문자 kebab-case.
- 색상은 6자리 hex (`#rrggbb`), 알파가 있으면 8자리 (`#rrggbbaa`).
- 두 레이어 구조: **Primitive**(원시값) → **Semantic**(원시값 alias).
- 직접 사용은 Semantic 토큰만. Primitive는 새 Semantic 토큰을 만들 때만 참조.

---

## 색상 — Primitives

### Gray Scale

| Figma 변수명  | CSS Property         | 값      | 용도                         |
| ------------- | -------------------- | ------- | ---------------------------- |
| gray/gray-900 | --primitive-gray-900 | #000000 | 아이콘, 헤더                 |
| gray/gray-800 | --primitive-gray-800 | #222222 | 주요 텍스트 (가장 많이 사용) |
| gray/gray-700 | --primitive-gray-700 | #333333 | 보조 텍스트                  |
| gray/gray-500 | --primitive-gray-500 | #666666 | 3차 텍스트                   |
| gray/gray-400 | --primitive-gray-400 | #888888 | placeholder                  |
| gray/gray-300 | --primitive-gray-300 | #aaaaaa | disabled                     |
| gray/gray-200 | --primitive-gray-200 | #e1e1e1 | border, divider              |
| gray/gray-100 | --primitive-gray-100 | #e6e6e6 | 라이트 보더                  |
| gray/gray-50  | --primitive-gray-50  | #f7f7f7 | 배경                         |

### Yellow Scale (브랜드 액센트)

| Figma 변수명      | CSS Property           | 값      |
| ----------------- | ---------------------- | ------- |
| yellow/yellow-900 | --primitive-yellow-900 | #2e2205 |
| yellow/yellow-800 | --primitive-yellow-800 | #5c4308 |
| yellow/yellow-700 | --primitive-yellow-700 | #8f7409 |
| yellow/yellow-600 | --primitive-yellow-600 | #c49e0c |
| yellow/yellow-500 | --primitive-yellow-500 | #ffe200 |
| yellow/yellow-400 | --primitive-yellow-400 | #fbd900 |
| yellow/yellow-300 | --primitive-yellow-300 | #fae44c |
| yellow/yellow-200 | --primitive-yellow-200 | #fcf09a |
| yellow/yellow-100 | --primitive-yellow-100 | #fef7cc |
| yellow/yellow-50  | --primitive-yellow-50  | #fefce8 |

### Brand & Accent

| Figma 변수명 | CSS Property             | 값      | 용도           |
| ------------ | ------------------------ | ------- | -------------- |
| brand/orange | --primitive-brand-orange | #ed8e48 | 경고           |
| brand/blue   | --primitive-brand-blue   | #3d81f6 | 액션, 링크     |
| brand/red    | --primitive-brand-red    | #df5444 | 위험, 에러     |
| brand/green  | --primitive-brand-green  | #6bb86e | 성공, 포지티브 |

### White & Black Alpha

| Figma 변수명             | CSS Property                    | 값                    |
| ------------------------ | ------------------------------- | --------------------- |
| white                    | --primitive-white               | #ffffff               |
| white/alpha-0 ~ alpha-90 | --primitive-white-alpha-0 ~ -90 | #ffffff00 ~ #ffffffe5 |
| black/alpha-0 ~ alpha-90 | --primitive-black-alpha-0 ~ -90 | #00000000 ~ #000000e5 |

---

## 색상 — Semantic

### Text

| Figma 변수명     | CSS Property             | 참조                 | 용도                       |
| ---------------- | ------------------------ | -------------------- | -------------------------- |
| text/default     | --color-text-default     | --primitive-gray-900 | 기본 텍스트 (#000000)      |
| text/primary     | --color-text-primary     | --primitive-gray-800 | 주요 텍스트 (#222222)      |
| text/secondary   | --color-text-secondary   | --primitive-gray-700 | 보조 텍스트 (#333333)      |
| text/tertiary    | --color-text-tertiary    | --primitive-gray-500 | 3차 텍스트 (#666666)       |
| text/placeholder | --color-text-placeholder | --primitive-gray-400 | 입력 placeholder (#888888) |
| text/disabled    | --color-text-disabled    | --primitive-gray-300 | 비활성 (#aaaaaa)           |
| text/white       | --color-text-white       | --primitive-white    | 어두운 배경 위 텍스트      |

### Background

| Figma 변수명              | CSS Property                 | 참조                       | 용도                            |
| ------------------------- | ---------------------------- | -------------------------- | ------------------------------- |
| background/default        | --color-bg-default           | --primitive-gray-50        | 페이지 배경 (#f7f7f7)           |
| (alias)                   | --color-bg-primary           | --primitive-white          | 카드/주요 배경                  |
| (alias)                   | --color-bg-secondary         | --primitive-gray-50        | 보조 배경                       |
| background/overlay-30     | --color-bg-overlay-30        | --primitive-white-alpha-30 | Glass 표면 (TabBar/Fab 배경)    |
| interactive/brand-primary | --color-bg-card-brand        | --primitive-yellow-500     | Card 배경 (#ffe200)             |
| black/alpha-10            | --color-bg-thumbnail-default | --primitive-black-alpha-10 | Thumbnail 기본 배경 (#0000001a) |

### Border

| Figma 변수명   | CSS Property           | 참조                   | 용도                   |
| -------------- | ---------------------- | ---------------------- | ---------------------- |
| border/default | --color-border-default | --primitive-yellow-400 | 기본 보더 (#fbd900)    |
| gray/gray-200  | --color-border-divider | --primitive-gray-200   | Divider 색상 (#e1e1e1) |

### Interactive

| Figma 변수명                | CSS Property                        | 참조                     | 용도                                |
| --------------------------- | ----------------------------------- | ------------------------ | ----------------------------------- |
| interactive/action          | --color-interactive-action          | --primitive-brand-blue   | 액션/링크 (#3d81f6)                 |
| interactive/warning         | --color-interactive-warning         | --primitive-brand-orange | 경고 (#ed8e48)                      |
| interactive/danger          | --color-interactive-danger          | --primitive-brand-red    | 위험 (#df5444)                      |
| interactive/positive        | --color-interactive-positive        | --primitive-brand-green  | 포지티브/성공 (#6bb86e)             |
| interactive/brand-secondary | --color-interactive-brand-secondary | --primitive-yellow-400   | Card 위 액션 버튼 배경 등 (#fbd900) |

### Icon

| Figma 변수명   | CSS Property           | 참조                   |
| -------------- | ---------------------- | ---------------------- |
| icon/primary   | --color-icon-primary   | --primitive-gray-900   |
| icon/secondary | --color-icon-secondary | --primitive-gray-700   |
| icon/tertiary  | --color-icon-tertiary  | --primitive-gray-400   |
| icon/on-color  | --color-icon-on-color  | --primitive-white      |
| icon/inverse   | --color-icon-inverse   | --primitive-gray-400   |
| icon/border    | --color-icon-border    | --primitive-gray-200   |
| icon/danger    | --color-icon-danger    | --primitive-brand-red  |
| icon/action    | --color-icon-action    | --primitive-brand-blue |

### Brand & Status (alias)

| CSS Property           | 참조                     |
| ---------------------- | ------------------------ |
| --color-brand-primary  | --primitive-yellow-400   |
| --color-status-success | --primitive-brand-green  |
| --color-status-error   | --primitive-brand-red    |
| --color-status-warning | --primitive-brand-orange |
| --color-status-info    | --primitive-brand-blue   |

---

## 스페이싱 (4px-grid 기반)

| Figma 변수명 | CSS Property | 값   | 용도                       |
| ------------ | ------------ | ---- | -------------------------- |
| space/1      | --spacing-1  | 2px  | 아이콘 간 미세 간격        |
| space/2      | --spacing-2  | 4px  | 인라인 요소 간격, 패딩 XS  |
| space/3      | --spacing-3  | 6px  | 탭바 상하 패딩             |
| space/4      | --spacing-4  | 8px  | 버튼 패딩, 기본 간격       |
| space/5      | --spacing-5  | 10px | 카테고리 상하 패딩         |
| space/6      | --spacing-6  | 12px | 검색바 패딩, 카드 내부     |
| space/7      | --spacing-7  | 16px | 네비게이션 패딩, 섹션 간격 |
| space/8      | --spacing-8  | 20px | 배너/카드 패딩, 큰 여백    |

### Alias (back-compat)

| CSS Property  | 값   |
| ------------- | ---- |
| --spacing-xs  | 4px  |
| --spacing-sm  | 8px  |
| --spacing-md  | 12px |
| --spacing-lg  | 16px |
| --spacing-xl  | 20px |
| --spacing-2xl | 24px |

---

## Border Radius

| Figma 변수명 | CSS Property  | 값    | 용도                    |
| ------------ | ------------- | ----- | ----------------------- |
| radius/xs    | --radius-xs   | 4px   | 아이콘 배지, 소형 태그  |
| radius/md    | --radius-md   | 16px  | 카드 내부 요소          |
| radius/lg    | --radius-lg   | 20px  | 카드(Card/lg, Banner)   |
| radius/xl    | --radius-xl   | 24px  | 버튼                    |
| radius/pill  | --radius-pill | 32px  | 검색바, 카테고리 탭     |
| radius/full  | --radius-full | 100px | 원형 아이콘, 인디케이터 |
| (alias)      | --radius-sm   | 4px   | xs alias                |

---

## Typography

### Font Family

| Figma 변수명    | CSS Property       | 값                                     |
| --------------- | ------------------ | -------------------------------------- |
| familyFont/font | --font-family-sans | 'Pretendard Variable', system fallback |

### Text Styles (Figma `Typography/*`)

각 스타일은 font-size + font-weight + letter-spacing 조합. `line-height: 1.5` 공통.

| Figma 변수명              | CSS size token        | Size | Weight         | Letter-spacing |
| ------------------------- | --------------------- | ---- | -------------- | -------------- |
| Typography/display        | --text-display        | 20px | 700 (Bold)     | 0              |
| Typography/title-1        | --text-title-1        | 20px | 600 (SemiBold) | -3%            |
| Typography/title-2        | --text-title-2        | 18px | 600 (SemiBold) | -2%            |
| Typography/title-3        | --text-title-3        | 16px | 600 (SemiBold) | 0              |
| Typography/subtitle       | --text-subtitle       | 15px | 600 (SemiBold) | -1%            |
| Typography/body-strong    | --text-body-strong    | 14px | 700 (Bold)     | 0              |
| Typography/body           | --text-body           | 14px | 400 (Regular)  | -2%            |
| Typography/caption-strong | --text-caption-strong | 13px | 500 (Medium)   | 0              |
| Typography/caption        | --text-caption        | 13px | 400 (Regular)  | 0              |
| Typography/caption-action | --text-caption-action | 12px | 600 (SemiBold) | -2%            |
| Typography/caption-info   | --text-caption-info   | 12px | 400 (Regular)  | 0              |
| Typography/label          | --text-label          | 10px | 400 (Regular)  | 0              |

### Font Weight

| CSS Property           | 값  |
| ---------------------- | --- |
| --font-weight-regular  | 400 |
| --font-weight-medium   | 500 |
| --font-weight-semibold | 600 |
| --font-weight-bold     | 700 |

### Letter Spacing

| CSS Property              | 값      |
| ------------------------- | ------- |
| --letter-spacing-tightest | -0.03em |
| --letter-spacing-tighter  | -0.02em |
| --letter-spacing-tight    | -0.01em |
| --letter-spacing-normal   | 0       |

### Generic Size Aliases

| CSS Property | 값   |
| ------------ | ---- |
| --text-xs    | 12px |
| --text-sm    | 13px |
| --text-base  | 14px |
| --text-md    | 15px |
| --text-lg    | 16px |
| --text-xl    | 18px |
| --text-2xl   | 20px |

---

## Effects (Shadow & Glass)

| Figma 변수명 | CSS Property   | 값                                                           |
| ------------ | -------------- | ------------------------------------------------------------ |
| Drop Shadow  | --shadow-drop  | 0 1px 20px 0 rgba(0,0,0,0.05)                                |
| Glass        | --shadow-glass | (BACKDROP_BLUR · 코드에서 `backdrop-filter: blur(4px)` 권장) |
| (alias)      | --shadow-sm    | --shadow-drop                                                |
| (alias)      | --shadow-md    | --shadow-drop                                                |

---

## Claude용 규칙

1. Figma MCP가 hex 색상 반환 → 이 표에서 매칭되는 **Semantic 토큰**으로 `var(--color-*)` 사용 (Primitive 직접 사용 금지).
2. Figma가 스페이싱 숫자(2/4/6/8/10/12/16/20px) 반환 → `var(--spacing-N)` 매핑.
3. Figma `radius/*` → `var(--radius-*)`.
4. Figma `Typography/*` 스타일 적용 시 → font-size는 `var(--text-*)`, weight/letter-spacing/line-height도 토큰 사용.
5. 표에 없는 값 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰: <hex값> */` 플래그를 남기고 디자이너에게 보고.

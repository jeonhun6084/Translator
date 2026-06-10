# Translator

프랑스어를 자연스러운 한국어로 번역하는 문서 관리 앱입니다.
FR → EN → KO 2단계 번역 방식으로 직역체를 피하고 자연스러운 한국어를 생성합니다.

## 기능

- **3가지 입력 방식**: 텍스트 직접 입력 / PDF·DOCX·TXT 파일 / 손글씨 사진 (OCR)
- **3단 번역 뷰어**: 🇫🇷 원문 · 🇬🇧 영어 · 🇰🇷 한국어 나란히 보기
- **전문 검색**: 3개 언어 모두 검색 가능
- **문서 관리**: 번역 기록 저장, 삭제

## 기술 스택

| 역할 | 기술 |
|------|------|
| 프레임워크 | Next.js 15 (App Router) |
| 번역 | DeepL Free API |
| OCR | Tesseract.js |
| DB | SQLite (better-sqlite3) |
| 스타일 | Tailwind CSS |
| 파일 파싱 | pdf-parse, mammoth |

## 시작하기

### 1. 의존성 설치

Node.js 18 이상 필요.

```bash
npm install
```

### 2. 환경변수 설정

[DeepL](https://www.deepl.com/pro#developer) 에서 Free API 계정 생성 후 키 발급.

```bash
cp .env.local.example .env.local
```

`.env.local` 파일에 키 입력:

```
DEEPL_API_KEY=your-deepl-free-api-key
```

### 3. 실행

```bash
npm run dev
```

http://localhost:3000 접속

## 번역 방식

DeepL을 사용한 2단계 번역으로 자연스러운 한국어를 생성합니다.

```
프랑스어 원문
    ↓ DeepL (FR → EN)
영어 번역
    ↓ DeepL (EN → KO)
한국어 번역
```

## 지원 파일 형식

| 유형 | 형식 |
|------|------|
| 문서 | PDF, DOCX, DOC, TXT |
| 이미지 (OCR) | JPG, PNG, HEIC 등 |

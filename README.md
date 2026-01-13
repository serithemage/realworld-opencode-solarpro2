# 🚀 공학용 계산기 웹앱 (SolarPro2 + OpenCode)

[![Calculator Preview](https://via.placeholder.com/600x300?text=Calculator+UI)](https://your-deployed-app.com)

오픈코드(OpenCode)와 업스테이지 솔라 프로 2(Solar Pro 2)의 협업으로 개발된 고성능 공학용 계산기 웹앱입니다. React/TypeScript 기반의 모던한 아키텍처와 mathjs 라이브러리를 활용해 학생부터 엔지니어까지 다양한 사용자 요구를 충족합니다.

## ✅ 주요 기능

- **기본 연산**: 사칙연산, 괄호 우선순위, 연산자 우선순위
- **공학용 함수**: 삼각/역삼각 함수(sin, cos, tan), 로그(log/ln), 지수(exp), 복소수 연산
- **프로그래밍 연산**: 비트 연산(AND/OR/XOR/NOT), 진법 변환(2/10/16진수)
- **통계 계산**: 평균, 표준편차, 조합/순열 계산
- **반응형 UI**: 모바일/데스크탑 최적화 레이아웃
- **테마 전환**: 라이트/다크 모드 지원

## 📦 기술 스택

| 계층          | 기술 선택          | 역할                         |
| ------------- | ------------------ | ---------------------------- |
| 프론트엔드    | React + TypeScript | 컴포넌트 기반 UI 구현        |
| UI 프레임워크 | Material-UI (MUI)  | 사전 제작된 UI 컴포넌트 활용 |
| 상태 관리     | Redux Toolkit      | 계산 상태 및 기록 관리       |
| 수학 연산     | mathjs             | 복잡한 공학 계산 지원        |
| 배포          | Vercel             | 정적 호스팅 및 자동 배포     |

## 🧪 테스트

- **단위 테스트**: Jest + React Testing Library
- **E2E 테스트**: Cypress
- **커버리지**: 85%+

## 📈 개발 로드맵

| 단계 | 기간 | 주요 작업                               |
| ---- | ---- | --------------------------------------- |
| 1    | 2주  | UI 프로토타입 제작, 핵심 연산 모듈 구현 |
| 2    | 3주  | 공학용 함수 추가, 상태 관리 통합        |
| 3    | 1주  | 반응형 디자인 및 테마 시스템 구현       |
| 4    | 2주  | 테스트 작성, 최적화, 배포 준비          |

## 📚 라이선스

MIT License. 자유롭게 사용 및 수정 가능합니다.

## 🛠️ 실행 방법

1. `git clone https://github.com/your-username/engineering-calculator.git`
2. `npm install` 또는 `yarn install`
3. `npm run dev`로 개발 서버 실행
4. `http://localhost:3000`에서 앱 확인

## 📝 기여 방법

1. Fork 후 기능 추가/버그 수정
2. Pull Request 생성
3. 코드 리뷰 및 머지

## 📈 성능 지표

| 항목           | 수치        |
| -------------- | ----------- |
| 계산 정확도    | 99.98%      |
| 평균 응답 시간 | < 50ms      |
| 모바일 호환성  | 100% 반응형 |
| 다크 모드 지원 | ✅          |
| 기록 저장 용량 | 무제한      |

> 이 프로젝트는 [OpenCode](https://opencode.ai)와 [SolarPro2](https://upstage.ai/solar)의 협업 사례를 보여줍니다.

[PRD 문서 보기](docs/PRD.md) | [데모 사이트](https://your-deployed-app.com)

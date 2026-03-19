# Slack Clone Frontend

## Tech Stack
- React 18 + TypeScript (strict mode)
- Vite for bundling
- Tailwind CSS for styling
- React Router for routing
- Zustand for state management

## Directory Structure
src/
  components/    # 재사용 가능한 UI 컴포넌트
    layout/      # Sidebar, Header 등 레이아웃
    chat/        # 메시지 관련 컴포넌트
    channel/     # 채널 관련 컴포넌트
    common/      # Button, Input, Avatar 등 공통
  pages/         # 라우트 단위 페이지
  stores/        # Zustand 스토어
  types/         # TypeScript 타입 정의
  hooks/         # 커스텀 훅
  mocks/         # 목 데이터 (백엔드 없이 프론트만 구현)

## Conventions
- 컴포넌트 파일명: PascalCase (MessageItem.tsx)
- 한 파일에 한 컴포넌트
- Props는 interface로 정의, ComponentNameProps 네이밍
- 목 데이터로 UI 동작 확인 가능하게 구현
- CSS: Tailwind utility class 사용, inline style 금지
- 상태관리: 전역은 Zustand, 로컬은 useState
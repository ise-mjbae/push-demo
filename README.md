# Push Demo - 푸시 알림 관리 시스템

회사 조직도 기반 푸시 알림 관리 시스템입니다. **알림 그룹**을 생성하여 여러 조직을 포함한 그룹별로 알림을 발송하고 관리할 수 있는 웹 애플리케이션입니다.

## 핵심 개념

- **조직(Organization)**: 회사의 고정된 조직도 구조 (개발팀, 마케팅팀 등)
- **알림 그룹(Notification Group)**: 알림 발송을 위한 논리적 그룹 (여러 조직을 포함 가능)

## 주요 기능

### 📋 알림 그룹 관리
- 여러 조직을 포함할 수 있는 알림 그룹 생성 및 관리
- 조직 단위로 알림 그룹 구성
- 알림 그룹별 발송 대상 관리

### 🏢 조직도 관리
- 회사 조직도 조회 및 탐색
- 계층적 조직 구조 지원
- 조직별 구성원 정보 관리

### 📢 알림 관리
- 새 알림 작성 및 발송
- 알림 발송 내역 조회
- 발송 상태 관리 (임시저장, 예약됨, 발송완료, 발송실패)
- 알림 상세 정보 확인
- 발송 예약 기능

### 🎯 발송 관리
- 알림 그룹별 대상 발송
- 발송 성공/실패 통계
- 발송 내역 필터 및 검색 기능

## 기술 스택

- **Frontend**: React 19.1.1, TypeScript 4.9.5
- **Routing**: React Router DOM 7.7.1
- **Styling**: CSS3
- **Build Tool**: Create React App 5.0.1
- **Testing**: Jest, React Testing Library

## 프로젝트 구조

```
src/
├── components/           # 공통 컴포넌트
│   ├── Navbar.tsx       # 상단 네비게이션
│   └── Navbar.css
├── pages/               # 페이지 컴포넌트
│   ├── GroupList.tsx    # 알림 그룹 목록 페이지
│   ├── GroupCreate.tsx  # 알림 그룹 생성 페이지
│   ├── OrganizationList.tsx    # 조직도 페이지
│   ├── NotificationList.tsx    # 알림 목록 페이지
│   ├── NotificationCreate.tsx  # 알림 작성 페이지
│   ├── NotificationDetail.tsx  # 알림 상세 페이지
│   └── *.css           # 각 페이지별 스타일
├── data/
│   └── orgData.js      # 조직도 샘플 데이터
├── App.tsx             # 메인 앱 컴포넌트
└── index.tsx           # 앱 진입점
```

## 설치 및 실행

### 필수 요구사항
- Node.js 16 이상
- npm 또는 yarn

### 설치
```bash
npm install
```

### 개발 서버 실행
```bash
npm start
```
브라우저에서 [http://localhost:3000](http://localhost:3000)로 접속하여 확인할 수 있습니다.

### 빌드
```bash
npm run build
```
프로덕션용 빌드 파일이 `build` 폴더에 생성됩니다.

### 테스트
```bash
npm test
```
Jest 테스트 러너를 실행합니다.

## 주요 라우트

- `/` - 알림 그룹 관리 페이지로 리다이렉트
- `/groups` - 알림 그룹 목록 페이지
- `/groups/create` - 새 알림 그룹 생성 페이지
- `/organizations` - 조직도 페이지
- `/notifications` - 알림 목록 페이지
- `/notifications/create` - 새 알림 작성 페이지
- `/notifications/:id` - 알림 상세 페이지

## 샘플 데이터

프로젝트에는 데모용 조직도 데이터가 포함되어 있습니다:
- 회사: ㈜푸시데모
- 부서: 개발팀, 마케팅팀, 영업팀
- 하위팀: 프론트엔드팀, 백엔드팀, 디지털마케팅팀, 영업1팀
- 총 8명의 직원 데이터

## 기여하기

1. 이 저장소를 Fork 합니다
2. 새로운 기능 브랜치를 생성합니다 (`git checkout -b feature/AmazingFeature`)
3. 변경사항을 커밋합니다 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 Push 합니다 (`git push origin feature/AmazingFeature`)
5. Pull Request를 생성합니다

## 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다.

export interface NotificationGroup {
  id: string;
  name: string;
  description: string;
  organizations: string[];
  totalMembers: number;
  createdAt: string;
  lastUsed?: string;
}

// 샘플 알림 그룹 데이터
export const sampleNotificationGroups: NotificationGroup[] = [
  {
    id: '1',
    name: '전체 직원',
    description: '회사 전체 직원을 대상으로 하는 그룹',
    organizations: ['개발팀', '마케팅팀', '영업팀'],
    totalMembers: 8,
    createdAt: '2024-01-10T09:00:00Z',
    lastUsed: '2024-01-15T11:00:00Z'
  },
  {
    id: '2', 
    name: '개발 관련 팀',
    description: '개발 업무 관련 공지사항을 위한 그룹',
    organizations: ['개발팀'],
    totalMembers: 4,
    createdAt: '2024-01-12T14:30:00Z',
    lastUsed: '2024-01-14T16:30:00Z'
  },
  {
    id: '3',
    name: '영업&마케팅',
    description: '영업 및 마케팅 협업을 위한 그룹',
    organizations: ['마케팅팀', '영업팀'],
    totalMembers: 4,
    createdAt: '2024-01-13T10:15:00Z'
  },
  {
    id: '4',
    name: 'IT 부서',
    description: 'IT 관련 모든 부서를 포함하는 그룹',
    organizations: ['개발팀', '보안팀', 'QA팀'],
    totalMembers: 12,
    createdAt: '2024-01-11T11:00:00Z'
  },
  {
    id: '5',
    name: '경영진',
    description: '임원진 및 팀장급 이상 대상 그룹',
    organizations: ['경영진', '팀장급'],
    totalMembers: 6,
    createdAt: '2024-01-09T09:30:00Z',
    lastUsed: '2024-01-16T10:15:00Z'
  },
  {
    id: '6',
    name: '신규 입사자',
    description: '올해 신규 입사자 대상 온보딩 그룹',
    organizations: ['전 부서 신입'],
    totalMembers: 3,
    createdAt: '2024-01-08T14:00:00Z'
  },
  {
    id: '7',
    name: '프로젝트 A팀',
    description: '프로젝트 A 관련 인원 그룹',
    organizations: ['개발팀', '기획팀', '디자인팀'],
    totalMembers: 7,
    createdAt: '2024-01-07T16:45:00Z',
    lastUsed: '2024-01-15T14:20:00Z'
  }
];
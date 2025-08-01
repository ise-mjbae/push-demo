// 간단한 조직도 샘플 데이터
export const orgData = {
  id: 'root',
  name: '㈜푸시데모',
  level: 0,
  children: [
    {
      id: 'dev',
      name: '개발팀',
      level: 1,
      children: [
        {
          id: 'frontend',
          name: '프론트엔드팀',
          level: 2,
          members: [
            { id: 'emp001', name: '김프론트', position: '팀장', email: 'frontend@pushdemo.com' },
            { id: 'emp002', name: '이리액트', position: '개발자', email: 'react@pushdemo.com' }
          ]
        },
        {
          id: 'backend',
          name: '백엔드팀',
          level: 2,
          members: [
            { id: 'emp003', name: '박백엔드', position: '팀장', email: 'backend@pushdemo.com' },
            { id: 'emp004', name: '최서버', position: '개발자', email: 'server@pushdemo.com' }
          ]
        }
      ]
    },
    {
      id: 'marketing',
      name: '마케팅팀',
      level: 1,
      children: [
        {
          id: 'digital',
          name: '디지털마케팅팀',
          level: 2,
          members: [
            { id: 'emp005', name: '정마케팅', position: '팀장', email: 'marketing@pushdemo.com' },
            { id: 'emp006', name: '김광고', position: '담당자', email: 'ad@pushdemo.com' }
          ]
        }
      ]
    },
    {
      id: 'sales',
      name: '영업팀',
      level: 1,
      children: [
        {
          id: 'sales_team',
          name: '영업1팀',
          level: 2,
          members: [
            { id: 'emp007', name: '한영업', position: '팀장', email: 'sales@pushdemo.com' },
            { id: 'emp008', name: '송세일즈', position: '담당자', email: 'sales2@pushdemo.com' }
          ]
        }
      ]
    }
  ]
};

// 조직도에서 모든 멤버 추출하는 헬퍼 함수
function getAllMembersFromOrg(org) {
  let members = [];
  
  if (org.members) {
    members = [...org.members];
  }
  
  if (org.children) {
    org.children.forEach(child => {
      members = [...members, ...getAllMembersFromOrg(child)];
    });
  }
  
  return members;
}

// 전체 직원 목록
export const allEmployees = getAllMembersFromOrg(orgData);

// 조직 통계 정보
export const orgStats = {
  totalEmployees: allEmployees.length,
  totalDepartments: 6,
  maxDepth: 3
};
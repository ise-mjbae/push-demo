import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orgData } from '../data/orgData';
import './GroupCreate.css';

interface Organization {
  id: string;
  name: string;
  level: number;
  memberCount: number;
  children?: Organization[];
  members?: Array<{
    id: string;
    name: string;
    position: string;
    email: string;
  }>;
}

// 조직도에서 모든 조직을 평면화하는 함수
const flattenOrganizations = (org: any, level: number = 0): Organization[] => {
  const result: Organization[] = [];
  
  if (org.children) {
    org.children.forEach((child: any) => {
      const memberCount = child.members ? child.members.length : 0;
      result.push({
        id: child.id,
        name: child.name,
        level: level,
        memberCount: memberCount,
        members: child.members
      });
      
      if (child.children) {
        result.push(...flattenOrganizations(child, level + 1));
      }
    });
  }
  
  return result;
};

const GroupCreate: React.FC = () => {
  const navigate = useNavigate();
  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [selectedOrganizations, setSelectedOrganizations] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const allOrganizations = flattenOrganizations(orgData);
  
  const filteredOrganizations = allOrganizations.filter((org: Organization) =>
    org.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleOrganization = (orgId: string) => {
    setSelectedOrganizations(prev =>
      prev.includes(orgId)
        ? prev.filter(id => id !== orgId)
        : [...prev, orgId]
    );
  };

  const getTotalMembers = () => {
    return selectedOrganizations.reduce((total, orgId) => {
      const org = allOrganizations.find(o => o.id === orgId);
      return total + (org ? org.memberCount : 0);
    }, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!groupName.trim()) {
      alert('알림 그룹명을 입력해주세요.');
      return;
    }

    if (selectedOrganizations.length === 0) {
      alert('최소 1개의 조직을 선택해주세요.');
      return;
    }

    const selectedOrgNames = selectedOrganizations.map(orgId => {
      const org = allOrganizations.find(o => o.id === orgId);
      return org ? org.name : orgId;
    });

    // TODO: 실제 API 호출로 알림 그룹 생성
    console.log('새 알림 그룹 생성:', {
      name: groupName,
      description: groupDescription,
      organizations: selectedOrgNames,
      totalMembers: getTotalMembers()
    });

    alert('알림 그룹이 성공적으로 생성되었습니다.');
    navigate('/groups');
  };

  const handleCancel = () => {
    navigate('/groups');
  };

  return (
    <div className="group-create-page">
      <div className="page-header">
        <h1>새 알림 그룹 만들기</h1>
      </div>

      <form onSubmit={handleSubmit} className="group-form">
        <div className="form-section">
          <h2>알림 그룹 정보</h2>
          
          <div className="form-group">
            <label htmlFor="groupName">알림 그룹명 *</label>
            <input
              type="text"
              id="groupName"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="알림 그룹명을 입력하세요"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="groupDescription">그룹 설명</label>
            <textarea
              id="groupDescription"
              value={groupDescription}
              onChange={(e) => setGroupDescription(e.target.value)}
              placeholder="알림 그룹에 대한 설명을 입력하세요 (선택사항)"
              rows={3}
            />
          </div>
        </div>

        <div className="form-section">
          <h2>포함할 조직 선택</h2>
          
          <div className="search-box">
            <input
              type="text"
              placeholder="조직명으로 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="selected-count">
            선택된 조직: {selectedOrganizations.length}개 | 총 구성원: {getTotalMembers()}명
          </div>

          <div className="organization-list">
            {filteredOrganizations.map((org: Organization) => (
              <div 
                key={org.id} 
                className={`organization-item ${selectedOrganizations.includes(org.id) ? 'selected' : ''}`}
                style={{ marginLeft: `${org.level * 20}px` }}
              >
                <input
                  type="checkbox"
                  id={`org-${org.id}`}
                  checked={selectedOrganizations.includes(org.id)}
                  onChange={() => toggleOrganization(org.id)}
                />
                <label htmlFor={`org-${org.id}`} className="organization-info">
                  <div className="organization-name">{org.name}</div>
                  <div className="organization-details">
                    구성원 {org.memberCount}명
                  </div>
                </label>
              </div>
            ))}
          </div>

          {filteredOrganizations.length === 0 && (
            <div className="no-results">
              검색 결과가 없습니다.
            </div>
          )}
        </div>

        <div className="form-actions">
          <button type="button" onClick={handleCancel} className="btn btn-secondary">
            취소
          </button>
          <button type="submit" className="btn btn-primary">
            알림 그룹 생성
          </button>
        </div>
      </form>

    </div>
  );
};

export default GroupCreate;
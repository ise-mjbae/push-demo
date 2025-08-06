import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { orgData, allEmployees } from '../data/orgData';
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

interface Employee {
  id: string;
  name: string;
  position: string;
  email: string;
}

interface GroupTarget {
  id: string;
  name: string;
  type: 'organization' | 'user';
  memberCount?: number;
  position?: string;
  email?: string;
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
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [selectedTargets, setSelectedTargets] = useState<GroupTarget[]>([]);
  const [activeTab, setActiveTab] = useState<'organization' | 'user' | 'excel'>('organization');
  
  // 조직 검색 관련 상태
  const [orgSearchTerm, setOrgSearchTerm] = useState('');
  
  // 사용자 검색 관련 상태
  const [userSearchTerm, setUserSearchTerm] = useState('');
  
  const allOrganizations = flattenOrganizations(orgData);
  
  const filteredOrganizations = allOrganizations.filter((org: Organization) =>
    org.name.toLowerCase().includes(orgSearchTerm.toLowerCase())
  );

  const filteredUsers = allEmployees.filter((user: Employee) =>
    user.name.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
    user.position.toLowerCase().includes(userSearchTerm.toLowerCase())
  );

  const addOrganization = (org: Organization) => {
    const isAlreadyAdded = selectedTargets.some(target => target.id === org.id && target.type === 'organization');
    if (!isAlreadyAdded) {
      const newTarget: GroupTarget = {
        id: org.id,
        name: org.name,
        type: 'organization',
        memberCount: org.memberCount
      };
      setSelectedTargets(prev => [...prev, newTarget]);
    }
  };

  const addUser = (user: Employee) => {
    const isAlreadyAdded = selectedTargets.some(target => target.id === user.id && target.type === 'user');
    if (!isAlreadyAdded) {
      const newTarget: GroupTarget = {
        id: user.id,
        name: user.name,
        type: 'user',
        position: user.position,
        email: user.email
      };
      setSelectedTargets(prev => [...prev, newTarget]);
    }
  };

  const removeTarget = (targetId: string, type: 'organization' | 'user') => {
    setSelectedTargets(prev => prev.filter(target => !(target.id === targetId && target.type === type)));
  };

  const handleExcelUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // 실제로는 파일을 파싱해야 하지만, 여기서는 시뮬레이션
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          // 간단한 CSV 파싱 (실제로는 xlsx 라이브러리 사용 권장)
          const text = e.target?.result as string;
          const lines = text.split('\n');
          const newUsers: GroupTarget[] = [];
          
          // 첫 번째 줄은 헤더로 가정하고 스킵
          for (let i = 1; i < lines.length; i++) {
            const [name, email, position] = lines[i].split(',').map(s => s.trim());
            if (name && email) {
              const userId = `excel-${Date.now()}-${i}`;
              const isAlreadyAdded = selectedTargets.some(target => target.email === email);
              if (!isAlreadyAdded) {
                newUsers.push({
                  id: userId,
                  name,
                  email,
                  position: position || '직원',
                  type: 'user'
                });
              }
            }
          }
          
          setSelectedTargets(prev => [...prev, ...newUsers]);
          alert(`${newUsers.length}명의 사용자가 추가되었습니다.`);
        } catch (error) {
          alert('파일 형식이 올바르지 않습니다. CSV 형식(이름,이메일,직책)으로 업로드해주세요.');
        }
      };
      reader.readAsText(file);
    }
  };

  const getTotalMembers = () => {
    return selectedTargets.reduce((total, target) => {
      if (target.type === 'organization') {
        return total + (target.memberCount || 0);
      } else {
        return total + 1;
      }
    }, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!groupName.trim()) {
      alert('알림 그룹명을 입력해주세요.');
      return;
    }

    if (selectedTargets.length === 0) {
      alert('최소 1개의 조직 또는 사용자를 선택해주세요.');
      return;
    }

    // TODO: 실제 API 호출로 알림 그룹 생성
    console.log('새 알림 그룹 생성:', {
      name: groupName,
      description: groupDescription,
      targets: selectedTargets,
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
          <h2>대상 선택</h2>
          
          {/* 탭 메뉴 */}
          <div className="tab-menu">
            <button
              type="button"
              className={`tab-button ${activeTab === 'organization' ? 'active' : ''}`}
              onClick={() => setActiveTab('organization')}
            >
              📋 부서/조직
            </button>
            <button
              type="button"
              className={`tab-button ${activeTab === 'user' ? 'active' : ''}`}
              onClick={() => setActiveTab('user')}
            >
              👤 사용자 검색
            </button>
            <button
              type="button"
              className={`tab-button ${activeTab === 'excel' ? 'active' : ''}`}
              onClick={() => setActiveTab('excel')}
            >
              📄 엑셀 업로드
            </button>
          </div>

          {/* 조직 검색 탭 */}
          {activeTab === 'organization' && (
            <div className="tab-content">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="조직명으로 검색..."
                  value={orgSearchTerm}
                  onChange={(e) => setOrgSearchTerm(e.target.value)}
                />
              </div>
              <div className="organization-list">
                {filteredOrganizations.map((org: Organization) => (
                  <div 
                    key={org.id} 
                    className="organization-item"
                    style={{ marginLeft: `${org.level * 20}px` }}
                  >
                    <div className="organization-info">
                      <div className="organization-name">{org.name}</div>
                      <div className="organization-details">구성원 {org.memberCount}명</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => addOrganization(org)}
                    >
                      추가
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 사용자 검색 탭 */}
          {activeTab === 'user' && (
            <div className="tab-content">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="이름, 이메일, 직책으로 검색..."
                  value={userSearchTerm}
                  onChange={(e) => setUserSearchTerm(e.target.value)}
                />
              </div>
              <div className="user-list">
                {filteredUsers.map((user: Employee) => (
                  <div key={user.id} className="user-item">
                    <div className="user-info">
                      <div className="user-name">{user.name}</div>
                      <div className="user-details">{user.position} | {user.email}</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => addUser(user)}
                    >
                      추가
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 엑셀 업로드 탭 */}
          {activeTab === 'excel' && (
            <div className="tab-content">
              <div className="excel-upload-section">
                <div className="upload-guide">
                  <h4>📋 업로드 가이드</h4>
                  <ul>
                    <li>CSV 파일만 지원됩니다</li>
                    <li>첫 번째 줄은 헤더로 스킵됩니다</li>
                    <li>형식: 이름, 이메일, 직책</li>
                    <li>예시: 홍길동, hong@company.com, 팀장</li>
                  </ul>
                </div>
                <div className="upload-area">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv"
                    onChange={handleExcelUpload}
                    style={{ display: 'none' }}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-primary upload-btn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    📂 CSV 파일 선택
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 선택된 대상 목록 */}
        <div className="form-section">
          <h2>선택된 대상 ({selectedTargets.length}개 | 총 {getTotalMembers()}명)</h2>
          
          {selectedTargets.length === 0 ? (
            <div className="no-targets">
              선택된 대상이 없습니다.
            </div>
          ) : (
            <div className="selected-targets">
              {selectedTargets.map((target, index) => (
                <div key={`${target.type}-${target.id}-${index}`} className="target-item">
                  <div className="target-info">
                    <div className="target-header">
                      <span className={`target-type ${target.type}`}>
                        {target.type === 'organization' ? '📋' : '👤'}
                      </span>
                      <span className="target-name">{target.name}</span>
                    </div>
                    <div className="target-details">
                      {target.type === 'organization' 
                        ? `구성원 ${target.memberCount}명`
                        : `${target.position} | ${target.email}`
                      }
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => removeTarget(target.id, target.type)}
                  >
                    삭제
                  </button>
                </div>
              ))}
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
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { NotificationGroup, sampleNotificationGroups } from '../data/notificationGroupData';
import './GroupList.css';

const GroupList: React.FC = () => {
  const [notificationGroups] = useState<NotificationGroup[]>(sampleNotificationGroups);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleSelected = (groupId: string) => {
    setSelectedGroups(prev => 
      prev.includes(groupId)
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredGroups = notificationGroups.filter(group =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    group.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    group.organizations.some(org => org.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="group-list-page">
      <div className="page-header">
        <h1>알림 그룹 관리</h1>
        <div className="header-actions">
          <Link to="/groups/create" className="btn btn-primary">
            새 알림 그룹 만들기
          </Link>
        </div>
      </div>

      <div className="search-section">
        <input
          type="text"
          placeholder="그룹명, 설명, 포함된 조직으로 검색..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="groups-grid">
        {filteredGroups.length === 0 ? (
          <div className="no-groups">
            {searchTerm ? '검색 결과가 없습니다.' : '생성된 알림 그룹이 없습니다.'}
          </div>
        ) : (
          filteredGroups.map(group => (
            <div key={group.id} className="group-card">
              <div className="group-card-header">
                <input
                  type="checkbox"
                  checked={selectedGroups.includes(group.id)}
                  onChange={() => toggleSelected(group.id)}
                  className="group-checkbox"
                />
                <h3 className="group-name">{group.name}</h3>
              </div>
              
              <div className="group-description">
                {group.description}
              </div>
              
              <div className="group-organizations">
                <strong>포함된 조직:</strong>
                <div className="org-tags">
                  {group.organizations.map(org => (
                    <span key={org} className="org-tag">{org}</span>
                  ))}
                </div>
              </div>
              
              <div className="group-stats">
                <span>총 {group.totalMembers}명</span>
                <span>생성: {formatDate(group.createdAt)}</span>
                {group.lastUsed && (
                  <span>최근 사용: {formatDate(group.lastUsed)}</span>
                )}
              </div>
              
              <div className="group-actions">
                <button className="btn btn-sm btn-secondary">편집</button>
                <Link 
                  to={`/notifications/create?group=${group.id}`}
                  className="btn btn-sm btn-primary"
                >
                  알림 발송
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedGroups.length > 0 && (
        <div className="selected-groups-info">
          <h3>선택된 그룹: {selectedGroups.length}개</h3>
          <div className="action-buttons">
            <button className="btn btn-danger">
              선택된 그룹 삭제
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupList;
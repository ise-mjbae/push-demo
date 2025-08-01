import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { orgData } from '../data/orgData';
import './OrganizationList.css';

interface OrgNode {
  id: string;
  name: string;
  level: number;
  children?: OrgNode[];
  members?: Array<{
    id: string;
    name: string;
    position: string;
    email: string;
  }>;
}

const OrganizationList: React.FC = () => {
  const [expandedOrgs, setExpandedOrgs] = useState<string[]>(['root']);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleExpanded = (orgId: string) => {
    setExpandedOrgs(prev => 
      prev.includes(orgId) 
        ? prev.filter(id => id !== orgId)
        : [...prev, orgId]
    );
  };

  // 검색 기능을 위한 재귀적 필터링
  const filterOrganization = (org: OrgNode, term: string): boolean => {
    if (!term) return true;
    
    const lowerTerm = term.toLowerCase();
    
    // 조직명이 매치되는지 확인
    if (org.name.toLowerCase().includes(lowerTerm)) return true;
    
    // 구성원 이름/이메일/직책이 매치되는지 확인
    if (org.members?.some(member => 
      member.name.toLowerCase().includes(lowerTerm) ||
      member.email.toLowerCase().includes(lowerTerm) ||
      member.position.toLowerCase().includes(lowerTerm)
    )) return true;
    
    // 하위 조직에서 매치되는지 확인
    if (org.children?.some(child => filterOrganization(child, term))) return true;
    
    return false;
  };

  const renderOrganization = (org: OrgNode) => {
    if (!filterOrganization(org, searchTerm)) return null;
    
    const isExpanded = expandedOrgs.includes(org.id);
    const hasChildren = org.children && org.children.length > 0;
    const memberCount = org.members ? org.members.length : 0;
    const totalChildMembers = hasChildren ? 
      org.children!.reduce((total, child) => {
        const childMemberCount = child.members ? child.members.length : 0;
        const grandChildMembers = child.children ? 
          child.children.reduce((gTotal, gChild) => 
            gTotal + (gChild.members ? gChild.members.length : 0), 0) : 0;
        return total + childMemberCount + grandChildMembers;
      }, 0) : 0;

    return (
      <div key={org.id} className="org-item">
        <div 
          className="org-header" 
          style={{ marginLeft: `${org.level * 20}px` }}
        >
          {hasChildren && (
            <button 
              className="expand-btn"
              onClick={() => toggleExpanded(org.id)}
            >
              {isExpanded ? '▼' : '▶'}
            </button>
          )}
          <div className="org-info">
            <span className="org-name">{org.name}</span>
            <span className="org-stats">
              {memberCount > 0 && `직속: ${memberCount}명`}
              {totalChildMembers > 0 && ` | 전체: ${memberCount + totalChildMembers}명`}
            </span>
          </div>
        </div>
        
        {org.members && org.members.length > 0 && (
          <div className="member-list" style={{ marginLeft: `${(org.level + 1) * 20}px` }}>
            {org.members.map(member => (
              <div key={member.id} className="member-item">
                <span className="member-name">{member.name}</span>
                <span className="member-position">{member.position}</span>
                <span className="member-email">{member.email}</span>
              </div>
            ))}
          </div>
        )}
        
        {isExpanded && hasChildren && (
          <div className="org-children">
            {org.children!.map(child => renderOrganization(child))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="organization-list-page">
      <div className="page-header">
        <h1>조직도</h1>
        <div className="header-actions">
          <Link to="/groups" className="btn btn-secondary">
            알림 그룹 관리
          </Link>
          <Link to="/groups/create" className="btn btn-primary">
            새 알림 그룹 만들기
          </Link>
        </div>
      </div>

      <div className="search-section">
        <input
          type="text"
          placeholder="조직명, 직원명, 이메일, 직책으로 검색..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="organization-tree">
        {renderOrganization(orgData as OrgNode)}
      </div>

      <div className="org-summary">
        <h3>조직 통계</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">총 부서</span>
            <span className="stat-value">3개</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">총 팀</span>
            <span className="stat-value">4개</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">총 직원</span>
            <span className="stat-value">8명</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationList;
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './NotificationList.css';

interface Notification {
  id: string;
  title: string;
  content: string;
  targetGroups: string[];
  status: 'draft' | 'scheduled' | 'sent' | 'failed';
  createdAt: string;
  scheduledAt?: string;
  sentAt?: string;
  totalRecipients: number;
  successCount: number;
  failureCount: number;
}

// 샘플 데이터
const sampleNotifications: Notification[] = [
  {
    id: '1',
    title: '전체 공지사항',
    content: '회사 전체 회의가 내일 오후 2시에 있습니다.',
    targetGroups: ['전체'],
    status: 'sent',
    createdAt: '2024-01-15T10:30:00Z',
    sentAt: '2024-01-15T11:00:00Z',
    totalRecipients: 8,
    successCount: 8,
    failureCount: 0
  },
  {
    id: '2',
    title: '개발팀 긴급 공지',
    content: '서버 점검으로 인한 배포 일정 변경 안내',
    targetGroups: ['개발팀'],
    status: 'sent',
    createdAt: '2024-01-14T16:20:00Z',
    sentAt: '2024-01-14T16:30:00Z',
    totalRecipients: 4,
    successCount: 3,
    failureCount: 1
  },
  {
    id: '3',
    title: '마케팅팀 회의 안내',
    content: '이번 주 마케팅 전략 회의 일정 안내드립니다.',
    targetGroups: ['마케팅팀'],
    status: 'scheduled',
    createdAt: '2024-01-16T09:00:00Z',
    scheduledAt: '2024-01-17T09:00:00Z',
    totalRecipients: 2,
    successCount: 0,
    failureCount: 0
  },
  {
    id: '4',
    title: '임시저장 메시지',
    content: '나중에 발송할 메시지입니다.',
    targetGroups: ['영업팀'],
    status: 'draft',
    createdAt: '2024-01-16T14:00:00Z',
    totalRecipients: 2,
    successCount: 0,
    failureCount: 0
  }
];

const NotificationList: React.FC = () => {
  const [notifications] = useState<Notification[]>(sampleNotifications);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusText = (status: string) => {
    switch (status) {
      case 'draft': return '임시저장';
      case 'scheduled': return '예약됨';
      case 'sent': return '발송완료';
      case 'failed': return '발송실패';
      default: return status;
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'draft': return 'status-draft';
      case 'scheduled': return 'status-scheduled';
      case 'sent': return 'status-sent';
      case 'failed': return 'status-failed';
      default: return '';
    }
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

  const filteredNotifications = notifications.filter(notification => {
    const matchesStatus = filterStatus === 'all' || notification.status === filterStatus;
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="notification-list-page">
      <div className="page-header">
        <h1>발송 관리</h1>
        <Link to="/notifications/create" className="btn btn-primary">
          새 알림 작성
        </Link>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label>상태 필터:</label>
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">전체</option>
            <option value="draft">임시저장</option>
            <option value="scheduled">예약됨</option>
            <option value="sent">발송완료</option>
            <option value="failed">발송실패</option>
          </select>
        </div>

        <div className="search-group">
          <input
            type="text"
            placeholder="제목, 내용으로 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="notification-list">
        {filteredNotifications.length === 0 ? (
          <div className="no-notifications">
            알림이 없습니다.
          </div>
        ) : (
          filteredNotifications.map(notification => (
            <Link 
              key={notification.id} 
              to={`/notifications/${notification.id}`}
              className="notification-item"
            >
              <div className="notification-header">
                <h3>{notification.title}</h3>
                <span className={`status ${getStatusClass(notification.status)}`}>
                  {getStatusText(notification.status)}
                </span>
              </div>
              
              <div className="notification-content">
                {notification.content}
              </div>
              
              <div className="notification-meta">
                <div className="meta-info">
                  <span>대상 그룹: {notification.targetGroups.join(', ')}</span>
                  <span>수신자: {notification.totalRecipients}명</span>
                  {notification.status === 'sent' && (
                    <span>
                      성공: {notification.successCount}명, 
                      실패: {notification.failureCount}명
                    </span>
                  )}
                </div>
                
                <div className="date-info">
                  <div>생성: {formatDate(notification.createdAt)}</div>
                  {notification.scheduledAt && (
                    <div>예약: {formatDate(notification.scheduledAt)}</div>
                  )}
                  {notification.sentAt && (
                    <div>발송: {formatDate(notification.sentAt)}</div>
                  )}
                </div>
              </div>
            </Link>
          ))
        )}
      </div>

    </div>
  );
};

export default NotificationList;
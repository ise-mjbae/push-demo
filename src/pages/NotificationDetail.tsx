import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { sampleNotificationGroups } from '../data/notificationGroupData';
import './NotificationDetail.css';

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
  landingUrl?: string;
  landingType?: string;
  recipients: Array<{
    id: string;
    name: string;
    email: string;
    status: 'pending' | 'sent' | 'failed';
    sentAt?: string;
    errorMessage?: string;
  }>;
}

// 샘플 데이터 (실제로는 전역 상태나 API에서 관리해야 함)
let sampleNotifications: { [key: string]: Notification } = {
  '1': {
    id: '1',
    title: '전체 공지사항',
    content: '회사 전체 회의가 내일 오후 2시에 있습니다. 모든 직원분들의 참석 부탁드립니다.',
    targetGroups: ['전체'],
    status: 'sent',
    createdAt: '2024-01-15T10:30:00Z',
    sentAt: '2024-01-15T11:00:00Z',
    totalRecipients: 8,
    successCount: 8,
    failureCount: 0,
    recipients: [
      { id: 'emp001', name: '김프론트', email: 'frontend@pushdemo.com', status: 'sent', sentAt: '2024-01-15T11:00:15Z' },
      { id: 'emp002', name: '이리액트', email: 'react@pushdemo.com', status: 'sent', sentAt: '2024-01-15T11:00:16Z' },
      { id: 'emp003', name: '박백엔드', email: 'backend@pushdemo.com', status: 'sent', sentAt: '2024-01-15T11:00:17Z' },
      { id: 'emp004', name: '최서버', email: 'server@pushdemo.com', status: 'sent', sentAt: '2024-01-15T11:00:18Z' },
      { id: 'emp005', name: '정마케팅', email: 'marketing@pushdemo.com', status: 'sent', sentAt: '2024-01-15T11:00:19Z' },
      { id: 'emp006', name: '김광고', email: 'ad@pushdemo.com', status: 'sent', sentAt: '2024-01-15T11:00:20Z' },
      { id: 'emp007', name: '한영업', email: 'sales@pushdemo.com', status: 'sent', sentAt: '2024-01-15T11:00:21Z' },
      { id: 'emp008', name: '송세일즈', email: 'sales2@pushdemo.com', status: 'sent', sentAt: '2024-01-15T11:00:22Z' }
    ]
  },
  '2': {
    id: '2',
    title: '개발팀 긴급 공지',
    content: '서버 점검으로 인한 배포 일정 변경 안내드립니다. 기존 목요일 → 금요일로 변경됩니다.',
    targetGroups: ['개발팀'],
    status: 'sent',
    createdAt: '2024-01-14T16:20:00Z',
    sentAt: '2024-01-14T16:30:00Z',
    totalRecipients: 4,
    successCount: 3,
    failureCount: 1,
    recipients: [
      { id: 'emp001', name: '김프론트', email: 'frontend@pushdemo.com', status: 'sent', sentAt: '2024-01-14T16:30:10Z' },
      { id: 'emp002', name: '이리액트', email: 'react@pushdemo.com', status: 'failed', errorMessage: '이메일 주소가 유효하지 않습니다.' },
      { id: 'emp003', name: '박백엔드', email: 'backend@pushdemo.com', status: 'sent', sentAt: '2024-01-14T16:30:12Z' },
      { id: 'emp004', name: '최서버', email: 'server@pushdemo.com', status: 'sent', sentAt: '2024-01-14T16:30:13Z' }
    ]
  },
  '3': {
    id: '3',
    title: '마케팅팀 회의 안내',
    content: '이번 주 마케팅 전략 회의 일정 안내드립니다. 새로운 캠페인 기획에 대해 논의할 예정입니다.',
    targetGroups: ['마케팅팀'],
    status: 'scheduled',
    createdAt: '2024-01-16T09:00:00Z',
    scheduledAt: '2024-01-17T09:00:00Z',
    totalRecipients: 2,
    successCount: 0,
    failureCount: 0,
    recipients: [
      { id: 'emp005', name: '정마케팅', email: 'marketing@pushdemo.com', status: 'pending' },
      { id: 'emp006', name: '김광고', email: 'ad@pushdemo.com', status: 'pending' }
    ]
  },
  '4': {
    id: '4',
    title: '임시저장 메시지',
    content: '나중에 발송할 메시지입니다. 영업팀 대상으로 분기 실적 관련 안내를 준비 중입니다.',
    targetGroups: ['영업팀'],
    status: 'draft',
    createdAt: '2024-01-16T14:00:00Z',
    totalRecipients: 2,
    successCount: 0,
    failureCount: 0,
    recipients: [
      { id: 'emp007', name: '한영업', email: 'sales@pushdemo.com', status: 'pending' },
      { id: 'emp008', name: '송세일즈', email: 'sales2@pushdemo.com', status: 'pending' }
    ]
  }
};

const NotificationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isEditing, setIsEditing] = useState(false);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [editForm, setEditForm] = useState<{
    title: string;
    content: string;
    targetGroups: string[];
    scheduledAt: string;
    landingUrl: string;
    landingType: string;
  }>({
    title: '',
    content: '',
    targetGroups: [],
    scheduledAt: '',
    landingUrl: '',
    landingType: ''
  });
  const [groupSearchTerm, setGroupSearchTerm] = useState('');
  const [showGroupDropdown, setShowGroupDropdown] = useState(false);
  
  // 알림 데이터 로드
  React.useEffect(() => {
    if (id) {
      setNotification(sampleNotifications[id] || null);
    }
  }, [id]);

  // 수정 폼 초기화
  React.useEffect(() => {
    if (notification) {
      setEditForm({
        title: notification.title,
        content: notification.content,
        targetGroups: notification.targetGroups,
        scheduledAt: notification.scheduledAt ? 
          new Date(notification.scheduledAt).toISOString().slice(0, 16) : '',
        landingUrl: notification.landingUrl || '',
        landingType: notification.landingType || ''
      });
    }
  }, [notification]);

  if (!notification) {
    return (
      <div className="notification-detail-page">
        <div className="error-message">
          알림을 찾을 수 없습니다.
        </div>
      </div>
    );
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'draft': return '임시저장';
      case 'scheduled': return '예약됨';
      case 'sent': return '발송완료';
      case 'failed': return '발송실패';
      case 'pending': return '대기중';
      default: return status;
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'draft': return 'status-draft';
      case 'scheduled': return 'status-scheduled';
      case 'sent': return 'status-sent';
      case 'failed': return 'status-failed';
      case 'pending': return 'status-pending';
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
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const filteredRecipients = notification.recipients.filter(recipient => {
    return filterStatus === 'all' || recipient.status === filterStatus;
  });

  const handleResend = () => {
    if (window.confirm('이 알림을 다시 발송하시겠습니까?')) {
      // TODO: 실제 재발송 로직
      alert('알림이 다시 발송되었습니다.');
    }
  };

  const handleDelete = () => {
    if (window.confirm('이 알림을 삭제하시겠습니까?')) {
      // TODO: 실제 삭제 로직
      alert('알림이 삭제되었습니다.');
      navigate('/notifications');
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    // 원본 데이터로 되돌리기
    if (notification) {
      setEditForm({
        title: notification.title,
        content: notification.content,
        targetGroups: notification.targetGroups,
        scheduledAt: notification.scheduledAt ? 
          new Date(notification.scheduledAt).toISOString().slice(0, 16) : '',
        landingUrl: notification.landingUrl || '',
        landingType: notification.landingType || ''
      });
    }
  };

  const handleSaveEdit = () => {
    if (!editForm.title.trim()) {
      alert('제목을 입력해주세요.');
      return;
    }

    if (notification && notification.status !== 'sent' && !editForm.content.trim()) {
      alert('내용을 입력해주세요.');
      return;
    }

    if (notification) {
      // 데이터 업데이트
      const updatedNotification = {
        ...notification,
        title: editForm.title,
        content: editForm.content,
        targetGroups: editForm.targetGroups,
        scheduledAt: editForm.scheduledAt ? new Date(editForm.scheduledAt).toISOString() : notification.scheduledAt,
        landingUrl: editForm.landingUrl || undefined,
        landingType: editForm.landingType || undefined
      };

      // 샘플 데이터 업데이트 (실제로는 API 호출)
      sampleNotifications[notification.id] = updatedNotification;
      setNotification(updatedNotification);

      console.log('수정된 데이터:', updatedNotification);
      alert('알림이 수정되었습니다.');
      setIsEditing(false);
    }
  };

  // 알림 그룹 데이터를 가져오기
  const availableNotificationGroups = sampleNotificationGroups.map(group => group.name);
  const landingTypes = ['학습', '퀴즈', '공지', 'FAQ'];

  const addGroup = (group: string) => {
    if (!editForm.targetGroups.includes(group)) {
      setEditForm(prev => ({
        ...prev,
        targetGroups: [...prev.targetGroups, group]
      }));
    }
    setGroupSearchTerm('');
    setShowGroupDropdown(false);
  };

  const removeGroup = (group: string) => {
    setEditForm(prev => ({
      ...prev,
      targetGroups: prev.targetGroups.filter(g => g !== group)
    }));
  };

  const filteredGroups = availableNotificationGroups.filter(group => 
    group.toLowerCase().includes(groupSearchTerm.toLowerCase()) &&
    !editForm.targetGroups.includes(group)
  );

  // 상태별 수정 가능 여부 확인
  const canEditAll = notification.status === 'draft' || notification.status === 'scheduled';
  const canEditTitle = notification.status === 'sent';

  return (
    <div className="notification-detail-page">
      <div className="page-header">
        <button onClick={() => navigate('/notifications')} className="back-btn">
          ← 목록으로
        </button>
        <div className="header-actions">
          {!isEditing && (
            <>
              {(canEditAll || canEditTitle) && (
                <button onClick={handleEdit} className="btn btn-primary">
                  수정
                </button>
              )}
              {notification.status === 'sent' && (
                <button onClick={handleResend} className="btn btn-secondary">
                  다시 발송
                </button>
              )}
              <button onClick={handleDelete} className="btn btn-danger">
                삭제
              </button>
            </>
          )}
          {isEditing && (
            <>
              <button onClick={handleSaveEdit} className="btn btn-success">
                저장
              </button>
              <button onClick={handleCancelEdit} className="btn btn-secondary">
                취소
              </button>
            </>
          )}
        </div>
      </div>

      <div className="notification-info">
        <div className="info-header">
          {isEditing ? (
            <div className="edit-title">
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                className="title-input"
                placeholder="제목을 입력하세요"
              />
            </div>
          ) : (
            <h1>{notification.title}</h1>
          )}
          <span className={`status ${getStatusClass(notification.status)}`}>
            {getStatusText(notification.status)}
          </span>
        </div>

        <div className="info-content">
          <div className="content-section">
            <h3>메시지 내용</h3>
            {isEditing && canEditAll ? (
              <textarea
                value={editForm.content}
                onChange={(e) => setEditForm(prev => ({ ...prev, content: e.target.value }))}
                className="content-textarea"
                placeholder="메시지 내용을 입력하세요"
                rows={5}
              />
            ) : (
              <div className="message-content">
                {notification.content}
              </div>
            )}
          </div>

          <div className="meta-section">
            <div className="meta-row">
              <span className="meta-label">대상 그룹:</span>
              {isEditing && canEditAll ? (
                <div className="target-groups-edit">
                  <div className="selected-groups">
                    {editForm.targetGroups.map(group => (
                      <span key={group} className="group-badge">
                        {group}
                        <button
                          type="button"
                          className="badge-remove"
                          onClick={() => removeGroup(group)}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="group-search-container">
                    <input
                      type="text"
                      value={groupSearchTerm}
                      onChange={(e) => {
                        setGroupSearchTerm(e.target.value);
                        setShowGroupDropdown(true);
                      }}
                      onFocus={() => setShowGroupDropdown(true)}
                      onBlur={() => {
                        // 약간의 지연을 두어 드롭다운 클릭이 가능하도록 함
                        setTimeout(() => setShowGroupDropdown(false), 200);
                      }}
                      placeholder="그룹을 검색하여 추가하세요..."
                      className="group-search-input"
                    />
                    {showGroupDropdown && filteredGroups.length > 0 && (
                      <div className="group-dropdown">
                        {filteredGroups.slice(0, 10).map(group => (
                          <div
                            key={group}
                            className="group-dropdown-item"
                            onClick={() => addGroup(group)}
                          >
                            {group}
                          </div>
                        ))}
                        {filteredGroups.length > 10 && (
                          <div className="group-dropdown-more">
                            +{filteredGroups.length - 10}개 더 있음
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <span>{notification.targetGroups.join(', ')}</span>
              )}
            </div>
            <div className="meta-row">
              <span className="meta-label">총 수신자:</span>
              <span>{notification.totalRecipients}명</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">생성일시:</span>
              <span>{formatDate(notification.createdAt)}</span>
            </div>
            {(notification.scheduledAt || (isEditing && canEditAll)) && (
              <div className="meta-row">
                <span className="meta-label">예약일시:</span>
                {isEditing && canEditAll ? (
                  <input
                    type="datetime-local"
                    value={editForm.scheduledAt}
                    onChange={(e) => setEditForm(prev => ({ ...prev, scheduledAt: e.target.value }))}
                    className="scheduled-input"
                  />
                ) : (
                  <span>{notification.scheduledAt ? formatDate(notification.scheduledAt) : '-'}</span>
                )}
              </div>
            )}
            {notification.sentAt && (
              <div className="meta-row">
                <span className="meta-label">발송일시:</span>
                <span>{formatDate(notification.sentAt)}</span>
              </div>
            )}
            {(notification.landingUrl || (isEditing && canEditAll)) && (
              <div className="meta-row">
                <span className="meta-label">랜딩 URL:</span>
                {isEditing && canEditAll ? (
                  <div className="landing-url-edit">
                    <select
                      value={editForm.landingType}
                      onChange={(e) => setEditForm(prev => ({ ...prev, landingType: e.target.value }))}
                      className="landing-type-select-small"
                    >
                      <option value="">타입 선택</option>
                      {landingTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={editForm.landingUrl}
                      onChange={(e) => setEditForm(prev => ({ ...prev, landingUrl: e.target.value }))}
                      placeholder="URL을 입력하세요..."
                      className="landing-url-input-small"
                    />
                  </div>
                ) : (
                  <span>
                    {notification.landingType && (
                      <span className="landing-type-badge">{notification.landingType}</span>
                    )}
                    {notification.landingUrl || '-'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {notification.status === 'sent' && (
          <div className="stats-section">
            <div className="stat-item success">
              <div className="stat-number">{notification.successCount}</div>
              <div className="stat-label">발송 성공</div>
            </div>
            <div className="stat-item failure">
              <div className="stat-number">{notification.failureCount}</div>
              <div className="stat-label">발송 실패</div>
            </div>
            <div className="stat-item total">
              <div className="stat-number">{notification.totalRecipients}</div>
              <div className="stat-label">전체</div>
            </div>
          </div>
        )}
      </div>

      <div className="recipients-section">
        <div className="section-header">
          <h2>수신자 목록</h2>
          <div className="filter-group">
            <label>상태 필터:</label>
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">전체</option>
              <option value="pending">대기중</option>
              <option value="sent">발송 성공</option>
              <option value="failed">발송 실패</option>
            </select>
          </div>
        </div>

        <div className="recipients-table">
          <div className="table-header">
            <div className="col-name">이름</div>
            <div className="col-email">이메일</div>
            <div className="col-status">상태</div>
            <div className="col-time">발송 시간</div>
            <div className="col-error">오류 메시지</div>
          </div>
          
          <div className="table-body">
            {filteredRecipients.map(recipient => (
              <div key={recipient.id} className="table-row">
                <div className="col-name">{recipient.name}</div>
                <div className="col-email">{recipient.email}</div>
                <div className="col-status">
                  <span className={`status ${getStatusClass(recipient.status)}`}>
                    {getStatusText(recipient.status)}
                  </span>
                </div>
                <div className="col-time">
                  {recipient.sentAt ? formatDate(recipient.sentAt) : '-'}
                </div>
                <div className="col-error">
                  {recipient.errorMessage || '-'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {filteredRecipients.length === 0 && (
          <div className="no-recipients">
            해당 조건의 수신자가 없습니다.
          </div>
        )}
      </div>

    </div>
  );
};

export default NotificationDetail;
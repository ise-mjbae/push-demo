import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { sampleNotificationGroups } from '../data/notificationGroupData';
import './NotificationCreate.css';

interface NotificationForm {
  title: string;
  content: string;
  targetGroups: string[];
  scheduledAt?: string;
  landingUrl?: string;
  landingType?: string;
}

const NotificationCreate: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<NotificationForm>({
    title: '',
    content: '',
    targetGroups: [],
    scheduledAt: '',
    landingUrl: '',
    landingType: ''
  });
  const [groupSearchTerm, setGroupSearchTerm] = useState('');
  const [showGroupDropdown, setShowGroupDropdown] = useState(false);

  const availableGroups = sampleNotificationGroups.map(group => group.name);
  const landingTypes = ['학습', '퀴즈', '공지', 'FAQ'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.title.trim() || !form.content.trim() || form.targetGroups.length === 0) {
      alert('제목, 내용, 대상 그룹을 모두 입력해주세요.');
      return;
    }

    const newNotification = {
      id: Date.now().toString(),
      ...form,
      status: form.scheduledAt ? 'scheduled' : 'draft',
      createdAt: new Date().toISOString(),
      totalRecipients: 0,
      successCount: 0,
      failureCount: 0
    };

    console.log('새 알림 생성:', newNotification);
    alert('알림이 생성되었습니다.');
    navigate('/notifications');
  };

  const addGroup = (group: string) => {
    if (!form.targetGroups.includes(group)) {
      setForm(prev => ({
        ...prev,
        targetGroups: [...prev.targetGroups, group]
      }));
    }
    setGroupSearchTerm('');
    setShowGroupDropdown(false);
  };

  const removeGroup = (group: string) => {
    setForm(prev => ({
      ...prev,
      targetGroups: prev.targetGroups.filter(g => g !== group)
    }));
  };

  const filteredGroups = availableGroups.filter(group => 
    group.toLowerCase().includes(groupSearchTerm.toLowerCase()) &&
    !form.targetGroups.includes(group)
  );

  return (
    <div className="notification-create-page">
      <div className="page-header">
        <h1>새 알림 작성</h1>
        <button 
          type="button" 
          onClick={() => navigate('/notifications')}
          className="btn btn-secondary"
        >
          취소
        </button>
      </div>

      <form onSubmit={handleSubmit} className="notification-form">
        <div className="form-group">
          <label htmlFor="title">제목 *</label>
          <input
            type="text"
            id="title"
            value={form.title}
            onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
            placeholder="알림 제목을 입력하세요"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">내용 *</label>
          <textarea
            id="content"
            value={form.content}
            onChange={(e) => setForm(prev => ({ ...prev, content: e.target.value }))}
            placeholder="알림 내용을 입력하세요"
            rows={5}
            required
          />
        </div>

        <div className="form-group">
          <label>대상 그룹 *</label>
          <div className="target-groups-edit">
            <div className="selected-groups">
              {form.targetGroups.map(group => (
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
                  setTimeout(() => setShowGroupDropdown(false), 200);
                }}
                placeholder="알림 그룹을 검색하여 추가하세요..."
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
        </div>

        <div className="form-group">
          <label>랜딩 URL (선택)</label>
          <div className="landing-url-section">
            <div className="landing-type-select">
              <select
                value={form.landingType}
                onChange={(e) => setForm(prev => ({ ...prev, landingType: e.target.value }))}
              >
                <option value="">타입 선택</option>
                {landingTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className="landing-url-input">
              <input
                type="text"
                value={form.landingUrl}
                onChange={(e) => setForm(prev => ({ ...prev, landingUrl: e.target.value }))}
                placeholder="URL을 검색하거나 입력하세요..."
              />
            </div>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="scheduledAt">발송 예약 (선택)</label>
          <input
            type="datetime-local"
            id="scheduledAt"
            value={form.scheduledAt}
            onChange={(e) => setForm(prev => ({ ...prev, scheduledAt: e.target.value }))}
          />
          <small>설정하지 않으면 임시저장됩니다.</small>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {form.scheduledAt ? '예약 발송' : '임시저장'}
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/notifications')}
            className="btn btn-secondary"
          >
            취소
          </button>
        </div>
      </form>
    </div>
  );
};

export default NotificationCreate;
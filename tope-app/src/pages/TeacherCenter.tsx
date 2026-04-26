import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';

// 定义邀请记录接口
interface InvitationRecord {
  id: string;
  type: 'TOPE A - 朗读' | 'TOPE B - 陈述' | 'TOPE B - 讨论';
  recording: string;
  recordingLength: string;
  originalQuestion: string;
  studentLevel: string;
  aiScore?: number;
  invitationTime: string;
  status: '未领取' | '进行中' | '已完成';
}

// 定义点评记录接口
interface ReviewRecord {
  id: string;
  studentName: string;
  question: string;
  recording: string;
  reviewContent: string;
  rating: number;
  reviewDate: string;
  isEdited: boolean;
}

// 定义消息接口
interface Message {
  id: string;
  title: string;
  content: string;
  sender: string;
  date: string;
  isRead: boolean;
  type: 're_submit' | 'system' | 'student';
}

// 定义积分记录接口
interface PointRecord {
  id: string;
  description: string;
  points: number;
  date: string;
  type: 'earn' | 'spend';
}

// 定义教师资料接口
interface TeacherProfile {
  name: string;
  email: string;
  level: string;
  avatar: string;
  totalPoints: number;
}

interface TeacherCenterProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback' | 'languagePartnerRoom' | 'studyGroup' | 'personalCenter' | 'teacherCenter') => void;
}

const TeacherCenter: React.FC<TeacherCenterProps> = ({ navigate }) => {
  // 当前选中的左侧菜单
  const [activeMenu, setActiveMenu] = useState<string>('invitationSquare');
  
  // 筛选条件
  const [levelFilter, setLevelFilter] = useState<string>('全部');
  const [statusFilter, setStatusFilter] = useState<string>('全部');
  
  // 邀请广场记录
  const [invitations, setInvitations] = useState<InvitationRecord[]>([
    {
      id: '1',
      type: 'TOPE B - 陈述',
      recording: 'student1.mp3',
      recordingLength: '2:30',
      originalQuestion: '谈谈你对人工智能的看法',
      studentLevel: '进阶级',
      invitationTime: '10分钟前',
      status: '未领取'
    },
    {
      id: '2',
      type: 'TOPE A - 朗读',
      recording: 'student2.mp3',
      recordingLength: '1:15',
      originalQuestion: '朗读关于环保的短文',
      studentLevel: '基础级',
      aiScore: 7.2,
      invitationTime: '1小时前',
      status: '进行中'
    },
    {
      id: '3',
      type: 'TOPE B - 讨论',
      recording: 'student3.mp3',
      recordingLength: '3:45',
      originalQuestion: '讨论城市发展与环境保护的关系',
      studentLevel: '进阶级',
      aiScore: 8.1,
      invitationTime: '2小时前',
      status: '未领取'
    }
  ]);
  
  // 点评记录
  const [reviewRecords, setReviewRecords] = useState<ReviewRecord[]>([
    {
      id: '1',
      studentName: '学生A',
      question: '朗读关于环保的短文',
      recording: 'student2.mp3',
      reviewContent: '发音清晰，语速适中，但有些单词重音需要注意。整体表现良好。',
      rating: 8,
      reviewDate: '2023-12-20',
      isEdited: false
    },
    {
      id: '2',
      studentName: '学生B',
      question: '谈谈你对教育改革的看法',
      recording: 'student4.mp3',
      reviewContent: '观点明确，逻辑清晰，用词准确。建议增加一些具体的例子来支持观点。',
      rating: 9,
      reviewDate: '2023-12-19',
      isEdited: true
    }
  ]);
  
  // 消息列表
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      title: '学生重新提交邀请',
      content: '学生A重新提交了TOPE A朗读训练的录音，请求您再次点评。',
      sender: '系统通知',
      date: '刚刚',
      isRead: false,
      type: 're_submit'
    },
    {
      id: '2',
      title: '系统通知',
      content: '您已完成5次点评，获得50积分奖励。',
      sender: '系统通知',
      date: '2小时前',
      isRead: true,
      type: 'system'
    },
    {
      id: '3',
      title: '学生感谢',
      content: '感谢您的详细点评，对我帮助很大！',
      sender: '学生A',
      date: '1天前',
      isRead: true,
      type: 'student'
    }
  ]);
  
  // 积分记录
  const [pointRecords, setPointRecords] = useState<PointRecord[]>([
    {
      id: '1',
      description: '完成TOPE A朗读训练点评',
      points: 10,
      date: '2023-12-20',
      type: 'earn'
    },
    {
      id: '2',
      description: '完成TOPE B话题陈述点评',
      points: 15,
      date: '2023-12-19',
      type: 'earn'
    },
    {
      id: '3',
      description: '系统奖励：连续点评7天',
      points: 50,
      date: '2023-12-18',
      type: 'earn'
    }
  ]);
  
  // 教师资料
  const [teacherProfile, setTeacherProfile] = useState<TeacherProfile>({
    name: '张老师',
    email: 'teacher@ruc.edu.cn',
    level: '高级教师',
    avatar: '👨‍🏫',
    totalPoints: 1250
  });
  
  // 点评表单状态
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);
  const [selectedInvitation, setSelectedInvitation] = useState<InvitationRecord | null>(null);
  
  // 点评表单数据
  const [reviewForm, setReviewForm] = useState({
    rating: 8,
    pronunciation: 8,
    grammar: 8,
    logic: 9,
    vocabulary: 8,
    fluency: 8,
    reviewContent: '',
    improvementSuggestions: '',
    recommendedExercises: [] as string[]
  });
  
  // 处理菜单切换
  const handleMenuChange = (menuItem: string) => {
    setActiveMenu(menuItem);
  };
  
  // 处理筛选变化
  const handleFilterChange = (filterType: 'level' | 'status', value: string) => {
    if (filterType === 'level') {
      setLevelFilter(value);
    } else {
      setStatusFilter(value);
    }
  };
  
  // 处理领取点评任务
  const handleClaimReview = (invitationId: string) => {
    const invitation = invitations.find(inv => inv.id === invitationId);
    if (invitation) {
      setSelectedInvitation(invitation);
      setIsReviewFormOpen(true);
      
      // 更新邀请状态
      setInvitations(prev => prev.map(inv => 
        inv.id === invitationId ? { ...inv, status: '进行中' } : inv
      ));
    }
  };
  
  // 处理进入点评
  const handleGoToReview = (invitationId: string) => {
    const invitation = invitations.find(inv => inv.id === invitationId);
    if (invitation) {
      setSelectedInvitation(invitation);
      setIsReviewFormOpen(true);
    }
  };
  
  // 处理提交点评
  const handleSubmitReview = () => {
    if (selectedInvitation) {
      // 更新邀请状态
      setInvitations(prev => prev.map(inv => 
        inv.id === selectedInvitation.id ? { ...inv, status: '已完成' } : inv
      ));
      
      // 添加到点评记录
      const newReview: ReviewRecord = {
        id: Date.now().toString(),
        studentName: '学生' + selectedInvitation.id,
        question: selectedInvitation.originalQuestion,
        recording: selectedInvitation.recording,
        reviewContent: reviewForm.reviewContent,
        rating: reviewForm.rating,
        reviewDate: new Date().toISOString().split('T')[0],
        isEdited: false
      };
      setReviewRecords(prev => [newReview, ...prev]);
      
      // 增加积分
      const pointReward = selectedInvitation.type.includes('B') ? 15 : 10;
      const newPointRecord: PointRecord = {
        id: Date.now().toString(),
        description: `完成${selectedInvitation.type}点评`,
        points: pointReward,
        date: new Date().toISOString().split('T')[0],
        type: 'earn'
      };
      setPointRecords(prev => [newPointRecord, ...prev]);
      setTeacherProfile(prev => ({ ...prev, totalPoints: prev.totalPoints + pointReward }));
      
      // 关闭表单
      setIsReviewFormOpen(false);
      setSelectedInvitation(null);
      alert('点评提交成功！获得' + pointReward + '积分！');
    }
  };
  
  // 处理查看点评详情
  const handleViewReviewDetail = (reviewId: string) => {
    // 这里可以添加查看点评详情的逻辑
    alert(`查看点评 ${reviewId} 的详情`);
  };
  
  // 处理编辑点评
  const handleEditReview = (reviewId: string) => {
    // 这里可以添加编辑点评的逻辑
    setReviewRecords(prev => prev.map(record => 
      record.id === reviewId ? { ...record, isEdited: true } : record
    ));
    alert(`编辑点评 ${reviewId}`);
  };
  
  // 处理标记消息已读
  const handleMarkMessageRead = (messageId: string) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, isRead: true } : msg
    ));
  };
  
  // 处理打开消息
  const handleOpenMessage = (messageId: string) => {
    handleMarkMessageRead(messageId);
    // 如果是重新提交邀请，优先跳转至该学生的历史点评记录
    const message = messages.find(msg => msg.id === messageId);
    if (message && message.type === 're_submit') {
      // 跳转到我的点评页面
      setActiveMenu('myReviews');
    }
  };
  
  // 处理表单变化
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setReviewForm(prev => ({ ...prev, [name]: value }));
  };
  
  // 处理推荐练习选择
  const handleRecommendedExerciseChange = (exercise: string, checked: boolean) => {
    setReviewForm(prev => {
      if (checked) {
        return { ...prev, recommendedExercises: [...prev.recommendedExercises, exercise] };
      } else {
        return { ...prev, recommendedExercises: prev.recommendedExercises.filter(ex => ex !== exercise) };
      }
    });
  };
  
  // 处理保存教师资料
  const handleSaveProfile = () => {
    alert('教师资料保存成功！');
  };
  
  // 处理上传头像
  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 这里可以添加上传头像的逻辑
      console.log('上传头像:', file);
      setTeacherProfile(prev => ({ ...prev, avatar: '🆕' }));
    }
  };
  
  return (
    <div className="teacher-center-container">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '教师中心', path: '/teacherCenter', onClick: () => navigate('teacherCenter') }
        ]} 
      />
      <h2>教师中心</h2>
      
      <div className="teacher-center-layout">
        {/* 左侧功能菜单 */}
        <div className="side-menu">
          <div className={`menu-item ${activeMenu === 'teacherProfile' ? 'active' : ''}`}
               onClick={() => handleMenuChange('teacherProfile')}>
            我的资料
          </div>
          <div className={`menu-item ${activeMenu === 'invitationSquare' ? 'active' : ''}`}
               onClick={() => handleMenuChange('invitationSquare')}>
            邀请广场
          </div>
          <div className={`menu-item ${activeMenu === 'myReviews' ? 'active' : ''}`}
               onClick={() => handleMenuChange('myReviews')}>
            我的点评
          </div>
          <div className={`menu-item ${activeMenu === 'messageCenter' ? 'active' : ''}`}
               onClick={() => handleMenuChange('messageCenter')}>
            消息中心
            {messages.some(msg => !msg.isRead) && (
              <span className="notification-badge">{messages.filter(msg => !msg.isRead).length}</span>
            )}
          </div>
          <div className={`menu-item ${activeMenu === 'myPoints' ? 'active' : ''}`}
               onClick={() => handleMenuChange('myPoints')}>
            我的积分
          </div>
          <div className={`menu-item ${activeMenu === 'privacySettings' ? 'active' : ''}`}
               onClick={() => handleMenuChange('privacySettings')}>
            隐私设置
          </div>
          <div className={`menu-item ${activeMenu === 'feedback' ? 'active' : ''}`}
               onClick={() => handleMenuChange('feedback')}>
            意见反馈
          </div>
        </div>
        
        {/* 右侧内容区 */}
        <div className="content-area">
          {/* 我的资料 */}
          {activeMenu === 'teacherProfile' && (
            <div className="teacher-profile-section">
              <h3>我的资料</h3>
              <div className="info-item">
                <label>头像：</label>
                <div className="avatar-upload">
                  <div className="avatar-preview">{teacherProfile.avatar}</div>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleAvatarUpload}
                    style={{ display: 'none' }}
                    id="avatar-upload"
                  />
                  <label htmlFor="avatar-upload" className="avatar-upload-btn">
                    上传头像
                  </label>
                </div>
              </div>
              <div className="info-item">
                <label>姓名：</label>
                <input 
                  type="text" 
                  value={teacherProfile.name}
                  onChange={(e) => setTeacherProfile(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="info-item">
                <label>邮箱：</label>
                <input 
                  type="email" 
                  value={teacherProfile.email}
                  readOnly
                  style={{ backgroundColor: '#f0f0f0' }}
                />
              </div>
              <div className="info-item">
                <label>教师等级：</label>
                <span className="level-badge">{teacherProfile.level}</span>
              </div>
              <div className="info-item">
                <label>总积分：</label>
                <span className="points-display">{teacherProfile.totalPoints} 积分</span>
              </div>
              <button className="primary-button" onClick={handleSaveProfile}>
                保存
              </button>
            </div>
          )}
          
          {/* 邀请广场 */}
          {activeMenu === 'invitationSquare' && (
            <div className="invitation-square-section">
              <h3>邀请广场</h3>
              
              {/* 筛选栏 */}
              <div className="filter-bar">
                <div className="filter-group">
                  <span className="filter-label">TOPE阶段：</span>
                  {(['全部', 'A', 'B', 'C'] as const).map(level => (
                    <button 
                      key={level}
                      className={`filter-button ${levelFilter === level ? 'active' : ''}`}
                      onClick={() => handleFilterChange('level', level)}
                    >
                      {level === '全部' ? '全部' : `TOPE ${level}`}
                    </button>
                  ))}
                </div>
                <div className="filter-group">
                  <span className="filter-label">状态：</span>
                  {(['全部', '未领取', '进行中', '已完成'] as const).map(status => (
                    <button 
                      key={status}
                      className={`filter-button ${statusFilter === status ? 'active' : ''}`}
                      onClick={() => handleFilterChange('status', status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* 邀请列表 */}
              <div className="invitations-list">
                {invitations.map(invitation => (
                  <div key={invitation.id} className={`invitation-card ${invitation.status}`}>
                    <div className="invitation-header">
                      <h4>{invitation.type}</h4>
                    </div>
                    <div className="invitation-content">
                      <p className="recording-info">
                        🎤 学生录音({invitation.recordingLength})
                      </p>
                      <p className="question-info">📝 {invitation.originalQuestion}</p>
                      <div className="student-info">
                        <p>学生水平：{invitation.studentLevel}</p>
                        <p>邀请时间：{invitation.invitationTime}</p>
                        {invitation.aiScore !== undefined && (
                          <p>AI评分：{invitation.aiScore}/10</p>
                        )}
                      </div>
                    </div>
                    <div className="invitation-action">
                      {invitation.status === '未领取' ? (
                        <button 
                          className="claim-button" 
                          onClick={() => handleClaimReview(invitation.id)}
                        >
                          领取点评
                        </button>
                      ) : (
                        <button 
                          className="review-button" 
                          onClick={() => handleGoToReview(invitation.id)}
                        >
                          已领取·去点评
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* 我的点评 */}
          {activeMenu === 'myReviews' && (
            <div className="my-reviews-section">
              <h3>我的点评</h3>
              <div className="reviews-list">
                {reviewRecords.map(record => (
                  <div key={record.id} className={`review-item ${record.isEdited ? 'edited' : ''}`}>
                    <div className="review-content">
                      <div className="review-title">{record.question}</div>
                      <div className="review-meta">
                        学生：{record.studentName} | 日期：{record.reviewDate} | 评分：{record.rating}/10
                      </div>
                      <div className="review-text">点评：{record.reviewContent}</div>
                    </div>
                    <div className="review-actions">
                      <button 
                        className="review-detail-btn"
                        onClick={() => handleViewReviewDetail(record.id)}
                      >
                        查看详情
                      </button>
                      <button 
                        className="edit-review-btn"
                        onClick={() => handleEditReview(record.id)}
                      >
                        编辑
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* 消息中心 */}
          {activeMenu === 'messageCenter' && (
            <div className="message-center-section">
              <h3>消息中心</h3>
              <div className="messages-list">
                {messages.map(message => (
                  <div 
                    key={message.id} 
                    className={`message-item ${message.isRead ? 'read' : 'unread'}`}
                    onClick={() => handleOpenMessage(message.id)}
                  >
                    <div className="message-header">
                      <h4 className="message-title">{message.title}</h4>
                      <span className="message-date">{message.date}</span>
                    </div>
                    <div className="message-content">{message.content}</div>
                    <div className="message-sender">来自：{message.sender}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* 我的积分 */}
          {activeMenu === 'myPoints' && (
            <div className="my-points-section">
              <h3>我的积分</h3>
              <div className="total-points">
                <h4>总积分</h4>
                <div className="points-display">{teacherProfile.totalPoints}</div>
              </div>
              <div className="points-records">
                <h4>积分记录</h4>
                <div className="records-list">
                  {pointRecords.map(record => (
                    <div key={record.id} className={`point-record ${record.type}`}>
                      <div className="record-content">
                        <div className="record-description">{record.description}</div>
                        <div className="record-date">{record.date}</div>
                      </div>
                      <div className="record-points">
                        {record.type === 'earn' ? '+' : '-'}{record.points}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {/* 隐私设置 */}
          {activeMenu === 'privacySettings' && (
            <div className="privacy-settings-section">
              <h3>隐私设置</h3>
              <div className="settings-group">
                <h4>个人信息可见度</h4>
                {(['仅自己可见', '仅学生可见', '公开'] as const).map(option => (
                  <div key={option} className="radio-option">
                    <input 
                      type="radio" 
                      name="infoVisibility"
                      value={option}
                      defaultChecked={option === '仅学生可见'}
                    />
                    <label>{option}</label>
                  </div>
                ))}
              </div>
              
              <div className="settings-group">
                <h4>点评记录可见度</h4>
                {(['仅自己可见', '仅学生可见', '公开'] as const).map(option => (
                  <div key={option} className="radio-option">
                    <input 
                      type="radio" 
                      name="reviewVisibility"
                      value={option}
                      defaultChecked={option === '仅学生可见'}
                    />
                    <label>{option}</label>
                  </div>
                ))}
              </div>
              
              <button className="primary-button">保存设置</button>
            </div>
          )}
          
          {/* 意见反馈 */}
          {activeMenu === 'feedback' && (
            <div className="feedback-section">
              <h3>意见反馈</h3>
              <div className="feedback-form">
                <div className="form-item">
                  <label>反馈内容：</label>
                  <textarea 
                    placeholder="请输入您的意见或建议，最多 500 字"
                    rows={6}
                    maxLength={500}
                  ></textarea>
                  <div className="char-count">0/500</div>
                </div>
                
                <div className="form-item">
                  <label>截图上传：</label>
                  <div className="file-upload">
                    <input 
                      type="file" 
                      accept="image/*"
                      style={{ display: 'none' }}
                      id="screenshot-upload"
                    />
                    <label htmlFor="screenshot-upload" className="file-upload-btn">
                      点击上传截图
                    </label>
                  </div>
                </div>
                
                <button className="primary-button">提交反馈</button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* 点评表单弹窗 */}
      {isReviewFormOpen && selectedInvitation && (
        <div className="modal-overlay">
          <div className="modal-content review-modal">
            <h3>为学生的录音点评</h3>
            <div className="review-audio-section">
              <p>🎤 正在播放学生录音... [{selectedInvitation.recordingLength}]</p>
              <div className="progress-bar">
                <div className="progress" style={{ width: '30%' }}></div>
              </div>
            </div>
            
            <div className="review-form">
              <div className="form-group">
                <label>综合评分：</label>
                <div className="rating-input">
                  <input 
                    type="range" 
                    name="rating"
                    min="1" 
                    max="10" 
                    value={reviewForm.rating}
                    onChange={handleFormChange}
                  />
                  <span>{reviewForm.rating}/10</span>
                </div>
              </div>
              
              <div className="detailed-ratings">
                <div className="form-group">
                  <label>发音：</label>
                  <input 
                    type="range" 
                    name="pronunciation"
                    min="1" 
                    max="10" 
                    value={reviewForm.pronunciation}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="form-group">
                  <label>语法：</label>
                  <input 
                    type="range" 
                    name="grammar"
                    min="1" 
                    max="10" 
                    value={reviewForm.grammar}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="form-group">
                  <label>逻辑：</label>
                  <input 
                    type="range" 
                    name="logic"
                    min="1" 
                    max="10" 
                    value={reviewForm.logic}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="form-group">
                  <label>用词：</label>
                  <input 
                    type="range" 
                    name="vocabulary"
                    min="1" 
                    max="10" 
                    value={reviewForm.vocabulary}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="form-group">
                  <label>流利度：</label>
                  <input 
                    type="range" 
                    name="fluency"
                    min="1" 
                    max="10" 
                    value={reviewForm.fluency}
                    onChange={handleFormChange}
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>专业点评（不少于50字）：</label>
                <textarea 
                  name="reviewContent"
                  value={reviewForm.reviewContent}
                  onChange={handleFormChange}
                  placeholder="请输入专业点评..."
                  rows={4}
                  minLength={50}
                ></textarea>
              </div>
              
              <div className="form-group">
                <label>改进建议（具体可操作建议）：</label>
                <textarea 
                  name="improvementSuggestions"
                  value={reviewForm.improvementSuggestions}
                  onChange={handleFormChange}
                  placeholder="请输入改进建议..."
                  rows={3}
                ></textarea>
              </div>
              
              <div className="form-group">
                <label>推荐练习：</label>
                <div className="exercise-options">
                  <label>
                    <input 
                      type="checkbox" 
                      checked={reviewForm.recommendedExercises.includes('TOPE A 朗读训练')}
                      onChange={(e) => handleRecommendedExerciseChange('TOPE A 朗读训练', e.target.checked)}
                    />
                    TOPE A 朗读训练
                  </label>
                  <label>
                    <input 
                      type="checkbox" 
                      checked={reviewForm.recommendedExercises.includes('TOPE B 话题素材')}
                      onChange={(e) => handleRecommendedExerciseChange('TOPE B 话题素材', e.target.checked)}
                    />
                    TOPE B 话题素材
                  </label>
                  <label>
                    <input 
                      type="checkbox" 
                      checked={reviewForm.recommendedExercises.includes('发音专项练习')}
                      onChange={(e) => handleRecommendedExerciseChange('发音专项练习', e.target.checked)}
                    />
                    发音专项练习
                  </label>
                </div>
              </div>
            </div>
            
            <div className="modal-actions">
              <button 
                className="secondary-button"
                onClick={() => {
                  setIsReviewFormOpen(false);
                  setSelectedInvitation(null);
                }}
              >
                取消
              </button>
              <button 
                className="primary-button"
                onClick={handleSubmitReview}
                disabled={reviewForm.reviewContent.length < 50}
              >
                提交点评
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherCenter;
import React, { useState } from 'react';

// 定义接口
interface PersonalInfo {
  nickname: string;
  email: string;
  level: string;
  avatar: string;
}

interface LearningData {
  totalStudyTime: number;
  completedExercises: number;
  badgesEarned: number;
  abilityData: {
    pronunciation: number;
    grammar: number;
    vocabulary: number;
    fluency: number;
    logic: number;
  };
  badges: {
    id: string;
    name: string;
    description: string;
    isEarned: boolean;
  }[];
}

interface Task {
  id: string;
  name: string;
  questionType: string;
  deadline: string;
  isCompleted: boolean;
}

interface Favorite {
  id: string;
  title: string;
  type: '题目' | '资源' | '经验';
  savedTime: string;
}

interface TrainingRecord {
  id: string;
  question: string;
  recording: string;
  feedback?: string;
  date: string;
}

interface ExamRecord {
  id: string;
  phase: 'A' | 'B' | 'C';
  recording: string;
  reportPDF: string;
  date: string;
  score?: number;
}

interface ReviewRecord {
  id: string;
  question: string;
  reviewContent: string;
  rating: number;
  teacherName: string;
  reviewDate: string;
  isNew: boolean;
}

interface PrivacySettings {
  workVisibility: '仅自己可见' | '仅小组可见' | '公开互评';
  infoVisibility: '匿名展示' | '部分信息可见';
  recordingStorage: '自动存储' | '仅存储重要录音' | '不存储';
}

interface PersonalCenterProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback' | 'languagePartnerRoom' | 'studyGroup' | 'personalCenter' | 'teacherCenter') => void;
}

// 简化的Breadcrumb组件
const Breadcrumb: React.FC<{items: {label: string, path: string, onClick: () => void}[]}> = ({ items }) => {
  return (
    <div className="breadcrumb">
      {items.map((item, index) => (
        <span key={index}>
          {index > 0 && ' > '}
          <a href={item.path} onClick={item.onClick}>{item.label}</a>
        </span>
      ))}
    </div>
  );
};

const PersonalCenter: React.FC<PersonalCenterProps> = ({ navigate }) => {
  // 当前选中的左侧菜单
  const [activeMenu, setActiveMenu] = useState('personalInfo');
  
  // 图表视图状态
  const [chartView, setChartView] = useState<'week' | 'month' | 'year'>('week');
  
  // 个人信息
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    nickname: '匿名用户12345',
    email: 'xxx@ruc.edu.cn',
    level: 'TOPE B',
    avatar: '👤'
  });
  
  // 学习数据
  const [learningData] = useState<LearningData>({
    totalStudyTime: 120,
    completedExercises: 45,
    badgesEarned: 8,
    abilityData: {
      pronunciation: 75,
      grammar: 82,
      vocabulary: 70,
      fluency: 68,
      logic: 85
    },
    badges: [
      { id: '1', name: '初级学习者', description: '完成5次训练', isEarned: true },
      { id: '2', name: '中级学习者', description: '完成20次训练', isEarned: true },
      { id: '3', name: '高级学习者', description: '完成50次训练', isEarned: false },
      { id: '4', name: '发音达人', description: '发音评分达到90分', isEarned: true },
      { id: '5', name: '语法大师', description: '语法评分达到90分', isEarned: false },
      { id: '6', name: '词汇丰富', description: '词汇评分达到85分', isEarned: true },
      { id: '7', name: '流利表达', description: '流利度评分达到85分', isEarned: false },
      { id: '8', name: '逻辑清晰', description: '逻辑评分达到90分', isEarned: true },
      { id: '9', name: '坚持学习', description: '连续学习7天', isEarned: true },
      { id: '10', name: '学习达人', description: '连续学习30天', isEarned: false }
    ]
  });
  
  // 我的任务
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', name: '每日英语打卡', questionType: '口语', deadline: '2023-12-31', isCompleted: false },
    { id: '2', name: '语法练习', questionType: '语法', deadline: '2023-12-25', isCompleted: true },
    { id: '3', name: '词汇记忆', questionType: '词汇', deadline: '2023-12-28', isCompleted: false }
  ]);
  
  // 我的收藏
  const [favorites, setFavorites] = useState<Favorite[]>([
    { id: '1', title: '口语发音技巧', type: '资源', savedTime: '2023-12-15' },
    { id: '2', title: '虚拟语气练习题', type: '题目', savedTime: '2023-12-12' },
    { id: '3', title: '听力训练方法', type: '经验', savedTime: '2023-12-10' }
  ]);
  
  // 训练记录
  const [trainingRecords] = useState<TrainingRecord[]>([
    { id: '1', question: '谈谈你对人工智能的看法', recording: 'recording1.mp3', feedback: '发音清晰，观点明确', date: '2023-12-19' },
    { id: '2', question: '描述你的家乡', recording: 'recording2.mp3', date: '2023-12-18' },
    { id: '3', question: '介绍你的学习方法', recording: 'recording3.mp3', feedback: '逻辑清晰，用词准确', date: '2023-12-17' }
  ]);
  
  // 考试记录
  const [examRecords] = useState<ExamRecord[]>([
    { id: '1', phase: 'B', recording: 'exam1.mp3', reportPDF: 'report1.pdf', date: '2023-12-10', score: 85 },
    { id: '2', phase: 'A', recording: 'exam2.mp3', reportPDF: 'report2.pdf', date: '2023-11-05', score: 78 }
  ]);
  
  // 点评记录
  const [reviewRecords, setReviewRecords] = useState<ReviewRecord[]>([
    { id: '1', question: '谈谈你对人工智能的看法', reviewContent: '观点明确，逻辑清晰，但词汇量可以进一步提升', rating: 8, teacherName: '张老师', reviewDate: '2023-12-19', isNew: true },
    { id: '2', question: '复述关于科技发展的对话', reviewContent: '内容完整，语速适中，发音准确', rating: 9, teacherName: '李老师', reviewDate: '2023-12-16', isNew: false }
  ]);
  
  // 隐私设置
  const [privacySettings, setPrivacySettings] = useState<PrivacySettings>({
    workVisibility: '仅小组可见',
    infoVisibility: '匿名展示',
    recordingStorage: '自动存储'
  });
  
  // 意见反馈
  const [feedbackContent, setFeedbackContent] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  // 自定义任务表单
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ name: '', questionType: '', deadline: '' });
  
  // 收藏分类
  const [favoriteTab, setFavoriteTab] = useState<'题目' | '资源' | '经验'>('题目');
  
  // 处理菜单切换
  const handleMenuChange = (menuItem: string) => {
    setActiveMenu(menuItem);
  };
  
  // 处理保存个人信息
  const handleSavePersonalInfo = () => {
    alert('个人信息保存成功！');
  };
  
  // 处理上传头像
  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('上传头像:', file);
      setPersonalInfo(prev => ({ ...prev, avatar: '🆕' }));
    }
  };
  
  // 处理任务完成状态切换
  const handleToggleTask = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
    ));
  };
  
  // 处理删除任务
  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };
  
  // 处理添加自定义任务
  const handleAddTask = () => {
    if (newTask.name && newTask.questionType && newTask.deadline) {
      const task: Task = {
        id: Date.now().toString(),
        name: newTask.name,
        questionType: newTask.questionType,
        deadline: newTask.deadline,
        isCompleted: false
      };
      setTasks(prev => [...prev, task]);
      setIsAddTaskModalOpen(false);
      setNewTask({ name: '', questionType: '', deadline: '' });
    }
  };
  
  // 处理取消收藏
  const handleUnfavorite = (favoriteId: string) => {
    setFavorites(prev => prev.filter(fav => fav.id !== favoriteId));
  };
  
  // 处理隐私设置保存
  const handleSavePrivacySettings = () => {
    alert('隐私设置保存成功！');
  };
  
  // 处理反馈提交
  const handleSubmitFeedback = () => {
    if (feedbackContent.trim()) {
      alert('反馈提交成功！感谢您的意见！');
      setFeedbackContent('');
      setSelectedFile(null);
    }
  };

  // 处理文件选择
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };
  
  // 处理查看点评详情
  const handleViewReviewDetail = (reviewId: string) => {
    // 标记为已读
    setReviewRecords(prev => prev.map(record => 
      record.id === reviewId ? { ...record, isNew: false } : record
    ));
    // 这里可以添加查看点评详情的逻辑
    const review = reviewRecords.find(r => r.id === reviewId);
    if (review) {
      alert(`查看点评详情：\n问题：${review.question}\n教师：${review.teacherName}\n评分：${review.rating}/10\n点评：${review.reviewContent}`);
    }
  };
  
  // 处理修正答案
  const handleCorrectAnswer = (reviewId: string) => {
    // 这里可以添加跳转到原题训练页面的逻辑
    const review = reviewRecords.find(r => r.id === reviewId);
    if (review) {
      alert(`跳转到做题界面：${review.question}`);
      // 这里可以添加跳转到对应题目的逻辑
      // window.location.href = `/exercise/${review.questionId}`;
    }
  };
  
  return (
    <div className="personal-center-container">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '个人中心', path: '/personalCenter', onClick: () => navigate('personalCenter') }
        ]} 
      />
      <h2>个人中心</h2>
      
      <div className="personal-center-layout">
        {/* 左侧功能菜单 */}
        <div className="side-menu">
          <div className={`menu-item ${activeMenu === 'personalInfo' ? 'active' : ''}`}
               onClick={() => handleMenuChange('personalInfo')}>
            个人信息
          </div>
          <div className={`menu-item ${activeMenu === 'learningData' ? 'active' : ''}`}
               onClick={() => handleMenuChange('learningData')}>
            学习数据
          </div>
          <div className={`menu-item ${activeMenu === 'myTasks' ? 'active' : ''}`}
               onClick={() => handleMenuChange('myTasks')}>
            我的任务
          </div>
          <div className={`menu-item ${activeMenu === 'myFavorites' ? 'active' : ''}`}
               onClick={() => handleMenuChange('myFavorites')}>
            我的收藏
          </div>
          <div className={`menu-item ${activeMenu === 'trainingRecords' ? 'active' : ''}`}
               onClick={() => handleMenuChange('trainingRecords')}>
            训练记录
          </div>
          <div className={`menu-item ${activeMenu === 'examRecords' ? 'active' : ''}`}
               onClick={() => handleMenuChange('examRecords')}>
            考试记录
          </div>
          <div className={`menu-item ${activeMenu === 'reviewRecords' ? 'active' : ''}`}
               onClick={() => handleMenuChange('reviewRecords')}>
            点评记录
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
          {/* 个人信息 */}
          {activeMenu === 'personalInfo' && (
            <div className="personal-info-section">
              <h3>个人信息</h3>
              <div className="info-item">
                <label>头像：</label>
                <div className="avatar-upload">
                  <div className="avatar-preview">{personalInfo.avatar}</div>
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
                <label>昵称：</label>
                <input 
                  type="text" 
                  value={personalInfo.nickname}
                  onChange={(e) => setPersonalInfo(prev => ({ ...prev, nickname: e.target.value }))}
                />
              </div>
              <div className="info-item">
                <label>邮箱：</label>
                <input 
                  type="email" 
                  value={personalInfo.email}
                  readOnly
                  style={{ backgroundColor: '#f0f0f0' }}
                />
              </div>
              <div className="info-item">
                <label>水平等级：</label>
                <span className="level-badge">{personalInfo.level}</span>
              </div>
              <button className="primary-button" onClick={handleSavePersonalInfo}>
                保存
              </button>
            </div>
          )}
          
          {/* 学习数据 */}
          {activeMenu === 'learningData' && (
            <div className="learning-data-section">
              <h3>学习数据</h3>
              <div className="data-overview">
                <div className="data-card">
                  <div className="data-value">{learningData.totalStudyTime}小时</div>
                  <div className="data-label">累计学习时长</div>
                </div>
                <div className="data-card">
                  <div className="data-value">{learningData.completedExercises}道</div>
                  <div className="data-label">完成练习数</div>
                </div>
                <div className="data-card">
                  <div className="data-value">{learningData.badgesEarned}个</div>
                  <div className="data-label">获得徽章数</div>
                </div>
              </div>
              
              <div className="ability-chart">
                <div className="chart-header">
                  <h4>五维能力成长曲线</h4>
                  <div className="chart-toggle">
                    <button 
                      className={`toggle-btn ${chartView === 'week' ? 'active' : ''}`}
                      onClick={() => setChartView('week')}
                    >
                      按周查看
                    </button>
                    <button 
                      className={`toggle-btn ${chartView === 'month' ? 'active' : ''}`}
                      onClick={() => setChartView('month')}
                    >
                      按月查看
                    </button>
                    <button 
                      className={`toggle-btn ${chartView === 'year' ? 'active' : ''}`}
                      onClick={() => setChartView('year')}
                    >
                      按年查看
                    </button>
                  </div>
                </div>
                <div className="chart-placeholder">
                  <p>五维能力成长曲线图表 - {chartView === 'week' ? '周' : chartView === 'month' ? '月' : '年'}视图</p>
                  <div className="ability-bars">
                    <div className="ability-bar">
                      <div className="ability-name">发音</div>
                      <div className="bar-container">
                        <div className="bar" style={{ width: `${learningData.abilityData.pronunciation}%`, backgroundColor: '#3498db' }}></div>
                      </div>
                      <div className="ability-score">{learningData.abilityData.pronunciation}</div>
                    </div>
                    <div className="ability-bar">
                      <div className="ability-name">语法</div>
                      <div className="bar-container">
                        <div className="bar" style={{ width: `${learningData.abilityData.grammar}%`, backgroundColor: '#2ecc71' }}></div>
                      </div>
                      <div className="ability-score">{learningData.abilityData.grammar}</div>
                    </div>
                    <div className="ability-bar">
                      <div className="ability-name">词汇</div>
                      <div className="bar-container">
                        <div className="bar" style={{ width: `${learningData.abilityData.vocabulary}%`, backgroundColor: '#9b59b6' }}></div>
                      </div>
                      <div className="ability-score">{learningData.abilityData.vocabulary}</div>
                    </div>
                    <div className="ability-bar">
                      <div className="ability-name">流利度</div>
                      <div className="bar-container">
                        <div className="bar" style={{ width: `${learningData.abilityData.fluency}%`, backgroundColor: '#f39c12' }}></div>
                      </div>
                      <div className="ability-score">{learningData.abilityData.fluency}</div>
                    </div>
                    <div className="ability-bar">
                      <div className="ability-name">逻辑</div>
                      <div className="bar-container">
                        <div className="bar" style={{ width: `${learningData.abilityData.logic}%`, backgroundColor: '#e74c3c' }}></div>
                      </div>
                      <div className="ability-score">{learningData.abilityData.logic}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="badges-wall">
                <h4>徽章墙</h4>
                <div className="badges-grid">
                  {learningData.badges.map(badge => (
                    <div 
                      key={badge.id} 
                      className={`badge-item ${badge.isEarned ? 'earned' : 'locked'}`}
                      title={badge.description}
                    >
                      <div className="badge-icon">
                        {badge.isEarned ? '🏆' : '🔒'}
                      </div>
                      <div className="badge-name">{badge.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {/* 我的任务 */}
          {activeMenu === 'myTasks' && (
            <div className="my-tasks-section">
              <div className="section-header">
                <h3>我的任务</h3>
                <button className="primary-button" onClick={() => setIsAddTaskModalOpen(true)}>
                  添加任务
                </button>
              </div>
              
              <div className="tasks-list">
                {tasks.map(task => (
                  <div key={task.id} className={`task-item ${task.isCompleted ? 'completed' : ''}`}>
                    <div className="task-info">
                      <input 
                        type="checkbox" 
                        checked={task.isCompleted} 
                        onChange={() => handleToggleTask(task.id)}
                      />
                      <div className="task-details">
                        <div className="task-name">{task.name}</div>
                        <div className="task-meta">
                          <span className="question-type">{task.questionType}</span>
                          <span className="deadline">截止日期：{task.deadline}</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      className="delete-task-btn" 
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      删除
                    </button>
                  </div>
                ))}
              </div>
              
              {/* 添加任务弹窗 */}
              {isAddTaskModalOpen && (
                <div className="modal-overlay">
                  <div className="modal-content">
                    <h4>添加自定义任务</h4>
                    <div className="form-group">
                      <label>任务名称：</label>
                      <input 
                        type="text" 
                        value={newTask.name}
                        onChange={(e) => setNewTask(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>题目类型：</label>
                      <input 
                        type="text" 
                        value={newTask.questionType}
                        onChange={(e) => setNewTask(prev => ({ ...prev, questionType: e.target.value }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>截止日期：</label>
                      <input 
                        type="date" 
                        value={newTask.deadline}
                        onChange={(e) => setNewTask(prev => ({ ...prev, deadline: e.target.value }))}
                      />
                    </div>
                    <div className="modal-buttons">
                      <button 
                        className="secondary-button" 
                        onClick={() => setIsAddTaskModalOpen(false)}
                      >
                        取消
                      </button>
                      <button 
                        className="primary-button" 
                        onClick={handleAddTask}
                        disabled={!newTask.name || !newTask.questionType || !newTask.deadline}
                      >
                        添加
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          
          {/* 我的收藏 */}
          {activeMenu === 'myFavorites' && (
            <div className="my-favorites-section">
              <h3>我的收藏</h3>
              <div className="tab-buttons">
                <button 
                  className={`tab-btn ${favoriteTab === '题目' ? 'active' : ''}`}
                  onClick={() => setFavoriteTab('题目')}
                >
                  题目
                </button>
                <button 
                  className={`tab-btn ${favoriteTab === '资源' ? 'active' : ''}`}
                  onClick={() => setFavoriteTab('资源')}
                >
                  资源
                </button>
                <button 
                  className={`tab-btn ${favoriteTab === '经验' ? 'active' : ''}`}
                  onClick={() => setFavoriteTab('经验')}
                >
                  经验
                </button>
              </div>
              
              <div className="favorites-list">
                {favorites.filter(fav => fav.type === favoriteTab).map(favorite => (
                  <div key={favorite.id} className="favorite-item">
                    <div className="favorite-info">
                      <div className="favorite-title">{favorite.title}</div>
                      <div className="saved-time">{favorite.savedTime}</div>
                    </div>
                    <button 
                      className="unfavorite-btn" 
                      onClick={() => handleUnfavorite(favorite.id)}
                    >
                      取消收藏
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* 训练记录 */}
          {activeMenu === 'trainingRecords' && (
            <div className="training-records-section">
              <h3>训练记录</h3>
              <div className="records-list">
                {trainingRecords.map(record => (
                  <div key={record.id} className="record-item">
                    <div className="record-info">
                      <div className="record-question">{record.question}</div>
                      <div className="record-meta">
                        <span className="record-date">{record.date}</span>
                        {record.feedback && <span className="record-feedback">{record.feedback}</span>}
                      </div>
                    </div>
                    <div className="record-actions">
                      <button className="play-button">播放录音</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* 考试记录 */}
          {activeMenu === 'examRecords' && (
            <div className="exam-records-section">
              <h3>考试记录</h3>
              <div className="records-list">
                {examRecords.map(record => (
                  <div key={record.id} className="record-item">
                    <div className="record-info">
                      <div className="record-phase">TOPE {record.phase}级</div>
                      <div className="record-meta">
                        <span className="record-date">{record.date}</span>
                        {record.score && <span className="record-score">{record.score}分</span>}
                      </div>
                    </div>
                    <div className="record-actions">
                      <button className="play-button">播放录音</button>
                      <button className="download-button">下载报告</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* 点评记录 */}
          {activeMenu === 'reviewRecords' && (
            <div className="review-records-section">
              <h3>点评记录</h3>
              <div className="records-list">
                {reviewRecords.map(record => (
                  <div key={record.id} className={`record-item ${record.isNew ? 'new' : ''}`}>
                    <div className="record-info">
                      <div className="record-question">{record.question}</div>
                      <div className="record-meta">
                        <span className="record-teacher">{record.teacherName}</span>
                        <span className="record-date">{record.reviewDate}</span>
                        <span className="record-rating">{record.rating}/10</span>
                      </div>
                      <div className="record-content">{record.reviewContent}</div>
                    </div>
                    <div className="record-actions">
                      <button 
                        className="review-detail-btn"
                        onClick={() => handleViewReviewDetail(record.id)}
                      >
                        点评详情
                      </button>
                      <button 
                        className="correct-answer-btn"
                        onClick={() => handleCorrectAnswer(record.id)}
                      >
                        修正答案
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* 隐私设置 */}
          {activeMenu === 'privacySettings' && (
            <div className="privacy-settings-section">
              <h3>隐私设置</h3>
              
              <div className="setting-item">
                <div className="setting-label">作品可见性：</div>
                <div className="setting-options">
                  <label>
                    <input 
                      type="radio" 
                      name="workVisibility" 
                      value="仅自己可见" 
                      checked={privacySettings.workVisibility === '仅自己可见'}
                      onChange={() => setPrivacySettings(prev => ({ ...prev, workVisibility: '仅自己可见' }))}
                    />
                    仅自己可见
                  </label>
                  <label>
                    <input 
                      type="radio" 
                      name="workVisibility" 
                      value="仅小组可见" 
                      checked={privacySettings.workVisibility === '仅小组可见'}
                      onChange={() => setPrivacySettings(prev => ({ ...prev, workVisibility: '仅小组可见' }))}
                    />
                    仅小组可见
                  </label>
                  <label>
                    <input 
                      type="radio" 
                      name="workVisibility" 
                      value="公开互评" 
                      checked={privacySettings.workVisibility === '公开互评'}
                      onChange={() => setPrivacySettings(prev => ({ ...prev, workVisibility: '公开互评' }))}
                    />
                    公开互评
                  </label>
                </div>
              </div>
              
              <div className="setting-item">
                <div className="setting-label">信息可见性：</div>
                <div className="setting-options">
                  <label>
                    <input 
                      type="radio" 
                      name="infoVisibility" 
                      value="匿名展示" 
                      checked={privacySettings.infoVisibility === '匿名展示'}
                      onChange={() => setPrivacySettings(prev => ({ ...prev, infoVisibility: '匿名展示' }))}
                    />
                    匿名展示
                  </label>
                  <label>
                    <input 
                      type="radio" 
                      name="infoVisibility" 
                      value="部分信息可见" 
                      checked={privacySettings.infoVisibility === '部分信息可见'}
                      onChange={() => setPrivacySettings(prev => ({ ...prev, infoVisibility: '部分信息可见' }))}
                    />
                    部分信息可见
                  </label>
                </div>
              </div>
              
              <div className="setting-item">
                <div className="setting-label">录音存储：</div>
                <div className="setting-options">
                  <label>
                    <input 
                      type="radio" 
                      name="recordingStorage" 
                      value="自动存储" 
                      checked={privacySettings.recordingStorage === '自动存储'}
                      onChange={() => setPrivacySettings(prev => ({ ...prev, recordingStorage: '自动存储' }))}
                    />
                    自动存储
                  </label>
                  <label>
                    <input 
                      type="radio" 
                      name="recordingStorage" 
                      value="仅存储重要录音" 
                      checked={privacySettings.recordingStorage === '仅存储重要录音'}
                      onChange={() => setPrivacySettings(prev => ({ ...prev, recordingStorage: '仅存储重要录音' }))}
                    />
                    仅存储重要录音
                  </label>
                  <label>
                    <input 
                      type="radio" 
                      name="recordingStorage" 
                      value="不存储" 
                      checked={privacySettings.recordingStorage === '不存储'}
                      onChange={() => setPrivacySettings(prev => ({ ...prev, recordingStorage: '不存储' }))}
                    />
                    不存储
                  </label>
                </div>
              </div>
              
              <button className="primary-button" onClick={handleSavePrivacySettings}>
                保存设置
              </button>
            </div>
          )}
          
          {/* 意见反馈 */}
          {activeMenu === 'feedback' && (
            <div className="feedback-section">
              <h3>意见反馈</h3>
              
              <div className="feedback-form">
                <div className="form-group">
                  <label>反馈内容：</label>
                  <textarea 
                    value={feedbackContent}
                    onChange={(e) => setFeedbackContent(e.target.value)}
                    placeholder="请输入您的意见或建议..."
                    rows={6}
                  />
                </div>
                
                <div className="form-group">
                  <label>上传截图（可选）：</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleFileSelect}
                  />
                  {selectedFile && <div className="selected-file">已选择：{selectedFile.name}</div>}
                </div>
                
                <button 
                  className="primary-button" 
                  onClick={handleSubmitFeedback}
                  disabled={!feedbackContent.trim()}
                >
                  提交反馈
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PersonalCenter;
import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import './Profile.css';

// 定义个人信息接口
interface PersonalInfo {
  name: string;
  studentId: string;
  major: string;
  grade: string;
  class: string;
  email: string;
  phone: string;
  topeLevel: string;
}

// 定义学习数据接口
interface LearningData {
  totalDuration: string;
  completedExercises: number;
  badges: number;
  weeklyGrowth: { date: string; score: number }[];
  fiveDimensionData: { name: string; value: number }[];
  badgesList: { id: string; name: string; icon: string; description: string }[];
}

// 定义任务接口
interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'completed' | 'expired';
  deadline: string;
  progress: number;
}

// 定义收藏接口
interface Favorite {
  id: string;
  title: string;
  type: 'article' | 'video' | 'exercise';
  date: string;
}

// 定义训练记录接口
interface TrainingRecord {
  id: string;
  type: '朗读' | '复述' | '陈述' | '演讲' | '辩论';
  date: string;
  duration: string;
  score: number;
  level: string;
}

// 定义考试记录接口
interface ExamRecord {
  id: string;
  name: string;
  date: string;
  score: number;
  level: string;
  ranking: number;
}

// 定义点评记录接口
interface CommentRecord {
  id: string;
  teacherName: string;
  date: string;
  content: string;
  rating: number;
  detailId: string;
}

// 定义组件属性接口
interface ProfileProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile') => void;
  userRole?: 'student' | 'teacher' | null;
}

const Profile: React.FC<ProfileProps> = ({ navigate }) => {
  // 个人信息状态
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: '学生姓名',
    studentId: '2021000001',
    major: '计算机科学与技术',
    grade: '2021级',
    class: '计算机1班',
    email: 'student@example.com',
    phone: '13800138000',
    topeLevel: '中级'
  });

  // 学习数据状态
  const [learningData] = useState<LearningData>({
    totalDuration: '24小时30分钟',
    completedExercises: 128,
    badges: 25,
    weeklyGrowth: [
      { date: '6-10', score: 65 },
      { date: '6-17', score: 68 },
      { date: '6-24', score: 72 },
      { date: '7-1', score: 75 },
      { date: '7-8', score: 78 },
      { date: '7-15', score: 82 },
      { date: '7-22', score: 85 }
    ],
    fiveDimensionData: [
      { name: '朗读', value: 85 },
      { name: '复述', value: 78 },
      { name: '陈述', value: 82 },
      { name: '演讲', value: 75 },
      { name: '辩论', value: 70 }
    ],
    badgesList: [
      { id: '1', name: '学习达人', icon: '🏆', description: '连续学习7天' },
      { id: '2', name: '朗读之星', icon: '🎤', description: '朗读练习100次' },
      { id: '3', name: '考试能手', icon: '📝', description: '模拟考试得分90+' },
      { id: '4', name: '学习新星', icon: '⭐', description: '新用户注册' },
      { id: '5', name: '社交达人', icon: '👥', description: '加入3个学习小组' }
    ]
  });

  // 我的任务状态
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: '完成TOPE A模拟考试', description: '练习TOPE A级别模拟题', status: 'pending', deadline: '2024-07-30', progress: 60 },
    { id: '2', title: '朗读练习5次', description: '完成5次标准朗读练习', status: 'completed', deadline: '2024-07-25', progress: 100 },
    { id: '3', title: '参加学习小组讨论', description: '在学习小组中发表3条以上评论', status: 'pending', deadline: '2024-08-05', progress: 0 }
  ]);

  // 我的收藏状态
  const [favorites, setFavorites] = useState<Favorite[]>([
    { id: '1', title: 'TOPE考试技巧指南', type: 'article', date: '2024-07-20' },
    { id: '2', title: '商务英语演讲技巧', type: 'video', date: '2024-07-18' },
    { id: '3', title: '高级朗读练习集', type: 'exercise', date: '2024-07-15' }
  ]);

  // 训练记录状态
  const [trainingRecords] = useState<TrainingRecord[]>([
    { id: '1', type: '朗读', date: '2024-07-25', duration: '03:45', score: 92, level: 'A' },
    { id: '2', type: '复述', date: '2024-07-24', duration: '02:30', score: 85, level: 'A' },
    { id: '3', type: '陈述', date: '2024-07-23', duration: '05:15', score: 88, level: 'B' }
  ]);

  // 考试记录状态
  const [examRecords] = useState<ExamRecord[]>([
    { id: '1', name: 'TOPE A模拟考试', date: '2024-07-20', score: 85, level: 'A', ranking: 12 },
    { id: '2', name: 'TOPE B模拟考试', date: '2024-07-10', score: 78, level: 'B', ranking: 25 },
    { id: '3', name: 'TOPE C模拟考试', date: '2024-06-30', score: 92, level: 'C', ranking: 5 }
  ]);

  // 隐私设置状态
  const [privacySettings, setPrivacySettings] = useState({
    profileVisible: true,
    learningDataVisible: true,
    trainingRecordsVisible: false,
    examRecordsVisible: false
  });

  // 点评记录状态
  const [commentRecords] = useState<CommentRecord[]>([
    { id: '1', teacherName: '王老师', date: '2024-07-25', content: '发音清晰，语速适中，继续保持！', rating: 4.8, detailId: '1001' },
    { id: '2', teacherName: '李老师', date: '2024-07-20', content: '逻辑结构清晰，观点明确，建议增加实例', rating: 4.5, detailId: '1002' },
    { id: '3', teacherName: '张老师', date: '2024-07-15', content: '词汇丰富，语法准确，但需要注意语调变化', rating: 4.3, detailId: '1003' }
  ]);

  // 当前选中的菜单
  const [activeMenu, setActiveMenu] = useState('personalInfo');

  // 处理菜单切换
  const handleMenuChange = (menu: string) => {
    setActiveMenu(menu);
  };

  // 处理个人信息保存
  const handleSavePersonalInfo = () => {
    // 这里可以添加保存逻辑，比如调用API
    alert('个人信息保存成功！');
  };

  // 处理头像上传
  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 这里可以添加上传逻辑
      alert('头像上传成功！');
    }
  };

  // 处理任务完成
  const handleCompleteTask = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: 'completed', progress: 100 } : task
    ));
  };

  // 处理取消收藏
  const handleRemoveFavorite = (favoriteId: string) => {
    setFavorites(favorites.filter(favorite => favorite.id !== favoriteId));
  };

  // 渲染个人信息
  const renderPersonalInfo = () => (
    <div className="personal-info-container">
      <div className="avatar-section">
        <div className="avatar">
          <img src="https://via.placeholder.com/150" alt="用户头像" />
        </div>
        <div className="avatar-actions">
          <input 
            type="file" 
            id="avatar-upload" 
            accept="image/*" 
            onChange={handleAvatarUpload} 
            style={{ display: 'none' }}
          />
          <label htmlFor="avatar-upload" className="btn-secondary">更换头像</label>
        </div>
      </div>
      
      <div className="info-form">
        <div className="form-row">
          <div className="form-group">
            <label>姓名</label>
            <input 
              type="text" 
              value={personalInfo.name} 
              onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>学号</label>
            <input 
              type="text" 
              value={personalInfo.studentId} 
              onChange={(e) => setPersonalInfo({ ...personalInfo, studentId: e.target.value })}
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>专业</label>
            <input 
              type="text" 
              value={personalInfo.major} 
              onChange={(e) => setPersonalInfo({ ...personalInfo, major: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>年级</label>
            <input 
              type="text" 
              value={personalInfo.grade} 
              onChange={(e) => setPersonalInfo({ ...personalInfo, grade: e.target.value })}
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>班级</label>
            <input 
              type="text" 
              value={personalInfo.class} 
              onChange={(e) => setPersonalInfo({ ...personalInfo, class: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>TOPE水平</label>
            <select 
              value={personalInfo.topeLevel} 
              onChange={(e) => setPersonalInfo({ ...personalInfo, topeLevel: e.target.value })}
            >
              <option value="初级">初级</option>
              <option value="中级">中级</option>
              <option value="高级">高级</option>
              <option value="精通">精通</option>
            </select>
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>邮箱</label>
            <input 
              type="email" 
              value={personalInfo.email} 
              onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>手机号</label>
            <input 
              type="tel" 
              value={personalInfo.phone} 
              onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
            />
          </div>
        </div>
        
        <div className="form-actions">
          <button className="btn-primary" onClick={handleSavePersonalInfo}>保存信息</button>
        </div>
      </div>
    </div>
  );

  // 渲染学习数据
  const renderLearningData = () => (
    <div className="learning-data-container">
      <div className="summary-stats">
        <div className="stat-card">
          <h3>{learningData.totalDuration}</h3>
          <p>累计学习时长</p>
        </div>
        <div className="stat-card">
          <h3>{learningData.completedExercises}</h3>
          <p>完成练习数</p>
        </div>
        <div className="stat-card">
          <h3>{learningData.badges}</h3>
          <p>获得徽章数</p>
        </div>
      </div>
      
      <div className="growth-chart">
        <h3>五维能力成长曲线</h3>
        <div className="chart-container">
          <svg width="100%" height="300">
            {/* 绘制网格线 */}
            {[0, 20, 40, 60, 80, 100].map((value) => (
              <g key={value}>
                <line 
                  x1="50" 
                  y1={300 - (value / 100) * 250} 
                  x2="550" 
                  y2={300 - (value / 100) * 250} 
                  stroke="#e0e0e0" 
                  strokeWidth="1"
                />
                <text 
                  x="30" 
                  y={305 - (value / 100) * 250} 
                  fontSize="12" 
                  fill="#666"
                  textAnchor="end"
                >
                  {value}
                </text>
              </g>
            ))}
            
            {/* 绘制坐标轴标签 */}
            <text x="300" y="290" fontSize="14" fill="#333" textAnchor="middle">能力维度</text>
            
            {/* 绘制五维能力数据 */}
            <g>
              {learningData.fiveDimensionData.map((item, index) => {
                const x = 50 + (index * 100);
                const y = 300 - (item.value / 100) * 250;
                return (
                  <g key={index}>
                    <circle cx={x} cy={y} r="8" fill="#4CAF50" />
                    <text x={x} y={y + 20} fontSize="12" fill="#333" textAnchor="middle">{item.name}</text>
                    <text x={x} y={y - 15} fontSize="12" fill="#4CAF50" textAnchor="middle">{item.value}</text>
                  </g>
                );
              })}
              
              {/* 绘制连接线 */}
              <path
                d={learningData.fiveDimensionData.map((item, index) => {
                  const x = 50 + (index * 100);
                  const y = 300 - (item.value / 100) * 250;
                  return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}
                stroke="#4CAF50"
                strokeWidth="2"
                fill="none"
              />
            </g>
          </svg>
        </div>
      </div>
      
      <div className="badges-wall">
        <h3>我的徽章墙</h3>
        <div className="badges-container">
          {learningData.badgesList.map((badge) => (
            <div key={badge.id} className="badge-item">
              <div className="badge-icon">{badge.icon}</div>
              <div className="badge-info">
                <h4>{badge.name}</h4>
                <p>{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // 渲染我的任务
  const renderTasks = () => (
    <div className="tasks-container">
      <div className="tasks-header">
        <h3>我的任务</h3>
        <div className="task-filter">
          <button className="btn-secondary">全部</button>
          <button className="btn-secondary">未完成</button>
          <button className="btn-secondary">已完成</button>
        </div>
      </div>
      
      <div className="tasks-list">
        {tasks.map((task) => (
          <div key={task.id} className="task-item">
            <div className="task-header">
              <h4>{task.title}</h4>
              <span className={`task-status ${task.status}`}>
                {task.status === 'pending' ? '进行中' : task.status === 'completed' ? '已完成' : '已过期'}
              </span>
            </div>
            <p className="task-description">{task.description}</p>
            <div className="task-meta">
              <span>截止日期: {task.deadline}</span>
              <div className="task-progress">
                <div className="progress-bar" style={{ width: `${task.progress}%` }}></div>
                <span>{task.progress}%</span>
              </div>
            </div>
            {task.status === 'pending' && (
              <button 
                className="btn-primary btn-small" 
                onClick={() => handleCompleteTask(task.id)}
              >
                标记完成
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  // 渲染我的收藏
  const renderFavorites = () => (
    <div className="favorites-container">
      <h3>我的收藏</h3>
      <div className="favorites-list">
        {favorites.map((favorite) => (
          <div key={favorite.id} className="favorite-item">
            <div className="favorite-info">
              <h4>{favorite.title}</h4>
              <div className="favorite-meta">
                <span className={`favorite-type ${favorite.type}`}>
                  {favorite.type === 'article' ? '文章' : favorite.type === 'video' ? '视频' : '练习'}
                </span>
                <span>{favorite.date}</span>
              </div>
            </div>
            <button 
              className="btn-danger btn-small" 
              onClick={() => handleRemoveFavorite(favorite.id)}
            >
              取消收藏
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  // 渲染训练记录
  const renderTrainingRecords = () => (
    <div className="training-records-container">
      <h3>训练记录</h3>
      <div className="training-records-list">
        {trainingRecords.map((record) => (
          <div key={record.id} className="training-record-item">
            <div className="record-info">
              <h4>{record.type}训练</h4>
              <div className="record-meta">
                <span>{record.date}</span>
                <span>{record.duration}</span>
              </div>
            </div>
            <div className="record-score">
              <span className={`score ${record.score >= 80 ? 'high' : record.score >= 60 ? 'medium' : 'low'}`}>
                {record.score}
              </span>
              <span className="level">{record.level}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // 渲染考试记录
  const renderExamRecords = () => (
    <div className="exam-records-container">
      <h3>考试记录</h3>
      <div className="exam-records-list">
        {examRecords.map((record) => (
          <div key={record.id} className="exam-record-item">
            <div className="record-info">
              <h4>{record.name}</h4>
              <div className="record-meta">
                <span>{record.date}</span>
                <span>排名: {record.ranking}</span>
              </div>
            </div>
            <div className="record-score">
              <span className={`score ${record.score >= 80 ? 'high' : record.score >= 60 ? 'medium' : 'low'}`}>
                {record.score}
              </span>
              <span className="level">{record.level}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // 渲染隐私设置
  const renderPrivacySettings = () => (
    <div className="privacy-settings-container">
      <h3>隐私设置</h3>
      <div className="settings-list">
        <div className="setting-item">
          <div className="setting-info">
            <h4>个人资料可见性</h4>
            <p>控制其他用户是否可以查看你的个人资料</p>
          </div>
          <div className="setting-control">
            <label className="switch">
              <input 
                type="checkbox" 
                checked={privacySettings.profileVisible} 
                onChange={(e) => setPrivacySettings({ ...privacySettings, profileVisible: e.target.checked })}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
        
        <div className="setting-item">
          <div className="setting-info">
            <h4>学习数据可见性</h4>
            <p>控制其他用户是否可以查看你的学习数据</p>
          </div>
          <div className="setting-control">
            <label className="switch">
              <input 
                type="checkbox" 
                checked={privacySettings.learningDataVisible} 
                onChange={(e) => setPrivacySettings({ ...privacySettings, learningDataVisible: e.target.checked })}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
        
        <div className="setting-item">
          <div className="setting-info">
            <h4>训练记录可见性</h4>
            <p>控制其他用户是否可以查看你的训练记录</p>
          </div>
          <div className="setting-control">
            <label className="switch">
              <input 
                type="checkbox" 
                checked={privacySettings.trainingRecordsVisible} 
                onChange={(e) => setPrivacySettings({ ...privacySettings, trainingRecordsVisible: e.target.checked })}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
        
        <div className="setting-item">
          <div className="setting-info">
            <h4>考试记录可见性</h4>
            <p>控制其他用户是否可以查看你的考试记录</p>
          </div>
          <div className="setting-control">
            <label className="switch">
              <input 
                type="checkbox" 
                checked={privacySettings.examRecordsVisible} 
                onChange={(e) => setPrivacySettings({ ...privacySettings, examRecordsVisible: e.target.checked })}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </div>
      
      <div className="setting-actions">
        <button className="btn-primary">保存设置</button>
      </div>
    </div>
  );

  // 渲染意见反馈
  const renderFeedback = () => (
    <div className="feedback-container">
      <h3>意见反馈</h3>
      <div className="feedback-form">
        <div className="form-group">
          <label>反馈类型</label>
          <select>
            <option value="bug">功能问题</option>
            <option value="suggestion">改进建议</option>
            <option value="other">其他问题</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>反馈内容</label>
          <textarea 
            rows={5} 
            placeholder="请详细描述您遇到的问题或建议..."
          ></textarea>
        </div>
        
        <div className="form-group">
          <label>上传截图 (可选)</label>
          <input type="file" accept="image/*" multiple />
        </div>
        
        <div className="form-actions">
          <button className="btn-primary">提交反馈</button>
        </div>
      </div>
    </div>
  );

  // 渲染点评记录
  const renderCommentRecords = () => (
    <div className="comment-records-container">
      <h3>点评记录</h3>
      <div className="comment-records-list">
        {commentRecords.map((record) => (
          <div key={record.id} className="comment-record-item">
            <div className="comment-info">
              <div className="comment-header">
                <h4>{record.teacherName}</h4>
                <span className="comment-date">{record.date}</span>
              </div>
              <p className="comment-content">{record.content}</p>
              <div className="comment-rating">
                {[...Array(5)].map((_, index) => (
                  <span 
                    key={index} 
                    className={`star ${index < Math.floor(record.rating) ? 'filled' : ''}`}
                  >
                    ★
                  </span>
                ))}
                <span>{record.rating}</span>
              </div>
            </div>
            <button className="btn-secondary btn-small">查看详情</button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="personal-center">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '个人中心', path: '/profile', onClick: () => navigate('profile') }
        ]} 
      />
      
      <div className="personal-center-container">
        <div className="side-menu">
          <ul>
            <li 
              className={activeMenu === 'personalInfo' ? 'active' : ''}
              onClick={() => handleMenuChange('personalInfo')}
            >
              个人信息
            </li>
            <li 
              className={activeMenu === 'learningData' ? 'active' : ''}
              onClick={() => handleMenuChange('learningData')}
            >
              学习数据
            </li>
            <li 
              className={activeMenu === 'tasks' ? 'active' : ''}
              onClick={() => handleMenuChange('tasks')}
            >
              我的任务
            </li>
            <li 
              className={activeMenu === 'favorites' ? 'active' : ''}
              onClick={() => handleMenuChange('favorites')}
            >
              我的收藏
            </li>
            <li 
              className={activeMenu === 'trainingRecords' ? 'active' : ''}
              onClick={() => handleMenuChange('trainingRecords')}
            >
              训练记录
            </li>
            <li 
              className={activeMenu === 'examRecords' ? 'active' : ''}
              onClick={() => handleMenuChange('examRecords')}
            >
              考试记录
            </li>
            <li 
              className={activeMenu === 'privacySettings' ? 'active' : ''}
              onClick={() => handleMenuChange('privacySettings')}
            >
              隐私设置
            </li>
            <li 
              className={activeMenu === 'feedback' ? 'active' : ''}
              onClick={() => handleMenuChange('feedback')}
            >
              意见反馈
            </li>
            <li 
              className={activeMenu === 'commentRecords' ? 'active' : ''}
              onClick={() => handleMenuChange('commentRecords')}
            >
              点评记录
            </li>
          </ul>
        </div>
        
        <div className="main-content">
          {activeMenu === 'personalInfo' && renderPersonalInfo()}
          {activeMenu === 'learningData' && renderLearningData()}
          {activeMenu === 'tasks' && renderTasks()}
          {activeMenu === 'favorites' && renderFavorites()}
          {activeMenu === 'trainingRecords' && renderTrainingRecords()}
          {activeMenu === 'examRecords' && renderExamRecords()}
          {activeMenu === 'privacySettings' && renderPrivacySettings()}
          {activeMenu === 'feedback' && renderFeedback()}
          {activeMenu === 'commentRecords' && renderCommentRecords()}
        </div>
      </div>
    </div>
  );
};

export default Profile;
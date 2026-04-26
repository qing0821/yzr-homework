import React, { useState, useEffect } from 'react';
import slide1 from "../assets/pexels-anntarazevich-8051958.jpg"
import slide2 from "../assets/pexels-polina-tankilevitch-6929348.jpg"
import slide3 from "../assets/pexels-brettjordan-7462587.jpg"

interface HomeProps {
  onLoginClick: () => void;
}

const Home: React.FC<HomeProps> = ({ onLoginClick }) => {
  // 轮播图状态管理
  const [hoveredSlide, setHoveredSlide] = useState<number | null>(null);
  const slides = [
    {
      title: '提升您的TOPE口语能力',
      description: '专业的TOPE口语学习平台，帮助您快速提升口语水平，自信应对考试',
      image: slide1
    },
    {
      title: 'AI智能评分与实时反馈',
      description: '采用先进的语音识别技术，为您的口语表现提供准确评分和改进建议',
      image: slide2
    },
    {
      title: '海量学习资源，随时练习',
      description: '丰富的口语练习材料，涵盖各种话题和场景，让您随时随地提升口语能力',
      image: slide3
    }
  ];


  // 状态管理
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showFriendsPanel, setShowFriendsPanel] = useState(false);
  // 好友右键菜单状态
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0 });
  const [selectedFriend, setSelectedFriend] = useState<number | null>(null);
  // 资源预览标签页状态
  const [activeResourceTab, setActiveResourceTab] = useState('公开课');

  // 资源数据
  const resources = {
    '公开课': [
      {
        id: 1,
        avatar: '杜',
        title: '近期写作考情分析及预测',
        time: '直播时间: 12月20日 16:45-17:30',
        teacher: '主讲: 杜斯迅'
      },
      {
        id: 2,
        avatar: 'I',
        title: 'Iris学姐的短期提分攻略',
        time: '直播时间: 12月21日 13:30-15:30',
        teacher: '主讲: Iris学姐'
      },
      {
        id: 3,
        avatar: '郭',
        title: '告别盲目刷题: 1个月听力破7的听力黑技巧',
        time: '直播时间: 12月15日 15:30-16:15',
        teacher: '主讲: 郭娜'
      }
    ],
    '核心课': [
      {
        id: 4,
        avatar: '李',
        title: 'TOPE口语核心句型精讲',
        time: '录播课程',
        teacher: '主讲: 李明'
      },
      {
        id: 5,
        avatar: '王',
        title: '词汇量突破与应用',
        time: '录播课程',
        teacher: '主讲: 王芳'
      },
      {
        id: 6,
        avatar: '张',
        title: '考试技巧与时间管理',
        time: '录播课程',
        teacher: '主讲: 张老师'
      }
    ]
  };

  // 标签页切换处理函数
  const handleTabChange = (tab: string) => {
    setActiveResourceTab(tab);
  };

  // 好友数据模拟
  const friends = [
    { id: 1, name: '张三', status: 'online', activity: '今日已卷2小时', avatar: '张' },
    { id: 2, name: '李四', status: 'online', activity: '本周已卷15小时', avatar: '李' },
    { id: 3, name: '王五', status: 'offline', activity: '3天前活跃', avatar: '王' },
    { id: 4, name: '赵六', status: 'online', activity: '今日已卷4小时', avatar: '赵' },
    { id: 5, name: '孙七', status: 'offline', activity: '1天前活跃', avatar: '孙' },
    { id: 6, name: '周八', status: 'online', activity: '昨天已卷3小时', avatar: '周' },
    { id: 7, name: '吴九', status: 'offline', activity: '5天前活跃', avatar: '吴' },
    { id: 8, name: '郑十', status: 'online', activity: '今日已卷1小时', avatar: '郑' },
    { id: 9, name: '钱一', status: 'online', activity: '今日已卷5小时', avatar: '钱' },
    { id: 10, name: '孙二', status: 'offline', activity: '2天前活跃', avatar: '孙' },
    { id: 11, name: '周三', status: 'online', activity: '本周已卷10小时', avatar: '周' },
    { id: 12, name: '吴四', status: 'online', activity: '昨天已卷2小时', avatar: '吴' },
    { id: 13, name: '郑五', status: 'offline', activity: '4天前活跃', avatar: '郑' },
    { id: 14, name: '王六', status: 'online', activity: '今日已卷3小时', avatar: '王' },
    { id: 15, name: '冯七', status: 'offline', activity: '1周前活跃', avatar: '冯' },
    { id: 16, name: '陈八', status: 'online', activity: '本周已卷8小时', avatar: '陈' },
    { id: 17, name: '褚九', status: 'online', activity: '今日已卷6小时', avatar: '褚' },
    { id: 18, name: '卫十', status: 'offline', activity: '5天前活跃', avatar: '卫' }
  ];

  // 右键菜单处理函数
  const handleRightClick = (e: React.MouseEvent, friendId: number) => {
    e.preventDefault();
    setSelectedFriend(friendId);
    setContextMenuPosition({ x: e.clientX, y: e.clientY });
    setShowContextMenu(true);
  };

  // 关闭右键菜单
  const handleCloseContextMenu = () => {
    setShowContextMenu(false);
    setSelectedFriend(null);
  };

  // 点击菜单选项
  const handleMenuOption = (action: string) => {
    if (selectedFriend) {
      console.log(`对好友 ${selectedFriend} 执行操作: ${action}`);
      // 这里可以添加具体的操作逻辑
      alert(`已选择对好友执行: ${action}`);
    }
    handleCloseContextMenu();
  };

  // 全局点击事件处理，点击其他区域关闭右键菜单
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // 检查点击目标是否在右键菜单或好友项内
      const isContextMenu = target.closest('.context-menu');
      const isFriendItem = target.closest('.friend-item');
      
      // 如果不在这些区域内，关闭右键菜单
      if (!isContextMenu && !isFriendItem) {
        handleCloseContextMenu();
      }
    };

    // 添加事件监听器
    document.addEventListener('click', handleGlobalClick);

    // 清理函数
    return () => {
      document.removeEventListener('click', handleGlobalClick);
    };
  }, [selectedFriend, showContextMenu]);

  return (
    <div className="home">
      {/* 下载APP选项卡 */}
      <div 
        className="download-app-sidebar"
        onClick={() => setShowDownloadModal(!showDownloadModal)}
      >
        下载APP
      </div>

      {/* 下载APP弹窗 */}
      <div className={`download-modal ${showDownloadModal ? 'active' : ''}`}>
        <h3>TOPE口语训练APP</h3>
        <p className="app-slogan">
          🚀 随时随地练口语，考试高分轻松拿！
          🎮 趣味练习，告别枯燥学习
          📊 AI评分，实时反馈进步
          👥 好友PK，一起卷起来！
        </p>
        <div className="download-buttons">
          <button className="download-btn apple">
            <span className="icon">🍎</span>
            <div>
              <div>下载</div>
              <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>App Store</div>
            </div>
          </button>
          <button className="download-btn android">
            <span className="icon">🤖</span>
            <div>
              <div>下载</div>
              <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Google Play</div>
            </div>
          </button>
        </div>
      </div>

      {/* 好友功能侧边栏 */}
      <div className="friends-sidebar">
        <div 
          className="friends-toggle"
          onClick={() => setShowFriendsPanel(!showFriendsPanel)}
        >
          👥
        </div>
        <div className={`friends-panel ${showFriendsPanel ? 'active' : ''}`}>
          <div className="friends-header">
            <h3>好友列表</h3>
            <div className="status-message">看看谁在偷偷卷🤫</div>
          </div>
          <div className="friends-actions">
            <button className="btn-small">添加好友</button>
            <button className="btn-small">查询ID</button>
          </div>
          <div className="friends-list">
            {friends.map(friend => (
              <div 
                key={friend.id} 
                className="friend-item"
                onContextMenu={(e) => handleRightClick(e, friend.id)}
              >
                <div className="friend-avatar">{friend.avatar}</div>
                <div className="friend-info">
                  <div className="friend-name">{friend.name}</div>
                  <div className={`friend-status ${friend.status}`}>{friend.status === 'online' ? '在线' : '离线'}</div>
                  <div className="friend-activity">{friend.activity}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 好友右键菜单 */}
      {showContextMenu && (
        <div 
          className="context-menu"
          style={{ top: `${contextMenuPosition.y}px`, left: `${contextMenuPosition.x}px` }}
          onClick={handleCloseContextMenu}
        >
          <div className="context-menu-item" onClick={() => handleMenuOption('查看资料')}>查看资料</div>
          <div className="context-menu-item" onClick={() => handleMenuOption('发起聊天')}>发起聊天</div>
          <div className="context-menu-item" onClick={() => handleMenuOption('邀请考试')}>邀请考试</div>
          <div className="context-menu-item" onClick={() => handleMenuOption('删除好友')}>删除好友</div>
        </div>
      )}



      {/* 大标题标语 */}
      <div className="slider-banner">
        <h1>TOPE 自习室</h1>
        <p>专业提升口语能力，轻松应对TOPE考试</p>
      </div>

      {/* 轮播图 - 三图重叠效果 */}
      <section className="hero-slider-overlap">
        <div className="slider-container-overlap">
          {slides.map((slide, index) => (
            <div 
              key={index} 
              className={`slide-overlap ${hoveredSlide === index ? 'active' : ''} ${index === 1 && hoveredSlide === null ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
              onMouseEnter={() => setHoveredSlide(index)}
              onMouseLeave={() => setHoveredSlide(null)}
            >
              <div className="slider-content-overlap">
                <h1>{slide.title}</h1>
                <p>{slide.description}</p>
                <div className="cta-buttons">
                  <button 
                    className="btn-primary"
                    onClick={onLoginClick}
                  >
                    立即开始
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 平台特色 */}
      <section className="features">
        <h2>平台特色</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>智能水平测试</h3>
            <p>精准评估您的口语水平，为您推荐个性化的学习计划</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>真实模拟考试</h3>
            <p>还原TOPE考试场景，帮助您熟悉考试流程和题型</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>丰富学习资源</h3>
            <p>提供海量口语学习材料，涵盖各种话题和场景</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI智能反馈</h3>
            <p>实时语音识别和评分，提供专业的口语改进建议</p>
          </div>
          {/* 学习社区功能卡片已隐藏 */}
          {/* <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>学习社区</h3>
            <p>与其他学习者交流经验，互相学习和鼓励</p>
          </div> */}
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>进度追踪</h3>
            <p>实时跟踪学习进度，记录您的成长历程</p>
          </div>
        </div>
      </section>



      {/* 资源预览 */}
      <section className="resources-preview">
        <div className="resources-container">
          <div className="resources-tabs">
            <button 
              className={`tab-btn ${activeResourceTab === '公开课' ? 'active' : ''}`}
              onClick={() => handleTabChange('公开课')}
            >
              公开课
            </button>
            <button 
              className={`tab-btn ${activeResourceTab === '核心课' ? 'active' : ''}`}
              onClick={() => handleTabChange('核心课')}
            >
              核心课
            </button>
          </div>
          <div className="resources-grid">
            {(resources as Record<string, typeof resources['公开课']>)[activeResourceTab].map(resource => (
              <div key={resource.id} className="resource-card">
                <div className="resource-avatar">{resource.avatar}</div>
                <div className="resource-info">
                  <div className="resource-title">{resource.title}</div>
                  <div className="resource-time">{resource.time}</div>
                  <div className="resource-teacher">{resource.teacher}</div>
                </div>
                <button className="resource-btn">
                  {activeResourceTab === '公开课' ? '预约直播' : '立即学习'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 统计数据 */}
      <section className="stats">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">10,000+</div>
            <div className="stat-label">注册用户</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">95%</div>
            <div className="stat-label">通过率</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">学习资源</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">AI支持</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
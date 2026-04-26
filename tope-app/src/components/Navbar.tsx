import React, { useState, useEffect } from 'react';

// 导入Page类型
interface NavbarProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback' | 'languagePartnerRoom' | 'studyGroup' | 'personalCenter' | 'teacherCenter' | 'examDetail' | 'room') => void;
  currentPage: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback' | 'languagePartnerRoom' | 'studyGroup' | 'personalCenter' | 'teacherCenter' | 'examDetail' | 'room';
  isLoggedIn: boolean;
  onLoginClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ navigate, currentPage, isLoggedIn, onLoginClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [newMessages, setNewMessages] = useState(3); // 模拟新消息数量

  // 监听滚动事件，改变导航栏背景
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 模拟查看消息
  const handleMessageClick = () => {
    setNewMessages(0);
    alert('查看消息');
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <div 
          className="navbar-logo"
          onClick={() => navigate('home')}
          style={{ cursor: 'pointer' }}
        >
          <h1>TOPE 自习室</h1>
        </div>
        <div className="navbar-menu">
          <span 
            className={`navbar-item ${currentPage === 'home' ? 'active' : ''}`} 
            onClick={() => navigate('home')}
            style={{ cursor: 'pointer' }}
          >
            首页
          </span>
          <span 
            className={`navbar-item ${currentPage === 'training' ? 'active' : ''}`} 
            onClick={() => navigate('training')}
            style={{ cursor: 'pointer' }}
          >
            专项训练
          </span>
          <span 
            className={`navbar-item ${currentPage === 'exam' ? 'active' : ''}`} 
            onClick={() => navigate('exam')}
            style={{ cursor: 'pointer' }}
          >
            模拟考试
          </span>
          <span 
            className={`navbar-item ${currentPage === 'resources' ? 'active' : ''}`} 
            onClick={() => navigate('resources')}
            style={{ cursor: 'pointer' }}
          >
            资源站
          </span>
          {/* 学习社区导航项已隐藏 */}
          {/* <span 
            className={`navbar-item ${currentPage === 'social' ? 'active' : ''}`} 
            onClick={() => navigate('social')}
            style={{ cursor: 'pointer' }}
          >
            学习社区
          </span> */}
          <span 
            className={`navbar-item ${currentPage === 'studyGroup' ? 'active' : ''}`} 
            onClick={() => navigate('studyGroup')}
            style={{ cursor: 'pointer' }}
          >
            学习小组
          </span>
          <span 
            className={`navbar-item ${currentPage === 'profile' ? 'active' : ''}`} 
            onClick={() => navigate('profile')}
            style={{ cursor: 'pointer' }}
          >
            个人中心
          </span>
        </div>
        <div className="navbar-auth">
          {isLoggedIn ? (
            <div className="navbar-user">
              <div className="message-center" onClick={handleMessageClick}>
                <span className="message-icon">📩</span>
                {newMessages > 0 && (
                  <span className="message-badge">{newMessages}</span>
                )}
              </div>
            </div>
          ) : (
            <button 
              className="navbar-auth-button"
              onClick={onLoginClick}
            >
              登录/注册
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
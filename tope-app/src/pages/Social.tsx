import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import './Social.css';

interface SocialProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile') => void;
}

const Social: React.FC<SocialProps> = ({ navigate }) => {
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0 });
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  // 排行榜数据
  const leaderboardData = [
    { id: 1, name: '张三', score: 1560, level: '高级', avatar: '👨‍🎓', online: true },
    { id: 2, name: '李四', score: 1420, level: '高级', avatar: '👩‍🎓', online: true },
    { id: 3, name: '王五', score: 1380, level: '中级', avatar: '👨‍🎓', online: false },
    { id: 4, name: '赵六', score: 1290, level: '中级', avatar: '👩‍🎓', online: true },
    { id: 5, name: '孙七', score: 1150, level: '中级', avatar: '👨‍🎓', online: false },
    { id: 6, name: '周八', score: 1080, level: '初级', avatar: '👩‍🎓', online: true },
    { id: 7, name: '吴九', score: 960, level: '初级', avatar: '👨‍🎓', online: true },
    { id: 8, name: '郑十', score: 890, level: '初级', avatar: '👩‍🎓', online: false },
    { id: 9, name: '钱一', score: 820, level: '初级', avatar: '👨‍🎓', online: true },
    { id: 10, name: '孙二', score: 760, level: '初级', avatar: '👩‍🎓', online: true },
  ];

  // 处理右键点击
  const handleContextMenu = (e: React.MouseEvent, username: string) => {
    e.preventDefault();
    setSelectedUser(username);
    setContextMenuPosition({ x: e.clientX, y: e.clientY });
    setShowContextMenu(true);
  };

  // 处理点击添加好友
  const handleAddFriend = () => {
    if (selectedUser) {
      alert(`已发送添加好友请求给${selectedUser}`);
      setShowContextMenu(false);
      setSelectedUser(null);
    }
  };

  // 点击页面其他地方关闭右键菜单
  const handleClickOutside = () => {
    setShowContextMenu(false);
    setSelectedUser(null);
  };

  // 点击空白处关闭菜单
  React.useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);
  return (
    <div className="social">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '学习小组', path: '/social', onClick: () => navigate('social') }
        ]} 
      />
      <h2>学习社区</h2>
      <div className="social-container">
        <div className="leaderboard">
          <h3>社区排行榜</h3>
          <p>查看社区中积分排名靠前的同学</p>
          <div className="leaderboard-table">
            <div className="leaderboard-header">
              <div className="rank-col">排名</div>
              <div className="user-col">用户</div>
              <div className="level-col">水平</div>
              <div className="score-col">积分</div>
              <div className="status-col">状态</div>
            </div>
            {leaderboardData.map((user, index) => (
              <div 
                key={user.id} 
                className={`leaderboard-row ${index < 3 ? 'top-three' : ''}`}
                onContextMenu={(e) => handleContextMenu(e, user.name)}
              >
                <div className="rank-col">
                  <span className={`rank-number ${index < 3 ? `rank-${index + 1}` : ''}`}>
                    {index + 1}
                  </span>
                </div>
                <div className="user-col">
                  <span className="user-avatar">{user.avatar}</span>
                  <span className="user-name">{user.name}</span>
                </div>
                <div className="level-col">
                  <span className={`level-badge level-${user.level.toLowerCase()}`}>
                    {user.level}
                  </span>
                </div>
                <div className="score-col">{user.score}</div>
                <div className="status-col">
                  <span className={`status-indicator ${user.online ? 'online' : 'offline'}`}>
                    {user.online ? '在线' : '离线'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="partner-matching">
          <h3>寻找训练伙伴</h3>
          <p>找到合适的TOPE B讨论训练伙伴，一起提升口语能力</p>
          <div className="matching-filters">
            <input type="text" placeholder="输入关键词" className="search-input" />
            <select className="filter-select">
              <option>所有水平</option>
              <option>初级</option>
              <option>中级</option>
              <option>高级</option>
            </select>
            <button className="btn-primary">查找伙伴</button>
          </div>
          
          <div className="partner-list">
            <div className="partner-card">
              <div className="partner-info">
                <h4>李同学</h4>
                <p>中级水平 | 想练习TOPE B讨论</p>
              </div>
              <button className="btn-small">发送邀请</button>
            </div>
            
            <div className="partner-card">
              <div className="partner-info">
                <h4>王同学</h4>
                <p>高级水平 | 可以帮助初级同学</p>
              </div>
              <button className="btn-small">发送邀请</button>
            </div>
          </div>
        </div>
        
        <div className="peer-evaluation">
          <h3>同伴互评</h3>
          <p>上传你的练习录音，获得同学的反馈和点赞</p>
          <button className="btn-primary">上传录音</button>
          
          <div className="evaluation-list">
            <div className="evaluation-card">
              <h4>TOPE A朗读练习 - 张同学</h4>
              <div className="audio-player">
                <button className="play-btn">▶️</button>
                <span>02:30</span>
              </div>
              <div className="evaluation-actions">
                <button className="like-btn">👍 12</button>
                <button className="comment-btn">💬 3</button>
              </div>
            </div>
            
            <div className="evaluation-card">
              <h4>TOPE B讨论 - 赵同学</h4>
              <div className="audio-player">
                <button className="play-btn">▶️</button>
                <span>05:45</span>
              </div>
              <div className="evaluation-actions">
                <button className="like-btn">👍 8</button>
                <button className="comment-btn">💬 2</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 右键菜单 */}
      {showContextMenu && (
        <div 
          className="context-menu"
          style={{
            position: 'fixed',
            left: contextMenuPosition.x,
            top: contextMenuPosition.y,
            zIndex: 1000
          }}
        >
          <div className="context-menu-item" onClick={handleAddFriend}>
            添加好友
          </div>
        </div>
      )}
    </div>
  );
};

export default Social;
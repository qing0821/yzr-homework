import React, { useState, useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import './LanguagePartnerRoom.css';

// 定义匹配状态类型
type MatchingStatus = 'idle' | 'matching' | 'success' | 'failed';

// 定义匹配条件接口
interface MatchingCriteria {
  levelRange: 'same' | 'similar' | 'all';
  practiceTime: 5 | 10 | 15 | 20;
}

// 定义历史匹配记录接口
interface MatchingHistory {
  id: number;
  timestamp: string;
  partnerName: string;
  partnerLevel: string;
  practiceTime: number;
  criteria: MatchingCriteria;
}

// 定义匹配成功的用户信息
interface MatchedUser {
  id: string;
  name: string;
  level: string;
  avatar: string;
}

// 定义讨论题目接口
interface DiscussionTopic {
  id: string;
  content: string;
  type: string;
}

interface LanguagePartnerRoomProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback' | 'languagePartnerRoom') => void;
}

const LanguagePartnerRoom: React.FC<LanguagePartnerRoomProps> = ({ navigate }) => {

  // 匹配状态
  const [matchingStatus, setMatchingStatus] = useState<MatchingStatus>('idle');
  
  // 匹配条件
  const [matchingCriteria, setMatchingCriteria] = useState<MatchingCriteria>({
    levelRange: 'similar',
    practiceTime: 10
  });
  
  // 匹配倒计时
  const [matchingCountdown, setMatchingCountdown] = useState(120);
  
  // 房间进入倒计时
  const [roomCountdown, setRoomCountdown] = useState(30);
  
  // 匹配成功的用户
  const [matchedUsers, setMatchedUsers] = useState<MatchedUser[]>([]);
  
  // 讨论题目
  const [discussionTopic, setDiscussionTopic] = useState<DiscussionTopic | null>(null);
  
  // 历史匹配记录
  const [history] = useState<MatchingHistory[]>([
    {
      id: 1,
      timestamp: '2023-11-15 14:30',
      partnerName: '李同学',
      partnerLevel: '中级',
      practiceTime: 10,
      criteria: { levelRange: 'similar', practiceTime: 10 }
    },
    {
      id: 2,
      timestamp: '2023-11-15 13:45',
      partnerName: '王同学',
      partnerLevel: '高级',
      practiceTime: 15,
      criteria: { levelRange: 'all', practiceTime: 15 }
    },
    {
      id: 3,
      timestamp: '2023-11-15 11:20',
      partnerName: '张同学',
      partnerLevel: '中级',
      practiceTime: 10,
      criteria: { levelRange: 'same', practiceTime: 10 }
    }
  ]);

  // 开始匹配
  const startMatching = () => {
    setMatchingStatus('matching');
    setMatchingCountdown(120);
  };

  // 取消匹配
  const cancelMatching = () => {
    setMatchingStatus('idle');
    setMatchingCountdown(120);
  };

  // 再次匹配（使用历史记录的条件）
  const matchAgain = (criteria: MatchingCriteria) => {
    setMatchingCriteria(criteria);
    startMatching();
  };

  // 举报用户
  const reportUser = (userId: string) => {
    console.log(`举报用户ID: ${userId}`);
    alert('已提交举报，请等待处理');
  };

  // 匹配倒计时逻辑
  useEffect(() => {
    if (matchingStatus === 'matching') {
      const timer = setInterval(() => {
        setMatchingCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            // 在回调函数中处理匹配失败
            setTimeout(() => setMatchingStatus('failed'), 0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [matchingStatus]);

  // 房间进入倒计时逻辑
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (matchingStatus === 'success') {
      // 使用函数式更新避免直接在effect中调用setState
      timer = setInterval(() => {
        setRoomCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [matchingStatus]);

  // 模拟匹配成功
  useEffect(() => {
    if (matchingStatus === 'matching') {
      const simulateMatch = setTimeout(() => {
        setMatchingStatus('success');
        setMatchedUsers([
          { id: 'user1', name: '匹配用户', level: '中级', avatar: '👤' },
          { id: 'user2', name: '其他用户', level: '中级', avatar: '👤' }
        ]);
        setDiscussionTopic({
          id: 'topic1',
          content: '讨论：你认为人工智能对未来教育的影响是什么？',
          type: 'TOPE B'
        });
        setRoomCountdown(30);
      }, 5000); // 5秒后模拟匹配成功
      return () => clearTimeout(simulateMatch);
    }
  }, [matchingStatus]);

  return (
    <div className="language-partner-room">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '语伴匹配房', path: '/language-partner', onClick: () => { /* 保持当前页面 */ } }
        ]} 
      />
      <h2>语伴匹配房</h2>
      
      {matchingStatus !== 'success' ? (
        <div className="matching-container">
          {/* 匹配设置区 */}
          <div className="matching-settings">
            <h3>匹配设置</h3>
            <div className="settings-group">
              <label>水平范围：</label>
              <div className="radio-group">
                <label>
                  <input 
                    type="radio" 
                    name="levelRange" 
                    value="same" 
                    checked={matchingCriteria.levelRange === 'same'}
                    onChange={() => setMatchingCriteria({...matchingCriteria, levelRange: 'same'})}
                    disabled={matchingStatus === 'matching'}
                  />
                  相同水平
                </label>
                <label>
                  <input 
                    type="radio" 
                    name="levelRange" 
                    value="similar" 
                    checked={matchingCriteria.levelRange === 'similar'}
                    onChange={() => setMatchingCriteria({...matchingCriteria, levelRange: 'similar'})}
                    disabled={matchingStatus === 'matching'}
                  />
                  相近水平
                </label>
                <label>
                  <input 
                    type="radio" 
                    name="levelRange" 
                    value="all" 
                    checked={matchingCriteria.levelRange === 'all'}
                    onChange={() => setMatchingCriteria({...matchingCriteria, levelRange: 'all'})}
                    disabled={matchingStatus === 'matching'}
                  />
                  所有水平
                </label>
              </div>
            </div>
            
            <div className="settings-group">
              <label>练习时间：</label>
              <div className="select-group">
                <select 
                  value={matchingCriteria.practiceTime}
                  onChange={(e) => setMatchingCriteria({...matchingCriteria, practiceTime: parseInt(e.target.value) as 5 | 10 | 15 | 20})}
                  disabled={matchingStatus === 'matching'}
                >
                  <option value={5}>5分钟</option>
                  <option value={10}>10分钟</option>
                  <option value={15}>15分钟</option>
                  <option value={20}>20分钟</option>
                </select>
              </div>
            </div>
            
            {matchingStatus === 'idle' && (
              <button 
                className="btn-primary match-button"
                onClick={startMatching}
              >
                开始匹配
              </button>
            )}
          </div>

          {/* 匹配状态区 */}
          <div className="matching-status">
            <h3>匹配状态</h3>
            {matchingStatus === 'idle' && (
              <div className="status-idle">
                <p>点击"开始匹配"按钮寻找语伴</p>
              </div>
            )}
            
            {matchingStatus === 'matching' && (
              <div className="status-matching">
                <div className="matching-progress">
                  <div className="progress-circle">
                    <div className="progress-text">{matchingCountdown}秒</div>
                  </div>
                </div>
                <p>正在寻找符合条件的语伴...</p>
                <button 
                  className="btn-secondary cancel-button"
                  onClick={cancelMatching}
                >
                  取消匹配
                </button>
              </div>
            )}
            
            {matchingStatus === 'failed' && (
              <div className="status-failed">
                <p>匹配失败，请重试</p>
                <button 
                  className="btn-primary retry-button"
                  onClick={startMatching}
                >
                  重新匹配
                </button>
              </div>
            )}
          </div>

          {/* 历史匹配区 */}
          <div className="matching-history">
            <h3>历史匹配</h3>
            <div className="history-list">
              {history.map((record) => (
                <div key={record.id} className="history-item">
                  <div className="history-info">
                    <p className="history-time">{record.timestamp}</p>
                    <p className="history-partner">与 {record.partnerName} ({record.partnerLevel}) 练习 {record.practiceTime} 分钟</p>
                  </div>
                  <button 
                    className="btn-small match-again-button"
                    onClick={() => matchAgain(record.criteria)}
                  >
                    再次匹配
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        // 匹配成功后显示讨论房间
        <div className="discussion-room">
          <h3>讨论房间</h3>
          <div className="room-info">
            <div className="topic-display">
              <h4>讨论题目：</h4>
              <p>{discussionTopic?.content}</p>
              <small>{discussionTopic?.type}</small>
            </div>
            
            <div className="room-timer">
              <p>即将进入房间：{roomCountdown}秒</p>
            </div>
            
            <div className="participants">
              <h4>参与者：</h4>
              <div className="user-list">
                {matchedUsers.map((user) => (
                  <div key={user.id} className="user-item">
                    <div className="user-avatar">{user.avatar}</div>
                    <div className="user-info">
                      <p>{user.name}</p>
                      <p>{user.level}</p>
                    </div>
                    <button 
                      className="btn-small report-button"
                      onClick={() => reportUser(user.id)}
                    >
                      举报
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              className="btn-primary enter-room-button"
              onClick={() => alert('进入讨论房间')}
            >
              立即进入房间
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguagePartnerRoom;
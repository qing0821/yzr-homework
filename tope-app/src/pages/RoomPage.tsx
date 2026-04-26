import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import './RoomPage.css';

// 定义房间接口
interface Room {
  id: string;
  name: string;
  type: string;
  host: string;
  participants: string[];
  status: 'waiting' | 'matching' | 'inProgress';
  createdAt: string;
}

interface RoomPageProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback' | 'languagePartnerRoom' | 'studyGroup' | 'personalCenter' | 'teacherCenter' | 'examDetail' | 'room') => void;
}

const RoomPage: React.FC<RoomPageProps> = ({ navigate }) => {
  // 房间相关状态
  const [roomId, setRoomId] = useState('');
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);
  const [isHost, setIsHost] = useState(true);
  
  // 模拟房间数据
  const [waitingRooms, setWaitingRooms] = useState<Room[]>([
    { 
      id: 'ABCD12', 
      name: '口语练习房间', 
      type: '讨论', 
      host: '张三', 
      participants: ['张三', '李四'], 
      status: 'waiting',
      createdAt: '2024-05-20 14:30'
    },
    { 
      id: 'LMN456', 
      name: '辩论技巧', 
      type: '辩论', 
      host: '王五', 
      participants: ['王五'], 
      status: 'waiting',
      createdAt: '2024-05-20 14:45'
    },
    { 
      id: 'XYZ789', 
      name: '商务英语', 
      type: '讨论', 
      host: '赵六', 
      participants: ['赵六', '孙七', '周八'], 
      status: 'waiting',
      createdAt: '2024-05-20 15:00'
    }
  ]);

  // 匹配相关状态
  const [isMatching, setIsMatching] = useState(false);
  const [matchCountdown, setMatchCountdown] = useState(30);

  // 创建房间
  const createRoom = () => {
    const newRoom: Room = {
      id: generateRoomId(),
      name: `我的房间_${new Date().getTime()}`,
      type: '讨论',
      host: '当前用户',
      participants: ['当前用户'],
      status: 'waiting',
      createdAt: new Date().toLocaleString()
    };
    setCurrentRoom(newRoom);
    setIsHost(true);
    // 这里可以添加创建房间的API调用
  };

  // 生成随机房间ID
  const generateRoomId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  // 加入房间
  const handleJoinRoom = () => {
    if (roomId.trim()) {
      // 查找房间
      const room = waitingRooms.find(r => r.id === roomId);
      if (room) {
        // 加入房间逻辑
        const updatedRoom = {
          ...room,
          participants: [...room.participants, '当前用户']
        };
        setCurrentRoom(updatedRoom);
        setIsHost(false);
        // 更新房间列表
        setWaitingRooms(waitingRooms.map(r => r.id === roomId ? updatedRoom : r));
        setRoomId('');
      } else {
        alert('房间不存在，请检查房间ID');
      }
    } else {
      alert('请输入房间ID');
    }
  };

  // 加入待开始房间
  const joinWaitingRoom = (room: Room) => {
    const updatedRoom = {
      ...room,
      participants: [...room.participants, '当前用户']
    };
    setCurrentRoom(updatedRoom);
    setIsHost(false);
    // 更新房间列表
    setWaitingRooms(waitingRooms.map(r => r.id === room.id ? updatedRoom : r));
  };

  // 邀请同学
  const inviteFriends = () => {
    if (currentRoom) {
      // 复制房间链接到剪贴板
      const roomLink = `${window.location.origin}/room/${currentRoom.id}`;
      navigator.clipboard.writeText(roomLink)
        .then(() => {
          alert(`房间链接已复制到剪贴板：${roomLink}`);
        })
        .catch(err => {
          console.error('无法复制链接:', err);
          alert(`房间ID：${currentRoom.id}\n请手动分享给同学`);
        });
    }
  };

  // 开始匹配
  const startMatching = () => {
    if (currentRoom) {
      // 更新房间状态为匹配中
      const updatedRoom: Room = {
        ...currentRoom,
        status: 'matching'
      };
      setCurrentRoom(updatedRoom);
      // 更新房间列表
      setWaitingRooms(waitingRooms.map(r => r.id === currentRoom.id ? updatedRoom : r));
      
      setIsMatching(true);
      setMatchCountdown(30);
      
      // 开始倒计时
      const timer = setInterval(() => {
        setMatchCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setIsMatching(false);
            // 匹配成功，更新房间状态和参与者
            const finalRoom: Room = {
              ...updatedRoom,
              participants: [...updatedRoom.participants, '匹配用户'],
              status: 'waiting'
            };
            setCurrentRoom(finalRoom);
            setWaitingRooms(waitingRooms.map(r => r.id === currentRoom.id ? finalRoom : r));
            alert('匹配成功！');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  // 直接开始
  const startDirectly = () => {
    if (currentRoom) {
      // 更新房间状态为进行中
      const updatedRoom: Room = {
        ...currentRoom,
        status: 'inProgress'
      };
      setCurrentRoom(updatedRoom);
      // 更新房间列表
      setWaitingRooms(waitingRooms.map(r => r.id === currentRoom.id ? updatedRoom : r));
      // 这里可以添加开始考试的逻辑
      alert('考试开始！');
    }
  };

  // 离开房间
  const leaveRoom = () => {
    if (currentRoom) {
      // 更新房间列表
      setWaitingRooms(waitingRooms.map(r => {
        if (r.id === currentRoom.id) {
          return {
            ...r,
            participants: r.participants.filter(p => p !== '当前用户')
          };
        }
        return r;
      }));
      setCurrentRoom(null);
    }
  };

  // 返回考试首页
  const backToExam = () => {
    navigate('exam');
  };

  return (
    <div className="room-page">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '模拟考试', path: '/exam', onClick: () => navigate('exam') },
          { label: '考试房间', path: '/room', onClick: () => navigate('room') }
        ]} 
      />
      <div className="room-container">
        <h2 className="room-title">TOPE B 考试房间</h2>

        {/* 房间控制面板 */}
        {!currentRoom ? (
          <>
            {/* 创建房间 */}
            <div className="create-room-section">
              <h3 className="section-title">创建房间</h3>
              <button className="btn-primary create-room-button" onClick={createRoom}>
                创建新房间
              </button>
            </div>

            {/* 加入房间 */}
            <div className="join-room-section">
              <h3 className="section-title">加入房间</h3>
              <div className="room-input-container">
                <input
                  type="text"
                  className="room-id-input"
                  placeholder="输入房间ID搜索"
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value)}
                />
                <button 
                  className="btn-secondary join-room-button"
                  onClick={handleJoinRoom}
                >
                  加入
                </button>
              </div>
            </div>

            {/* 待开始房间 */}
            <div className="waiting-rooms-section">
              <h3 className="section-title">待开始房间</h3>
              <div className="waiting-rooms-list">
                {waitingRooms.length > 0 ? (
                  waitingRooms.map((room) => (
                    <div key={room.id} className="waiting-room-item">
                      <div className="room-info">
                        <span className="room-id">{room.id}</span>
                        <span className="room-name">{room.name}</span>
                        <span className="room-type">{room.type}</span>
                        <span className="room-host">房主: {room.host}</span>
                        <span className="room-participants">
                          参与人数: {room.participants.length}
                        </span>
                      </div>
                      <button 
                        className="btn-secondary join-room-button"
                        onClick={() => joinWaitingRoom(room)}
                      >
                        加入
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="no-rooms-message">
                    暂无待开始房间
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* 当前房间信息 */}
            <div className="current-room-section">
              <h3 className="section-title">当前房间</h3>
              <div className="room-info-card">
                <div className="room-header">
                  <div className="room-basic-info">
                    <h4 className="room-title">{currentRoom.name}</h4>
                    <div className="room-id-display">房间ID: {currentRoom.id}</div>
                  </div>
                  <div className="room-status-badge">
                    {currentRoom.status === 'waiting' && '等待中'}
                    {currentRoom.status === 'matching' && '匹配中'}
                    {currentRoom.status === 'inProgress' && '进行中'}
                  </div>
                </div>
                
                <div className="room-details">
                  <div className="room-detail-item">
                    <span className="detail-label">房间类型:</span>
                    <span className="detail-value">{currentRoom.type}</span>
                  </div>
                  <div className="room-detail-item">
                    <span className="detail-label">房主:</span>
                    <span className="detail-value">{currentRoom.host}</span>
                  </div>
                  <div className="room-detail-item">
                    <span className="detail-label">创建时间:</span>
                    <span className="detail-value">{currentRoom.createdAt}</span>
                  </div>
                </div>
                
                {/* 参与者列表 */}
                <div className="participants-section">
                  <h4 className="participants-title">参与者 ({currentRoom.participants.length})</h4>
                  <div className="participants-list">
                    {currentRoom.participants.map((participant, index) => (
                      <div key={index} className="participant-item">
                        <div className="participant-avatar">
                          {participant.charAt(0)}
                        </div>
                        <div className="participant-name">
                          {participant}
                          {participant === currentRoom.host && ' (房主)'}
                          {participant === '当前用户' && ' (你)'}
                        </div>
                      </div>
                    ))}
                    {/* 空位置显示加号 */}
                    {Array.from({ length: 4 - currentRoom.participants.length }).map((_, index) => (
                      <div 
                        key={`empty-${index}`} 
                        className="empty-participant"
                        onClick={inviteFriends}
                      >
                        <div className="plus-icon">+</div>
                        <div className="empty-text">邀请同学</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 房间操作 */}
            <div className="room-actions-section">
              <h3 className="section-title">房间操作</h3>
              <div className="room-actions-container">
                {/* 邀请同学 */}
                <button 
                  className="btn-secondary action-button"
                  onClick={inviteFriends}
                  disabled={currentRoom.status !== 'waiting'}
                >
                  邀请同学
                </button>
                
                {/* 开始匹配 (人数小于等于2) */}
                {currentRoom.participants.length <= 2 && (
                  <button 
                    className="btn-primary action-button"
                    onClick={startMatching}
                    disabled={currentRoom.status !== 'waiting' || isMatching}
                  >
                    {isMatching ? `匹配中... ${matchCountdown}s` : '开始匹配'}
                  </button>
                )}
                
                {/* 直接开始 (人数大于等于2，仅房主可操作) */}
                {currentRoom.participants.length >= 2 && isHost && (
                  <button 
                    className="btn-primary action-button"
                    onClick={startDirectly}
                    disabled={currentRoom.status !== 'waiting'}
                  >
                    直接开始
                  </button>
                )}
                
                {/* 离开房间 */}
                <button 
                  className="btn-danger action-button"
                  onClick={leaveRoom}
                  disabled={currentRoom.status === 'inProgress'}
                >
                  离开房间
                </button>
              </div>
            </div>
          </>
        )}

        {/* 返回按钮 */}
        <div className="back-button-container">
          <button 
            className="btn-secondary back-button"
            onClick={backToExam}
          >
            返回考试首页
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoomPage;
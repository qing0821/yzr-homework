import React, { useState } from 'react';

interface AudioCardProps {
  id: string;
  title: string;
  username: string;
  userLevel: string;
  userAvatar?: string;
  duration: string;
  audioUrl: string;
  transcription?: string;
  likes: number;
}

const AudioCard: React.FC<AudioCardProps> = ({ 
  title, 
  username, 
  userLevel, 
  userAvatar,
  duration, 
  audioUrl, 
  transcription,
  likes
}) => {
  // 状态管理
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscription, setShowTranscription] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);

  // 处理播放按钮点击
  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
    // 模拟音频播放逻辑
    console.log(isPlaying ? '暂停播放' : '开始播放', audioUrl);
  };

  // 处理查看转录文本按钮点击
  const handleToggleTranscription = () => {
    setShowTranscription(!showTranscription);
  };

  // 生成用户头像（如果没有提供则使用默认头像）
  const renderUserAvatar = () => {
    if (userAvatar) {
      return (
        <div className="user-avatar">
          <img src={userAvatar} alt={username} />
          <div className="avatar-level-badge">{userLevel}</div>
        </div>
      );
    }
    // 默认头像，根据用户等级显示不同颜色
    const levelColors = {
      'A': '#e74c3c',
      'B': '#f39c12',
      'C': '#3498db',
      '基础': '#95a5a6',
      '进阶': '#3498db',
      '高级': '#27ae60'
    };
    return (
      <div className="user-avatar">
        <div 
          className="default-avatar"
          style={{ backgroundColor: levelColors[userLevel as keyof typeof levelColors] || '#95a5a6' }}
        >
          {username.charAt(0)}
        </div>
        <div 
          className="avatar-level-badge"
          style={{ backgroundColor: levelColors[userLevel as keyof typeof levelColors] || '#95a5a6' }}
        >
          {userLevel}
        </div>
      </div>
    );
  };

  return (
    <div className="audio-card">
      <div className="audio-card-header">
        <div className="audio-card-main">
          {renderUserAvatar()}
          <div className="audio-info">
            <h3 className="audio-title">{title}</h3>
            <div className="user-info">
              <span className="username">{username}</span>
              <span className="audio-stats">
                <span className="like-count">❤️ {likes}</span>
                <span className="audio-duration">{duration}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="audio-controls">
        <button 
          className={`play-btn ${isPlaying ? 'playing' : ''}`}
          onClick={handlePlayToggle}
        >
          {isPlaying ? '⏸️' : '▶️'}
        </button>
        <div className="audio-progress">
          <input
            type="range"
            min="0"
            max="100"
            value="0"
            className="progress-slider"
          />
          <div className="time-display">
            <span>00:00</span>
            <span>/{duration}</span>
          </div>
        </div>
        <div className="playback-rate">
          <select 
            value={playbackRate}
            onChange={(e) => setPlaybackRate(Number(e.target.value))}
          >
            <option value={0.5}>0.5x</option>
            <option value={0.75}>0.75x</option>
            <option value={1.0}>1.0x</option>
            <option value={1.25}>1.25x</option>
            <option value={1.5}>1.5x</option>
          </select>
        </div>
        {transcription && (
          <button 
            className="transcription-btn"
            onClick={handleToggleTranscription}
          >
            {showTranscription ? '隐藏文本' : '查看文本'}
          </button>
        )}
      </div>

      {showTranscription && transcription && (
        <div className="audio-transcription">
          <h4>转录文本</h4>
          <p>{transcription}</p>
        </div>
      )}
    </div>
  );
};

export default AudioCard;
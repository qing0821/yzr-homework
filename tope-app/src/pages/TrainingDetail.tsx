import React, { useState, useEffect } from 'react';

interface TrainingDetailProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback') => void;
  navigateToFeedback?: (audioUrl: string | null) => void;
  questionId: string;
  questionType: '朗读' | '复述' | '陈述';
  questionTitle: string;
  questionContent: string;
}

const TrainingDetail: React.FC<TrainingDetailProps> = ({ 
  navigate, 
  navigateToFeedback, 
  questionId, 
  questionType, 
  questionTitle, 
  questionContent 
}) => {
  // 状态管理
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [notes, setNotes] = useState('');
  const [highlightedText, setHighlightedText] = useState<string[]>([]);
  const [transcription, setTranscription] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [dialect, setDialect] = useState<'英式' | '美式'>('美式');
  const [showOriginalText, setShowOriginalText] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [isPlayingExaminer, setIsPlayingExaminer] = useState(false);
  // 材料音频状态
  const [isPlayingMaterial, setIsPlayingMaterial] = useState(false);
  const [materialCurrentTime, setMaterialCurrentTime] = useState(0);
  const [materialDuration] = useState(60); // 默认60秒
  const [showHighlightButton, setShowHighlightButton] = useState(false);
  const [highlightButtonPosition, setHighlightButtonPosition] = useState({ x: 0, y: 0 });
  const [selectedText, setSelectedText] = useState('');

  // 录音定时器
  useEffect(() => {
    let timer: number;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  // 格式化时间
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 处理录音开始/停止
  const handleToggleRecording = () => {
    if (isRecording) {
      // 模拟停止录音并生成转录文本
      setTranscription('This is a sample transcription of your recording. You did a great job with pronunciation but need to work on grammar.');
      // 模拟生成音频URL
      setAudioUrl('https://example.com/audio.mp3');
    } else {
      setRecordingTime(0);
      setTranscription('');
      setAudioUrl(null);
    }
    setIsRecording(prev => !prev);
  };

  // 处理文本选中和高亮
  const handleTextSelection = (_e: React.MouseEvent) => {
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed) {
      const selectedText = selection.toString().trim();
      if (selectedText) {
        setSelectedText(selectedText);
        // 获取选中区域的位置
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        setHighlightButtonPosition({
          x: rect.left + window.scrollX + rect.width / 2,
          y: rect.top + window.scrollY - 30
        });
        setShowHighlightButton(true);
      }
    } else {
      setShowHighlightButton(false);
    }
  };

  // 处理高亮按钮点击
  const handleHighlightClick = () => {
    if (selectedText && !highlightedText.includes(selectedText)) {
      setHighlightedText(prev => [...prev, selectedText]);
      // 高亮选中的文本
      const selection = window.getSelection();
      if (selection) {
        const range = selection.getRangeAt(0);
        const span = document.createElement('span');
        span.className = 'highlighted-text';
        span.style.backgroundColor = 'rgba(231, 76, 60, 0.2)';
        span.style.borderRadius = '3px';
        span.style.padding = '0 2px';
        try {
          range.surroundContents(span);
        } catch (e) {
          // 如果选择内容包含DOM节点，使用更安全的方式
          const fragment = range.extractContents();
          span.appendChild(fragment);
          range.insertNode(span);
        }
        selection.removeAllRanges();
      }
    }
    setShowHighlightButton(false);
    setSelectedText('');
  };

  // 点击页面其他地方关闭高亮按钮
  const handleClickOutside = (e: Event) => {
    const target = e.target as HTMLElement;
    if (!target.classList.contains('highlight-button')) {
      setShowHighlightButton(false);
    }
  };

  // 监听点击事件
  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  // 处理笔记变化
  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value);
  };

  // 处理退出按钮
  const handleExit = () => {
    // 模拟保存当前录音/笔记/高亮内容
    console.log('保存当前进度:', {
      questionId,
      notes,
      highlightedText,
      audioUrl,
      transcription
    });
    navigate('training');
  };

  // 处理提交按钮
  const handleSubmit = () => {
    // 模拟上传录音并生成AI反馈
    console.log('提交录音:', audioUrl);
    if (navigateToFeedback) {
      navigateToFeedback(audioUrl);
    } else {
      navigate('feedback');
    }
  };

  // 处理考官指令播放
  const handlePlayExaminer = () => {
    setIsPlayingExaminer(!isPlayingExaminer);
    // 模拟播放逻辑
    if (!isPlayingExaminer) {
      // 这里可以添加实际的音频播放代码
    }
  };

  // 处理复述材料播放
  const handlePlayMaterial = () => {
    setIsPlayingMaterial(!isPlayingMaterial);
    // 模拟播放逻辑
    if (!isPlayingMaterial) {
      // 这里可以添加实际的音频播放代码
    }
  };

  // 处理复述材料进度变化
  const handleMaterialProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMaterialCurrentTime(Number(e.target.value));
  };

  // 渲染材料/笔记区内容
  const renderContentArea = () => {
    switch (questionType) {
      case '朗读':
        return (
          <div className="content-container">
            <div className="material-section">
              <h3>朗读材料</h3>
              <div 
                className="content-text"
                onMouseUp={handleTextSelection}
              >
                {questionContent}
              </div>
            </div>
            <div className="transcription-section">
              <h3>语音转文字</h3>
              <textarea
                className="transcription-textarea"
                value={transcription}
                readOnly
                placeholder="开始录音后将显示转录文本"
              />
            </div>
          </div>
        );
      case '复述':
        return (
          <div className="content-container">
            <div className="audio-section">
              <h3>复述材料</h3>
              <div className="audio-controls">
                <button 
                  className="audio-play-btn"
                  onClick={handlePlayMaterial}
                >
                  {isPlayingMaterial ? '⏸️' : '▶️'}
                </button>
                <div className="audio-progress">
                  <input
                    type="range"
                    min="0"
                    max={materialDuration}
                    value={materialCurrentTime}
                    onChange={handleMaterialProgressChange}
                    className="progress-slider"
                  />
                  <div className="time-display">
                    <span>{formatTime(materialCurrentTime)}</span>
                    <span>/</span>
                    <span>{formatTime(materialDuration)}</span>
                  </div>
                </div>
                <div className="playback-rate">
                  <label>语速: </label>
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
              </div>
            </div>
            <div className="notes-section">
              <h3>笔记区域</h3>
              <textarea
                className="notes-textarea"
                value={notes}
                onChange={handleNotesChange}
                placeholder="在此处记录你的笔记..."
              />
            </div>
            <div className="transcription-section">
              <h3>语音转文字</h3>
              <textarea
                className="transcription-textarea"
                value={transcription}
                readOnly
                placeholder="开始录音后将显示转录文本"
              />
            </div>
          </div>
        );
      case '陈述':
        return (
          <div className="content-container">
            <div className="material-section">
              <h3>陈述题目</h3>
              <div 
                className="content-text"
                onMouseUp={handleTextSelection}
              >
                {questionTitle}
              </div>
            </div>
            <div className="notes-section">
              <h3>笔记区域</h3>
              <textarea
                className="notes-textarea"
                value={notes}
                onChange={handleNotesChange}
                placeholder="在此处记录你的笔记..."
              />
            </div>
            <div className="transcription-section">
              <h3>语音转文字</h3>
              <textarea
                className="transcription-textarea"
                value={transcription}
                readOnly
                placeholder="开始录音后将显示转录文本"
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="training-detail-page">
      <div className="training-detail-container">
        {/* 考官交互区（左边1/2） */}
        <div className="examiner-interaction">
          {/* 上2/3为虚拟考官 */}
          <div className="virtual-examiner">
            <div className="examiner-avatar">👨‍🏫</div>
            <div className="audio-bar">
              <button 
                className="audio-play-btn"
                onClick={handlePlayExaminer}
              >
                {isPlayingExaminer ? '⏸️' : '▶️'}
              </button>
              <div className="audio-progress">
                <div className="audio-progress-bar">
                  <div className="audio-progress-fill"></div>
                </div>
              </div>
              <div className="audio-controls">
                <select 
                  className="dialect-select"
                  value={dialect}
                  onChange={(e) => setDialect(e.target.value as '英式' | '美式')}
                >
                  <option value="英式">英式</option>
                  <option value="美式">美式</option>
                </select>
                <button 
                  className="original-text-btn"
                  onClick={() => setShowOriginalText(!showOriginalText)}
                >
                  {showOriginalText ? '隐藏原文' : '查看原文'}
                </button>
              </div>
            </div>
            {showOriginalText && (
              <div className="original-text">
                <h4>指令原文</h4>
                <p>请{questionType}以下内容：{questionContent}</p>
              </div>
            )}
          </div>
          
          {/* 下1/3为虚拟用户 */}
          <div className="virtual-user">
            <div className="user-avatar">👤</div>
            <div className="recording-controls">
              <button 
                className={`record-btn ${isRecording ? 'recording' : ''}`}
                onClick={handleToggleRecording}
              >
                {isRecording ? '⏹️ 停止录音' : '🎙️ 开始录音'}
              </button>
              {isRecording && (
                <div className="recording-time">
                  {formatTime(recordingTime)}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 材料/笔记区（右边1/2） */}
        <div className="material-notes-area">
          {renderContentArea()}
        </div>
      </div>

      {/* 高亮按钮 */}
      {showHighlightButton && (
        <button 
          className="highlight-button"
          onClick={handleHighlightClick}
          style={{
            position: 'fixed',
            left: highlightButtonPosition.x,
            top: highlightButtonPosition.y,
            transform: 'translateX(-50%)',
            zIndex: 1000,
            backgroundColor: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '20px',
            padding: '6px 16px',
            fontSize: '14px',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
          }}
        >
          高亮
        </button>
      )}

      {/* 底部按钮 */}
      <div className="bottom-buttons">
        <button className="exit-btn" onClick={handleExit}>
          退出
        </button>
        <button 
          className="submit-btn"
          onClick={handleSubmit}
          disabled={!audioUrl}
        >
          提交
        </button>
      </div>
    </div>
  );
};

export default TrainingDetail;
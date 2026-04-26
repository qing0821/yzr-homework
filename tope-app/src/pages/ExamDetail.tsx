import React, { useState, useEffect } from 'react';

interface ExamDetailProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback' | 'languagePartnerRoom' | 'examDetail') => void;
  navigateToFeedback?: (audioUrl: string | null) => void;
  questionId: string;
  questionType: '朗读' | '复述' | '陈述' | '讨论' | '演讲';
  questionTitle: string;
  questionContent: string;
}

const ExamDetail: React.FC<ExamDetailProps> = ({ 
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
  const [transcription, setTranscription] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [dialect, setDialect] = useState<'英式' | '美式'>('美式');
  const [showOriginalText, setShowOriginalText] = useState(false);
  const [isPlayingExaminer, setIsPlayingExaminer] = useState(false);
  // 材料音频状态
  const [isPlayingMaterial, setIsPlayingMaterial] = useState(false);
  const [materialCurrentTime, setMaterialCurrentTime] = useState(0);
  const [materialDuration] = useState(60); // 默认60秒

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
      audioUrl,
      transcription
    });
    navigate('exam');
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
              <div className="content-text">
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
              <div className="content-text">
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
      case '讨论':
        return (
          <div className="content-container">
            <div className="material-section">
              <h3>讨论题目</h3>
              <div className="content-text">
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
      case '演讲':
        return (
          <div className="content-container">
            <div className="material-section">
              <h3>演讲题目</h3>
              <div className="content-text">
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
                {questionType === '朗读' && (
                  <button 
                    className="original-text-btn"
                    onClick={() => setShowOriginalText(!showOriginalText)}
                  >
                    {showOriginalText ? '隐藏原文' : '查看原文'}
                  </button>
                )}
              </div>
            </div>
            {showOriginalText && questionType === '朗读' && (
              <div className="original-text">
                <h4>朗读原文</h4>
                <p>{questionContent}</p>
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

      {/* 底部按钮 */}
      <div className="bottom-buttons">
        <button className="exit-btn" onClick={handleExit}>
          退出考试
        </button>
        <button 
          className="submit-btn"
          onClick={handleSubmit}
          disabled={!audioUrl}
        >
          提交答案
        </button>
      </div>
    </div>
  );
};

export default ExamDetail;
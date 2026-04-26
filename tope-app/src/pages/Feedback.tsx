import React, { useState } from 'react';
import AudioListModal from '../components/AudioListModal';

interface FeedbackProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback') => void;
  questionId: string;
  questionType: '朗读' | '复述' | '陈述';
  userAudio: string | null;
}

interface AbilityScore {
  name: string;
  score: number;
  description: string;
}

interface ErrorItem {
  type: string;
  description: string;
}

interface ImprovementSuggestion {
  type: string;
  suggestion: string;
}

const Feedback: React.FC<FeedbackProps> = ({ 
  navigate, 
  questionType 
}) => {
  // 状态管理
  const [isFavorite, setIsFavorite] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showAudioModal, setShowAudioModal] = useState(false);
  const [shareOption, setShareOption] = useState<'不分享' | '匿名分享' | '实名分享'>('不分享');

  // 模拟五维能力评分数据
  const abilityScores: AbilityScore[] = [
    { name: '发音', score: 8, description: '发音清晰，基本准确' },
    { name: '语法', score: 5, description: '语法错误较多，影响理解' },
    { name: '逻辑', score: 7, description: '逻辑连贯，但结构不够清晰' },
    { name: '用词', score: 6, description: '用词基本准确，但缺乏多样性' },
    { name: '流利度', score: 9, description: '表达流利，停顿自然' }
  ];

  // 模拟错误定位数据
  const errorItems: ErrorItem[] = [
    { type: '发音', description: '/θ/ 发音不准确，出现 3 次' },
    { type: '语法', description: '一般过去时与现在完成时混淆' },
    { type: '用词', description: '高频词汇重复使用' }
  ];

  // 模拟改进建议数据
  const improvementSuggestions: ImprovementSuggestion[] = [
    { 
      type: '发音', 
      suggestion: '建议练习包含 /θ/ 的核心词汇：think、three，配套训练素材链接' 
    },
    { 
      type: '语法', 
      suggestion: '复习一般过去时与现在完成时的区别，完成相关练习' 
    },
    { 
      type: '用词', 
      suggestion: '学习同义词替换，丰富词汇表达' 
    }
  ];

  // 处理收藏按钮点击
  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    // 模拟保存到个人中心
    console.log('反馈已收藏:', !isFavorite);
  };

  // 处理返回按钮点击
  const handleBack = () => {
    navigate('trainingDetail');
  };

  // 处理邀请老师反馈按钮点击
  const handleInviteTeacher = () => {
    console.log('邀请老师反馈');
    // 这里可以实现邀请老师的逻辑
  };

  // 处理完成练习按钮点击
  const handleComplete = () => {
    setShowShareModal(true);
  };

  // 处理分享选项选择
  const handleShareSelect = (option: '不分享' | '匿名分享' | '实名分享') => {
    setShareOption(option);
    setShowShareModal(false);
    // 模拟分享逻辑
    console.log('分享选项:', option);
    
    // 根据选择的分享选项进行不同处理
    if (option === '不分享') {
      // 不分享直接返回专项训练界面
      navigate('training');
    } else {
      // 分享成功后显示提示，然后返回专项训练界面
      alert('分享成功！');
      navigate('training');
    }
  };

  return (
    <div className="feedback-page">
      {/* 顶端导航栏 */}
      <div className="feedback-header">
        <button className="back-btn" onClick={handleBack}>
          返回训练
        </button>
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavorite}
        >
          {isFavorite ? '★ 已收藏' : '☆ 收藏反馈'}
        </button>
      </div>

      {/* 核心反馈卡片 */}
      <div className="feedback-card">
        {/* 卡片上1/2：五维能力评分卡 */}
        <div className="ability-scores">
          <h3>五维能力评分</h3>
          <div className="scores-container">
            {abilityScores.map((ability, index) => (
              <div key={index} className="ability-item">
                <div className="ability-info">
                  <div className="ability-name">{ability.name}</div>
                  <div className={`ability-score ${ability.score < 6 ? 'low-score' : ''}`}>
                    {ability.score}
                  </div>
                </div>
                <div className="ability-progress-container">
                  <div className="ability-progress">
                    <div 
                      className="ability-progress-fill"
                      style={{ 
                        width: `${ability.score * 10}%`,
                        backgroundColor: ability.score < 6 ? '#e74c3c' : '#3498db'
                      }}
                    />
                  </div>
                  <div className="ability-description">{ability.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 卡片下1/2：AI实时反馈文本区 */}
        <div className="ai-feedback">
          <h3>AI反馈</h3>
          
          {/* 总体评价 */}
          <div className="feedback-section">
            <h4>总体评价</h4>
            <p className="overall-feedback">
              你的{questionType}表现良好，表达流利自然，但在语法准确性和发音细节方面仍有提升空间。
            </p>
          </div>

          {/* 错误定位 */}
          <div className="feedback-section">
            <h4>错误定位</h4>
            <div className="error-list">
              {errorItems.map((error, index) => (
                <div key={index} className="error-item">
                  <span className="error-type">{error.type}：</span>
                  <span className="error-description">{error.description}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 改进建议 */}
          <div className="feedback-section">
            <h4>改进建议</h4>
            <div className="suggestion-list">
              {improvementSuggestions.map((suggestion, index) => (
                <div key={index} className="suggestion-item">
                  <span className="suggestion-type">{suggestion.type}：</span>
                  <span className="suggestion-description">{suggestion.suggestion}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 卡片最底端：按钮 */}
        <div className="feedback-card-footer">
          <button className="invite-teacher-btn" onClick={handleInviteTeacher}>
            邀请老师反馈
          </button>
          <button className="demo-audio-btn" onClick={() => setShowAudioModal(true)}>
            示范录音
          </button>
          <button className="complete-btn" onClick={handleComplete}>
            完成练习
          </button>
        </div>
      </div>

      {/* 分享录音对话框 */}
      {showShareModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>是否分享我的录音？</h3>
            <div className="share-options">
              <button 
                className="share-option-btn"
                onClick={() => handleShareSelect('不分享')}
              >
                不分享
              </button>
              <button 
                className="share-option-btn"
                onClick={() => handleShareSelect('匿名分享')}
              >
                匿名分享
              </button>
              <button 
                className="share-option-btn"
                onClick={() => handleShareSelect('实名分享')}
              >
                实名分享
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 示例音频收听卡片 */}
      <AudioListModal 
        isOpen={showAudioModal}
        onClose={() => setShowAudioModal(false)}
        shareOption={shareOption}
        currentUserId="current-user-123"
        questionId={undefined}
        questionType={questionType}
      />
    </div>
  );
};

export default Feedback;
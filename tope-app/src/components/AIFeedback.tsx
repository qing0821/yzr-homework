import React, { useState } from 'react';

interface AIFeedbackProps {
  onFeedbackGenerated?: (feedback: AIFeedbackResult) => void;
}

interface AIFeedbackResult {
  overallScore: number;
  pronunciationScore: number;
  fluencyScore: number;
  contentScore: number;
  grammarScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

const AIFeedback: React.FC<AIFeedbackProps> = ({ 
  onFeedbackGenerated 
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedback, setFeedback] = useState<AIFeedbackResult | null>(null);

  // 模拟AI分析功能
  const simulateAIAnalysis = () => {
    setIsAnalyzing(true);
    
    // 模拟分析过程
    setTimeout(() => {
      const feedbackResult: AIFeedbackResult = {
        overallScore: Math.floor(Math.random() * 30) + 70, // 70-100分
        pronunciationScore: Math.floor(Math.random() * 30) + 70,
        fluencyScore: Math.floor(Math.random() * 30) + 70,
        contentScore: Math.floor(Math.random() * 30) + 70,
        grammarScore: Math.floor(Math.random() * 30) + 70,
        strengths: [
          '发音清晰，大部分单词发音准确',
          '表达流畅，停顿自然',
          '内容有条理，逻辑清晰',
          '语法使用基本正确',
          '词汇量丰富，能够准确表达思想'
        ].sort(() => Math.random() - 0.5).slice(0, 3),
        weaknesses: [
          '个别单词发音不准确，如 "specific"',
          '语速偶尔过快，影响理解',
          '部分句子结构可以更丰富',
          '连接词使用较少，过渡不够自然',
          '专业词汇需要加强'
        ].sort(() => Math.random() - 0.5).slice(0, 2),
        suggestions: [
          '针对发音不准确的单词进行专项练习',
          '适当控制语速，注意停顿和重音',
          '尝试使用更多连接词，如 "however", "therefore"',
          '练习更复杂的句子结构，如定语从句和状语从句',
          '增加专业词汇的积累和使用'
        ].sort(() => Math.random() - 0.5).slice(0, 3)
      };
      
      setFeedback(feedbackResult);
      setIsAnalyzing(false);
      
      if (onFeedbackGenerated) {
        onFeedbackGenerated(feedbackResult);
      }
    }, 2000);
  };

  return (
    <div className="ai-feedback">
      <div className="ai-feedback-header">
        <h3>AI智能反馈</h3>
        <button 
          className="btn btn-primary"
          onClick={simulateAIAnalysis}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? '分析中...' : '获取AI反馈'}
        </button>
      </div>

      {isAnalyzing && (
        <div className="ai-analyzing">
          <div className="ai-analyzing-spinner"></div>
          <p>AI正在分析您的口语表现...</p>
        </div>
      )}

      {feedback && !isAnalyzing && (
        <div className="ai-feedback-content">
          {/* 总体评分 */}
          <div className="ai-feedback-overall">
            <div className="overall-score">
              <span className="score-number">{feedback.overallScore}</span>
              <span className="score-label">总体评分</span>
            </div>
            <div className="score-badge">
              {feedback.overallScore >= 90 ? '优秀' : 
               feedback.overallScore >= 80 ? '良好' : 
               feedback.overallScore >= 70 ? '中等' : '需要改进'}
            </div>
          </div>

          {/* 分项评分 */}
          <div className="ai-feedback-details">
            <h4>分项评分</h4>
            <div className="score-grid">
              <div className="score-item">
                <span className="score-label">发音</span>
                <div className="score-bar-container">
                  <div 
                    className="score-bar" 
                    style={{ width: `${feedback.pronunciationScore}%` }}
                  ></div>
                </div>
                <span className="score-value">{feedback.pronunciationScore}</span>
              </div>
              <div className="score-item">
                <span className="score-label">流利度</span>
                <div className="score-bar-container">
                  <div 
                    className="score-bar" 
                    style={{ width: `${feedback.fluencyScore}%` }}
                  ></div>
                </div>
                <span className="score-value">{feedback.fluencyScore}</span>
              </div>
              <div className="score-item">
                <span className="score-label">内容</span>
                <div className="score-bar-container">
                  <div 
                    className="score-bar" 
                    style={{ width: `${feedback.contentScore}%` }}
                  ></div>
                </div>
                <span className="score-value">{feedback.contentScore}</span>
              </div>
              <div className="score-item">
                <span className="score-label">语法</span>
                <div className="score-bar-container">
                  <div 
                    className="score-bar" 
                    style={{ width: `${feedback.grammarScore}%` }}
                  ></div>
                </div>
                <span className="score-value">{feedback.grammarScore}</span>
              </div>
            </div>
          </div>

          {/* 优势和建议 */}
          <div className="ai-feedback-comments">
            <div className="comments-section">
              <h4>优势</h4>
              <ul className="comments-list">
                {feedback.strengths.map((strength, index) => (
                  <li key={index} className="comment-item strength">
                    <span className="comment-icon">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="comments-section">
              <h4>建议</h4>
              <ul className="comments-list">
                {feedback.suggestions.map((suggestion, index) => (
                  <li key={index} className="comment-item suggestion">
                    <span className="comment-icon">💡</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIFeedback;
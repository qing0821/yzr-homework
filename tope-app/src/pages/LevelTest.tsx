import React, { useState, useRef, useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumb';

interface LevelTestProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile') => void;
}

const LevelTest: React.FC<LevelTestProps> = ({ navigate }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isRecording, setIsRecording] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [testResult, setTestResult] = useState<{
    level: string;
    scores: {
      pronunciation: number;
      grammar: number;
      logic: number;
      vocabulary: number;
      fluency: number;
    };
    weakPoints: string[];
    studyPlan: string[];
    recommendedResources: {
      title: string;
      duration: string;
    }[];
  } | null>(null);
  
  // 选项卡状态管理
  const [activeTab, setActiveTab] = useState('test-result-tab');
  
  // 示例音频数据
  const sampleAudios = [
    { id: 1, title: 'TOPE 发音示范', author: '专业讲师', level: 'A', duration: '5:30', likes: 128 },
    { id: 2, title: '商务英语对话示例', author: '外籍教师', level: 'B', duration: '8:15', likes: 95 },
    { id: 3, title: '学术演讲范例', author: '大学教授', level: 'C', duration: '12:45', likes: 210 },
    { id: 4, title: '日常英语会话', author: '语言专家', level: 'A', duration: '6:20', likes: 156 },
    { id: 5, title: '面试技巧指导', author: '职业规划师', level: 'B', duration: '10:30', likes: 187 }
  ];
  
  // 处理选项卡切换
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };
  
  const countdownRef = useRef<number | null>(null);

  // 测试题目
  const testQuestions = {
    reading: {
      text: 'Artificial intelligence (AI) is rapidly transforming various aspects of our society, from healthcare and finance to education and entertainment. This technology enables machines to perform tasks that typically require human intelligence, such as visual perception, speech recognition, decision-making, and language translation. As AI continues to advance, it promises to enhance productivity, improve quality of life, and solve complex problems. However, it also raises important ethical considerations about privacy, job displacement, and the potential misuse of powerful AI systems. Balancing innovation with responsible development is crucial for ensuring that AI benefits humanity as a whole.'
    },
    discussion: {
      topic: 'What are the most significant benefits and challenges of artificial intelligence in modern society? Discuss with specific examples.'
    }
  };

  // 启动倒计时
  const startCountdown = (seconds: number) => {
    setCountdown(seconds);
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
    }
    countdownRef.current = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownRef.current!);
          // 倒计时结束时自动停止录音或思考状态
          setTimeout(() => {
            if (isRecording) setIsRecording(false);
            if (isThinking) setIsThinking(false);
          }, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // 处理录音
  const handleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      setHasRecorded(true);
      // 短文录音题倒计时2分钟，陈述题录音倒计时1.5分钟
      const seconds = currentStep === 1 ? 120 : 90;
      startCountdown(seconds);
    } else {
      setIsRecording(false);
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
    }
  };

  // 处理开始构思
  const handleStartThinking = () => {
    setIsThinking(true);
    // 构思倒计时1分钟
    startCountdown(60);
  };

  // 处理下一步
  const handleNext = () => {
    if (currentStep === 1) {
      // 短文录音题完成，进入陈述题目
      setCurrentStep(2);
      setIsRecording(false);
      setHasRecorded(false);
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
    } else if (currentStep === 2) {
      // 陈述题目完成，显示测试结果
      generateTestResult();
    }
  };

  // 生成测试结果
  const generateTestResult = () => {
    const level = ['基础级', '进阶级', '高级', '精通级'][Math.floor(Math.random() * 4)];
    const scores = {
      pronunciation: Math.floor(Math.random() * 40) + 60, // 60-100
      grammar: Math.floor(Math.random() * 40) + 60,
      logic: Math.floor(Math.random() * 40) + 60,
      vocabulary: Math.floor(Math.random() * 40) + 60,
      fluency: Math.floor(Math.random() * 40) + 60
    };
    
    // 找出短板
    const weakPoints = [];
    if (scores.pronunciation < 80) weakPoints.push('发音准确性需要提高');
    if (scores.grammar < 80) weakPoints.push('语法结构需要加强');
    if (scores.logic < 80) weakPoints.push('表达逻辑需要梳理');
    if (scores.vocabulary < 80) weakPoints.push('词汇多样性不足');
    if (scores.fluency < 80) weakPoints.push('口语流利度有待提升');
    
    // 学习计划
    const studyPlan = [
      '周一：TOPE B 陈述训练 30 分钟',
      '周二：发音专项练习 20 分钟',
      '周三：语法结构复习 25 分钟',
      '周四：逻辑表达训练 30 分钟',
      '周五：词汇扩展学习 20 分钟',
      '周六：模拟测试 1 次',
      '周日：错题总结与反思'
    ];
    
    // 推荐资源
    const recommendedResources = [
      { title: 'TOPE 发音提分秘籍', duration: '15:30' },
      { title: '口语逻辑表达技巧', duration: '20:15' },
      { title: '高级词汇应用指南', duration: '18:45' }
    ];
    
    setTestResult({
      level,
      scores,
      weakPoints,
      studyPlan,
      recommendedResources
    });
  };

  // 处理重新测试
  const handleRetakeTest = () => {
    setCurrentStep(1);
    setIsRecording(false);
    setIsThinking(false);
    setCountdown(0);
    setHasRecorded(false);
    setTestResult(null);
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
    }
  };

  // 处理马上练习
  const handleStartPractice = () => {
    // 跳转到练习模式页
    navigate('home');
  };

  // 处理添加学习计划
  const handleAddToTasks = () => {
    alert('已添加，在个人中心查看详情');
  };

  // 处理推荐资源点击
  const handleResourceClick = () => {
    // 跳转到资源站页面
    navigate('resources');
  };

  // 清理定时器
  useEffect(() => {
    return () => {
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
    };
  }, []);



  // 渲染倒计时显示
  const renderCountdown = () => {
    if (countdown === 0) return null;
    const minutes = Math.floor(countdown / 60);
    const seconds = countdown % 60;
    return (
      <div className="countdown">
        剩余时间：{minutes}:{seconds.toString().padStart(2, '0')}
      </div>
    );
  };

  // 渲染雷达图
  const renderRadarChart = () => {
    if (!testResult) return null;
    return (
      <div className="radar-chart">
        <h3>五维能力雷达图</h3>
        <div className="radar-container">
          {/* 简化的雷达图表示 */}
          <div className="radar-grid">
            {['发音', '语法', '逻辑', '用词', '流利度'].map((item) => (
              <div key={item} className="radar-item">
                <span className="radar-label">{item}</span>
                <span className="radar-value">{testResult.scores[item as keyof typeof testResult.scores]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="level-test">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '水平测试', path: '/test', onClick: () => navigate('test') }
        ]} 
      />
      
      {/* 步骤条 */}
      <div className="step-indicator">
        <div className={`step ${currentStep === 1 ? 'active' : testResult ? 'completed' : ''}`}>1</div>
        <div className={`step ${currentStep === 2 ? 'active' : testResult ? 'completed' : ''}`}>2</div>
        <div className={`step ${testResult ? 'active' : ''}`}>3</div>
      </div>

      <div className="test-container">
        {/* 短文录音题 */}
        {currentStep === 1 && !testResult && (
          <div className="test-section">
            <h2>测试题目 1：短文录音</h2>
            <div className="countdown-display">
              {renderCountdown()}
            </div>
            <form className="test-form">
              <div className="reading-section">
                <div className="reading-text">
                  {testQuestions.reading.text}
                </div>
                <div className="test-recording-section">
                  <button 
                    type="button" 
                    className={`recording-button ${isRecording ? 'recording' : ''}`}
                    onClick={handleRecording}
                  >
                    {isRecording ? '停止录音' : '开始录音'}
                  </button>
                </div>
              </div>
              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn-primary" 
                  onClick={handleNext}
                  disabled={!hasRecorded}
                >
                  下一步
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 陈述题目 */}
        {currentStep === 2 && !testResult && (
          <div className="test-section">
            <h2>测试题目 2：陈述题目</h2>
            <div className="countdown-display">
              {renderCountdown()}
            </div>
            <form className="test-form">
              <div className="topic-section">
                <div className="topic-text">
                  {testQuestions.discussion.topic}
                </div>
                <div className="thinking-section">
                  <button 
                    type="button" 
                    className={`btn-secondary ${isThinking ? 'disabled' : ''}`}
                    onClick={handleStartThinking}
                    disabled={isThinking || isRecording}
                  >
                    开始构思
                  </button>
                </div>
                <div className="test-recording-section">
                  <button 
                    type="button" 
                    className={`recording-button ${isRecording ? 'recording' : ''}`}
                    onClick={handleRecording}
                    disabled={isThinking}
                  >
                    {isRecording ? '停止录音' : '开始录音'}
                  </button>
                </div>
              </div>
              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn-primary" 
                  onClick={handleNext}
                  disabled={!hasRecorded}
                >
                  完成测试
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 测试结果页面 */}
        {testResult && (
          <div className="test-section result-section">
            <h2>测试结果</h2>
            
            {/* 选项卡 */}
            <div className="result-tabs question-type-tabs">
              <div 
                className={`question-type-tab ${activeTab === 'test-result-tab' ? 'active' : ''}`} 
                id="test-result-tab"
                onClick={() => handleTabChange('test-result-tab')}
              >
                完成测试
              </div>
              <div 
                className={`question-type-tab ${activeTab === 'sample-audio-tab' ? 'active' : ''}`} 
                id="sample-audio-tab"
                onClick={() => handleTabChange('sample-audio-tab')}
              >
                示例音频
              </div>
            </div>
            
            <div className="result-card">
              {/* 完成测试选项卡内容 */}
              {activeTab === 'test-result-tab' && (
                <>
                  {/* 水平等级 */}
                  <div className="level-display">
                    <div className="level-text">{testResult.level}</div>
                  </div>
                  
                  {/* 雷达图 */}
                  {renderRadarChart()}
                  
                  {/* 能力短板说明 */}
                  <div className="weak-points">
                    <h3>能力短板说明</h3>
                    <ul>
                      {testResult.weakPoints.map((point, index) => (
                        <li key={index}>{point}</li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* 个性化学习计划 */}
                  <div className="study-plan">
                    <h3>个性化学习计划</h3>
                    <div className="plan-card">
                      {testResult.studyPlan.map((plan, index) => (
                        <div key={index} className="plan-item">
                          {plan}
                        </div>
                      ))}
                    </div>
                    <button 
                      type="button" 
                      className="btn-primary add-task-btn"
                      onClick={handleAddToTasks}
                    >
                      一键添加至我的任务
                    </button>
                  </div>
                  
                  {/* 推荐资源 */}
                  <div className="recommended-resources">
                    <h3>推荐提分资源</h3>
                    <div className="resources-grid">
                      {testResult.recommendedResources.map((resource, index) => (
                        <div 
                          key={index} 
                          className="resource-card"
                          onClick={handleResourceClick}
                        >
                          <div className="resource-title">{resource.title}</div>
                          <div className="resource-duration">{resource.duration}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* 操作按钮 */}
                  <div className="result-actions">
                    <button 
                      type="button" 
                      className="btn-primary"
                      onClick={handleStartPractice}
                    >
                      马上练习
                    </button>
                    <button 
                      type="button" 
                      className="btn-secondary"
                      onClick={handleRetakeTest}
                    >
                      重新测试
                    </button>
                  </div>
                </>
              )}
              
              {/* 示例音频选项卡内容 */}
              {activeTab === 'sample-audio-tab' && (
                <div className="sample-audio-section">
                  <h3>示例音频列表</h3>
                  <div className="audio-list">
                    {sampleAudios.map((audio) => (
                      <div key={audio.id} className="audio-card">
                        <div className="audio-info">
                          <div className="audio-title">{audio.title}</div>
                          <div className="audio-meta">
                            <span className="audio-author">{audio.author}</span>
                            <span className="audio-level">{audio.level}级</span>
                          </div>
                        </div>
                        <div className="audio-controls">
                          <button className="play-btn">
                            ▶ 播放
                          </button>
                          <div className="audio-stats">
                            <span className="audio-duration">{audio.duration}</span>
                            <span className="audio-likes">❤️ {audio.likes}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LevelTest;
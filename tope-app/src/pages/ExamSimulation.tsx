import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';

// 定义考试模式
interface ExamMode {
  id: string;
  name: string;
  description: string;
}

// 定义TOPE等级
interface TopeLevel {
  id: string;
  name: string;
  description: string;
}

// 定义考试类型
interface ExamType {
  id: string;
  name: string;
  icon: string;
  description: string;
  buttonText: string;
  action: () => void;
}

// 定义房间信息（已删除功能，保留接口用于兼容性）
// interface Room {
//   id: string;
//   name: string;
//   type: string;
// }

interface ExamSimulationProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback') => void;
}

const ExamSimulation: React.FC<ExamSimulationProps> = ({ navigate }) => {
  // 考试模式选择（仿真/全真）
  const [selectedMode, setSelectedMode] = useState<string>('simulation');
  
  // TOPE等级选择（A/B/C）
  const [selectedLevel, setSelectedLevel] = useState<string>('A');
  
  // 删除房间相关功能

  // 考试模式配置
  const examModes: ExamMode[] = [
    { id: 'simulation', name: '仿真考试', description: '模拟真实考试环境，题型与真实考试一致' },
    { id: 'full', name: '全真考试', description: '完全按照真实考试流程和评分标准进行' }
  ];

  // TOPE等级配置
  const topeLevels: TopeLevel[] = [
    { id: 'A', name: 'TOPE A（基础级）', description: '适合日常英语交流，具备基础口语表达能力' },
    { id: 'B', name: 'TOPE B（进阶级）', description: '适合职场英语应用，具备较强口语表达能力' },
    { id: 'C', name: 'TOPE C（高级）', description: '适合专业英语场景，具备熟练口语表达能力' }
  ];

  // 直接开始考试
  const handleStartExam = (examType: string) => {
    const modeName = selectedMode === 'simulation' ? '仿真考试' : '全真考试';
    const levelName = topeLevels.find(level => level.id === selectedLevel)?.name;
    alert(`${modeName} - ${levelName} - ${examType}考试开始！`);
    // 这里可以添加实际的考试开始逻辑
    // navigate('test');
  };

  // 删除房间相关功能

  // 考试类型配置
  const examTypes: ExamType[] = [
    {
      id: 'reading',
      name: '朗读',
      icon: '📖',
      description: '给定文本，朗读并录音',
      buttonText: '直接开始',
      action: () => handleStartExam('朗读')
    },
    {
      id: 'retelling',
      name: '复述',
      icon: '🔄',
      description: '听完材料后进行复述',
      buttonText: '直接开始',
      action: () => handleStartExam('复述')
    },
    {
      id: 'discussion',
      name: '陈述与讨论',
      icon: '💬',
      description: '对指定话题进行讨论',
      buttonText: '直接开始',
      action: () => handleStartExam('陈述与讨论')
    },
    {
      id: 'speech',
      name: '演讲',
      icon: '🎤',
      description: '准备并进行主题演讲',
      buttonText: '直接开始',
      action: () => handleStartExam('演讲')
    },
    {
      id: 'debate',
      name: '辩论',
      icon: '⚖️',
      description: '围绕议题展开辩论',
      buttonText: '直接开始',
      action: () => handleStartExam('辩论')
    }
  ];

  return (
    <div className="exam-simulation">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '模拟考试', path: '/exam', onClick: () => navigate('exam') }
        ]} 
      />
      <h2>TOPE模拟考试</h2>
      
      {/* 考试设置 */}
      <div className="exam-settings">
        {/* 考试模式选择 */}
        <div className="exam-mode-selector">
          <h3>考试模式</h3>
          <div className="mode-buttons">
            {examModes.map((mode) => (
              <button
                key={mode.id}
                className={`mode-button ${selectedMode === mode.id ? 'active' : ''}`}
                onClick={() => setSelectedMode(mode.id)}
              >
                <div className="mode-name">{mode.name}</div>
                <div className="mode-description">{mode.description}</div>
              </button>
            ))}
          </div>
        </div>
        
        {/* TOPE等级选择 */}
        <div className="tope-level-selector">
          <h3>TOPE等级</h3>
          <div className="level-buttons">
            {topeLevels.map((level) => (
              <button
                key={level.id}
                className={`level-button ${selectedLevel === level.id ? 'active' : ''}`}
                onClick={() => setSelectedLevel(level.id)}
              >
                <div className="level-name">{level.name}</div>
                <div className="level-description">{level.description}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* 考试模式选择区 */}
      <div className="exam-types-container">
        <h3>选择考试题型</h3>
        <div className="exam-types-grid">
          {examTypes.map((examType) => (
            <div key={examType.id} className="exam-type-card">
              <div className="exam-type-icon">{examType.icon}</div>
              <h4 className="exam-type-name">{examType.name}</h4>
              <p className="exam-type-description">{examType.description}</p>
              <button 
                className="btn-primary start-exam-button"
                onClick={examType.action}
              >
                {examType.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 删除房间相关功能 */}
    </div>
  );
};

export default ExamSimulation;
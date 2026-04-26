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

// 房间接口已移至RoomPage页面，此处不再需要

interface ExamProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback' | 'languagePartnerRoom' | 'examDetail' | 'room') => void;
  navigateToExamDetail?: (questionId: string) => void;
}

const Exam: React.FC<ExamProps> = ({ navigate, navigateToExamDetail }) => {
  // 考试模式选择（仿真/全真）
  const [selectedMode, setSelectedMode] = useState<string>('simulation');
  
  // TOPE等级选择（A/B/C）
  const [selectedLevel, setSelectedLevel] = useState<string>('A');
  
  // 房间相关功能已移至独立的RoomPage页面，此处不再需要房间状态和数据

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
    console.log('开始考试:', examType);
    
    if (navigateToExamDetail) {
      // 根据考试类型映射到对应的mockExamQuestions中的id
      const questionIdMap: Record<string, string> = {
        '朗读': 'exam1',
        '复述': 'exam2',
        '演讲': 'exam4'
      };
      const questionId = questionIdMap[examType] || 'exam1';
      navigateToExamDetail(questionId);
    } else {
      // 如果没有提供navigateToExamDetail，使用alert提示
      const modeName = selectedMode === 'simulation' ? '仿真考试' : '全真考试';
      const levelName = topeLevels.find(level => level.id === selectedLevel)?.name;
      alert(`${modeName} - ${levelName} - ${examType}考试开始！`);
    }
  };

  // 进入房间（仅用于TOPE B）
  const handleEnterRoom = () => {
    const modeName = selectedMode === 'simulation' ? '仿真考试' : '全真考试';
    const levelName = topeLevels.find(level => level.id === selectedLevel)?.name;
    
    alert(`${modeName} - ${levelName}：进入考试房间！`);
    // 跳转到独立的房间页面
    navigate('room');
  };

  // 加入房间功能已移至独立的RoomPage页面，此处不再需要

  // 根据TOPE等级动态生成考试类型配置
  const getExamTypes = (): ExamType[] => {
    switch (selectedLevel) {
      case 'A':
        return [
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
          }
        ];
      case 'B':
        return [
          {
            id: 'discussion',
            name: '陈述与讨论',
            icon: '💬',
            description: '对指定话题进行讨论',
            buttonText: '进入房间',
            action: () => handleEnterRoom()
          }
        ];
      case 'C':
        return [
          {
            id: 'speech',
            name: '演讲',
            icon: '🎤',
            description: '准备并进行主题演讲',
            buttonText: '直接开始',
            action: () => handleStartExam('演讲')
          }
        ];
      default:
        return [];
    }
  };

  // 当前显示的考试类型
  const examTypes = getExamTypes();

  // 考试说明面板状态
  const [examInfoExpanded, setExamInfoExpanded] = useState<boolean>(true);

  // 确认开始考试
  const handleConfirmStart = () => {
    const modeName = selectedMode === 'simulation' ? '仿真考试' : '全真考试';
    const levelName = topeLevels.find(level => level.id === selectedLevel)?.name;
    
    if (window.confirm('是否开始考试？请确保网络稳定！')) {
      // 这里应该显示考试流程引导卡片，暂时用alert代替
      alert(`${modeName} - ${levelName}考试流程引导卡片将在此显示`);
      
      // 跳转到考试界面
      if (navigateToExamDetail) {
        navigateToExamDetail('exam1'); // 跳转到第一个题目
      } else {
        alert(`开始${modeName} - ${levelName}考试！`);
      }
    }
  };

  return (
    <div className="exam">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '模拟考试', path: '/exam', onClick: () => navigate('exam') }
        ]} 
      />
      <div className="exam-container">
        <h2 className="exam-title">TOPE模拟考试</h2>
        
        {/* 一级标签：考试状态（仿真/全真） */}
        <div className="level-tabs">
          {examModes.map((mode) => (
            <button
              key={mode.id}
              className={`level-tab ${selectedMode === mode.id ? 'active' : ''}`}
              onClick={() => setSelectedMode(mode.id)}
            >
              {mode.name}
            </button>
          ))}
        </div>

        {/* 二级标签：TOPE等级（A/B/C） */}
        <div className="question-type-tabs">
          {topeLevels.map((level) => (
            <button
              key={level.id}
              className={`question-type-tab ${selectedLevel === level.id ? 'active' : ''}`}
              onClick={() => setSelectedLevel(level.id)}
            >
              {level.name.split('（')[0]} {/* 只显示TOPE A/B/C，不显示括号内容 */}
            </button>
          ))}
        </div>

        {/* 考试说明：折叠式面板 */}
        <div className="exam-info-panel">
          <div 
            className="exam-info-header"
            onClick={() => setExamInfoExpanded(!examInfoExpanded)}
          >
            <h3 className="exam-info-title">考试说明</h3>
            <span className={`expand-icon ${examInfoExpanded ? 'expanded' : ''}`}>
              {examInfoExpanded ? '▼' : '▶'}
            </span>
          </div>
          
          {examInfoExpanded && (
            <div className="exam-info-content">
              {selectedMode === 'simulation' ? (
                <div className="simulation-info">
                  <h4>仿真考试规则：</h4>
                  <ul>
                    <li>计时提示（倒计时/到点提醒）但允许超时继续</li>
                    <li>可存档与断点继续（中途退出可保存进度）</li>
                    <li>考官提示语音（真实指令模拟）</li>
                    <li>TOPE B AI 语伴（与你共同完成讨论部分的两个 AI 语伴）</li>
                    <li>录音与成绩历史归档（可以回溯对比）</li>
                    <li>AI 评分、诊断报告与分项建议（发音/语法/逻辑/用词/流利度/句法）</li>
                  </ul>
                </div>
              ) : (
                <div className="full-exam-info">
                  <h4>全真考试规则：</h4>
                  <ul>
                    <li>严格计时（超时自动结束）</li>
                    <li>中途退出视为放弃（并记录为未完成）</li>
                    <li>真题抽题机制（随机/历史题库）</li>
                    <li>考官提示语音（真实指令模拟）</li>
                    <li>TOPE B AI 语伴（与你共同完成讨论部分的两个 AI 语伴）</li>
                    <li>AI 或老师评分、诊断报告与分项建议（发音/语法/逻辑/用词/流利度/句法）</li>
                    <li>仅允许提交一次录音，且归档（可以回溯对比）</li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 考试类型信息 */}
        <div className="exam-type-info">
          <h3 className="section-title">当前考试类型</h3>
          {examTypes.length > 0 ? (
            <div className="exam-type-details">
              <div className="exam-type-icon-large">{examTypes[0].icon}</div>
              <h4 className="exam-type-name-large">{examTypes[0].name}</h4>
              <p className="exam-type-description-large">{examTypes[0].description}</p>
            </div>
          ) : (
            <p className="no-exam-type">请选择考试等级和模式</p>
          )}
        </div>

        {/* 底部开始考试按钮 */}
        <div className="exam-actions">
          <button 
            className="btn-primary btn-large"
            onClick={handleConfirmStart}
          >
            开始考试
          </button>
        </div>
      </div>
    </div>
  );
};

export default Exam;
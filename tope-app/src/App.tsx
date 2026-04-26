import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthCard from './components/AuthCard';
import RoleSelectCard from './components/RoleSelectCard';
import LevelTestCard from './components/LevelTestCard';// 导入需要的页面组件
import Home from './pages/Home';
import LevelTest from './pages/LevelTest';
import Exam from './pages/Exam';
import RoomPage from './pages/RoomPage';

import Social from './pages/Social';
import Profile from './pages/Profile';
import Training from './pages/Training';
import TrainingDetail from './pages/TrainingDetail';
import Feedback from './pages/Feedback';

import PersonalCenter from './pages/PersonalCenter';
import TeacherCenter from './pages/TeacherCenter';
import ResourceStation from './pages/ResourceStation';
import StudyGroupPage from './pages/StudyGroupPage';


// 简单的页面路由类型
type Page = "home" | "test" | "exam" | "resources" | "social" | "profile" | "training" | "trainingDetail" | "feedback" | "languagePartnerRoom" | "studyGroup" | "personalCenter" | "teacherCenter" | "examDetail" | "room";

// 引入新页面组件
import LanguagePartnerRoom from './pages/LanguagePartnerRoom';
import ExamDetail from './pages/ExamDetail';
// Import components as needed dynamically
// import ExamSimulation from './pages/ExamSimulation';
// import ResourceStation from './pages/ResourceStation';

export default function App() {
  // 使用状态管理当前页面
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const [isTransitioning, setIsTransitioning] = useState(false);
  // 认证状态管理
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // 组件显示状态管理
  const [isAuthCardOpen, setIsAuthCardOpen] = useState(false);
  const [isRoleSelectOpen, setIsRoleSelectOpen] = useState(false);
  const [isLevelTestCardOpen, setIsLevelTestCardOpen] = useState(false);
  // 用户角色管理
  const [userRole, setUserRole] = useState<'student' | 'teacher' | null>(null);
  // 页面间数据传递状态
  const [currentQuestionId, setCurrentQuestionId] = useState<string | null>(null);
  const [currentQuestionType, setCurrentQuestionType] = useState<'朗读' | '复述' | '陈述' | '讨论' | '演讲' | null>(null);
  const [currentQuestionTitle, setCurrentQuestionTitle] = useState<string | null>(null);
  const [currentQuestionContent, setCurrentQuestionContent] = useState<string | null>(null);
  const [userAudio, setUserAudio] = useState<string | null>(null);

  // 定义训练题目数据类型
  interface TrainingQuestion {
    id: string;
    title: string;
    description: string;
    type: string;
    level: string;
    difficulty: '基础' | '进阶' | '精通';
    tag: string;
    progress: { current: number; total: number };
  }

  // 模拟题目数据
  const mockQuestions: TrainingQuestion[] = [
    {
      id: '1',
      title: '朗读练习',
      description: '朗读一段关于环保的短文',
      type: '朗读训练',
      level: 'A',
      difficulty: '基础',
      tag: '真题',
      progress: { current: 0, total: 5 }
    },
    {
      id: '2',
      title: '复述练习',
      description: '听完一段对话后进行复述',
      type: '复述训练',
      level: 'A',
      difficulty: '基础',
      tag: '高频考点',
      progress: { current: 2, total: 5 }
    },
    {
      id: '3',
      title: '话题陈述',
      description: '谈谈你对人工智能的看法',
      type: '话题陈述',
      level: 'B',
      difficulty: '进阶',
      tag: '新题',
      progress: { current: 0, total: 4 }
    }
  ];

  // 模拟考试题目数据
  interface ExamQuestion {
    id: string;
    title: string;
    description: string;
    type: '朗读' | '复述' | '陈述' | '讨论' | '演讲';
    level: string;
    content: string;
  }

  const mockExamQuestions: ExamQuestion[] = [
    {
      id: 'exam1',
      title: '朗读考试',
      description: '朗读一段关于环保的短文',
      type: '朗读',
      level: 'A',
      content: 'Environmental protection is crucial for our planet. We need to take action to reduce pollution and preserve natural resources for future generations.'
    },
    {
      id: 'exam2',
      title: '复述考试',
      description: '听完一段对话后进行复述',
      type: '复述',
      level: 'A',
      content: 'This is the content of the listening material for retelling practice. You will hear a conversation about daily life.'
    },
    {
      id: 'exam3',
      title: '陈述考试',
      description: '谈谈你对人工智能的看法',
      type: '陈述',
      level: 'B',
      content: 'What do you think about artificial intelligence and its impact on our daily lives?'
    },
    {
      id: 'exam4',
      title: '讨论考试',
      description: '和其他考生讨论一个话题',
      type: '讨论',
      level: 'B',
      content: 'Discuss the pros and cons of social media.'
    },
    {
      id: 'exam5',
      title: '演讲考试',
      description: '进行一次5分钟的演讲',
      type: '演讲',
      level: 'C',
      content: 'The importance of lifelong learning in the digital age.'
    }
  ];

  // 模拟路由导航，添加页面过渡效果
  const navigate = (page: Page | string) => {
    const targetPage = page as Page;
    if (targetPage === currentPage || isTransitioning) return;
    
    setIsTransitioning(true);
    
    // 触发离开动画
    setTimeout(() => {
      setCurrentPage(targetPage);
      // 确保动画完成后清理状态
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }, 300);
  };

  // 导航到训练详情页
  const navigateToTrainingDetail = (questionId: string) => {
    // 查找对应题目
    const question = mockQuestions.find(q => q.id === questionId);
    if (question) {
      // 设置当前题目信息
      setCurrentQuestionId(question.id);
      setCurrentQuestionTitle(question.title);
      
      // 根据题目类型设置具体类型
      if (question.type === '朗读训练') {
        setCurrentQuestionType('朗读');
        setCurrentQuestionContent('This is a sample reading material about environmental protection. Please read it aloud with clear pronunciation and proper intonation.');
      } else if (question.type === '复述训练') {
        setCurrentQuestionType('复述');
        setCurrentQuestionContent('This is the content of the listening material for retelling practice. You will hear a conversation about daily life.');
      } else if (question.type === '话题陈述') {
        setCurrentQuestionType('陈述');
        setCurrentQuestionContent('What do you think about artificial intelligence and its impact on our daily lives? Please give your opinion in about 2 minutes.');
      }
      
      // 导航到训练详情页
      navigate('trainingDetail');
    }
  };

  // 导航到反馈页面
  const navigateToFeedback = (audioUrl: string | null) => {
    setUserAudio(audioUrl);
    navigate('feedback');
  };

  // 导航到考试详情页
  const navigateToExamDetail = (questionId: string) => {
    // 查找对应题目
    const question = mockExamQuestions.find(q => q.id === questionId);
    if (question) {
      // 设置当前题目信息
      setCurrentQuestionId(question.id);
      setCurrentQuestionTitle(question.title);
      setCurrentQuestionType(question.type);
      setCurrentQuestionContent(question.content);
      
      // 导航到考试详情页
      navigate('examDetail');
    }
  };

  // 处理登录按钮点击
  const handleLoginClick = () => {
    setIsAuthCardOpen(true);
  };

  // 处理登录成功
  const handleLoginSuccess = () => {
    setIsAuthCardOpen(false);
    setIsLoggedIn(true);
    // 首次登录显示角色选择
    setIsRoleSelectOpen(true);
  };

  // 处理角色选择
  const handleRoleSelect = (role: 'student' | 'teacher') => {
    setUserRole(role);
    setIsRoleSelectOpen(false);
    // 可以在这里保存角色到本地存储或状态管理
    console.log('用户选择的角色:', role);
    // 如果是学生，显示水平测试卡片
    if (role === 'student') {
      setIsLevelTestCardOpen(true);
    }
  };

  // 处理开始测试
  const handleStartTest = () => {
    setIsLevelTestCardOpen(false);
    navigate('test'); // 跳转到测试页面
  };

  // 处理跳过测试
  const handleSkipTest = () => {
    setIsLevelTestCardOpen(false);
    // 跳转到练习模式（基础级资源），这里暂时导航到首页作为练习模式入口
    navigate('home');
  };

  // 渲染当前页面
  const renderCurrentPage = () => {
    const pageComponent = () => {
      switch (currentPage) {
        case 'home':
          return <Home onLoginClick={handleLoginClick} />;
        case 'test':
          return <LevelTest navigate={navigate} />;
        case 'exam':
          return <Exam navigate={navigate} navigateToExamDetail={navigateToExamDetail} />;
        case 'resources':
          return <ResourceStation navigate={navigate} />;
        case 'social':
          return <Social navigate={navigate}/>;
        case 'profile':
          return <Profile navigate={navigate} userRole={userRole}/>;
        case 'training':
          return <Training 
            navigate={navigate} 
            navigateToTrainingDetail={navigateToTrainingDetail} 
          />;
        case 'trainingDetail':
          return <TrainingDetail 
            navigate={navigate} 
            navigateToFeedback={navigateToFeedback}
            questionId={currentQuestionId || ''}
            questionType={(currentQuestionType as '朗读' | '复述' | '陈述') || '朗读'}
            questionTitle={currentQuestionTitle || ''}
            questionContent={currentQuestionContent || ''}
          />;
        case 'feedback':
          return <Feedback 
            navigate={navigate} 
            questionId={currentQuestionId || ''}
            questionType={currentQuestionType === '讨论' || currentQuestionType === '演讲' ? '陈述' : (currentQuestionType || '朗读')}
            userAudio={userAudio}
          />;
        case 'languagePartnerRoom':
          return <LanguagePartnerRoom navigate={navigate} />;
        case 'studyGroup':
          return <StudyGroupPage />;
        case 'personalCenter':
          return <PersonalCenter navigate={navigate} />;
        case 'teacherCenter':
          return <TeacherCenter navigate={navigate} />;
        case 'examDetail':
          return <ExamDetail 
            navigate={navigate} 
            navigateToFeedback={navigateToFeedback}
            questionId={currentQuestionId || ''}
            questionType={currentQuestionType || '朗读'}
            questionTitle={currentQuestionTitle || ''}
            questionContent={currentQuestionContent || ''}
          />;
        case 'room':
          return <RoomPage navigate={navigate} />;
        default:
          return <Home onLoginClick={handleLoginClick} />;
      }
    };

    return (
      <div className={`page ${isTransitioning ? 'leaving' : 'active'}`}>
        {pageComponent()}
      </div>
    );
  };

  return (
    <div className="app">
      {/* 导航栏 - 使用自定义导航函数 */}
      <Navbar 
        navigate={(page: "home" | "test" | "exam" | "resources" | "social" | "profile" | "training" | "trainingDetail" | "feedback" | "languagePartnerRoom" | "studyGroup" | "personalCenter" | "teacherCenter" | "examDetail" | "room") => {
          navigate(page as Page);
        }}
        currentPage={currentPage} 
        isLoggedIn={isLoggedIn}
        onLoginClick={handleLoginClick}
      />

      {/* 主内容区域 */}
      <main className="main-content">
        <div className="page-transition-container">
          {renderCurrentPage()}
        </div>
      </main>

      {/* 页脚 */}
      <Footer />

      {/* 认证卡片 */}
      <AuthCard 
        isOpen={isAuthCardOpen} 
        onClose={() => setIsAuthCardOpen(false)} 
        onLoginSuccess={handleLoginSuccess} 
      />

      {/* 角色选择卡片 */}
      <RoleSelectCard 
        isOpen={isRoleSelectOpen} 
        onRoleSelect={handleRoleSelect} 
      />

      {/* 水平测试卡片 */}
      <LevelTestCard 
        isOpen={isLevelTestCardOpen} 
        onClose={() => setIsLevelTestCardOpen(false)} 
        onStartTest={handleStartTest} 
        onSkipTest={handleSkipTest} 
      />
    </div>
  );
}
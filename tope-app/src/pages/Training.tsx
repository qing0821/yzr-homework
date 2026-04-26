import React, { useState, useMemo } from 'react';
import Breadcrumb from '../components/Breadcrumb';

interface TrainingProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'studyGroup') => void;
  navigateToTrainingDetail?: (questionId: string) => void;
}

// 定义题型接口
interface QuestionType {
  id: string;
  title: string;
  description: string;
  type: string;
  level: string;
  difficulty: '基础' | '进阶' | '精通';
  tag: string;
  progress: { current: number; total: number };
}

const Training: React.FC<TrainingProps> = ({ navigate, navigateToTrainingDetail }) => {
  // 一级标签状态
  // 默认选中用户水平测试对应的阶段，这里假设用户水平是B级
  const [currentLevel, setCurrentLevel] = useState<'A' | 'B' | 'C'>('B');
  // 二级题型标签状态
  const [currentQuestionType, setCurrentQuestionType] = useState<string>('话题陈述');
  // 筛选条件状态
    // 难度默认选中用户对应水平（这里假设用户是进阶水平）
    const [difficulty, setDifficulty] = useState<'基础' | '进阶' | '精通'>('进阶');
    const [questionSource, setQuestionSource] = useState<'真题' | '高频考点' | '新题'>('真题');
  // 题目列表状态
  const [questions, setQuestions] = useState<QuestionType[]>([]);

  // 模拟题目数据 - 使用useMemo缓存避免每次渲染重新创建
  const mockQuestions = useMemo<QuestionType[]>(() => [
    {
      id: '1',
      title: '朗读练习',
      description: '朗读一段关于环保的短文，注意语音语调的变化和情感表达',
      type: '朗读训练',
      level: 'A',
      difficulty: '基础',
      tag: '真题',
      progress: { current: 0, total: 5 }
    },
    {
      id: '2',
      title: '复述练习',
      description: '听完一段关于旅游的对话后进行复述，尽可能包含关键信息',
      type: '复述训练',
      level: 'A',
      difficulty: '基础',
      tag: '高频考点',
      progress: { current: 2, total: 5 }
    },
    {
      id: '3',
      title: '话题陈述',
      description: '谈谈你对人工智能在教育领域应用的看法，不少于3分钟',
      type: '话题陈述',
      level: 'B',
      difficulty: '进阶',
      tag: '新题',
      progress: { current: 0, total: 4 }
    },
    {
      id: '4',
      title: '小组讨论',
      description: '讨论如何提高英语口语能力，分享个人学习经验和技巧',
      type: '小组讨论',
      level: 'B',
      difficulty: '进阶',
      tag: '真题',
      progress: { current: 1, total: 6 }
    },
    {
      id: '5',
      title: '演讲训练',
      description: '进行关于全球化影响的演讲，结构清晰，观点明确',
      type: '演讲训练',
      level: 'C',
      difficulty: '精通',
      tag: '高频考点',
      progress: { current: 0, total: 3 }
    },
    {
      id: '6',
      title: '新闻朗读',
      description: '朗读一篇关于科技发展的英文新闻报道，注意专业术语的发音',
      type: '朗读训练',
      level: 'A',
      difficulty: '进阶',
      tag: '新题',
      progress: { current: 0, total: 5 }
    },
    {
      id: '7',
      title: '高级演讲',
      description: '关于气候变化的深度演讲，结合数据和案例支持观点',
      type: '演讲训练',
      level: 'C',
      difficulty: '精通',
      tag: '真题',
      progress: { current: 3, total: 5 }
    },
    {
      id: '8',
      title: '专业话题讨论',
      description: '讨论数字经济的发展趋势及其对传统产业的影响',
      type: '小组讨论',
      level: 'B',
      difficulty: '精通',
      tag: '高频考点',
      progress: { current: 0, total: 4 }
    },
    {
      id: '9',
      title: '复杂复述练习',
      description: '复述一段关于科学发现的长文章，保持逻辑连贯和信息完整',
      type: '复述训练',
      level: 'A',
      difficulty: '进阶',
      tag: '真题',
      progress: { current: 1, total: 5 }
    },
    {
      id: '10',
      title: '即兴演讲',
      description: '给定主题"科技改变生活"进行即兴演讲，展示应变能力',
      type: '演讲训练',
      level: 'C',
      difficulty: '精通',
      tag: '新题',
      progress: { current: 0, total: 3 }
    },
    {
      id: '11',
      title: '日常话题陈述',
      description: '谈论你的兴趣爱好如何影响你的生活和职业选择',
      type: '话题陈述',
      level: 'B',
      difficulty: '基础',
      tag: '真题',
      progress: { current: 5, total: 5 }
    },
    {
      id: '12',
      title: '专业文章朗读',
      description: '朗读一篇关于医学研究的文章，注意长难句的断句和节奏',
      type: '朗读训练',
      level: 'A',
      difficulty: '精通',
      tag: '高频考点',
      progress: { current: 0, total: 5 }
    },
    // 新增训练资源
    {
      id: '13',
      title: '情景对话练习',
      description: '模拟求职面试场景，进行问答练习',
      type: '对话训练',
      level: 'B',
      difficulty: '进阶',
      tag: '真题',
      progress: { current: 0, total: 4 }
    },
    {
      id: '14',
      title: '发音纠正训练',
      description: '针对英语中易混淆音标的专项练习',
      type: '语音训练',
      level: 'A',
      difficulty: '基础',
      tag: '高频考点',
      progress: { current: 3, total: 5 }
    },
    {
      id: '15',
      title: '商务演讲',
      description: '准备并进行一场关于产品推广的商务演讲',
      type: '演讲训练',
      level: 'C',
      difficulty: '精通',
      tag: '新题',
      progress: { current: 0, total: 3 }
    },
    {
      id: '16',
      title: '辩论练习',
      description: '参与关于"远程工作的利弊"的辩论',
      type: '辩论训练',
      level: 'C',
      difficulty: '精通',
      tag: '真题',
      progress: { current: 0, total: 4 }
    },
    {
      id: '17',
      title: '故事讲述',
      description: '用英语讲述一个你印象深刻的故事',
      type: '话题陈述',
      level: 'B',
      difficulty: '基础',
      tag: '高频考点',
      progress: { current: 2, total: 5 }
    },
    {
      id: '18',
      title: '学术报告',
      description: '准备一篇关于"跨文化交流"的学术报告',
      type: '演讲训练',
      level: 'C',
      difficulty: '精通',
      tag: '新题',
      progress: { current: 0, total: 3 }
    },
    {
      id: '19',
      title: '听力理解复述',
      description: '听完一段学术讲座后进行重点内容复述',
      type: '复述训练',
      level: 'B',
      difficulty: '进阶',
      tag: '真题',
      progress: { current: 1, total: 6 }
    },
    {
      id: '20',
      title: '电影片段模仿',
      description: '模仿经典英语电影片段的对话和表演',
      type: '语音训练',
      level: 'A',
      difficulty: '进阶',
      tag: '高频考点',
      progress: { current: 0, total: 5 }
    },
    {
      id: '21',
      title: '社会热点讨论',
      description: '讨论"社交媒体对青少年的影响"这一社会热点',
      type: '小组讨论',
      level: 'B',
      difficulty: '精通',
      tag: '新题',
      progress: { current: 0, total: 4 }
    },
    {
      id: '22',
      title: '诗歌朗诵',
      description: '朗诵一首经典英文诗歌，注意韵律和情感',
      type: '朗读训练',
      level: 'A',
      difficulty: '基础',
      tag: '高频考点',
      progress: { current: 0, total: 5 }
    },
    {
      id: '23',
      title: '进阶语音模仿',
      description: '模仿英语母语者的发音和语调，进行进阶语音训练',
      type: '语音训练',
      level: 'A',
      difficulty: '进阶',
      tag: '真题',
      progress: { current: 0, total: 5 }
    },
    {
      id: '24',
      title: '高级发音技巧训练',
      description: '学习英语中复杂的发音规则和技巧，提升口语水平',
      type: '语音训练',
      level: 'A',
      difficulty: '精通',
      tag: '新题',
      progress: { current: 0, total: 5 }
    },
    {
      id: '25',
      title: '日常对话练习',
      description: '练习日常生活中的基本对话，提升沟通能力',
      type: '对话训练',
      level: 'B',
      difficulty: '基础',
      tag: '高频考点',
      progress: { current: 2, total: 4 }
    },
    {
      id: '26',
      title: '商务谈判模拟',
      description: '模拟商务谈判场景，练习专业英语表达和沟通技巧',
      type: '对话训练',
      level: 'B',
      difficulty: '精通',
      tag: '新题',
      progress: { current: 0, total: 4 }
    },
    {
      id: '27',
      title: '环保议题辩论',
      description: '围绕环保议题进行辩论，练习论点组织和逻辑表达',
      type: '辩论训练',
      level: 'C',
      difficulty: '进阶',
      tag: '真题',
      progress: { current: 1, total: 4 }
    },
    {      id: '28',      title: '科技发展辩论',      description: '讨论科技发展对社会的影响，练习批判性思维和表达',      type: '辩论训练',      level: 'C',      difficulty: '精通',      tag: '高频考点',      progress: { current: 0, total: 4 }    },    {      id: '29',      title: '初级朗读练习',      description: '朗读简单的日常生活对话，注意发音和节奏',      type: '朗读训练',      level: 'A',      difficulty: '基础',      tag: '真题',      progress: { current: 0, total: 5 }    },    {      id: '30',      title: '中级朗读技巧',      description: '学习如何在朗读中运用停顿和重音',      type: '朗读训练',      level: 'A',      difficulty: '进阶',      tag: '高频考点',      progress: { current: 1, total: 5 }    },    {      id: '31',      title: '高级朗读艺术',      description: '掌握不同文体的朗读风格和情感表达',      type: '朗读训练',      level: 'A',      difficulty: '精通',      tag: '新题',      progress: { current: 0, total: 5 }    },    {      id: '32',      title: '基础复述练习',      description: '听完一段简短的故事后进行复述',      type: '复述训练',      level: 'A',      difficulty: '基础',      tag: '高频考点',      progress: { current: 2, total: 5 }    },    {      id: '33',      title: '信息提取复述',      description: '从长文中提取关键信息进行复述',      type: '复述训练',      level: 'A',      difficulty: '进阶',      tag: '真题',      progress: { current: 0, total: 5 }    },    {      id: '34',      title: '观点整合复述',      description: '整合多个来源的信息进行结构化复述',      type: '复述训练',      level: 'A',      difficulty: '精通',      tag: '新题',      progress: { current: 0, total: 5 }    },    {      id: '35',      title: '音标基础训练',      description: '学习英语48个音标的正确发音',      type: '语音训练',      level: 'A',      difficulty: '基础',      tag: '真题',      progress: { current: 3, total: 5 }    },    {      id: '36',      title: '连读技巧练习',      description: '掌握英语中的连读规则和练习方法',      type: '语音训练',      level: 'A',      difficulty: '进阶',      tag: '高频考点',      progress: { current: 0, total: 5 }    },    {      id: '37',      title: '语调模仿训练',      description: '模仿不同场景下的英语语调变化',      type: '语音训练',      level: 'A',      difficulty: '精通',      tag: '新题',      progress: { current: 1, total: 5 }    },    {      id: '38',      title: '自我介绍话题',      description: '准备一个精彩的自我介绍，展示个人特点',      type: '话题陈述',      level: 'B',      difficulty: '基础',      tag: '真题',      progress: { current: 0, total: 4 }    },    {      id: '39',      title: '职业规划话题',      description: '谈论你的职业目标和规划',      type: '话题陈述',      level: 'B',      difficulty: '进阶',      tag: '高频考点',      progress: { current: 2, total: 4 }    },    {      id: '40',      title: '文化差异话题',      description: '探讨不同文化之间的差异和相似之处',      type: '话题陈述',      level: 'B',      difficulty: '精通',      tag: '新题',      progress: { current: 0, total: 4 }    },    {      id: '41',      title: '旅行经验讨论',      description: '分享你的旅行经历和感受',      type: '小组讨论',      level: 'B',      difficulty: '基础',      tag: '高频考点',      progress: { current: 0, total: 4 }    },    {      id: '42',      title: '教育方法讨论',      description: '讨论现代教育方法的优缺点',      type: '小组讨论',      level: 'B',      difficulty: '进阶',      tag: '真题',      progress: { current: 1, total: 4 }    },    {      id: '43',      title: '环境保护讨论',      description: '讨论如何在日常生活中保护环境',      type: '小组讨论',      level: 'B',      difficulty: '精通',      tag: '新题',      progress: { current: 0, total: 4 }    },    {      id: '44',      title: '餐厅点餐对话',      description: '练习在餐厅点餐的常用英语表达',      type: '对话训练',      level: 'B',      difficulty: '基础',      tag: '真题',      progress: { current: 2, total: 4 }    },    {      id: '45',      title: '酒店预订对话',      description: '模拟酒店预订的对话练习',      type: '对话训练',      level: 'B',      difficulty: '进阶',      tag: '高频考点',      progress: { current: 0, total: 4 }    },    {      id: '46',      title: '医疗咨询对话',      description: '练习在医院就诊时的英语沟通',      type: '对话训练',      level: 'B',      difficulty: '精通',      tag: '新题',      progress: { current: 1, total: 4 }    },    {      id: '47',      title: '个人成长演讲',      description: '分享你的个人成长经历和感悟',      type: '演讲训练',      level: 'C',      difficulty: '基础',      tag: '高频考点',      progress: { current: 0, total: 3 }    },    {      id: '48',      title: '社会问题演讲',      description: '就当前社会热点问题发表观点',      type: '演讲训练',      level: 'C',      difficulty: '进阶',      tag: '真题',      progress: { current: 2, total: 3 }    },    {      id: '49',      title: '未来展望演讲',      description: '展望科技发展对未来生活的影响',      type: '演讲训练',      level: 'C',      difficulty: '精通',      tag: '新题',      progress: { current: 0, total: 3 }    },    {      id: '50',      title: '学习方法辩论',      description: '辩论"自主学习与课堂学习哪个更有效"',      type: '辩论训练',      level: 'C',      difficulty: '基础',      tag: '新题',      progress: { current: 0, total: 4 }    },    {      id: '51',      title: '科技利弊辩论',      description: '辩论"科技发展是否让生活更美好"',      type: '辩论训练',      level: 'C',      difficulty: '进阶',      tag: '高频考点',      progress: { current: 1, total: 4 }    },    {      id: '52',      title: '社交媒体影响辩论',      description: '辩论"社交媒体对人际关系的影响"',      type: '辩论训练',      level: 'C',      difficulty: '精通',      tag: '真题',      progress: { current: 0, total: 4 }    },
    // A级-朗读训练-基础（4-8个资源）
    { id: '53', title: '日常对话朗读', description: '朗读关于日常生活的对话内容，注意自然的语音语调', type: '朗读训练', level: 'A', difficulty: '基础', tag: '真题', progress: { current: 1, total: 5 } },
    { id: '54', title: '简单故事朗读', description: '朗读一篇简短的儿童故事，练习流畅度和情感表达', type: '朗读训练', level: 'A', difficulty: '基础', tag: '高频考点', progress: { current: 0, total: 5 } },
    { id: '55', title: '数字与时间朗读', description: '练习朗读电话号码、日期和时间的正确表达方式', type: '朗读训练', level: 'A', difficulty: '基础', tag: '新题', progress: { current: 2, total: 5 } },
    { id: '56', title: '简单指令朗读', description: '朗读日常活动的指令，注意清晰的发音和节奏', type: '朗读训练', level: 'A', difficulty: '基础', tag: '真题', progress: { current: 0, total: 5 } },
    { id: '57', title: '基础词汇朗读', description: '朗读常用基础词汇，强化正确发音', type: '朗读训练', level: 'A', difficulty: '基础', tag: '高频考点', progress: { current: 3, total: 5 } },
    
    // A级-朗读训练-进阶（4-8个资源）
    { id: '58', title: '新闻摘要朗读', description: '朗读简短的新闻摘要，注意专业词汇的发音', type: '朗读训练', level: 'A', difficulty: '进阶', tag: '真题', progress: { current: 0, total: 5 } },
    { id: '59', title: '旅游指南朗读', description: '朗读旅游景点介绍，练习生动的描述性语言', type: '朗读训练', level: 'A', difficulty: '进阶', tag: '高频考点', progress: { current: 1, total: 5 } },
    { id: '60', title: '科普短文朗读', description: '朗读简单的科普文章，掌握科学术语的发音', type: '朗读训练', level: 'A', difficulty: '进阶', tag: '新题', progress: { current: 0, total: 5 } },
    { id: '61', title: '人物介绍朗读', description: '朗读名人或普通人的介绍，练习情感表达', type: '朗读训练', level: 'A', difficulty: '进阶', tag: '真题', progress: { current: 2, total: 5 } },
    
    // A级-朗读训练-精通（4-8个资源）
    { id: '62', title: '文学作品朗读', description: '朗读经典文学作品片段，练习文学语言的表达', type: '朗读训练', level: 'A', difficulty: '精通', tag: '高频考点', progress: { current: 0, total: 5 } },
    { id: '63', title: '演讲片段朗读', description: '朗读著名演讲片段，掌握演讲语言的节奏和气势', type: '朗读训练', level: 'A', difficulty: '精通', tag: '新题', progress: { current: 1, total: 5 } },
    { id: '64', title: '专业报告朗读', description: '朗读学术或专业报告的节选，练习正式语言表达', type: '朗读训练', level: 'A', difficulty: '精通', tag: '真题', progress: { current: 0, total: 5 } },
    { id: '65', title: '诗歌朗读进阶', description: '朗读复杂的英文诗歌，掌握韵律和节奏', type: '朗读训练', level: 'A', difficulty: '精通', tag: '高频考点', progress: { current: 2, total: 5 } },
    
    // A级-复述训练-基础（4-8个资源）
    { id: '66', title: '日常事件复述', description: '听完一段关于日常事件的描述后进行复述', type: '复述训练', level: 'A', difficulty: '基础', tag: '真题', progress: { current: 0, total: 5 } },
    { id: '67', title: '简单故事复述', description: '听完一个简短的故事后进行完整复述', type: '复述训练', level: 'A', difficulty: '基础', tag: '高频考点', progress: { current: 1, total: 5 } },
    { id: '68', title: '人物经历复述', description: '复述某人的简单经历或传记', type: '复述训练', level: 'A', difficulty: '基础', tag: '新题', progress: { current: 0, total: 5 } },
    { id: '69', title: '简单指令复述', description: '复述一系列简单的指令或步骤', type: '复述训练', level: 'A', difficulty: '基础', tag: '真题', progress: { current: 2, total: 5 } },
    
    // A级-复述训练-进阶（4-8个资源）
    { id: '70', title: '新闻事件复述', description: '听完一条新闻后复述主要内容和细节', type: '复述训练', level: 'A', difficulty: '进阶', tag: '高频考点', progress: { current: 0, total: 5 } },
    { id: '71', title: '科普知识复述', description: '复述科学知识或原理的讲解', type: '复述训练', level: 'A', difficulty: '进阶', tag: '新题', progress: { current: 1, total: 5 } },
    { id: '72', title: '演讲内容复述', description: '复述演讲的主要观点和论据', type: '复述训练', level: 'A', difficulty: '进阶', tag: '真题', progress: { current: 0, total: 5 } },
    { id: '73', title: '问题解决复述', description: '复述一个问题解决的过程和方法', type: '复述训练', level: 'A', difficulty: '进阶', tag: '高频考点', progress: { current: 2, total: 5 } },
    
    // A级-复述训练-精通（4-8个资源）
    { id: '74', title: '复杂故事复述', description: '复述情节复杂的故事，包括人物关系和发展', type: '复述训练', level: 'A', difficulty: '精通', tag: '新题', progress: { current: 0, total: 5 } },
    { id: '75', title: '学术讲座复述', description: '复述学术讲座的核心内容和研究发现', type: '复述训练', level: 'A', difficulty: '精通', tag: '真题', progress: { current: 1, total: 5 } },
    { id: '76', title: '辩论观点复述', description: '复述辩论双方的主要观点和论证', type: '复述训练', level: 'A', difficulty: '精通', tag: '高频考点', progress: { current: 0, total: 5 } },
    { id: '77', title: '多源信息复述', description: '整合多个来源的信息进行连贯复述', type: '复述训练', level: 'A', difficulty: '精通', tag: '新题', progress: { current: 2, total: 5 } },
    
    // A级-语音训练-基础（4-8个资源）
    { id: '78', title: '元音发音训练', description: '练习英语元音的正确发音和区分', type: '语音训练', level: 'A', difficulty: '基础', tag: '真题', progress: { current: 0, total: 5 } },
    { id: '79', title: '辅音发音训练', description: '练习英语辅音的正确发音和区分', type: '语音训练', level: 'A', difficulty: '基础', tag: '高频考点', progress: { current: 1, total: 5 } },
    { id: '80', title: '音节划分训练', description: '学习英语单词的音节划分规则', type: '语音训练', level: 'A', difficulty: '基础', tag: '新题', progress: { current: 0, total: 5 } },
    { id: '81', title: '重音位置训练', description: '练习单词重音的正确位置', type: '语音训练', level: 'A', difficulty: '基础', tag: '真题', progress: { current: 2, total: 5 } },
    
    // A级-语音训练-进阶（4-8个资源）
    { id: '82', title: '连读规则训练', description: '掌握英语中的连读现象和规则', type: '语音训练', level: 'A', difficulty: '进阶', tag: '高频考点', progress: { current: 0, total: 5 } },
    { id: '83', title: '弱读现象训练', description: '练习英语中常见的弱读和缩读', type: '语音训练', level: 'A', difficulty: '进阶', tag: '新题', progress: { current: 1, total: 5 } },
    { id: '84', title: '语调模式训练', description: '学习英语句子的语调模式和变化', type: '语音训练', level: 'A', difficulty: '进阶', tag: '真题', progress: { current: 0, total: 5 } },
    { id: '85', title: '节奏控制训练', description: '练习英语句子的节奏和停顿', type: '语音训练', level: 'A', difficulty: '进阶', tag: '高频考点', progress: { current: 2, total: 5 } },
    
    // A级-语音训练-精通（4-8个资源）
    { id: '86', title: '口音模仿训练', description: '模仿不同英语口音的特点和区别', type: '语音训练', level: 'A', difficulty: '精通', tag: '新题', progress: { current: 0, total: 5 } },
    { id: '87', title: '情感语音训练', description: '练习用不同情感表达同一内容', type: '语音训练', level: 'A', difficulty: '精通', tag: '真题', progress: { current: 1, total: 5 } },
    { id: '88', title: '专业术语发音', description: '学习特定领域专业术语的正确发音', type: '语音训练', level: 'A', difficulty: '精通', tag: '高频考点', progress: { current: 0, total: 5 } },
    { id: '89', title: '语音纠错训练', description: '识别并纠正自己的语音错误', type: '语音训练', level: 'A', difficulty: '精通', tag: '新题', progress: { current: 2, total: 5 } },
    
    // B级-话题陈述-基础（4-8个资源）
    { id: '90', title: '兴趣爱好陈述', description: '谈论你的兴趣爱好和原因', type: '话题陈述', level: 'B', difficulty: '基础', tag: '真题', progress: { current: 0, total: 4 } },
    { id: '91', title: '家庭生活陈述', description: '介绍你的家庭生活和成员', type: '话题陈述', level: 'B', difficulty: '基础', tag: '高频考点', progress: { current: 1, total: 4 } },
    { id: '92', title: '学习经历陈述', description: '分享你的学习经历和收获', type: '话题陈述', level: 'B', difficulty: '基础', tag: '新题', progress: { current: 0, total: 4 } },
    { id: '93', title: '职业理想陈述', description: '谈论你的职业理想和规划', type: '话题陈述', level: 'B', difficulty: '基础', tag: '真题', progress: { current: 2, total: 4 } },
    
    // B级-话题陈述-进阶（4-8个资源）
    { id: '94', title: '文化差异陈述', description: '探讨不同文化之间的差异和影响', type: '话题陈述', level: 'B', difficulty: '进阶', tag: '高频考点', progress: { current: 0, total: 4 } },
    { id: '95', title: '科技发展陈述', description: '谈论科技发展对生活的影响', type: '话题陈述', level: 'B', difficulty: '进阶', tag: '新题', progress: { current: 1, total: 4 } },
    { id: '96', title: '环境保护陈述', description: '讨论环境保护的重要性和措施', type: '话题陈述', level: 'B', difficulty: '进阶', tag: '真题', progress: { current: 0, total: 4 } },
    { id: '97', title: '教育改革陈述', description: '谈谈你对教育改革的看法和建议', type: '话题陈述', level: 'B', difficulty: '进阶', tag: '高频考点', progress: { current: 2, total: 4 } },
    
    // B级-话题陈述-精通（4-8个资源）
    { id: '98', title: '全球化影响陈述', description: '分析全球化对经济和文化的影响', type: '话题陈述', level: 'B', difficulty: '精通', tag: '新题', progress: { current: 0, total: 4 } },
    { id: '99', title: '人工智能陈述', description: '探讨人工智能的发展前景和挑战', type: '话题陈述', level: 'B', difficulty: '精通', tag: '真题', progress: { current: 1, total: 4 } },
    { id: '100', title: '社会问题陈述', description: '分析当前社会热点问题及解决方案', type: '话题陈述', level: 'B', difficulty: '精通', tag: '高频考点', progress: { current: 0, total: 4 } },
    { id: '101', title: '未来趋势陈述', description: '预测未来社会发展的趋势和变化', type: '话题陈述', level: 'B', difficulty: '精通', tag: '新题', progress: { current: 2, total: 4 } },
    
    // B级-小组讨论-基础（4-8个资源）
    { id: '102', title: '旅游计划讨论', description: '讨论旅游目的地和行程安排', type: '小组讨论', level: 'B', difficulty: '基础', tag: '真题', progress: { current: 0, total: 4 } },
    { id: '103', title: '活动组织讨论', description: '讨论如何组织一次班级或公司活动', type: '小组讨论', level: 'B', difficulty: '基础', tag: '高频考点', progress: { current: 1, total: 4 } },
    { id: '104', title: '学习方法讨论', description: '分享和讨论有效的学习方法', type: '小组讨论', level: 'B', difficulty: '基础', tag: '新题', progress: { current: 0, total: 4 } },
    { id: '105', title: '时间管理讨论', description: '讨论如何有效地管理时间', type: '小组讨论', level: 'B', difficulty: '基础', tag: '真题', progress: { current: 2, total: 4 } },
    
    // B级-小组讨论-进阶（4-8个资源）
    { id: '106', title: '城市发展讨论', description: '讨论城市发展中的问题和解决方案', type: '小组讨论', level: 'B', difficulty: '进阶', tag: '高频考点', progress: { current: 0, total: 4 } },
    { id: '107', title: '文化传承讨论', description: '讨论如何传承和保护传统文化', type: '小组讨论', level: 'B', difficulty: '进阶', tag: '新题', progress: { current: 1, total: 4 } },
    { id: '108', title: '健康生活讨论', description: '讨论健康生活方式的重要性和实践', type: '小组讨论', level: 'B', difficulty: '进阶', tag: '真题', progress: { current: 0, total: 4 } },
    { id: '109', title: '职场发展讨论', description: '讨论职场发展的机会和挑战', type: '小组讨论', level: 'B', difficulty: '进阶', tag: '高频考点', progress: { current: 2, total: 4 } },
    
    // B级-小组讨论-精通（4-8个资源）
    { id: '110', title: '经济发展讨论', description: '分析经济发展的模式和可持续性', type: '小组讨论', level: 'B', difficulty: '精通', tag: '新题', progress: { current: 0, total: 4 } },
    { id: '111', title: '科技伦理讨论', description: '讨论科技发展中的伦理问题和规范', type: '小组讨论', level: 'B', difficulty: '精通', tag: '真题', progress: { current: 1, total: 4 } },
    { id: '112', title: '教育公平讨论', description: '探讨教育公平的现状和改善措施', type: '小组讨论', level: 'B', difficulty: '精通', tag: '高频考点', progress: { current: 0, total: 4 } },
    { id: '113', title: '国际关系讨论', description: '分析国际形势和国际关系', type: '小组讨论', level: 'B', difficulty: '精通', tag: '新题', progress: { current: 2, total: 4 } },
    
    // B级-对话训练-基础（4-8个资源）
    { id: '114', title: '购物对话训练', description: '练习在商店购物时的英语对话', type: '对话训练', level: 'B', difficulty: '基础', tag: '真题', progress: { current: 0, total: 4 } },
    { id: '115', title: '问路对话训练', description: '练习问路和指路的英语表达', type: '对话训练', level: 'B', difficulty: '基础', tag: '高频考点', progress: { current: 1, total: 4 } },
    { id: '116', title: '打电话训练', description: '练习英语电话沟通的常用表达', type: '对话训练', level: 'B', difficulty: '基础', tag: '新题', progress: { current: 0, total: 4 } },
    { id: '117', title: '餐厅对话训练', description: '练习在餐厅用餐时的英语对话', type: '对话训练', level: 'B', difficulty: '基础', tag: '真题', progress: { current: 2, total: 4 } },
    
    // B级-对话训练-进阶（4-8个资源）
    { id: '118', title: '面试对话训练', description: '练习求职面试的英语对话', type: '对话训练', level: 'B', difficulty: '进阶', tag: '高频考点', progress: { current: 0, total: 4 } },
    { id: '119', title: '商务谈判训练', description: '练习商务谈判的英语表达和技巧', type: '对话训练', level: 'B', difficulty: '进阶', tag: '新题', progress: { current: 1, total: 4 } },
    { id: '120', title: '会议讨论训练', description: '练习在会议中参与讨论的英语表达', type: '对话训练', level: 'B', difficulty: '进阶', tag: '真题', progress: { current: 0, total: 4 } },
    { id: '121', title: '投诉处理训练', description: '练习处理投诉和解决问题的英语表达', type: '对话训练', level: 'B', difficulty: '进阶', tag: '高频考点', progress: { current: 2, total: 4 } },
    
    // B级-对话训练-精通（4-8个资源）
    { id: '122', title: '学术讨论训练', description: '练习学术领域的英语对话和讨论', type: '对话训练', level: 'B', difficulty: '精通', tag: '新题', progress: { current: 0, total: 4 } },
    { id: '123', title: '法律咨询训练', description: '练习法律领域的英语对话和咨询', type: '对话训练', level: 'B', difficulty: '精通', tag: '真题', progress: { current: 1, total: 4 } },
    { id: '124', title: '医疗咨询训练', description: '练习医疗领域的英语对话和咨询', type: '对话训练', level: 'B', difficulty: '精通', tag: '高频考点', progress: { current: 0, total: 4 } },
    { id: '125', title: '外交谈判训练', description: '练习高级别外交谈判的英语表达', type: '对话训练', level: 'B', difficulty: '精通', tag: '新题', progress: { current: 2, total: 4 } },
    
    // C级-演讲训练-基础（4-8个资源）
    { id: '126', title: '自我介绍演讲', description: '准备一个精彩的自我介绍演讲', type: '演讲训练', level: 'C', difficulty: '基础', tag: '真题', progress: { current: 0, total: 3 } },
    { id: '127', title: '个人经历演讲', description: '分享一个对你影响深远的个人经历', type: '演讲训练', level: 'C', difficulty: '基础', tag: '高频考点', progress: { current: 1, total: 3 } },
    { id: '128', title: '兴趣爱好演讲', description: '演讲介绍你的兴趣爱好和热情', type: '演讲训练', level: 'C', difficulty: '基础', tag: '新题', progress: { current: 0, total: 3 } },
    { id: '129', title: '职业目标演讲', description: '演讲你的职业目标和规划', type: '演讲训练', level: 'C', difficulty: '基础', tag: '真题', progress: { current: 2, total: 3 } },
    
    // C级-演讲训练-进阶（4-8个资源）
    { id: '130', title: '社会问题演讲', description: '就当前社会问题发表你的观点和建议', type: '演讲训练', level: 'C', difficulty: '进阶', tag: '高频考点', progress: { current: 0, total: 3 } },
    { id: '131', title: '文化交流演讲', description: '演讲文化交流的重要性和意义', type: '演讲训练', level: 'C', difficulty: '进阶', tag: '新题', progress: { current: 1, total: 3 } },
    { id: '132', title: '科技创新演讲', description: '演讲科技创新对社会的影响', type: '演讲训练', level: 'C', difficulty: '进阶', tag: '真题', progress: { current: 0, total: 3 } },
    { id: '133', title: '环境保护演讲', description: '演讲环境保护的紧迫性和行动方案', type: '演讲训练', level: 'C', difficulty: '进阶', tag: '高频考点', progress: { current: 2, total: 3 } },
    
    // C级-演讲训练-精通（4-8个资源）
    { id: '134', title: '全球问题演讲', description: '演讲全球性问题的挑战和解决方案', type: '演讲训练', level: 'C', difficulty: '精通', tag: '新题', progress: { current: 0, total: 3 } },
    { id: '135', title: '哲学思考演讲', description: '演讲深刻的哲学思考和人生感悟', type: '演讲训练', level: 'C', difficulty: '精通', tag: '真题', progress: { current: 1, total: 3 } },
    { id: '136', title: '未来展望演讲', description: '演讲对未来世界的展望和预测', type: '演讲训练', level: 'C', difficulty: '精通', tag: '高频考点', progress: { current: 0, total: 3 } },
    { id: '137', title: '领导力演讲', description: '演讲领导力的重要性和培养方法', type: '演讲训练', level: 'C', difficulty: '精通', tag: '新题', progress: { current: 2, total: 3 } },
    
    // C级-辩论训练-基础（4-8个资源）
    { id: '138', title: '网络利弊辩论', description: '辩论网络对生活的积极和消极影响', type: '辩论训练', level: 'C', difficulty: '基础', tag: '真题', progress: { current: 0, total: 4 } },
    { id: '139', title: '传统教育与在线教育辩论', description: '辩论传统教育和在线教育的优缺点', type: '辩论训练', level: 'C', difficulty: '基础', tag: '高频考点', progress: { current: 1, total: 4 } },
    { id: '140', title: '城市化利弊辩论', description: '辩论城市化发展的利弊', type: '辩论训练', level: 'C', difficulty: '基础', tag: '新题', progress: { current: 0, total: 4 } },
    { id: '141', title: '科技发展辩论', description: '辩论科技发展是否让生活更美好', type: '辩论训练', level: 'C', difficulty: '基础', tag: '真题', progress: { current: 2, total: 4 } },
    
    // C级-辩论训练-进阶（4-8个资源）
    { id: '142', title: '人工智能辩论', description: '辩论人工智能的发展是否会威胁人类', type: '辩论训练', level: 'C', difficulty: '进阶', tag: '高频考点', progress: { current: 0, total: 4 } },
    { id: '143', title: '环境保护与经济发展辩论', description: '辩论环境保护和经济发展的关系', type: '辩论训练', level: 'C', difficulty: '进阶', tag: '新题', progress: { current: 1, total: 4 } },
    { id: '144', title: '全球化利弊辩论', description: '辩论全球化的积极和消极影响', type: '辩论训练', level: 'C', difficulty: '进阶', tag: '真题', progress: { current: 0, total: 4 } },
    { id: '145', title: '社交媒体影响辩论', description: '辩论社交媒体对人际关系的影响', type: '辩论训练', level: 'C', difficulty: '进阶', tag: '高频考点', progress: { current: 2, total: 4 } },
    
    // C级-辩论训练-精通（4-8个资源）
    { id: '146', title: '基因编辑辩论', description: '辩论基因编辑技术的伦理问题', type: '辩论训练', level: 'C', difficulty: '精通', tag: '新题', progress: { current: 0, total: 4 } },
    { id: '147', title: '自由与安全辩论', description: '辩论个人自由和公共安全的平衡', type: '辩论训练', level: 'C', difficulty: '精通', tag: '真题', progress: { current: 1, total: 4 } },
    { id: '148', title: '经济增长与可持续发展辩论', description: '辩论经济增长和可持续发展的关系', type: '辩论训练', level: 'C', difficulty: '精通', tag: '高频考点', progress: { current: 0, total: 4 } },
    { id: '149', title: '文化同质化辩论', description: '辩论全球化是否导致文化同质化', type: '辩论训练', level: 'C', difficulty: '精通', tag: '新题', progress: { current: 2, total: 4 } }  ], []);

  // 二级题型配置 - 使用useMemo缓存避免每次渲染重新创建
  const questionTypesConfig = useMemo(() => ({
    A: ['朗读训练', '复述训练', '语音训练'],
    B: ['话题陈述', '小组讨论', '对话训练'],
    C: ['演讲训练', '辩论训练']
  }), []);

  // 根据当前选择的一级标签更新二级题型
  React.useEffect(() => {
    // 如果currentQuestionType是'none'（用于示例音频选项卡），则不重置
    if (currentQuestionType === 'none') {
      return;
    }
    
    const availableTypes = questionTypesConfig[currentLevel];
    if (!availableTypes.includes(currentQuestionType)) {
      setCurrentQuestionType(availableTypes[0]);
    }
  }, [currentLevel, currentQuestionType, questionTypesConfig]);

  // 根据筛选条件过滤题目（使用useMemo优化）
  const filteredQuestions = useMemo(() => {
    return mockQuestions.filter(question => {
      return (
        question.level === currentLevel &&
        question.type === currentQuestionType &&
        question.difficulty === difficulty &&
        question.tag === questionSource
      );
    });
  }, [currentLevel, currentQuestionType, difficulty, questionSource, mockQuestions]);

  // 将过滤后的题目设置到状态中
  React.useEffect(() => {
    setQuestions(filteredQuestions);
  }, [filteredQuestions]);

  // 处理题目卡片点击
  const handleQuestionCardClick = (questionId: string) => {
    console.log('查看题目详情:', questionId);
    // 跳转到题目详情页
    if (navigateToTrainingDetail) {
      navigateToTrainingDetail(questionId);
    } else {
      navigate('trainingDetail');
    }
  };

  // 处理开始练习/匹配按钮点击
  const handleStartPractice = (e: React.MouseEvent, questionId: string) => {
    e.stopPropagation(); // 阻止事件冒泡
    console.log('开始练习/匹配:', questionId);
    // 只有TOPE B的小组讨论才需要跳转到学习小组界面
    if (currentLevel === 'B' && currentQuestionType === '小组讨论') {
      navigate('studyGroup');
    } else {
      // 其他所有训练类型（包括TOPE C的演讲训练）都跳转到训练详情页
      if (navigateToTrainingDetail) {
        navigateToTrainingDetail(questionId);
      } else {
        navigate('trainingDetail');
      }
    }
  };

  // 处理刷新按钮点击
  const handleRefresh = () => {
    // 重新加载题目列表
    const filteredQuestions = mockQuestions.filter(question => {
      return (
        question.level === currentLevel &&
        question.type === currentQuestionType &&
        question.difficulty === difficulty &&
        question.tag === questionSource
      );
    });
    setQuestions(filteredQuestions);
    console.log('刷新题目列表');
  };

  // 获取进度文本
  const getProgressText = (progress: { current: number; total: number }) => {
    if (progress.current === 0) {
      return `${progress.current}/${progress.total} 未练习`;
    } else if (progress.current === progress.total) {
      return `${progress.current}/${progress.total} 已完成`;
    } else {
      return `${progress.current}/${progress.total} 练习中`;
    }
  };

  return (
    <div className="training-page">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '专项训练', path: '/training', onClick: () => navigate('training') }
        ]} 
      />

      {/* 一级标签栏 */}
      <div className="level-tabs">
        <button 
          className={`level-tab ${currentLevel === 'A' ? 'active' : ''}`}
          onClick={() => setCurrentLevel('A')}
        >
          TOPE A
        </button>
        <button 
          className={`level-tab ${currentLevel === 'B' ? 'active' : ''}`}
          onClick={() => setCurrentLevel('B')}
        >
          TOPE B
        </button>
        <button 
          className={`level-tab ${currentLevel === 'C' ? 'active' : ''}`}
          onClick={() => setCurrentLevel('C')}
        >
          TOPE C
        </button>
      </div>

      {/* 二级题型标签栏 */}
      <div className="question-type-tabs">
        {/* 根据当前水平显示对应的题型选项卡 */}
        {currentLevel === 'A' && (
          <>
            <div 
              className={`question-type-tab ${currentQuestionType === '朗读训练' ? 'active' : ''}`}
              onClick={() => {
                setCurrentQuestionType('朗读训练');
              }}
            >
              朗读训练
            </div>
            <div 
              className={`question-type-tab ${currentQuestionType === '复述训练' ? 'active' : ''}`}
              onClick={() => {
                setCurrentQuestionType('复述训练');
              }}
            >
              复述训练
            </div>
          </>
        )}
        {currentLevel === 'B' && (
          <>
            <div 
              className={`question-type-tab ${currentQuestionType === '话题陈述' ? 'active' : ''}`}
              onClick={() => {
                setCurrentQuestionType('话题陈述');
              }}
            >
              话题陈述
            </div>
            <div 
              className={`question-type-tab ${currentQuestionType === '小组讨论' ? 'active' : ''}`}
              onClick={() => {
                setCurrentQuestionType('小组讨论');
              }}
            >
              小组讨论
            </div>
          </>
        )}
        {currentLevel === 'C' && (
          <>
            <div 
              className={`question-type-tab ${currentQuestionType === '演讲训练' ? 'active' : ''}`}
              onClick={() => {
                setCurrentQuestionType('演讲训练');
              }}
            >
              演讲训练
            </div>
          </>
        )}

      </div>

      {/* 主内容区域 - 左右布局 */}
      <div className="training-main-content">
        {/* 左侧筛选栏 */}
        <div className="left-sidebar">
          <div className="filter-bar">
            <div className="filter-group">
              <span className="filter-label">难度：</span>
              <button 
                className={`filter-tag ${difficulty === '基础' ? 'active' : ''}`}
                onClick={() => setDifficulty('基础')}
              >
                基础
              </button>
              <button 
                className={`filter-tag ${difficulty === '进阶' ? 'active' : ''}`}
                onClick={() => setDifficulty('进阶')}
              >
                进阶
              </button>
              <button 
                className={`filter-tag ${difficulty === '精通' ? 'active' : ''}`}
                onClick={() => setDifficulty('精通')}
              >
                精通
              </button>
            </div>
            <div className="filter-group">
              <span className="filter-label">题型：</span>
              <button 
                className={`filter-tag ${questionSource === '真题' ? 'active' : ''}`}
                onClick={() => setQuestionSource('真题')}
              >
                真题
              </button>
              <button 
                className={`filter-tag ${questionSource === '高频考点' ? 'active' : ''}`}
                onClick={() => setQuestionSource('高频考点')}
              >
                高频考点
              </button>
              <button 
                className={`filter-tag ${questionSource === '新题' ? 'active' : ''}`}
                onClick={() => setQuestionSource('新题')}
              >
                新题
              </button>
            </div>
          </div>
        </div>

        {/* 右侧资源区域 */}
          <div className="right-content">
           {/* 内容区域 */}
           {questions.length > 0 ? (
             // 题目卡片区域
             <div className="questions-grid">
                {questions.map(question => (
                <div 
                  key={question.id}
                  className="question-card"
                  onClick={() => handleQuestionCardClick(question.id)}
                >
                  <div className="question-card-header">
                    <div className="question-type-badge">{question.type}</div>
                    <div className={`question-tag ${question.tag === '真题' ? 'true-question' : question.tag === '高频考点' ? 'high-frequency' : 'new-question'}`}>
                      {question.tag}
                    </div>
                  </div>
                  <div className="question-card-content">
                    <h3 className="question-title">{question.title}</h3>
                    <p className="question-description">{question.description}</p>
                  </div>
                  <div className="question-card-footer">
                    <div className="question-progress">
                      {getProgressText(question.progress)}
                    </div>
                    <button 
                      className="start-practice-btn"
                      onClick={(e) => handleStartPractice(e, question.id)}
                    >
                      {currentLevel === 'B' && currentQuestionType === '小组讨论' ? '开始匹配' : '开始练习'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>暂无相关练习资源，可调整筛选条件</p>
              <button className="refresh-btn" onClick={handleRefresh}>
                <span className="refresh-icon">↻</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Training;
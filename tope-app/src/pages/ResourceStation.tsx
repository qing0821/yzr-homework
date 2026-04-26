import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import './ResourceStation.css';

// 导入资源图片
import image1 from '../../asserts/微信图片_20251224231149_253_293.png';
import image2 from '../../asserts/微信图片_20251224231315_255_293.png';
import image3 from '../../asserts/微信图片_20251224231333_256_293.png';
import pexels1 from '../assets/pexels-anntarazevich-8051958.jpg';
import pexels2 from '../assets/pexels-brettjordan-7462587.jpg';
import pexels3 from '../assets/pexels-polina-tankilevitch-6929348.jpg';

// 定义资源分类类型
type ResourceCategory = 'tips' | 'experiences' | 'official';

// 定义TOPE阶段类型
type TopeStage = 'A' | 'B' | 'C';
type UploadTimeFilter = 'all' | 'week' | 'month' | 'year';
type LikesFilter = 'all' | 'high' | 'medium' | 'low';

// 定义资源接口
interface Resource {
  id: string;
  title: string;
  category: ResourceCategory;
  stage: TopeStage;
  duration: number;
  author: string;
  date: string;
  views: number;
  likes: number;
  favorites: number;
  thumbnail: string;
  description: string;
  liked?: boolean;
  favorited?: boolean;
  videoUrl?: string;
}

interface ResourceStationProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback' | 'languagePartnerRoom') => void;
}

const ResourceStation: React.FC<ResourceStationProps> = ({ navigate }) => {
  // 当前选中的分类
  const [currentCategory, setCurrentCategory] = useState<ResourceCategory>('tips');
  
  // 当前选中的TOPE阶段
  const [selectedStage, setSelectedStage] = useState<TopeStage | 'all'>('all');
  
  // 最大时长筛选
  const [maxDuration, setMaxDuration] = useState<number | 'all'>(15);
  
  // 上传时间筛选
  const [uploadTime, setUploadTime] = useState<UploadTimeFilter>('all');
  
  // 点赞数筛选
  const [likesFilter, setLikesFilter] = useState<LikesFilter>('all');
  
  // 搜索关键词
  const [searchKeyword, setSearchKeyword] = useState('');
  
  // 模拟资源数据
  const mockResources: Resource[] = [
    {
      id: '1',
      title: '口语考试提分技巧',
      category: 'tips',
      stage: 'A',
      duration: 15,
      author: 'TOPE名师',
      date: '2023-11-15',
      views: 1234,
      likes: 456,
      favorites: 123,
      thumbnail: image1,
      description: '详细讲解TOPE A级口语考试的提分技巧和注意事项',
      videoUrl: 'https://www.bilibili.com/video/BV1Y4421Z7rt/?spm_id_from=333.337.search-card.all.click'
    },
    {
      id: '2',
      title: 'TOPE B级听力备考策略',
      category: 'tips',
      stage: 'B',
      duration: 20,
      author: '考试达人',
      date: '2023-11-10',
      views: 2345,
      likes: 678,
      favorites: 234,
      thumbnail: image2,
      description: 'TOPE B级听力考试的备考策略和技巧'
    },
    {
      id: '3',
      title: '我的TOPE C级备考经验分享',
      category: 'experiences',
      stage: 'C',
      duration: 25,
      author: '学长分享',
      date: '2023-10-30',
      views: 3456,
      likes: 890,
      favorites: 345,
      thumbnail: image3,
      description: '分享我备考TOPE C级的经验和心得，希望能帮助到大家'
    },
    {
      id: '4',
      title: 'TOPE官方模拟题解析',
      category: 'official',
      stage: 'B',
      duration: 30,
      author: 'TOPE官方',
      date: '2023-10-20',
      views: 4567,
      likes: 1234,
      favorites: 456,
      thumbnail: pexels1,
      description: '官方发布的TOPE模拟题详细解析'
    },
    {
      id: '5',
      title: '词汇快速记忆法',
      category: 'tips',
      stage: 'A',
      duration: 12,
      author: '词汇专家',
      date: '2023-10-15',
      views: 5678,
      likes: 789,
      favorites: 123,
      thumbnail: pexels2,
      description: 'TOPE考试词汇的快速记忆方法和技巧',
      videoUrl: 'https://www.bilibili.com/video/BV1pg411A7yf/?spm_id_from=333.337.search-card.all.click'
    },
    {
      id: '6',
      title: '三个月通过TOPE B级的秘诀',
      category: 'experiences',
      stage: 'B',
      duration: 18,
      author: '备考新手',
      date: '2023-10-10',
      views: 6789,
      likes: 567,
      favorites: 234,
      thumbnail: pexels3,
      description: '分享我三个月通过TOPE B级考试的秘诀'
    },
    {
      id: '7',
      title: 'TOPE考试评分标准详解',
      category: 'official',
      stage: 'C',
      duration: 22,
      author: 'TOPE官方',
      date: '2023-09-25',
      views: 7890,
      likes: 1023,
      favorites: 345,
      thumbnail: image1,
      description: '官方详解TOPE考试评分标准'
    },
    {
      id: '8',
      title: 'TOPE写作高分技巧',
      category: 'tips',
      stage: 'C',
      duration: 24,
      author: '写作名师',
      date: '2023-09-20',
      views: 8901,
      likes: 890,
      favorites: 456,
      thumbnail: image2,
      description: 'TOPE写作考试的高分技巧和方法'
    }
  ];

  // 资源数据
  const [allResources, setAllResources] = useState<Resource[]>(mockResources);

  // 分类标签栏点击事件
  const handleCategoryChange = (category: ResourceCategory) => {
    setCurrentCategory(category);
  };

  // TOPE阶段筛选变化事件
  const handleStageChange = (stage: TopeStage | 'all') => {
    setSelectedStage(stage);
  };

  // 时长筛选变化事件
  const handleDurationChange = (duration: number | 'all') => {
    setMaxDuration(duration);
  };

  // 上传时间筛选变化事件
  const handleUploadTimeChange = (time: UploadTimeFilter) => {
    setUploadTime(time);
  };

  // 点赞数筛选变化事件
  const handleLikesFilterChange = (likes: LikesFilter) => {
    setLikesFilter(likes);
  };

  // 搜索框变化事件
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchKeyword(e.target.value);
  };

  // 资源筛选 - 使用计算属性代替useEffect中的setState
  const filteredResources = allResources.filter(resource => {
    // 按分类筛选
    if (resource.category !== currentCategory) return false;
    
    // 按TOPE阶段筛选
    if (selectedStage !== 'all' && resource.stage !== selectedStage) return false;
    
    // 按时长筛选
    if (maxDuration !== 'all' && resource.duration > maxDuration) return false;
    
    // 按上传时间筛选
    if (uploadTime !== 'all') {
      const resourceDate = new Date(resource.date);
      const now = new Date();
      const diffTime = now.getTime() - resourceDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (uploadTime === 'week' && diffDays > 7) return false;
      if (uploadTime === 'month' && diffDays > 30) return false;
      if (uploadTime === 'year' && diffDays > 365) return false;
    }
    
    // 按点赞数筛选
    if (likesFilter !== 'all') {
      if (likesFilter === 'high' && resource.likes < 1000) return false;
      if (likesFilter === 'medium' && (resource.likes < 500 || resource.likes >= 1000)) return false;
      if (likesFilter === 'low' && resource.likes >= 500) return false;
    }
    
    // 按搜索关键词筛选
    if (searchKeyword.trim() !== '') {
      const keyword = searchKeyword.toLowerCase();
      if (!resource.title.toLowerCase().includes(keyword) && !resource.description.toLowerCase().includes(keyword)) {
        return false;
      }
    }
    
    return true;
  });

  // 处理点赞
  const handleLike = (resourceId: string) => {
    setAllResources(prev => prev.map(resource => 
      resource.id === resourceId 
        ? { ...resource, likes: resource.likes + 1, liked: !resource.liked } 
        : resource
    ));
  };

  // 处理收藏
  const handleFavorite = (resourceId: string) => {
    setAllResources(prev => prev.map(resource => 
      resource.id === resourceId 
        ? { ...resource, favorites: resource.favorites + 1, favorited: !resource.favorited } 
        : resource
    ));
  };

  // 跳转到资源详情页
  const navigateToDetail = (resourceId: string) => {
    alert(`查看资源详情：${resourceId}`);
    // 这里可以添加实际的详情页跳转逻辑
  };

  return (
    <div className="resource-station">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '资源站', path: '/resources', onClick: () => navigate('resources') }
        ]} 
      />
      <h2>资源站</h2>
      
      {/* 顶部子标签栏 */}
      <div className="resource-tabs">
        <div 
          className={`tab-item ${currentCategory === 'tips' ? 'active' : ''}`}
          onClick={() => handleCategoryChange('tips')}
        >
          提分秘籍
        </div>
        <div 
          className={`tab-item ${currentCategory === 'experiences' ? 'active' : ''}`}
          onClick={() => handleCategoryChange('experiences')}
        >
          学长经验
        </div>
        <div 
          className={`tab-item ${currentCategory === 'official' ? 'active' : ''}`}
          onClick={() => handleCategoryChange('official')}
        >
          官方素材
        </div>
      </div>

      {/* 筛选栏 */}
      <div className="resource-filters">
        <div className="filter-group">
          <label>TOPE阶段：</label>
          <div className="filter-tags">
            <button 
              className={`filter-tag ${selectedStage === 'all' ? 'active' : ''}`}
              onClick={() => handleStageChange('all')}
            >
              全部阶段
            </button>
            <button 
              className={`filter-tag ${selectedStage === 'A' ? 'active' : ''}`}
              onClick={() => handleStageChange('A')}
            >
              TOPE A
            </button>
            <button 
              className={`filter-tag ${selectedStage === 'B' ? 'active' : ''}`}
              onClick={() => handleStageChange('B')}
            >
              TOPE B
            </button>
            <button 
              className={`filter-tag ${selectedStage === 'C' ? 'active' : ''}`}
              onClick={() => handleStageChange('C')}
            >
              TOPE C
            </button>
          </div>
        </div>
        
        <div className="filter-group">
          <label>时长：</label>
          <div className="filter-tags">
            <button 
              className={`filter-tag ${maxDuration === 'all' ? 'active' : ''}`}
              onClick={() => handleDurationChange('all')}
            >
              全部时长
            </button>
            <button 
              className={`filter-tag ${maxDuration === 15 ? 'active' : ''}`}
              onClick={() => handleDurationChange(15)}
            >
              15分钟以下
            </button>
            <button 
              className={`filter-tag ${maxDuration === 30 ? 'active' : ''}`}
              onClick={() => handleDurationChange(30)}
            >
              15-30分钟
            </button>
            <button 
              className={`filter-tag ${maxDuration === 60 ? 'active' : ''}`}
              onClick={() => handleDurationChange(60)}
            >
              30分钟以上
            </button>
          </div>
        </div>

        <div className="filter-group">
          <label>上传时间：</label>
          <div className="filter-tags">
            <button 
              className={`filter-tag ${uploadTime === 'all' ? 'active' : ''}`}
              onClick={() => handleUploadTimeChange('all')}
            >
              全部时间
            </button>
            <button 
              className={`filter-tag ${uploadTime === 'week' ? 'active' : ''}`}
              onClick={() => handleUploadTimeChange('week')}
            >
              最近一周
            </button>
            <button 
              className={`filter-tag ${uploadTime === 'month' ? 'active' : ''}`}
              onClick={() => handleUploadTimeChange('month')}
            >
              最近一月
            </button>
            <button 
              className={`filter-tag ${uploadTime === 'year' ? 'active' : ''}`}
              onClick={() => handleUploadTimeChange('year')}
            >
              最近一年
            </button>
          </div>
        </div>

        <div className="filter-group">
          <label>点赞数：</label>
          <div className="filter-tags">
            <button 
              className={`filter-tag ${likesFilter === 'all' ? 'active' : ''}`}
              onClick={() => handleLikesFilterChange('all')}
            >
              全部
            </button>
            <button 
              className={`filter-tag ${likesFilter === 'high' ? 'active' : ''}`}
              onClick={() => handleLikesFilterChange('high')}
            >
              1000+赞
            </button>
            <button 
              className={`filter-tag ${likesFilter === 'medium' ? 'active' : ''}`}
              onClick={() => handleLikesFilterChange('medium')}
            >
              500-1000赞
            </button>
            <button 
              className={`filter-tag ${likesFilter === 'low' ? 'active' : ''}`}
              onClick={() => handleLikesFilterChange('low')}
            >
              500赞以下
            </button>
          </div>
        </div>
        
        <div className="search-box">
          <input 
            type="text" 
            placeholder="搜索资源名称 / 关键词"
            value={searchKeyword}
            onChange={handleSearchChange}
            className="search-input"
          />
          <button className="search-btn">🔍</button>
        </div>
      </div>

      {/* 资源卡片区域 */}
      <div className="resource-list">
        {filteredResources.length > 0 ? (
          filteredResources.map((resource) => (
            <div key={resource.id} className="resource-card" onClick={() => navigateToDetail(resource.id)}>
                <div className="resource-thumbnail">
                  {resource.videoUrl ? (
                    <a href={resource.videoUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} style={{ display: 'block', width: '100%', height: '100%' }}>
                      <img src={resource.thumbnail} alt={resource.title} />
                    </a>
                  ) : (
                    <img src={resource.thumbnail} alt={resource.title} />
                  )}
                  {resource.category === 'official' && (
                    <div className={`tope-stage-badge tope-${resource.stage}`}>
                      TOPE {resource.stage}
                    </div>
                  )}
                </div>
                <div className="resource-content">
                  <h3 className="resource-title">{resource.title}</h3>
                  <div className="resource-meta">
                    <span className="resource-author">{resource.author}</span>
                    <span className="resource-views">播放：{resource.views}</span>
                  </div>
                  <div className="resource-stats">
                    <span className="resource-duration">{resource.duration}分钟</span>
                    <span className="resource-likes">点赞：{resource.likes}</span>
                  </div>
                  <div className="resource-actions">
                    <button 
                      className={`like-btn ${resource.liked ? 'liked' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLike(resource.id);
                      }}
                    >
                      <span className="like-icon">❤</span>
                      <span className="like-count">{resource.likes}</span>
                    </button>
                    <button 
                      className={`favorite-btn ${resource.favorited ? 'favorited' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFavorite(resource.id);
                      }}
                    >
                      <span className="favorite-icon">★</span>
                      <span className="favorite-text">收藏</span>
                    </button>
                  </div>
                </div>
              </div>
          ))
        ) : (
          <div className="no-resources">
            <p>没有找到符合条件的资源</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResourceStation;
import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import Pagination from '../components/Pagination';

interface ResourcesProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile') => void;
}

const Resources: React.FC<ResourcesProps> = ({ navigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('全部');
  const [selectedDifficulty, setSelectedDifficulty] = useState('全部');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const resources = [
    {
      id: 1,
      title: 'tope口语考试指南',
      type: 'guide',
      difficulty: '初级',
      duration: '30分钟',
      level: 'beginner',
      rating: 4.8,
      downloads: 1250,
      image: '📚'
    },
    {
      id: 2,
      title: '高频词汇练习',
      type: 'vocabulary',
      difficulty: '中级',
      duration: '45分钟',
      level: 'intermediate',
      rating: 4.6,
      downloads: 980,
      image: '📝'
    },
    {
      id: 3,
      title: '话题讨论模拟',
      type: 'practice',
      difficulty: '高级',
      duration: '60分钟',
      level: 'advanced',
      rating: 4.9,
      downloads: 890,
      image: '💬'
    },
    {
      id: 4,
      title: '发音技巧训练',
      type: 'pronunciation',
      difficulty: '初级',
      duration: '25分钟',
      level: 'beginner',
      rating: 4.7,
      downloads: 1120,
      image: '🎤'
    },
    {
      id: 5,
      title: 'TOPE口语真题解析',
      type: 'exam',
      difficulty: '高级',
      duration: '50分钟',
      level: 'advanced',
      rating: 4.9,
      downloads: 1340,
      image: '📊'
    },
    {
      id: 6,
      title: '商务英语口语训练',
      type: 'business',
      difficulty: '中级',
      duration: '40分钟',
      level: 'intermediate',
      rating: 4.5,
      downloads: 760,
      image: '💼'
    }
  ];

  // 过滤资源
  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === '全部' || resource.type === selectedType;
    const matchesDifficulty = selectedDifficulty === '全部' || resource.difficulty === selectedDifficulty;
    return matchesSearch && matchesType && matchesDifficulty;
  });

  // 计算分页后的资源数据
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedResources = filteredResources.slice(startIndex, startIndex + itemsPerPage);

  // 获取资源类型标签
  const getTypeLabel = (type: string) => {
    switch(type) {
      case 'guide': return '指南';
      case 'vocabulary': return '词汇';
      case 'practice': return '练习';
      case 'pronunciation': return '发音';
      case 'exam': return '真题';
      case 'business': return '商务';
      default: return type;
    }
  };

  // 处理搜索提交
  const handleSearch = () => {
    if (searchQuery.trim() && !searchHistory.includes(searchQuery.trim())) {
      // 添加到历史记录，最多保留10条
      const newHistory = [searchQuery.trim(), ...searchHistory].slice(0, 10);
      setSearchHistory(newHistory);
      // 保存到localStorage
      localStorage.setItem('searchHistory', JSON.stringify(newHistory));
    }
    // 执行搜索逻辑（已经通过filteredResources实现）
  };

  // 处理搜索输入变化，生成联想推荐
  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim()) {
      // 生成联想推荐
      const resourceTitles = resources.map(resource => resource.title);
      const filteredSuggestions = resourceTitles.filter(title => 
        title.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filteredSuggestions.slice(0, 5)); // 最多显示5个推荐
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  // 加载本地存储的搜索历史
  React.useEffect(() => {
    const savedHistory = localStorage.getItem('searchHistory');
    if (savedHistory) {
      setSearchHistory(JSON.parse(savedHistory));
    }
  }, []);

  // 渲染评分星星
  const renderRating = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>);
    }
    
    return stars;
  };

  return (
    <div className="resources">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '资源站', path: '/resources', onClick: () => navigate('resources') }
        ]} 
      />
      <h2>学习资源</h2>
      <div className="resources-container">
        {/* 搜索栏 */}
        <div className="search-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="搜索学习资源..."
              value={searchQuery}
              onChange={handleSearchInputChange}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              onFocus={() => setShowHistory(true)}
              className="search-input"
            />
            <button className="search-btn" onClick={handleSearch}>🔍</button>

            {/* 搜索历史记录 */}
            {showHistory && searchHistory.length > 0 && !searchQuery && (
              <div className="search-history">
                <div className="history-header">
                  <span>搜索历史</span>
                  <button 
                    className="clear-history-btn"
                    onClick={() => {
                      setSearchHistory([]);
                      localStorage.removeItem('searchHistory');
                    }}
                  >
                    清空
                  </button>
                </div>
                <ul className="history-list">
                  {searchHistory.map((item, index) => (
                    <li key={index} className="history-item">
                      <span className="history-icon">🕒</span>
                      <span 
                        className="history-text"
                        onClick={() => {
                          setSearchQuery(item);
                          setShowHistory(false);
                        }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 联想推荐 */}
            {showSuggestions && suggestions.length > 0 && searchQuery && (
              <div className="search-suggestions">
                <ul className="suggestions-list">
                  {suggestions.map((item, index) => (
                    <li key={index} className="suggestion-item">
                      <span className="suggestion-icon">🔍</span>
                      <span 
                        className="suggestion-text"
                        onClick={() => {
                          setSearchQuery(item);
                          setShowSuggestions(false);
                          handleSearch();
                        }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <button 
            className="filter-toggle-btn"
            onClick={() => setShowFilters(!showFilters)}
          >
            筛选 {showFilters ? '▼' : '▶'}
          </button>
        </div>

        {/* 筛选区域 */}
        <div className={`filter-section ${showFilters ? 'active' : ''}`}>
          <div className="filter-grid">
            <div className="filter-group">
              <label>资源类型</label>
              <select 
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="filter-select"
              >
                <option>全部</option>
                <option value="guide">指南</option>
                <option value="vocabulary">词汇</option>
                <option value="practice">练习</option>
                <option value="pronunciation">发音</option>
                <option value="exam">真题</option>
                <option value="business">商务</option>
              </select>
            </div>
            <div className="filter-group">
              <label>难度级别</label>
              <select 
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="filter-select"
              >
                <option>全部</option>
                <option value="初级">初级</option>
                <option value="中级">中级</option>
                <option value="高级">高级</option>
              </select>
            </div>
            <div className="filter-group filter-actions">
              <button 
                className="btn-secondary filter-reset"
                onClick={() => {
                  setSelectedType('全部');
                  setSelectedDifficulty('全部');
                  setSearchQuery('');
                }}
              >
                重置筛选
              </button>
            </div>
          </div>
        </div>

        {/* 资源数量统计 */}
        <div className="resources-stats">
          <span>找到 {filteredResources.length} 个资源</span>
        </div>

        {/* 资源网格 */}
        <div className="resources-grid">
          {filteredResources.length > 0 ? (
            paginatedResources.map(resource => (
              <div key={resource.id} className="resource-card">
                <div className="resource-header">
                  <div className="resource-image">
                    {resource.image}
                  </div>
                  <div className="resource-badges">
                    <span className={`badge type-${resource.type}`}>
                      {getTypeLabel(resource.type)}
                    </span>
                  </div>
                  <div className="resource-difficulty">
                    <span className={`badge difficulty-${resource.difficulty}`}>
                      {resource.difficulty}
                    </span>
                  </div>
                </div>
                
                <div className="resource-content">
                  <h3 className="resource-title">{resource.title}</h3>
                  
                  <div className="resource-rating">
                    {renderRating(resource.rating)}
                    <span className="rating-number">{resource.rating.toFixed(1)}</span>
                  </div>
                  
                  <div className="resource-meta">
                    <div className="meta-item">
                      <span className="meta-icon">⏱️</span>
                      <span>{resource.duration}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">📥</span>
                      <span>{resource.downloads} 次下载</span>
                    </div>
                  </div>
                </div>
                
                <div className="resource-actions">
                  <button className="btn-primary btn-resource">开始学习</button>
                  <button className="btn-secondary btn-save">💾 收藏</button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-resources">
              <p>没有找到匹配的资源</p>
              <button 
                className="btn-secondary"
                onClick={() => {
                  setSelectedType('全部');
                  setSelectedDifficulty('全部');
                  setSearchQuery('');
                  setShowFilters(false);
                }}
              >
                清除筛选条件
              </button>
            </div>
          )}
        </div>

        {/* 分页组件 */}
        <div className="pagination-wrapper">
          <Pagination
            currentPage={currentPage}
            totalItems={filteredResources.length}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={setItemsPerPage}
          />
        </div>
      </div>
    </div>
  );
};

export default Resources;
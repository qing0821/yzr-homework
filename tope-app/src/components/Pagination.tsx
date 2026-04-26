import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (itemsPerPage: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
}) => {
  // 计算总页数
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  // 生成页码数组
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      // 如果总页数不多，显示所有页码
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      // 如果总页数较多，显示当前页附近的页码
      let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
      
      // 调整起始页，确保显示足够的页码
      if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }
      
      // 添加省略号
      if (startPage > 1) {
        pageNumbers.unshift(-1); // 表示省略号
      }
      if (endPage < totalPages) {
        pageNumbers.push(-2); // 表示省略号
      }
      
      // 始终显示第一页和最后一页
      if (!pageNumbers.includes(1)) {
        pageNumbers.unshift(1);
      }
      if (!pageNumbers.includes(totalPages)) {
        pageNumbers.push(totalPages);
      }
    }
    
    return pageNumbers;
  };
  
  const pageNumbers = getPageNumbers();
  
  // 处理页码点击
  const handlePageClick = (page: number) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
    }
  };
  
  // 处理每页条数变化
  const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onItemsPerPageChange(parseInt(e.target.value, 10));
  };
  
  // 计算当前显示的条目范围
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);
  
  return (
    <div className="pagination-container">
      {/* 页码信息 */}
      <div className="pagination-info">
        显示 {startItem} 至 {endItem} 条，共 {totalItems} 条
      </div>
      
      {/* 每页条数选择 */}
      <div className="items-per-page">
        <label htmlFor="items-per-page">每页条数：</label>
        <select
          id="items-per-page"
          value={itemsPerPage}
          onChange={handleItemsPerPageChange}
          className="items-per-page-select"
        >
          <option value={10}>10条</option>
          <option value={20}>20条</option>
          <option value={30}>30条</option>
        </select>
      </div>
      
      {/* 页码导航 */}
      <div className="pagination-nav">
        {/* 上一页按钮 */}
        <button
          className="page-btn"
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1}
        >
          上一页
        </button>
        
        {/* 页码按钮 */}
        {pageNumbers.map((page, index) => {
          if (page === -1) {
            // 显示省略号
            return <span key={index} className="page-ellipsis">...</span>;
          } else if (page === -2) {
            // 显示省略号
            return <span key={index} className="page-ellipsis">...</span>;
          } else {
            return (
              <button
                key={index}
                className={`page-btn ${page === currentPage ? 'active' : ''}`}
                onClick={() => handlePageClick(page)}
              >
                {page}
              </button>
            );
          }
        })}
        
        {/* 下一页按钮 */}
        <button
          className="page-btn"
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          下一页
        </button>
      </div>
    </div>
  );
};

export default Pagination;
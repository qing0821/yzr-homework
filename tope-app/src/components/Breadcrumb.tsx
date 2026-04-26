import React from 'react';

// 面包屑项类型定义
interface BreadcrumbItem {
  label: string;
  path: string;
  onClick: () => void;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <div className="breadcrumb">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <span 
            className={`breadcrumb-item ${index === items.length - 1 ? 'active' : ''}`}
            onClick={item.onClick}
            style={{ cursor: 'pointer' }}
          >
            {item.label}
          </span>
          {index < items.length - 1 && <span className="breadcrumb-separator">/</span>}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Breadcrumb;

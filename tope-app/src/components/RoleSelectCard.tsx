import React from 'react';

interface RoleSelectCardProps {
  isOpen: boolean;
  onRoleSelect: (role: 'student' | 'teacher') => void;
}

const RoleSelectCard: React.FC<RoleSelectCardProps> = ({ isOpen, onRoleSelect }) => {
  if (!isOpen) return null;

  return (
    <div className="role-select-overlay">
      <div className="role-select-card">
        <h2>请选择身份</h2>
        
        <div className="role-options">
          <div className="role-option" onClick={() => onRoleSelect('student')}>
            <div className="role-icon">👨‍🎓</div>
            <h3>我是学生</h3>
            <ul className="role-features">
              <li>进行专项训练</li>
              <li>参加模拟考试</li>
              <li>匹配学习语伴</li>
            </ul>
          </div>
          
          <div className="role-option" onClick={() => onRoleSelect('teacher')}>
            <div className="role-icon">👩‍🏫</div>
            <h3>我是教师</h3>
            <ul className="role-features">
              <li>点评学生录音</li>
              <li>发布学习资源</li>
              <li>组建学习小组</li>
            </ul>
          </div>
        </div>
        
        <p className="role-note">后续可在设置中切换身份</p>
      </div>
    </div>
  );
};

export default RoleSelectCard;
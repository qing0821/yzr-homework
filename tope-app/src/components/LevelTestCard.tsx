import React, { useState } from 'react';

interface LevelTestCardProps {
  isOpen: boolean;
  onClose: () => void;
  onStartTest: () => void;
  onSkipTest: () => void;
}

const LevelTestCard: React.FC<LevelTestCardProps> = ({ isOpen, onClose, onStartTest, onSkipTest }) => {
  const [isSkipConfirming, setIsSkipConfirming] = useState(false);

  if (!isOpen) return null;

  const handleSkip = () => {
    setIsSkipConfirming(true);
  };

  const confirmSkip = () => {
    onSkipTest();
    onClose();
  };

  const cancelSkip = () => {
    setIsSkipConfirming(false);
  };

  return (
    <div className="level-test-overlay">
      <div className="level-test-card">
        {!isSkipConfirming ? (
          <>
            <h2>水平测试</h2>
            <p className="test-description">
              通过测试匹配专属练习资源与学习计划，测试时长约 5 分钟
            </p>
            <div className="test-actions">
              <button 
                className="btn-primary" 
                onClick={onStartTest}
              >
                开始测试
              </button>
              <button 
                className="btn-secondary" 
                onClick={handleSkip}
              >
                跳过测试
              </button>
            </div>
          </>
        ) : (
          <>
            <h2>确认跳过测试</h2>
            <p className="skip-warning">
              跳过测试将默认分配基础级资源，后续可在个人中心重新测试
            </p>
            <div className="skip-actions">
              <button 
                className="btn-primary" 
                onClick={confirmSkip}
              >
                确认跳过
              </button>
              <button 
                className="btn-secondary" 
                onClick={cancelSkip}
              >
                返回
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LevelTestCard;
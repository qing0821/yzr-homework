import React, { useState, useEffect, useRef, useCallback } from 'react';

// 定义打卡记录接口
export interface CheckInRecord {
  id: string;
  date: string;
  type: 'training' | 'exam' | 'groupDiscussion' | 'videoWatch' | 'makeup';
  description: string;
  timestamp: number;
  isMakeup?: boolean;
}

interface CheckInSystemProps {
  onCheckIn?: (record: CheckInRecord) => void;
}

const CheckInSystem: React.FC<CheckInSystemProps> = ({ onCheckIn }) => {
  const [checkInRecords, setCheckInRecords] = useState<CheckInRecord[]>([]);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const animationTimeoutRef = useRef<number | null>(null);

  // 加载本地存储的打卡记录
  useEffect(() => {
    const savedRecords = localStorage.getItem('checkInRecords');
    if (savedRecords) {
      try {
        const parsedRecords = JSON.parse(savedRecords) as CheckInRecord[];
        // 使用setTimeout异步更新状态，避免级联渲染
        setTimeout(() => {
          setCheckInRecords(parsedRecords);
        }, 0);
      } catch (error) {
        console.error('Failed to parse check-in records:', error);
      }
    }
  }, []);

  // 保存打卡记录到本地存储
  useEffect(() => {
    localStorage.setItem('checkInRecords', JSON.stringify(checkInRecords));
  }, [checkInRecords]);

  // 执行打卡操作
  const checkIn = useCallback((type: CheckInRecord['type'], description: string, isMakeup: boolean = false): boolean => {
    // 如果不是补签且今天已打卡，则不重复打卡
    const today = new Date().toISOString().split('T')[0];
    if (!isMakeup && checkInRecords.some(record => record.date === today)) {
      return false;
    }

    // 创建新的打卡记录
    const newRecord: CheckInRecord = {
      id: Date.now().toString(),
      date: today,
      type,
      description,
      timestamp: Date.now(),
      isMakeup
    };
    setCheckInRecords(prev => [...prev, newRecord]);

    // 显示打卡成功动画
    setShowSuccessAnimation(true);
    
    // 清除之前的动画超时
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
    }
    
    // 设置动画超时
    animationTimeoutRef.current = setTimeout(() => {
      setShowSuccessAnimation(false);
    }, 2000);

    // 调用打卡回调
    if (onCheckIn) {
      onCheckIn(newRecord);
    }

    return true;
  }, [checkInRecords, setCheckInRecords, setShowSuccessAnimation, onCheckIn]);





  // 补签打卡
  const checkInMakeup = useCallback((description: string): boolean => {
    return checkIn('makeup', description, true);
  }, [checkIn]);

  // 自动补签逻辑
  useEffect(() => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayDate = yesterday.toISOString().split('T')[0];

    // 检查昨天是否有学习记录但未打卡
    // 这里可以根据实际需求实现更复杂的补签逻辑
    const hasYesterdayActivity = checkInRecords.some(record => {
      const recordDate = new Date(record.timestamp);
      return recordDate.toDateString() === yesterday.toDateString();
    });

    const hasYesterdayCheckIn = checkInRecords.some(record => record.date === yesterdayDate);

    if (hasYesterdayActivity && !hasYesterdayCheckIn) {
      // 使用 setTimeout 避免在 useEffect 中直接调用 setState 导致的问题
      setTimeout(() => {
        checkInMakeup('昨日学习补签');
      }, 0);
    }
  }, [checkInRecords, checkInMakeup]);

  return (
    <>
      {/* 打卡成功动画 */}
      {showSuccessAnimation && (
        <div className="checkin-animation-overlay">
          <div className="checkin-animation">
            <div className="checkin-icon">🎉</div>
            <h3>打卡成功！</h3>
            <p>继续保持学习的好习惯</p>
          </div>
        </div>
      )}
    </>
  );
};

export default CheckInSystem;

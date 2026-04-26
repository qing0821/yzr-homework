import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import './StudyGroup.css';

// 定义小组类型
interface Group {
  id: string;
  name: string;
  memberCount: number;
  lastActivityTime: string;
  latestActivity: string;
  status?: 'normal' | 'pending';
}

// 定义训练类型
interface Training {
  id: string;
  title: string;
  initiator: string;
  time: string;
  status: 'pending' | 'completed';
  participantsCount?: number;
 报名状态?: '报名' | '已报名';
}

interface StudyGroupProps {
  navigate: (page: 'home' | 'test' | 'exam' | 'resources' | 'social' | 'profile' | 'training' | 'trainingDetail' | 'feedback' | 'languagePartnerRoom' | 'studyGroup' | 'personalCenter' | 'teacherCenter') => void;
}

const StudyGroup: React.FC<StudyGroupProps> = ({ navigate }) => {
  // 当前选中的子标签
  const [currentTab, setCurrentTab] = useState<'myGroups' | 'groupTraining'>('myGroups');
  
  // 小组列表
  const groups: Group[] = [
    {
      id: '1',
      name: 'TOPE B讨论小组',
      memberCount: 3,
      lastActivityTime: '2小时前',
      latestActivity: '张三成员完成TOPE B小组讨论训练'
    },
    {
      id: '2',
      name: 'TOPE A基础训练组',
      memberCount: 4,
      lastActivityTime: '1天前',
      latestActivity: '李四成员完成朗读训练'
    },
    {
      id: '3',
      name: '高级演讲俱乐部',
      memberCount: 2,
      lastActivityTime: '3天前',
      latestActivity: '王五创建了新的训练任务'
    },
    {
      id: '4',
      name: '新加入的小组',
      memberCount: 3,
      lastActivityTime: '刚刚',
      latestActivity: '等待审核',
      status: 'pending'
    }
  ];

  // 待参与训练列表
  const [pendingTrainings, setPendingTrainings] = useState<Training[]>([
    {
      id: '1',
      title: 'TOPE B小组讨论 - 环保话题',
      initiator: '张三',
      time: '2023-11-20 15:00',
      status: 'pending',
      报名状态: '报名'
    },
    {
      id: '2',
      title: 'TOPE B小组讨论 - 人工智能',
      initiator: '李四',
      time: '2023-11-21 10:30',
      status: 'pending',
      报名状态: '报名'
    }
  ]);

  // 历史训练列表
  const historyTrainings: Training[] = [
    {
      id: '3',
      title: 'TOPE B小组讨论 - 城市发展',
      initiator: '王五',
      time: '2023-11-18 16:00',
      status: 'completed',
      participantsCount: 4
    },
    {
      id: '4',
      title: 'TOPE B小组讨论 - 教育改革',
      initiator: '张三',
      time: '2023-11-15 14:30',
      status: 'completed',
      participantsCount: 3
    }
  ];
  
  // 表单显示状态
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
  const [isJoinFormOpen, setIsJoinFormOpen] = useState(false);
  
  // 表单数据
  const [formData, setFormData] = useState({
    groupName: '',
    topeLevel: 'A1',
    memberLimit: 3,
    groupDescription: ''
  });
  
  // 处理表单变化
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  // 处理创建小组
  const handleCreateGroup = () => {
    console.log('创建小组:', formData);
    setIsCreateFormOpen(false);
    // 这里可以添加创建小组的逻辑
    alert('小组创建成功！');
    // 小组创建成功后，跳转至小组详情页
    navigate('studyGroup'); // 假设小组详情页是studyGroup，实际应该使用真实的小组ID
  };
  
  // 处理加入小组
  const handleJoinGroup = () => {
    setIsJoinFormOpen(false);
    // 这里可以添加加入小组的逻辑
    alert('加入小组申请已提交，等待审核！');
  };
  
  // 处理进入小组
  const handleEnterGroup = (groupId: string) => {
    console.log('进入小组:', groupId);
    // 这里可以添加进入小组详情页的逻辑
    // 使用navigate函数跳转到小组详情页
    navigate('studyGroup'); // 假设小组详情页是studyGroup，实际应该使用真实的小组ID
  };
  
  // 处理发起训练
  const handleInitiateTraining = () => {
    // 这里可以添加发起训练的逻辑
    alert('训练发起成功！');
    // 训练创建成功后，添加到待参与训练列表
    const newTraining: Training = {
      id: '5',
      title: 'TOPE B小组讨论 - 新话题',
      initiator: '我',
      time: '立即开始',
      status: 'pending',
      报名状态: '报名'
    };
    setPendingTrainings(prev => [newTraining, ...prev]);
  };
  
  // 处理报名参与训练
  const handleRegisterTraining = (trainingId: string) => {
    setPendingTrainings(prev => prev.map(training => 
      training.id === trainingId 
        ? { ...training, 报名状态: '已报名' as const } 
        : training
    ));
  };
  
  // 处理查看回放
  const handleViewReplay = (trainingId: string) => {
    console.log('查看回放:', trainingId);
    // 这里可以添加查看回放的逻辑
    // 使用navigate函数跳转到训练回放页
    navigate('trainingDetail'); // 假设训练回放页是trainingDetail，实际应该使用真实的训练ID
  };
  
  return (
    <div className="study-group-container">
      <Breadcrumb 
        items={[
          { label: '首页', path: '/', onClick: () => navigate('home') },
          { label: '学习小组', path: '/studyGroup', onClick: () => navigate('studyGroup') }
        ]} 
      />
      <h2>学习小组</h2>
      
      {/* 顶部子标签栏 */}
      <div className="study-group-tabs">
        <div 
          className={`tab-item ${currentTab === 'myGroups' ? 'active' : ''}`}
          onClick={() => setCurrentTab('myGroups')}
        >
          我的小组
        </div>
        <div 
          className={`tab-item ${currentTab === 'groupTraining' ? 'active' : ''}`}
          onClick={() => setCurrentTab('groupTraining')}
        >
          小组训练
        </div>
      </div>
      
      {/* 我的小组子模块 */}
      {currentTab === 'myGroups' && (
        <div className="my-groups-module">
          {/* 操作区 */}
          <div className="operation-area">
            <button className="primary-button" onClick={() => setIsCreateFormOpen(true)}>
              创建小组
            </button>
            <button className="secondary-button" onClick={() => setIsJoinFormOpen(true)}>
              加入小组
            </button>
          </div>
          
          {/* 小组列表区 */}
          <div className="groups-list">
            {groups.map(group => (
              <div key={group.id} className={`group-card ${group.status === 'pending' ? 'pending' : ''}`}>
                <div className="group-card-header">
                  <h3 className="group-name">{group.name}</h3>
                  <span className="group-status">
                    {group.status === 'pending' ? '待审核' : `${group.memberCount}人`}
                  </span>
                </div>
                <div className="group-card-content">
                  <p className="group-activity">{group.latestActivity}</p>
                  <p className="group-time">{group.lastActivityTime}</p>
                </div>
                <div className="group-card-footer">
                  <button 
                    className="enter-group-button" 
                    onClick={() => handleEnterGroup(group.id)}
                    disabled={group.status === 'pending'}
                  >
                    {group.status === 'pending' ? '审核中' : '进入小组'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* 小组训练子模块 */}
      {currentTab === 'groupTraining' && (
        <div className="group-training-module">
          {/* 训练发起区 */}
          <div className="training-initiate-area">
            <h3>发起训练</h3>
            <div className="initiate-form">
              <div className="form-group">
                <label>训练类型：</label>
                <select value="TOPE B小组讨论" disabled>
                  <option>TOPE B小组讨论</option>
                </select>
              </div>
              <div className="form-group">
                <label>训练话题：</label>
                <select>
                  <option>环保与可持续发展</option>
                  <option>人工智能与未来</option>
                  <option>城市发展与生活质量</option>
                  <option>教育改革与创新</option>
                </select>
              </div>
              <div className="form-group">
                <label>训练时间：</label>
                <div className="time-options">
                  <label><input type="radio" name="trainingTime" value="immediate" checked /> 即时训练</label>
                  <label><input type="radio" name="trainingTime" value="scheduled" /> 预约时间</label>
                </div>
              </div>
              <button className="primary-button" onClick={handleInitiateTraining}>
                发起训练
              </button>
            </div>
          </div>
          
          {/* 待参与训练区 */}
          <div className="pending-trainings-area">
            <h3>待参与训练</h3>
            {pendingTrainings.length > 0 ? (
              <div className="trainings-list">
                {pendingTrainings.map(training => (
                  <div key={training.id} className="training-item">
                    <div className="training-info">
                      <h4 className="training-title">{training.title}</h4>
                      <p className="training-meta">发起者：{training.initiator} | 时间：{training.time}</p>
                    </div>
                    <div className="training-action">
                      <button 
                        className={`register-button ${training.报名状态 === '已报名' ? 'registered' : ''}`}
                        onClick={() => training.报名状态 === '报名' && handleRegisterTraining(training.id)}
                        disabled={training.报名状态 === '已报名'}
                      >
                        {training.报名状态}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-trainings">暂无待参与的训练</div>
            )}
          </div>
          
          {/* 历史训练区 */}
          <div className="history-trainings-area">
            <h3>历史训练</h3>
            {historyTrainings.length > 0 ? (
              <div className="trainings-list">
                {historyTrainings.map(training => (
                  <div key={training.id} className="training-item">
                    <div className="training-info">
                      <h4 className="training-title">{training.title}</h4>
                      <p className="training-meta">参与人数：{training.participantsCount} | 时间：{training.time}</p>
                    </div>
                    <div className="training-action">
                      <button className="replay-button" onClick={() => handleViewReplay(training.id)}>
                        查看回放
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-trainings">暂无历史训练记录</div>
            )}
          </div>
        </div>
      )}
      
      {/* 创建小组表单弹窗 */}
      {isCreateFormOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>创建小组</h3>
            <div className="form-group">
              <label>小组名称：</label>
              <input 
                type="text" 
                name="groupName" 
                value={formData.groupName} 
                onChange={handleFormChange} 
                placeholder="请输入小组名称"
              />
            </div>
            <div className="form-group">
              <label>TOPE阶段限制：</label>
              <select 
                name="topeLevel" 
                value={formData.topeLevel} 
                onChange={handleFormChange}
              >
                <option value="A1">A1</option>
                <option value="A2">A2</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
                <option value="C1">C1</option>
                <option value="C2">C2</option>
              </select>
            </div>
            <div className="form-group">
              <label>人数限制（3-4人）：</label>
              <input 
                type="number" 
                name="memberLimit" 
                value={formData.memberLimit} 
                onChange={handleFormChange} 
                min="3" 
                max="4"
              />
            </div>
            <div className="form-group">
              <label>小组简介：</label>
              <textarea 
                name="groupDescription" 
                value={formData.groupDescription} 
                onChange={handleFormChange} 
                placeholder="请输入小组简介" 
                rows={4}
              ></textarea>
            </div>
            <div className="modal-actions">
              <button className="secondary-button" onClick={() => setIsCreateFormOpen(false)}>
                取消
              </button>
              <button className="primary-button" onClick={handleCreateGroup}>
                创建
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* 加入小组表单弹窗 */}
      {isJoinFormOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>加入小组</h3>
            <div className="form-group">
              <label>小组名称 / 邀请码：</label>
              <input 
                type="text" 
                name="groupCode" 
                placeholder="请输入小组名称或邀请码"
              />
            </div>
            <div className="modal-actions">
              <button className="secondary-button" onClick={() => setIsJoinFormOpen(false)}>
                取消
              </button>
              <button className="primary-button" onClick={handleJoinGroup}>
                加入
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyGroup;
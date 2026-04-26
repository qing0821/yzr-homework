import React, { useState } from 'react';
import './StudyGroup.css';

// 定义学习小组类型
interface StudyGroup {
  id: string;
  name: string;
  members: number;
  lastActivity: string;
  recentActivity: string;
  avatar: string;
}

// 定义训练类型
interface Training {
  id: string;
  title: string;
  initiator: string;
  time: string;
  participants: number;
  status: 'pending' | 'completed';
}

const StudyGroupPage: React.FC = () => {
  // 当前激活的标签页
  const [activeTab, setActiveTab] = useState<'myGroups' | 'groupTraining'>('myGroups');
  
  // 显示创建小组表单
  const [showCreateForm, setShowCreateForm] = useState(false);
  
  // 已加入的小组数据
  const [joinedGroups] = useState<StudyGroup[]>([
    {
      id: '1',
      name: 'TOPE B 进阶小组',
      members: 4,
      lastActivity: '2024-01-15 14:30',
      recentActivity: '张三成员完成 TOPE B 小组讨论训练',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group1'
    },
    {
      id: '2',
      name: '商务英语讨论组',
      members: 3,
      lastActivity: '2024-01-14 16:45',
      recentActivity: '李四成员发布了新的讨论话题',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=group2'
    }
  ]);
  
  // 待参与训练
  const [pendingTrainings] = useState<Training[]>([
    {
      id: '1',
      title: 'TOPE B 小组讨论：商务谈判技巧',
      initiator: '张三',
      time: '2024-01-16 15:00',
      participants: 2,
      status: 'pending'
    },
    {
      id: '2',
      title: 'TOPE B 小组讨论：职场汇报',
      initiator: '李四',
      time: '2024-01-17 14:00',
      participants: 1,
      status: 'pending'
    }
  ]);
  
  // 历史训练
  const [historyTrainings] = useState<Training[]>([
    {
      id: '3',
      title: 'TOPE B 小组讨论：团队合作',
      initiator: '王五',
      time: '2024-01-13 16:00',
      participants: 3,
      status: 'completed'
    },
    {
      id: '4',
      title: 'TOPE B 小组讨论：客户沟通',
      initiator: '张三',
      time: '2024-01-12 15:30',
      participants: 4,
      status: 'completed'
    }
  ]);
  
  // 创建小组表单数据
  const [createFormData, setCreateFormData] = useState({
    name: '',
    topeLevel: 'B',
    memberLimit: 4,
    description: ''
  });
  
  // 训练话题选项
  const trainingTopics = [
    '商务谈判技巧',
    '职场汇报',
    '团队合作',
    '客户沟通',
    '跨文化交流'
  ];
  
  // 训练时间选项
  const trainingTimes = [
    { label: '即时训练', value: 'immediate' },
    { label: '预约时间', value: 'scheduled' }
  ];
  
  // 处理创建小组
  const handleCreateGroup = () => {
    // 这里可以添加创建小组的逻辑
    console.log('创建小组:', createFormData);
    setShowCreateForm(false);
    alert('小组创建成功！');
  };
  
  // 处理加入小组
  const handleJoinGroup = () => {
    // 这里可以添加加入小组的逻辑
    alert('加入小组功能开发中...');
  };
  
  // 处理进入小组
  const handleEnterGroup = (groupId: string) => {
    // 这里可以添加进入小组的逻辑
    console.log('进入小组:', groupId);
    alert(`进入小组 ${groupId} 功能开发中...`);
  };
  
  // 处理发起训练
  const handleInitiateTraining = () => {
    // 这里可以添加发起训练的逻辑
    alert('训练发起成功！');
  };
  
  // 处理报名参与训练
  const handleJoinTraining = (trainingId: string) => {
    // 这里可以添加报名参与训练的逻辑
    console.log('报名参与训练:', trainingId);
    alert(`报名参与训练 ${trainingId} 成功！`);
  };
  
  // 处理查看训练回放
  const handleViewTrainingRecord = (trainingId: string) => {
    // 这里可以添加查看训练回放的逻辑
    console.log('查看训练回放:', trainingId);
    alert(`查看训练回放 ${trainingId} 功能开发中...`);
  };

  return (
    <div className="study-group-page">
      <h1>学习小组</h1>
      
      {/* 顶部子标签栏 */}
      <div className="tab-bar">
        <button 
          className={`tab-btn ${activeTab === 'myGroups' ? 'active' : ''}`}
          onClick={() => setActiveTab('myGroups')}
        >
          我的小组
        </button>
        <button 
          className={`tab-btn ${activeTab === 'groupTraining' ? 'active' : ''}`}
          onClick={() => setActiveTab('groupTraining')}
        >
          小组训练
        </button>
      </div>
      
      {/* 内容区域 */}
      <div className="content-area">
        {/* 我的小组子模块 */}
        {activeTab === 'myGroups' && (
          <div className="my-groups-module">
            {/* 操作区 */}
            <div className="operation-area">
              <button className="btn-primary create-group-btn" onClick={() => setShowCreateForm(true)}>
                创建小组
              </button>
              <button className="btn-secondary join-group-btn" onClick={handleJoinGroup}>
                加入小组
              </button>
            </div>
            
            {/* 小组列表区 */}
            <div className="group-list-area">
              <h3>已加入小组</h3>
              {joinedGroups.length > 0 ? (
                <div className="group-cards">
                  {joinedGroups.map(group => (
                    <div key={group.id} className="group-card">
                      <div className="group-header">
                        <img src={group.avatar} alt={group.name} className="group-avatar" />
                        <div className="group-info">
                          <h4 className="group-name">{group.name}</h4>
                          <div className="group-meta">
                            <span className="members">{group.members} 成员</span>
                            <span className="last-activity">最近活动: {group.lastActivity}</span>
                          </div>
                        </div>
                      </div>
                      <div className="group-activity">
                        <p>{group.recentActivity}</p>
                      </div>
                      <div className="group-actions">
                        <button className="btn-secondary enter-group-btn" onClick={() => handleEnterGroup(group.id)}>
                          进入小组
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-groups">
                  <p>您还没有加入任何小组，点击"加入小组"或"创建小组"开始吧！</p>
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* 小组训练子模块 */}
        {activeTab === 'groupTraining' && (
          <div className="group-training-module">
            {/* 训练发起区 */}
            <div className="training-initiate-area">
              <h3>发起训练</h3>
              <div className="training-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>训练类型</label>
                    <select className="form-control" disabled>
                      <option>TOPE B 小组讨论</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label>训练话题</label>
                    <select className="form-control">
                      <option>选择系统推荐话题</option>
                      {trainingTopics.map((topic, index) => (
                        <option key={index}>{topic}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>训练时间</label>
                    <div className="radio-group">
                      {trainingTimes.map((time, index) => (
                        <label key={index} className="radio-label">
                          <input type="radio" name="trainingTime" value={time.value} defaultChecked={index === 0} />
                          <span>{time.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                
                <button className="btn-primary initiate-training-btn" onClick={handleInitiateTraining}>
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
                        <div className="training-meta">
                          <span className="initiator">发起者: {training.initiator}</span>
                          <span className="time">时间: {training.time}</span>
                        </div>
                      </div>
                      <button 
                        className="btn-secondary join-training-btn"
                        onClick={() => handleJoinTraining(training.id)}
                      >
                        报名参与
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-trainings">
                  <p>暂无待参与的训练</p>
                </div>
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
                        <div className="training-meta">
                          <span className="initiator">发起者: {training.initiator}</span>
                          <span className="time">时间: {training.time}</span>
                          <span className="participants">参与人数: {training.participants}</span>
                        </div>
                      </div>
                      <button 
                        className="btn-secondary view-record-btn"
                        onClick={() => handleViewTrainingRecord(training.id)}
                      >
                        查看回放
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-trainings">
                  <p>暂无历史训练记录</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {/* 创建小组表单弹窗 */}
      {showCreateForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>创建小组</h3>
              <button className="close-btn" onClick={() => setShowCreateForm(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>小组名称</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={createFormData.name}
                  onChange={(e) => setCreateFormData({...createFormData, name: e.target.value})}
                  placeholder="输入小组名称"
                />
              </div>
              
              <div className="form-group">
                <label>TOPE 阶段限制</label>
                <select 
                  className="form-control"
                  value={createFormData.topeLevel}
                  onChange={(e) => setCreateFormData({...createFormData, topeLevel: e.target.value})}
                >
                  <option value="A">TOPE A</option>
                  <option value="B">TOPE B</option>
                  <option value="C">TOPE C</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>人数限制 (3-4人)</label>
                <input 
                  type="number" 
                  className="form-control"
                  min="3"
                  max="4"
                  value={createFormData.memberLimit}
                  onChange={(e) => setCreateFormData({...createFormData, memberLimit: parseInt(e.target.value)})}
                />
              </div>
              
              <div className="form-group">
                <label>小组简介</label>
                <textarea 
                  className="form-control"
                  rows={4}
                  value={createFormData.description}
                  onChange={(e) => setCreateFormData({...createFormData, description: e.target.value})}
                  placeholder="输入小组简介"
                ></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowCreateForm(false)}>取消</button>
              <button className="btn-primary" onClick={handleCreateGroup}>创建</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyGroupPage;
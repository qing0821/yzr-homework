import React, { useState } from 'react';
import AudioCard from './AudioCard';

interface AudioItem {
  id: string;
  title: string;
  username: string;
  userLevel: string;
  userAvatar?: string;
  duration: string;
  audioUrl: string;
  transcription?: string;
  likes: number;
}

interface AudioListModalProps {
  isOpen: boolean;
  onClose: () => void;
  shareOption: '不分享' | '匿名分享' | '实名分享';
  currentUserId?: string;
  questionId?: string;
  questionType?: '朗读' | '复述' | '陈述';
}

const AudioListModal: React.FC<AudioListModalProps> = ({ 
  isOpen, 
  onClose,
  shareOption,
  questionType,
  // questionId, // 预留字段，后续可用于根据题目 ID 拉取对应音频数据
}) => {
  // 筛选状态
  const [filterLevel, setFilterLevel] = useState<string>('all');
  
  // 根据题目类型过滤的模拟音频列表数据
  const getMockAudioList = () => {
    // 完整音频列表
    const allAudios: AudioItem[] = [
      {
        id: '1',
        title: '朗读练习示例',
        username: 'EnglishMaster',
        userLevel: 'C',
        duration: '00:30',
        audioUrl: 'https://example.com/audio1.mp3',
        transcription: 'This is an example of a reading practice. Please read the following text aloud with clear pronunciation and proper intonation.',
        likes: 128
      },
      {
        id: '2',
        title: '复述练习示例',
        username: 'SpeakFluent',
        userLevel: 'B',
        duration: '01:15',
        audioUrl: 'https://example.com/audio2.mp3',
        transcription: 'The main points of the passage are about environmental protection. We need to reduce plastic waste, conserve energy, and protect natural resources. Everyone can make a difference by taking small actions every day.',
        likes: 95
      },
      {
        id: '3',
        title: '话题陈述示例',
        username: 'TalkativeTom',
        userLevel: 'A',
        duration: '02:05',
        audioUrl: 'https://example.com/audio3.mp3',
        transcription: 'My favorite hobby is reading. I like to read various types of books, such as novels, biographies, and science fiction. Reading helps me relax and expand my knowledge. I usually read for about an hour before going to bed every night.',
        likes: 72
      },
      {
        id: '4',
        title: '高级朗读练习',
        username: 'ProSpeaker',
        userLevel: 'C',
        duration: '00:45',
        audioUrl: 'https://example.com/audio4.mp3',
        transcription: 'Advanced reading practice requires not only clear pronunciation but also proper phrasing and emphasis. Pay attention to the rhythm and flow of the text.',
        likes: 156
      },
      {
        id: '5',
        title: '中级复述练习',
        username: 'ImprovingJane',
        userLevel: 'B',
        duration: '01:30',
        audioUrl: 'https://example.com/audio5.mp3',
        transcription: 'In this intermediate retelling exercise, focus on capturing the main ideas and key details. Organize your thoughts logically and speak at a comfortable pace.',
        likes: 88
      }
    ];
    
    // 如果没有指定题目类型，返回所有音频
    if (!questionType) return allAudios;
    
    // 根据题目类型过滤音频
    const typeMap: Record<string, string> = {
      '朗读': '朗读',
      '复述': '复述',
      '陈述': '陈述'
    };
    
    const keyword = typeMap[questionType];
    return allAudios.filter(audio => audio.title.includes(keyword));
  };
  
  // 模拟音频列表数据
  const mockAudioList = getMockAudioList();

  // 如果用户选择了分享，将其录音添加到列表顶部
  const userAudio: AudioItem = {
    id: 'current',
    title: '我的练习录音',
    username: shareOption === '匿名分享' ? '匿名用户' : '我',
    userLevel: 'B',
    duration: '01:45',
    audioUrl: 'https://example.com/my-audio.mp3',
    transcription: '这是我刚刚完成的练习录音转录文本。',
    likes: 0
  };
  
  const allAudioList = shareOption !== '不分享' ? [userAudio, ...mockAudioList] : mockAudioList;
  
  // 按点赞数排序（降序）
  const sortedAudioList = [...allAudioList].sort((a, b) => b.likes - a.likes);
  
  // 根据用户水平筛选
  const filteredAudioList = filterLevel === 'all' 
    ? sortedAudioList 
    : sortedAudioList.filter(audio => audio.userLevel === filterLevel);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="audio-list-modal">
        <div className="modal-header">
          <h2>示例音频收听</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="audio-list-filter">
          <label htmlFor="level-filter">筛选水平：</label>
          <select 
            id="level-filter"
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
          >
            <option value="all">所有水平</option>
            <option value="A">初级 (A)</option>
            <option value="B">中级 (B)</option>
            <option value="C">高级 (C)</option>
          </select>
        </div>
        
        <div className="audio-list-container">
          {filteredAudioList.length > 0 ? (
            filteredAudioList.map(audio => (
              <AudioCard
                key={audio.id}
                id={audio.id}
                title={audio.title}
                username={audio.username}
                userLevel={audio.userLevel}
                userAvatar={audio.userAvatar}
                duration={audio.duration}
                audioUrl={audio.audioUrl}
                transcription={audio.transcription}
                likes={audio.likes}
              />
            ))
          ) : (
            <div className="no-audios">
              <p>暂无符合条件的音频</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AudioListModal;
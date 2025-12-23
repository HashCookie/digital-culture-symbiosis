
import React from 'react';
import { TrendingUp, Users, MessageSquare, Gift } from 'lucide-react';

export const COLORS = {
  gilded: '#D4AF37',
  deepGilded: '#B8860B',
  elegantBlack: '#1E1E1E',
  white: '#FFFFFF',
  lightGray: '#F5F5F5',
  darkBlue: '#2A3B4C',
  error: '#FF6B6B'
};

export const HIGHLIGHTS = [
  {
    icon: <TrendingUp size={32} strokeWidth={1.5} />,
    title: '趋势前瞻',
    desc: '行业专家深度解读数字文化资产发展新方向，预判市场风口'
  },
  {
    icon: <Users size={32} strokeWidth={1.5} />,
    title: '资源对接',
    desc: '精准匹配文化从业者、投资者、平台方，搭建跨界合作桥梁'
  },
  {
    icon: <MessageSquare size={32} strokeWidth={1.5} />,
    title: '圆桌对话',
    desc: '聚焦行业痛点，多方视角碰撞实战经验与创新思路'
  },
  {
    icon: <Gift size={32} strokeWidth={1.5} />,
    title: '专属福利',
    desc: '免费领取《数字文化行业发展白皮书》，解锁闭门交流资格'
  }
];

export const SPEAKERS = [
  {
    name: '张云亭',
    title: '数字文化行业资深研究员',
    avatar: 'https://picsum.photos/seed/speaker1/200/200'
  },
  {
    name: '李慕凡',
    title: '知名艺术IP运营总监',
    avatar: 'https://picsum.photos/seed/speaker2/200/200'
  },
  {
    name: '陈清风',
    title: '文化科技创业导师',
    avatar: 'https://picsum.photos/seed/speaker3/200/200'
  }
];

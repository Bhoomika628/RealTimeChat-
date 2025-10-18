import  { Message, User } from '../types';

export const mockUsers: User[] = [
  { id: '1', name: 'Alice Johnson', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b647?w=50', online: true },
  { id: '2', name: 'Bob Smith', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50', online: false },
  { id: '3', name: 'Carol Davis', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50', online: true },
];

export const mockMessages: Message[] = [
  { id: '1', text: 'Hey everyone! How\'s the project going?', sender: 'Alice Johnson', timestamp: new Date('2024-01-17T10:00:00'), isOwn: false },
  { id: '2', text: 'Going well! Just finished the UI mockups.', sender: 'You', timestamp: new Date('2024-01-17T10:02:00'), isOwn: true },
  { id: '3', text: 'Great work! Can you share them in the design channel?', sender: 'Bob Smith', timestamp: new Date('2024-01-17T10:05:00'), isOwn: false },
  { id: '4', text: 'Sure thing! I\'ll upload them now.', sender: 'You', timestamp: new Date('2024-01-17T10:06:00'), isOwn: true },
  { id: '5', text: 'Perfect timing! I was just about to ask for those.', sender: 'Carol Davis', timestamp: new Date('2024-01-17T10:08:00'), isOwn: false },
];
 
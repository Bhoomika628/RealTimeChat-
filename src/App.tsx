import  { useState } from 'react';
import ChatHeader from './components/ChatHeader';
import MessageList from './components/MessageList';
import MessageInput from './components/MessageInput';
import UserList from './components/UserList';
import { mockMessages, mockUsers } from './data/mockData';
import { Message } from './types';

function App() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'You',
      timestamp: new Date(),
      isOwn: true,
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <ChatHeader />
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 flex flex-col">
          <MessageList messages={messages} />
          <MessageInput onSendMessage={handleSendMessage} />
        </div>
        <UserList users={mockUsers} />
      </div>
    </div>
  );
}

export default App;
 
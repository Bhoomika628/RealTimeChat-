import  { MessageCircle, Users } from 'lucide-react';

export default function ChatHeader() {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <img 
          src="https://images.unsplash.com/photo-1725798451557-fc60db3eb6a2?w=40&h=40&fit=crop&crop=center" 
          alt="Chat" 
          className="w-10 h-10 rounded-lg"
        />
        <div>
          <h1 className="text-lg font-semibold text-gray-900">Team Chat</h1>
          <p className="text-sm text-gray-500">3 members online</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
          <Users size={20} />
        </button>
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
          <MessageCircle size={20} />
        </button>
      </div>
    </div>
  );
}
 
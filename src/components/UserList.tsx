import  { User } from '../types';

interface UserListProps {
  users: User[];
}

export default function UserList({ users }: UserListProps) {
  return (
    <div className="w-72 bg-white border-l border-gray-200 p-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Team Members</h3>
      <div className="space-y-3">
        {users.map((user) => (
          <div key={user.id} className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                user.online ? 'bg-green-500' : 'bg-gray-400'
              }`} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500">{user.online ? 'Online' : 'Offline'}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
 
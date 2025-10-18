export  interface Message {
  id: string;
  text: string;
  sender: string;
  timestamp: Date;
  isOwn: boolean;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
}
 
import { useState } from 'react';
import { Search } from 'lucide-react';

const chatUsers = [
  { id: 1, name: '张三', lastMessage: '感谢您的建议', time: '14:30', unread: 2, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1' },
  { id: 2, name: '李四', lastMessage: '我最近血压有点高', time: '14:15', unread: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2' },
  { id: 3, name: '王五', lastMessage: '今天运动了一小时', time: '13:45', unread: 1, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3' },
  { id: 4, name: '赵六', lastMessage: '需要调整用药吗？', time: '13:20', unread: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4' },
  { id: 5, name: '钱七', lastMessage: '晚安', time: '昨天', unread: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=5' },
];

const chatMessages = [
  { id: 1, sender: 'user', content: '你好，我最近感觉有点疲劳', time: '14:25' },
  { id: 2, sender: 'ai', content: '您好！我了解到您最近感觉疲劳。请问这种情况持续多久了？是否伴有其他症状，比如头晕、食欲不振等？', time: '14:26' },
  { id: 3, sender: 'user', content: '大概一周了，有时候会头晕', time: '14:27' },
  { id: 4, sender: 'ai', content: '根据您的描述，建议您注意以下几点：\n1. 保证充足的睡眠，每天7-8小时\n2. 适当补充维生素和矿物质\n3. 避免过度劳累\n4. 如果症状持续，建议就医检查\n\n您最近的睡眠质量如何？', time: '14:28' },
  { id: 5, sender: 'user', content: '睡眠还可以，谢谢建议', time: '14:29' },
  { id: 6, sender: 'ai', content: '不客气！建议您持续关注自己的身体状况。如果出现持续或加重的症状，请及时就医。祝您健康！', time: '14:30' },
  { id: 7, sender: 'user', content: '好的，感谢您的建议', time: '14:30' },
];

export default function ChatRecords() {
  const [selectedUser, setSelectedUser] = useState(chatUsers[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = chatUsers.filter(user =>
    user.name.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">聊天记录</h1>
        <p className="text-muted-foreground mt-1">查看用户与AI助手的对话历史</p>
      </div>

      <div className="bg-card rounded-xl shadow-lg border border-border overflow-hidden h-[calc(100vh-220px)]">
        <div className="flex h-full">
          <div className="w-80 border-r border-border flex flex-col">
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="搜索用户..."
                  className="w-full pl-10 pr-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filteredUsers.map(user => (
                <div
                  key={user.id}
                  onClick={() => setSelectedUser(user)}
                  className={`p-4 border-b border-border cursor-pointer transition-all ${
                    selectedUser.id === user.id
                      ? 'bg-primary/10 border-l-4 border-l-primary'
                      : 'hover:bg-muted/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
                      {user.unread > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-white text-xs rounded-full flex items-center justify-center">
                          {user.unread}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-foreground">{user.name}</h3>
                        <span className="text-xs text-muted-foreground">{user.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{user.lastMessage}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <div className="p-4 border-b border-border bg-muted/30">
              <div className="flex items-center gap-3">
                <img src={selectedUser.avatar} alt={selectedUser.name} className="w-10 h-10 rounded-full" />
                <div>
                  <h3 className="font-medium text-foreground">{selectedUser.name}</h3>
                  <p className="text-xs text-muted-foreground">在线</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-muted/10">
              {chatMessages.map(message => (
                <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-md ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                    <div className={`rounded-2xl px-4 py-3 ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-primary to-secondary text-white rounded-br-sm'
                        : 'bg-card border border-border text-foreground rounded-bl-sm'
                    }`}>
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                    <p className={`text-xs text-muted-foreground mt-1 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                      {message.time}
                    </p>
                  </div>
                  {message.sender === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white text-sm font-bold mr-2 order-0">
                      AI
                    </div>
                  )}
                  {message.sender === 'user' && (
                    <div className="ml-2 order-3">
                      <img src={selectedUser.avatar} alt={selectedUser.name} className="w-8 h-8 rounded-full" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-border bg-card">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="输入消息..."
                  className="flex-1 px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-medium hover:shadow-lg transition-all">
                  发送
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

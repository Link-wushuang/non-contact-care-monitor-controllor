import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Heart,
  MessageSquare,
  ScanEye,
  Settings,
  FileText,
  Shield,
  ChevronLeft,
} from 'lucide-react';
import logoImg from '../../../logo.jpg';

const menuItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: '数据看板' },
  { path: '/users', icon: Users, label: '用户管理' },
  { path: '/health-records', icon: Heart, label: '健康记录' },
  { path: '/chat-records', icon: MessageSquare, label: '聊天记录' },
  { path: '/recognition-records', icon: ScanEye, label: '识别记录' },
  { path: '/settings', icon: Settings, label: '系统设置' },
  { path: '/operation-logs', icon: FileText, label: '操作日志' },
  { path: '/permissions', icon: Shield, label: '权限管理' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <div className={`h-screen bg-sidebar text-sidebar-foreground transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'} flex flex-col shadow-xl flex-shrink-0`}>
      {/* Header with logo and toggle button inline */}
      <div className="px-4 py-4 flex items-center gap-2 border-b border-sidebar-border">
        <div className={`flex items-center gap-3 flex-1 min-w-0 ${collapsed ? 'justify-center' : ''}`}>
          <img
            src={logoImg}
            alt="智能康养平台"
            className="w-10 h-10 rounded-xl object-cover flex-shrink-0"
          />
          {!collapsed && (
            <div className="min-w-0">
              <h1 className="font-bold text-lg leading-tight truncate">智能康养平台</h1>
              <p className="text-xs text-sidebar-foreground/60">管理后台</p>
            </div>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-7 h-7 rounded-lg bg-sidebar-accent hover:bg-sidebar-primary hover:text-sidebar-primary-foreground flex items-center justify-center transition-colors flex-shrink-0"
        >
          <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-lg'
                  : 'hover:bg-sidebar-accent text-sidebar-foreground/80 hover:text-sidebar-foreground'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-bold flex-shrink-0">
            王
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">王明阳</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">admin@health.com</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

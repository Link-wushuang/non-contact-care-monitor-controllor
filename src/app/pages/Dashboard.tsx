import { useState, useEffect } from 'react';
import { Users, Activity, MessageSquare, ScanEye, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, PieChart, Pie, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const statsCards = [
  { title: '用户总数', value: '2,845', change: '+12.5%', trend: 'up', icon: Users, color: 'from-primary to-primary/80' },
  { title: '今日健康记录', value: '1,234', change: '+8.2%', trend: 'up', icon: Activity, color: 'from-secondary to-secondary/80' },
  { title: '今日聊天数', value: '567', change: '-3.1%', trend: 'down', icon: MessageSquare, color: 'from-accent to-accent/80' },
  { title: '今日识别次数', value: '892', change: '+15.3%', trend: 'up', icon: ScanEye, color: 'from-chart-4 to-chart-4/80' },
];

const healthTrendData = [
  { date: '04-18', 血压: 120, 心率: 75, 血糖: 5.5 },
  { date: '04-19', 血压: 118, 心率: 73, 血糖: 5.3 },
  { date: '04-20', 血压: 122, 心率: 78, 血糖: 5.6 },
  { date: '04-21', 血压: 119, 心率: 74, 血糖: 5.4 },
  { date: '04-22', 血压: 121, 心率: 76, 血糖: 5.5 },
  { date: '04-23', 血压: 117, 心率: 72, 血糖: 5.2 },
  { date: '04-24', 血压: 120, 心率: 75, 血糖: 5.4 },
];

const ageDistributionData = [
  { name: '18-30岁', value: 285, color: '#0f4c81' },
  { name: '31-45岁', value: 512, color: '#06b6d4' },
  { name: '46-60岁', value: 834, color: '#14b8a6' },
  { name: '60岁以上', value: 1214, color: '#8b5cf6' },
];

const recognitionData = [
  { type: '跌倒检测', count: 234 },
  { type: '表情识别', count: 412 },
  { type: '姿态分析', count: 246 },
];

const recentActivities = [
  { user: '张三', action: '新增健康记录', time: '2分钟前', type: 'success' },
  { user: '李四', action: '完成AI对话', time: '5分钟前', type: 'info' },
  { user: '王五', action: '跌倒检测告警', time: '8分钟前', type: 'warning' },
  { user: '赵六', action: '更新个人信息', time: '12分钟前', type: 'success' },
  { user: '钱七', action: '血压异常提醒', time: '15分钟前', type: 'warning' },
];

function useNow() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now.toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
}

export default function Dashboard() {
  const lastUpdated = useNow();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">数据看板</h1>
          <p className="text-muted-foreground mt-1">实时监控系统运行状态</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">最后更新</p>
          <p className="font-medium tabular-nums">{lastUpdated}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((card) => {
          const Icon = card.icon;
          const TrendIcon = card.trend === 'up' ? TrendingUp : TrendingDown;

          return (
            <div key={card.title} className="bg-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border border-border">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${card.trend === 'up' ? 'text-success' : 'text-destructive'}`}>
                  <TrendIcon className="w-4 h-4" />
                  {card.change}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-1">{card.value}</h3>
              <p className="text-sm text-muted-foreground">{card.title}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-xl p-6 shadow-lg border border-border">
          <h3 className="text-lg font-bold text-foreground mb-4">近7天健康数据趋势</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={healthTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              <Legend />
              <Line type="monotone" dataKey="血压" stroke="#0f4c81" strokeWidth={2} dot={{ fill: '#0f4c81' }} />
              <Line type="monotone" dataKey="心率" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4' }} />
              <Line type="monotone" dataKey="血糖" stroke="#14b8a6" strokeWidth={2} dot={{ fill: '#14b8a6' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
          <h3 className="text-lg font-bold text-foreground mb-4">用户年龄分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={ageDistributionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={(entry) => `${entry.name}: ${entry.value}`}
              >
                {ageDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-xl p-6 shadow-lg border border-border">
          <h3 className="text-lg font-bold text-foreground mb-4">识别记录统计</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={recognitionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="type" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#06b6d4" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
          <h3 className="text-lg font-bold text-foreground mb-4">实时动态</h3>
          <div className="space-y-3 max-h-[300px] overflow-y-auto">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'success' ? 'bg-success' :
                  activity.type === 'warning' ? 'bg-warning' :
                  'bg-secondary'
                }`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{activity.user}</p>
                  <p className="text-xs text-muted-foreground">{activity.action}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

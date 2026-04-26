import { Filter, Download } from 'lucide-react';
import { useState } from 'react';

const recognitionData = [
  {
    id: 1,
    type: '跌倒检测',
    image: 'https://randomuser.me/api/portraits/men/72.jpg',
    result: '检测到跌倒',
    confidence: 95,
    timestamp: '2026-04-24 14:30:15',
    status: 'warning',
    userName: '赵六',
    userAvatar: 'https://randomuser.me/api/portraits/men/72.jpg',
    location: '卧室',
  },
  {
    id: 2,
    type: '表情识别',
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
    result: '愉悦',
    confidence: 88,
    timestamp: '2026-04-24 14:25:42',
    status: 'success',
    userName: '张三',
    userAvatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    location: '客厅',
  },
  {
    id: 3,
    type: '姿态分析',
    image: 'https://randomuser.me/api/portraits/women/62.jpg',
    result: '坐姿正常',
    confidence: 92,
    timestamp: '2026-04-24 14:20:18',
    status: 'success',
    userName: '李四',
    userAvatar: 'https://randomuser.me/api/portraits/women/62.jpg',
    location: '书房',
  },
  {
    id: 4,
    type: '跌倒检测',
    image: 'https://randomuser.me/api/portraits/men/38.jpg',
    result: '正常活动',
    confidence: 97,
    timestamp: '2026-04-24 14:15:33',
    status: 'success',
    userName: '王五',
    userAvatar: 'https://randomuser.me/api/portraits/men/38.jpg',
    location: '走廊',
  },
  {
    id: 5,
    type: '表情识别',
    image: 'https://randomuser.me/api/portraits/women/55.jpg',
    result: '沮丧',
    confidence: 78,
    timestamp: '2026-04-24 14:10:27',
    status: 'warning',
    userName: '孙八',
    userAvatar: 'https://randomuser.me/api/portraits/women/55.jpg',
    location: '餐厅',
  },
  {
    id: 6,
    type: '姿态分析',
    image: 'https://randomuser.me/api/portraits/men/68.jpg',
    result: '姿态异常',
    confidence: 85,
    timestamp: '2026-04-24 14:05:51',
    status: 'warning',
    userName: '吴十',
    userAvatar: 'https://randomuser.me/api/portraits/men/68.jpg',
    location: '卧室',
  },
];

const typeColors: Record<string, string> = {
  '跌倒检测': 'bg-destructive/10 text-destructive border-destructive/20',
  '表情识别': 'bg-secondary/10 text-secondary border-secondary/20',
  '姿态分析': 'bg-accent/10 text-accent border-accent/20',
};

export default function RecognitionRecords() {
  const [selectedType, setSelectedType] = useState('全部');
  const [exportToast, setExportToast] = useState(false);

  const filteredRecords = selectedType === '全部'
    ? recognitionData
    : recognitionData.filter(record => record.type === selectedType);

  const handleExport = () => {
    setExportToast(true);
    setTimeout(() => setExportToast(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Toast */}
      {exportToast && (
        <div className="fixed top-6 right-6 z-50 bg-success text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2 animate-in slide-in-from-top-2">
          <span className="text-sm font-medium">报告导出成功！文件已保存至下载目录</span>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">识别记录</h1>
          <p className="text-muted-foreground mt-1">AI视觉识别分析结果</p>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Download className="w-4 h-4" />
          导出报告
        </button>
      </div>

      <div className="flex items-center gap-3">
        <Filter className="w-5 h-5 text-muted-foreground" />
        <div className="flex items-center gap-2">
          {['全部', '跌倒检测', '表情识别', '姿态分析'].map(type => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedType === type
                  ? 'bg-primary text-white shadow-md'
                  : 'border border-border hover:bg-muted'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecords.map(record => {
          const typeColor = typeColors[record.type];

          return (
            <div key={record.id} className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-border group">
              <div className="relative overflow-hidden h-48">
                <img
                  src={record.image}
                  alt={record.type}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${typeColor}`}>
                    {record.type}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm border ${
                    record.status === 'success'
                      ? 'bg-success/80 text-white border-success'
                      : 'bg-warning/80 text-white border-warning'
                  }`}>
                    {record.status === 'success' ? '正常' : '预警'}
                  </span>
                </div>
                {/* User info overlay at bottom of image */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-2">
                  <div className="flex items-center gap-2">
                    <img
                      src={record.userAvatar}
                      alt={record.userName}
                      className="w-6 h-6 rounded-full border border-white/50"
                    />
                    <span className="text-white text-xs font-medium">检测对象：{record.userName}</span>
                    <span className="text-white/70 text-xs ml-auto">{record.location}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-foreground">识别结果</h3>
                  <div className="flex items-center gap-1.5">
                    <img src={record.userAvatar} alt={record.userName} className="w-5 h-5 rounded-full" />
                    <span className="text-sm font-medium text-primary">{record.userName}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{record.result}</p>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">置信度</span>
                    <span className="text-sm font-bold text-primary">{record.confidence}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        record.confidence >= 90 ? 'bg-success' :
                        record.confidence >= 75 ? 'bg-warning' :
                        'bg-destructive'
                      }`}
                      style={{ width: `${record.confidence}%` }}
                    ></div>
                  </div>
                </div>

                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground">{record.timestamp}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

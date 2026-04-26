import { useState } from 'react';
import { Calendar, Filter } from 'lucide-react';

const healthRecordsData = [
  { id: 1, userName: '张三', type: '血压', value: '120/80 mmHg', status: 'normal', recordedAt: '2026-04-24 14:30' },
  { id: 2, userName: '李四', type: '心率', value: '88 bpm', status: 'high', recordedAt: '2026-04-24 14:15' },
  { id: 3, userName: '王五', type: '血糖', value: '5.4 mmol/L', status: 'normal', recordedAt: '2026-04-24 14:00' },
  { id: 4, userName: '赵六', type: '步数', value: '8,542 步', status: 'normal', recordedAt: '2026-04-24 13:45' },
  { id: 5, userName: '钱七', type: '血压', value: '145/95 mmHg', status: 'high', recordedAt: '2026-04-24 13:30' },
  { id: 6, userName: '孙八', type: '血糖', value: '3.8 mmol/L', status: 'low', recordedAt: '2026-04-24 13:15' },
  { id: 7, userName: '周九', type: '心率', value: '72 bpm', status: 'normal', recordedAt: '2026-04-24 13:00' },
  { id: 8, userName: '吴十', type: '步数', value: '12,345 步', status: 'normal', recordedAt: '2026-04-24 12:45' },
  { id: 9, userName: '张三', type: '血糖', value: '5.6 mmol/L', status: 'normal', recordedAt: '2026-04-24 12:30' },
  { id: 10, userName: '李四', type: '血压', value: '110/70 mmHg', status: 'normal', recordedAt: '2026-04-24 12:15' },
];

const statusConfig = {
  normal: { label: '正常', color: 'bg-success/10 text-success border-success/20' },
  high: { label: '偏高', color: 'bg-warning/10 text-warning border-warning/20' },
  low: { label: '偏低', color: 'bg-destructive/10 text-destructive border-destructive/20' },
};

const typeColors = {
  '血压': 'bg-primary/10 text-primary',
  '心率': 'bg-secondary/10 text-secondary',
  '血糖': 'bg-accent/10 text-accent',
  '步数': 'bg-chart-4/10 text-chart-4',
};

export default function HealthRecords() {
  const [selectedType, setSelectedType] = useState('全部');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredRecords = selectedType === '全部'
    ? healthRecordsData
    : healthRecordsData.filter(record => record.type === selectedType);

  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);
  const paginatedRecords = filteredRecords.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">健康记录</h1>
          <p className="text-muted-foreground mt-1">查看和管理用户健康数据</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
            <Calendar className="w-5 h-5" />
            选择日期
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all">
            导出数据
          </button>
        </div>
      </div>

      <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
        <div className="flex items-center gap-3 mb-6">
          <Filter className="w-5 h-5 text-muted-foreground" />
          <div className="flex items-center gap-2">
            {['全部', '血压', '心率', '血糖', '步数'].map(type => (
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

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">用户姓名</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">记录类型</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">数值</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">状态</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">记录时间</th>
              </tr>
            </thead>
            <tbody>
              {paginatedRecords.map((record) => {
                const status = statusConfig[record.status as keyof typeof statusConfig];
                const typeColor = typeColors[record.type as keyof typeof typeColors];

                return (
                  <tr key={record.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-4 px-4 font-medium">{record.userName}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${typeColor}`}>
                        {record.type}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">{record.value}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">{record.recordedAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-6">
          <p className="text-sm text-muted-foreground">
            显示 {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredRecords.length)} 条，共 {filteredRecords.length} 条
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              上一页
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentPage === page
                    ? 'bg-primary text-white'
                    : 'border border-border hover:bg-muted'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              下一页
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

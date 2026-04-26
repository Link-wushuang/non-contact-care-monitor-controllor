import { useState } from 'react';
import { Filter, Download } from 'lucide-react';

const operationLogsData = [
  { id: 1, operator: '管理员', type: '新增', action: '添加用户"张三"', ip: '192.168.1.100', time: '2026-04-24 14:30:15' },
  { id: 2, operator: '管理员', type: '修改', action: '修改用户"李四"的健康状态', ip: '192.168.1.100', time: '2026-04-24 14:25:42' },
  { id: 3, operator: '系统', type: '查询', action: '导出健康记录数据', ip: '系统自动', time: '2026-04-24 14:20:18' },
  { id: 4, operator: '管理员', type: '删除', action: '删除过期的聊天记录', ip: '192.168.1.100', time: '2026-04-24 14:15:33' },
  { id: 5, operator: '管理员', type: '修改', action: '更新系统设置', ip: '192.168.1.100', time: '2026-04-24 14:10:27' },
  { id: 6, operator: '系统', type: '新增', action: '自动生成每日健康报告', ip: '系统自动', time: '2026-04-24 14:05:51' },
  { id: 7, operator: '管理员', type: '查询', action: '查看用户列表', ip: '192.168.1.100', time: '2026-04-24 14:00:12' },
  { id: 8, operator: '管理员', type: '修改', action: '调整AI模型参数', ip: '192.168.1.100', time: '2026-04-24 13:55:38' },
  { id: 9, operator: '系统', type: '查询', action: '统计识别记录数据', ip: '系统自动', time: '2026-04-24 13:50:22' },
  { id: 10, operator: '管理员', type: '新增', action: '创建新的权限角色', ip: '192.168.1.100', time: '2026-04-24 13:45:16' },
];

const typeConfig = {
  '新增': { color: 'bg-success/10 text-success border-success/20', icon: '+' },
  '删除': { color: 'bg-destructive/10 text-destructive border-destructive/20', icon: '-' },
  '修改': { color: 'bg-warning/10 text-warning border-warning/20', icon: '~' },
  '查询': { color: 'bg-secondary/10 text-secondary border-secondary/20', icon: '?' },
};

export default function OperationLogs() {
  const [selectedType, setSelectedType] = useState('全部');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredLogs = selectedType === '全部'
    ? operationLogsData
    : operationLogsData.filter(log => log.type === selectedType);

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">操作日志</h1>
          <p className="text-muted-foreground mt-1">系统操作记录和审计跟踪</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all">
          <Download className="w-5 h-5" />
          导出日志
        </button>
      </div>

      <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
        <div className="flex items-center gap-3 mb-6">
          <Filter className="w-5 h-5 text-muted-foreground" />
          <div className="flex items-center gap-2">
            {['全部', '新增', '删除', '修改', '查询'].map(type => (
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

        <div className="space-y-3 mb-6">
          {paginatedLogs.map((log, index) => {
            const config = typeConfig[log.type as keyof typeof typeConfig];
            const isLast = index === paginatedLogs.length - 1;

            return (
              <div key={log.id} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold ${config.color}`}>
                    {config.icon}
                  </div>
                  {!isLast && <div className="w-0.5 flex-1 bg-border my-1 min-h-[20px]"></div>}
                </div>

                <div className="flex-1 bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${config.color}`}>
                        {log.type}
                      </span>
                      <h3 className="font-medium text-foreground">{log.action}</h3>
                    </div>
                    <span className="text-sm text-muted-foreground whitespace-nowrap ml-4">{log.time}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>操作人: {log.operator}</span>
                    <span>•</span>
                    <span>IP: {log.ip}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            显示 {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredLogs.length)} 条，共 {filteredLogs.length} 条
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

import { useState } from 'react';
import { Search, Plus, Eye, Edit, Trash2, Filter, Download, X, Save } from 'lucide-react';

const initialUsers = [
  { id: 1, name: '张三', age: 45, phone: '138****1234', status: 'normal', registeredAt: '2024-01-15', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1', address: '北京市朝阳区', emergency: '139****0001' },
  { id: 2, name: '李四', age: 62, phone: '139****5678', status: 'warning', registeredAt: '2024-02-20', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2', address: '上海市浦东新区', emergency: '138****0002' },
  { id: 3, name: '王五', age: 38, phone: '137****9012', status: 'normal', registeredAt: '2024-03-10', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3', address: '广州市天河区', emergency: '137****0003' },
  { id: 4, name: '赵六', age: 71, phone: '136****3456', status: 'danger', registeredAt: '2024-01-28', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4', address: '深圳市南山区', emergency: '136****0004' },
  { id: 5, name: '钱七', age: 29, phone: '135****7890', status: 'normal', registeredAt: '2024-04-05', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=5', address: '杭州市西湖区', emergency: '135****0005' },
  { id: 6, name: '孙八', age: 55, phone: '134****2345', status: 'warning', registeredAt: '2024-02-14', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=6', address: '成都市锦江区', emergency: '134****0006' },
  { id: 7, name: '周九', age: 42, phone: '133****6789', status: 'normal', registeredAt: '2024-03-22', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=7', address: '武汉市武昌区', emergency: '133****0007' },
  { id: 8, name: '吴十', age: 68, phone: '132****0123', status: 'warning', registeredAt: '2024-01-08', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=8', address: '南京市鼓楼区', emergency: '132****0008' },
];

type User = typeof initialUsers[0];

const statusConfig = {
  normal: { label: '正常', color: 'bg-success/10 text-success border-success/20' },
  warning: { label: '预警', color: 'bg-warning/10 text-warning border-warning/20' },
  danger: { label: '异常', color: 'bg-destructive/10 text-destructive border-destructive/20' },
};

const statusOptions = ['normal', 'warning', 'danger'] as const;

export default function Users() {
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('全部');
  const [showFilter, setShowFilter] = useState(false);
  const [viewUser, setViewUser] = useState<User | null>(null);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [deleteUser, setDeleteUser] = useState<User | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toast, setToast] = useState('');
  const [editForm, setEditForm] = useState<Partial<User>>({});
  const [addForm, setAddForm] = useState({ name: '', age: '', phone: '', address: '', status: 'normal', emergency: '' });

  const itemsPerPage = 8;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const filteredUsers = users.filter(user => {
    const matchSearch = user.name.includes(searchTerm) || user.phone.includes(searchTerm);
    const matchStatus = statusFilter === '全部' || user.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const openEdit = (user: User) => {
    setEditUser(user);
    setEditForm({ ...user });
  };

  const saveEdit = () => {
    if (!editUser) return;
    setUsers(prev => prev.map(u => u.id === editUser.id ? { ...u, ...editForm } as User : u));
    setEditUser(null);
    showToast('用户信息已更新');
  };

  const confirmDelete = () => {
    if (!deleteUser) return;
    setUsers(prev => prev.filter(u => u.id !== deleteUser.id));
    setDeleteUser(null);
    showToast('用户已删除');
  };

  const handleAddUser = () => {
    if (!addForm.name.trim() || !addForm.phone.trim()) return;
    const newUser: User = {
      id: Math.max(...users.map(u => u.id)) + 1,
      name: addForm.name,
      age: Number(addForm.age) || 0,
      phone: addForm.phone,
      status: addForm.status as 'normal' | 'warning' | 'danger',
      registeredAt: new Date().toISOString().slice(0, 10),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
      address: addForm.address,
      emergency: addForm.emergency,
    };
    setUsers(prev => [newUser, ...prev]);
    setAddForm({ name: '', age: '', phone: '', address: '', status: 'normal', emergency: '' });
    setShowAddModal(false);
    showToast('新用户添加成功');
  };

  const handleExport = () => {
    showToast('用户数据已导出至下载目录');
  };

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-success text-white px-5 py-3 rounded-xl shadow-xl text-sm font-medium">
          ✓ {toast}
        </div>
      )}

      {/* View Modal */}
      {viewUser && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-foreground">用户详情</h3>
              <button onClick={() => setViewUser(null)} className="p-1 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <img src={viewUser.avatar} alt={viewUser.name} className="w-16 h-16 rounded-full" />
              <div>
                <h4 className="text-xl font-bold text-foreground">{viewUser.name}</h4>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border mt-1 ${statusConfig[viewUser.status as keyof typeof statusConfig].color}`}>
                  {statusConfig[viewUser.status as keyof typeof statusConfig].label}
                </span>
              </div>
            </div>
            <div className="space-y-3 text-sm">
              {[
                ['年龄', `${viewUser.age} 岁`],
                ['手机号', viewUser.phone],
                ['居住地址', viewUser.address],
                ['紧急联系人', viewUser.emergency],
                ['注册时间', viewUser.registeredAt],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                  <span className="text-muted-foreground w-24">{label}</span>
                  <span className="text-foreground font-medium">{value}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={() => setViewUser(null)} className="px-4 py-2 bg-primary text-white rounded-lg hover:shadow-lg transition-all">
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editUser && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-foreground">编辑用户</h3>
              <button onClick={() => setEditUser(null)} className="p-1 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { label: '姓名', key: 'name', type: 'text' },
                { label: '年龄', key: 'age', type: 'number' },
                { label: '手机号', key: 'phone', type: 'text' },
                { label: '居住地址', key: 'address', type: 'text' },
                { label: '紧急联系人', key: 'emergency', type: 'text' },
              ].map(field => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-foreground mb-1.5">{field.label}</label>
                  <input
                    type={field.type}
                    value={(editForm as Record<string, unknown>)[field.key] as string ?? ''}
                    onChange={e => setEditForm(prev => ({ ...prev, [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value }))}
                    className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">健康状态</label>
                <select
                  value={editForm.status ?? 'normal'}
                  onChange={e => setEditForm(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {statusOptions.map(s => (
                    <option key={s} value={s}>{statusConfig[s].label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 mt-6">
              <button onClick={() => setEditUser(null)} className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">取消</button>
              <button onClick={saveEdit} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all">
                <Save className="w-4 h-4" />保存
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteUser && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">确认删除</h3>
              <p className="text-muted-foreground text-sm">确定要删除用户 <span className="font-medium text-foreground">"{deleteUser.name}"</span> 吗？此操作不可撤销。</p>
            </div>
            <div className="flex items-center justify-center gap-3">
              <button onClick={() => setDeleteUser(null)} className="px-6 py-2 border border-border rounded-lg hover:bg-muted transition-colors">取消</button>
              <button onClick={confirmDelete} className="px-6 py-2 bg-destructive text-white rounded-lg hover:bg-destructive/90 transition-colors">确认删除</button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-foreground">新增用户</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { label: '姓名', key: 'name', placeholder: '请输入姓名', required: true },
                { label: '手机号', key: 'phone', placeholder: '请输入手机号', required: true },
                { label: '年龄', key: 'age', placeholder: '请输入年龄' },
                { label: '居住地址', key: 'address', placeholder: '请输入居住地址' },
                { label: '紧急联系人', key: 'emergency', placeholder: '请输入紧急联系人电话' },
              ].map(field => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    {field.label}{field.required && <span className="text-destructive ml-0.5">*</span>}
                  </label>
                  <input
                    type="text"
                    value={(addForm as Record<string, string>)[field.key]}
                    onChange={e => setAddForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">健康状态</label>
                <select
                  value={addForm.status}
                  onChange={e => setAddForm(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {statusOptions.map(s => <option key={s} value={s}>{statusConfig[s].label}</option>)}
                </select>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 mt-6">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">取消</button>
              <button
                onClick={handleAddUser}
                disabled={!addForm.name.trim() || !addForm.phone.trim()}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="w-4 h-4" />新增用户
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">用户管理</h1>
          <p className="text-muted-foreground mt-1">管理所有注册用户信息</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
            <Download className="w-4 h-4" />导出
          </button>
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all">
            <Plus className="w-5 h-5" />新增用户
          </button>
        </div>
      </div>

      <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              placeholder="搜索用户名或手机号..."
              className="w-full pl-10 pr-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="relative">
            <button
              onClick={() => setShowFilter(v => !v)}
              className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${showFilter ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:bg-muted'}`}
            >
              <Filter className="w-5 h-5" />筛选
            </button>
            {showFilter && (
              <div className="absolute right-0 top-11 bg-card border border-border rounded-xl shadow-xl z-10 p-3 w-40">
                <p className="text-xs text-muted-foreground mb-2 px-1">健康状态</p>
                {['全部', ...statusOptions].map(s => (
                  <button
                    key={s}
                    onClick={() => { setStatusFilter(s); setCurrentPage(1); setShowFilter(false); }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${statusFilter === s ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-muted'}`}
                  >
                    {s === '全部' ? '全部' : statusConfig[s as keyof typeof statusConfig].label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">用户</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">年龄</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">手机号</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">健康状态</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">注册时间</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">操作</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map(user => {
                const status = statusConfig[user.status as keyof typeof statusConfig];
                return (
                  <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                        <span className="font-medium">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">{user.age}岁</td>
                    <td className="py-4 px-4 text-muted-foreground">{user.phone}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">{user.registeredAt}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => setViewUser(user)} className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors" title="查看">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => openEdit(user)} className="p-2 hover:bg-secondary/10 text-secondary rounded-lg transition-colors" title="编辑">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeleteUser(user)} className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors" title="删除">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-6">
          <p className="text-sm text-muted-foreground">
            显示 {filteredUsers.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredUsers.length)} 条，共 {filteredUsers.length} 条
          </p>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed">上一页</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button key={page} onClick={() => setCurrentPage(page)} className={`px-4 py-2 rounded-lg transition-colors ${currentPage === page ? 'bg-primary text-white' : 'border border-border hover:bg-muted'}`}>{page}</button>
            ))}
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0} className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed">下一页</button>
          </div>
        </div>
      </div>
    </div>
  );
}

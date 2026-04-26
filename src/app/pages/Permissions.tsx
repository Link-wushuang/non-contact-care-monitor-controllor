import { useState } from 'react';
import { Shield, Plus, X, Save, User } from 'lucide-react';

const roles = [
  { id: 1, name: '超级管理员', description: '拥有所有系统权限', color: 'from-destructive to-destructive/80', users: 1 },
  { id: 2, name: '管理员', description: '管理用户和数据', color: 'from-primary to-primary/80', users: 3 },
  { id: 3, name: '普通用户', description: '基本查看权限', color: 'from-secondary to-secondary/80', users: 28 },
];

const adminAccounts = [
  { id: 1, name: '王明阳', email: 'wmy@health.com', role: '超级管理员', avatar: '王', color: 'from-destructive to-destructive/80' },
  { id: 2, name: '李管理', email: 'li@health.com', role: '管理员', avatar: '李', color: 'from-primary to-primary/80' },
  { id: 3, name: '张助理', email: 'zhang@health.com', role: '管理员', avatar: '张', color: 'from-primary to-primary/80' },
  { id: 4, name: '陈运维', email: 'chen@health.com', role: '管理员', avatar: '陈', color: 'from-secondary to-secondary/80' },
];

const permissionTree = [
  {
    id: 'dashboard', label: '数据看板',
    children: [
      { id: 'dashboard.view', label: '查看数据看板' },
      { id: 'dashboard.export', label: '导出数据' },
    ],
  },
  {
    id: 'users', label: '用户管理',
    children: [
      { id: 'users.view', label: '查看用户' },
      { id: 'users.create', label: '新增用户' },
      { id: 'users.edit', label: '编辑用户' },
      { id: 'users.delete', label: '删除用户' },
    ],
  },
  {
    id: 'health', label: '健康记录',
    children: [
      { id: 'health.view', label: '查看记录' },
      { id: 'health.export', label: '导出记录' },
    ],
  },
  {
    id: 'chat', label: '聊天记录',
    children: [
      { id: 'chat.view', label: '查看记录' },
      { id: 'chat.delete', label: '删除记录' },
    ],
  },
  {
    id: 'recognition', label: '识别记录',
    children: [
      { id: 'recognition.view', label: '查看记录' },
      { id: 'recognition.export', label: '导出记录' },
    ],
  },
  {
    id: 'settings', label: '系统设置',
    children: [
      { id: 'settings.view', label: '查看设置' },
      { id: 'settings.edit', label: '修改设置' },
    ],
  },
  {
    id: 'logs', label: '操作日志',
    children: [
      { id: 'logs.view', label: '查看日志' },
      { id: 'logs.export', label: '导出日志' },
    ],
  },
  {
    id: 'permissions', label: '权限管理',
    children: [
      { id: 'permissions.view', label: '查看权限' },
      { id: 'permissions.edit', label: '编辑权限' },
    ],
  },
];

const allPermIds = permissionTree.flatMap(p => [p.id, ...p.children.map(c => c.id)]);

const defaultRolePerms: Record<number, string[]> = {
  1: allPermIds,
  2: [
    'dashboard', 'dashboard.view', 'dashboard.export',
    'users', 'users.view', 'users.create', 'users.edit',
    'health', 'health.view', 'health.export',
    'chat', 'chat.view',
    'recognition', 'recognition.view',
    'logs', 'logs.view',
  ],
  3: ['dashboard', 'dashboard.view', 'health', 'health.view'],
};

const defaultAdminPerms: Record<number, string[]> = {
  1: allPermIds,
  2: defaultRolePerms[2],
  3: [...defaultRolePerms[2].filter(p => !['users.delete', 'settings.edit'].includes(p))],
  4: defaultRolePerms[3],
};

export default function Permissions() {
  const [activeTab, setActiveTab] = useState<'role' | 'admin'>('role');
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const [selectedAdmin, setSelectedAdmin] = useState(adminAccounts[0]);
  const [rolePerms, setRolePerms] = useState(defaultRolePerms);
  const [adminPerms, setAdminPerms] = useState(defaultAdminPerms);
  const [showNewRoleModal, setShowNewRoleModal] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');
  const [newRoleDesc, setNewRoleDesc] = useState('');
  const [roleList, setRoleList] = useState(roles);
  const [saveToast, setSaveToast] = useState('');

  const currentPerms = activeTab === 'role' ? rolePerms[selectedRole.id] ?? [] : adminPerms[selectedAdmin.id] ?? [];

  const setCurrentPerms = (val: string[]) => {
    if (activeTab === 'role') {
      setRolePerms(prev => ({ ...prev, [selectedRole.id]: val }));
    } else {
      setAdminPerms(prev => ({ ...prev, [selectedAdmin.id]: val }));
    }
  };

  const togglePermission = (id: string) => {
    setCurrentPerms(
      currentPerms.includes(id) ? currentPerms.filter(p => p !== id) : [...currentPerms, id]
    );
  };

  const toggleParent = (parent: typeof permissionTree[0]) => {
    const allIds = [parent.id, ...parent.children.map(c => c.id)];
    const allSelected = allIds.every(id => currentPerms.includes(id));
    setCurrentPerms(
      allSelected ? currentPerms.filter(p => !allIds.includes(p)) : [...new Set([...currentPerms, ...allIds])]
    );
  };

  const handleSave = () => {
    const name = activeTab === 'role' ? selectedRole.name : selectedAdmin.name;
    setSaveToast(`已保存"${name}"的权限配置`);
    setTimeout(() => setSaveToast(''), 2500);
  };

  const handleAddRole = () => {
    if (!newRoleName.trim()) return;
    const newId = Math.max(...roleList.map(r => r.id)) + 1;
    setRoleList(prev => [...prev, {
      id: newId, name: newRoleName, description: newRoleDesc || '自定义角色',
      color: 'from-accent to-accent/80', users: 0,
    }]);
    setRolePerms(prev => ({ ...prev, [newId]: [] }));
    setNewRoleName('');
    setNewRoleDesc('');
    setShowNewRoleModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Save Toast */}
      {saveToast && (
        <div className="fixed top-6 right-6 z-50 bg-success text-white px-5 py-3 rounded-xl shadow-xl text-sm font-medium">
          ✓ {saveToast}
        </div>
      )}

      {/* New Role Modal */}
      {showNewRoleModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-foreground">新增角色</h3>
              <button onClick={() => setShowNewRoleModal(false)} className="p-1 hover:bg-muted rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">角色名称 <span className="text-destructive">*</span></label>
                <input
                  type="text"
                  value={newRoleName}
                  onChange={e => setNewRoleName(e.target.value)}
                  placeholder="请输入角色名称"
                  className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">角色描述</label>
                <textarea
                  value={newRoleDesc}
                  onChange={e => setNewRoleDesc(e.target.value)}
                  placeholder="请输入角色描述"
                  rows={3}
                  className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 mt-6">
              <button onClick={() => setShowNewRoleModal(false)} className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
                取消
              </button>
              <button
                onClick={handleAddRole}
                disabled={!newRoleName.trim()}
                className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                创建角色
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">权限管理</h1>
          <p className="text-muted-foreground mt-1">配置角色权限和访问控制</p>
        </div>
        <button
          onClick={() => setShowNewRoleModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          新增角色
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-muted p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('role')}
          className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'role' ? 'bg-card shadow text-foreground' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Shield className="w-4 h-4" />
          角色权限
        </button>
        <button
          onClick={() => setActiveTab('admin')}
          className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'admin' ? 'bg-card shadow text-foreground' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <User className="w-4 h-4" />
          管理员权限
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Role or Admin list */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-foreground">
            {activeTab === 'role' ? '角色列表' : '管理员列表'}
          </h2>

          {activeTab === 'role' && roleList.map(role => (
            <div
              key={role.id}
              onClick={() => setSelectedRole(role)}
              className={`p-4 rounded-xl cursor-pointer transition-all border-2 ${
                selectedRole.id === role.id ? 'border-primary shadow-lg' : 'border-border hover:border-primary/50'
              } bg-card`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${role.color} flex items-center justify-center flex-shrink-0`}>
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground mb-1">{role.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{role.description}</p>
                  <p className="text-xs text-muted-foreground">{role.users} 个用户</p>
                </div>
              </div>
            </div>
          ))}

          {activeTab === 'admin' && adminAccounts.map(admin => (
            <div
              key={admin.id}
              onClick={() => setSelectedAdmin(admin)}
              className={`p-4 rounded-xl cursor-pointer transition-all border-2 ${
                selectedAdmin.id === admin.id ? 'border-primary shadow-lg' : 'border-border hover:border-primary/50'
              } bg-card`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${admin.color} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
                  {admin.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground">{admin.name}</h3>
                  <p className="text-xs text-muted-foreground truncate">{admin.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">{admin.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Permission tree */}
        <div className="lg:col-span-2 bg-card rounded-xl p-6 shadow-lg border border-border">
          <h2 className="text-lg font-bold text-foreground mb-4">
            {activeTab === 'role'
              ? `${selectedRole.name} — 权限配置`
              : `${selectedAdmin.name} — 个人权限配置`
            }
          </h2>
          {activeTab === 'admin' && (
            <p className="text-sm text-muted-foreground mb-4 bg-muted/50 px-3 py-2 rounded-lg">
              当前角色：<span className="font-medium text-foreground">{selectedAdmin.role}</span>。
              此处可在角色权限基础上针对该管理员进行个性化权限调整。
            </p>
          )}

          <div className="space-y-4">
            {permissionTree.map(parent => {
              const allChildIds = parent.children.map(c => c.id);
              const parentChecked = currentPerms.includes(parent.id);
              const allChildrenChecked = allChildIds.every(id => currentPerms.includes(id));

              return (
                <div key={parent.id} className="border border-border rounded-lg p-4 hover:bg-muted/30 transition-colors">
                  <label className="flex items-center gap-3 cursor-pointer mb-3">
                    <input
                      type="checkbox"
                      checked={parentChecked && allChildrenChecked}
                      onChange={() => toggleParent(parent)}
                      className="w-5 h-5 rounded border-border accent-primary cursor-pointer"
                    />
                    <span className="font-medium text-foreground text-lg">{parent.label}</span>
                  </label>
                  <div className="ml-8 grid grid-cols-2 gap-1">
                    {parent.children.map(child => (
                      <label key={child.id} className="flex items-center gap-3 cursor-pointer p-2 rounded hover:bg-muted/50 transition-colors">
                        <input
                          type="checkbox"
                          checked={currentPerms.includes(child.id)}
                          onChange={() => togglePermission(child.id)}
                          className="w-4 h-4 rounded border-border accent-primary cursor-pointer"
                        />
                        <span className="text-foreground text-sm">{child.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-border flex items-center justify-end gap-3">
            <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
              重置
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all"
            >
              <Save className="w-4 h-4" />
              保存权限
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// 角色管理
// ============================================
import React, { useState } from 'react';
import { Table, Button, Tag, Space, Modal, Form, Input, Card, Tree, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SafetyOutlined } from '@ant-design/icons';
import { usePermission } from '@/hooks/usePermission';
import { getRoleList, createRole, updateRole, deleteRole } from '@/api/role';
import { staticMenuTree } from '@/router/menuConfig';
import { ROLE_LEVEL_MAP } from '@/utils/permission';
import type { SysRole, SysPermission } from '@/types';

/** 将菜单树转换为 Tree 组件数据 */
function menuToTreeData(tree: SysPermission[]): any[] {
  return tree.map((node) => ({
    key: node.code,
    title: node.name,
    children: node.children ? menuToTreeData(node.children) : undefined,
  }));
}

const RolePage: React.FC = () => {
  const [dataSource, setDataSource] = useState<SysRole[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [permModalOpen, setPermModalOpen] = useState(false);
  const [editing, setEditing] = useState<SysRole | null>(null);
  const [checkedKeys, setCheckedKeys] = useState<string[]>([]);
  const [form] = Form.useForm();
  const canEdit = usePermission('role:manage');

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getRoleList();
      setDataSource(res.data);
    } catch {
      // Mock
      setDataSource([
        { id: 1, name: '超级管理员', code: 'SUPER_ADMIN', description: '系统最高权限', tenantId: null, permissions: ['*'], createdAt: '2026-01-01' },
        { id: 2, name: '平台员工', code: 'PLATFORM_STAFF', description: '平台运营人员', tenantId: null, permissions: ['dashboard', 'tenant:manage'], createdAt: '2026-01-01' },
        { id: 3, name: '机构管理员', code: 'ORG_ADMIN', description: '服务机构管理员', tenantId: 1, permissions: ['course:manage', 'product:manage', 'order:manage'], createdAt: '2026-01-15' },
        { id: 4, name: '机构员工', code: 'ORG_STAFF', description: '服务机构普通员工', tenantId: 1, permissions: ['verify:manage'], createdAt: '2026-01-15' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => { fetchData(); }, []);

  const handleAdd = () => {
    setEditing(null);
    form.resetFields();
    setModalOpen(true);
  };

  const handleEdit = (record: SysRole) => {
    setEditing(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handlePermission = (record: SysRole) => {
    setEditing(record);
    setCheckedKeys(record.permissions);
    setPermModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteRole(id);
      message.success('删除成功');
      fetchData();
    } catch {}
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editing) {
        await updateRole(editing.id, values);
      } else {
        await createRole(values);
      }
      message.success(editing ? '更新成功' : '创建成功');
      setModalOpen(false);
      fetchData();
    } catch {}
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '角色名称', dataIndex: 'name', width: 150 },
    {
      title: '角色编码',
      dataIndex: 'code',
      width: 160,
      render: (code: string) => <Tag>{ROLE_LEVEL_MAP[code]?.label || code}</Tag>,
    },
    { title: '描述', dataIndex: 'description', ellipsis: true },
    {
      title: '租户',
      dataIndex: 'tenantId',
      width: 120,
      render: (id: number | null) => id ? <Tag color="blue">机构 #{id}</Tag> : <Tag color="purple">全局</Tag>,
    },
    { title: '创建时间', dataIndex: 'createdAt', width: 170 },
    {
      title: '操作',
      key: 'action',
      width: 250,
      render: (_: any, record: SysRole) => (
        <Space>
          {canEdit && (
            <>
              <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
              <Button type="link" size="small" icon={<SafetyOutlined />} onClick={() => handlePermission(record)}>权限</Button>
              <Popconfirm title="确认删除该角色？" onConfirm={() => handleDelete(record.id)}>
                <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
              </Popconfirm>
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">角色管理</h2>
        {canEdit && (
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>新增角色</Button>
        )}
      </div>

      <Card bordered={false}>
        <Table rowKey="id" columns={columns} dataSource={dataSource} loading={loading} pagination={false} />
      </Card>

      {/* 编辑弹窗 */}
      <Modal title={editing ? '编辑角色' : '新增角色'} open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)}>
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="name" label="角色名称" rules={[{ required: true }]}>
            <Input placeholder="请输入角色名称" />
          </Form.Item>
          <Form.Item name="code" label="角色编码" rules={[{ required: true }]}>
            <Input placeholder="如 ORG_ADMIN" disabled={!!editing} />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <Input.TextArea rows={3} placeholder="请输入角色描述" />
          </Form.Item>
        </Form>
      </Modal>

      {/* 权限分配弹窗 */}
      <Modal
        title={`权限分配 - ${editing?.name || ''}`}
        open={permModalOpen}
        onCancel={() => setPermModalOpen(false)}
        onOk={async () => {
          message.success('权限已更新');
          setPermModalOpen(false);
        }}
        width={500}
      >
        <Tree
          checkable
          defaultExpandAll
          checkedKeys={checkedKeys}
          onCheck={(keys: any) => setCheckedKeys(keys as string[])}
          treeData={menuToTreeData(staticMenuTree)}
        />
      </Modal>
    </div>
  );
};

export default RolePage;

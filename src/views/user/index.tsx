// ============================================
// 用户管理
// ============================================
import React, { useState } from 'react';
import { Table, Button, Input, Tag, Space, Modal, Form, Select, message, Popconfirm, Card, Avatar } from 'antd';
import { PlusOutlined, SearchOutlined, ReloadOutlined, EditOutlined, KeyOutlined, UserOutlined } from '@ant-design/icons';
import { useTable } from '@/hooks/useTable';
import { usePermission } from '@/hooks/usePermission';
import { getUserList, createUser, updateUser, resetUserPassword } from '@/api/user';
import { STATUS_COLOR_MAP } from '@/utils/common';
import type { SysUser } from '@/types';

const UserPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<SysUser | null>(null);
  const [form] = Form.useForm();
  const [searchForm] = Form.useForm();
  const canEdit = usePermission('user:manage');

  const { dataSource, total, loading, pageNum, pageSize, onSearch, onReset, onPageChange, fetchData } =
    useTable<SysUser, any>({
      fetchApi: getUserList,
    });

  const handleAdd = () => {
    setEditing(null);
    form.resetFields();
    setModalOpen(true);
  };

  const handleEdit = (record: SysUser) => {
    setEditing(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handleResetPwd = async (id: number) => {
    try {
      await resetUserPassword(id);
      message.success('密码已重置');
    } catch {}
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editing) {
        await updateUser(editing.id, values);
        message.success('更新成功');
      } else {
        await createUser(values);
        message.success('创建成功');
      }
      setModalOpen(false);
      fetchData();
    } catch {}
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    {
      title: '用户',
      key: 'user',
      width: 200,
      render: (_: any, record: SysUser) => (
        <Space>
          <Avatar size={32} src={record.avatar} icon={<UserOutlined />} />
          <div>
            <div className="font-medium">{record.nickname}</div>
            <div className="text-xs text-gray-400">{record.username}</div>
          </div>
        </Space>
      ),
    },
    { title: '手机号', dataIndex: 'phone', width: 130 },
    { title: '邮箱', dataIndex: 'email', width: 180 },
    { title: '角色', dataIndex: 'roleName', width: 120 },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (status: string) => (
        <Tag color={STATUS_COLOR_MAP[status]}>{status === 'active' ? '正常' : '已停用'}</Tag>
      ),
    },
    { title: '创建时间', dataIndex: 'createdAt', width: 170 },
    {
      title: '操作',
      key: 'action',
      width: 200,
      render: (_: any, record: SysUser) => (
        <Space>
          {canEdit && (
            <>
              <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
                编辑
              </Button>
              <Popconfirm title="确认重置该用户密码？" onConfirm={() => handleResetPwd(record.id)}>
                <Button type="link" size="small" icon={<KeyOutlined />}>
                  重置密码
                </Button>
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
        <h2 className="text-xl font-semibold">用户管理</h2>
        {canEdit && (
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            新增用户
          </Button>
        )}
      </div>

      <Card bordered={false} className="mb-4">
        <Form form={searchForm} layout="inline" className="flex flex-wrap gap-y-2">
          <Form.Item name="username" label="用户名">
            <Input placeholder="请输入用户名" allowClear style={{ width: 180 }} />
          </Form.Item>
          <Form.Item name="nickname" label="昵称">
            <Input placeholder="请输入昵称" allowClear style={{ width: 180 }} />
          </Form.Item>
          <Form.Item name="status" label="状态">
            <Select placeholder="请选择" allowClear style={{ width: 120 }}>
              <Select.Option value="active">正常</Select.Option>
              <Select.Option value="disabled">已停用</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" icon={<SearchOutlined />} onClick={() => onSearch(searchForm.getFieldsValue())}>
                搜索
              </Button>
              <Button icon={<ReloadOutlined />} onClick={onReset}>重置</Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>

      <Card bordered={false}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={dataSource}
          loading={loading}
          pagination={{
            current: pageNum,
            pageSize,
            total,
            showSizeChanger: true,
            showTotal: (t) => `共 ${t} 条`,
            onChange: onPageChange,
          }}
          scroll={{ x: 1200 }}
        />
      </Card>

      <Modal
        title={editing ? '编辑用户' : '新增用户'}
        open={modalOpen}
        onOk={handleSubmit}
        onCancel={() => setModalOpen(false)}
        width={600}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="username" label="用户名" rules={[{ required: true }]}>
            <Input placeholder="请输入用户名" disabled={!!editing} />
          </Form.Item>
          {!editing && (
            <Form.Item name="password" label="密码" rules={[{ required: true }]}>
              <Input.Password placeholder="请输入密码" />
            </Form.Item>
          )}
          <Form.Item name="nickname" label="昵称" rules={[{ required: true }]}>
            <Input placeholder="请输入昵称" />
          </Form.Item>
          <Form.Item name="phone" label="手机号">
            <Input placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item name="email" label="邮箱">
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item name="roleId" label="角色" rules={[{ required: true }]}>
            <Select placeholder="请选择角色">
              <Select.Option value={1}>超级管理员</Select.Option>
              <Select.Option value={2}>平台员工</Select.Option>
              <Select.Option value={3}>机构管理员</Select.Option>
              <Select.Option value={4}>机构员工</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserPage;

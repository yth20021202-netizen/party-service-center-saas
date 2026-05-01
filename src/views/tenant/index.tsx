// ============================================
// 租户管理 - 数据表格页面
// ============================================
import React, { useState } from 'react';
import { Table, Button, Input, Tag, Space, Modal, Form, Select, message, Popconfirm, Card } from 'antd';
import { PlusOutlined, SearchOutlined, ReloadOutlined, EditOutlined, StopOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useTable } from '@/hooks/useTable';
import { usePermission } from '@/hooks/usePermission';
import { getTenantList, createTenant, updateTenant, toggleTenantStatus, deleteTenant } from '@/api/tenant';
import { STATUS_COLOR_MAP, TENANT_STATUS_LABEL } from '@/utils/common';
import type { Tenant, TenantQuery } from '@/types';

const TenantPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Tenant | null>(null);
  const [form] = Form.useForm();
  const [searchForm] = Form.useForm();
  const canEdit = usePermission('tenant:manage');

  const { dataSource, total, loading, pageNum, pageSize, onSearch, onReset, onPageChange, fetchData } =
    useTable<Tenant, TenantQuery>({
      fetchApi: getTenantList,
    });

  const handleSearch = () => {
    const values = searchForm.getFieldsValue();
    onSearch(values);
  };

  const handleAdd = () => {
    setEditing(null);
    form.resetFields();
    setModalOpen(true);
  };

  const handleEdit = (record: Tenant) => {
    setEditing(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handleToggleStatus = async (record: Tenant) => {
    const newStatus = record.status === 'active' ? 'disabled' : 'active';
    try {
      await toggleTenantStatus(record.id, newStatus);
      message.success('操作成功');
      fetchData();
    } catch {}
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteTenant(id);
      message.success('删除成功');
      fetchData();
    } catch {}
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editing) {
        await updateTenant(editing.id, values);
        message.success('更新成功');
      } else {
        await createTenant(values);
        message.success('创建成功');
      }
      setModalOpen(false);
      fetchData();
    } catch {}
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '机构名称', dataIndex: 'name', width: 200 },
    { title: '联系人', dataIndex: 'contactName', width: 100 },
    { title: '联系电话', dataIndex: 'contactPhone', width: 130 },
    { title: '地址', dataIndex: 'address', ellipsis: true },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status: string) => (
        <Tag color={STATUS_COLOR_MAP[status]}>
          {TENANT_STATUS_LABEL[status] || status}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 170,
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      render: (_: any, record: Tenant) => (
        <Space>
          {canEdit && (
            <>
              <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
                编辑
              </Button>
              <Popconfirm
                title={`确认${record.status === 'active' ? '停用' : '启用'}该机构？`}
                onConfirm={() => handleToggleStatus(record)}
              >
                <Button
                  type="link"
                  size="small"
                  danger={record.status === 'active'}
                  icon={record.status === 'active' ? <StopOutlined /> : <CheckCircleOutlined />}
                >
                  {record.status === 'active' ? '停用' : '启用'}
                </Button>
              </Popconfirm>
            </>
          )}
        </Space>
      ),
    },
  ];

  // Mock 数据（开发阶段）
  const mockData: Tenant[] = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `党群服务中心 ${String.fromCharCode(65 + i)}`,
    contactName: `联系人${i + 1}`,
    contactPhone: `138${String(10000000 + i).slice(0, 8)}`,
    address: `第${i + 1}街道社区服务中心`,
    businessLicense: `91${String(i).padStart(14, '0')}`,
    status: i < 3 ? 'pending' : i < 15 ? 'active' : 'disabled',
    createdAt: `2026-0${Math.min(i + 1, 9)}-${String(i + 1).padStart(2, '0')} 10:00:00`,
    updatedAt: `2026-05-01 10:00:00`,
  }));

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">租户管理</h2>
        {canEdit && (
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            新增机构
          </Button>
        )}
      </div>

      {/* 搜索区 */}
      <Card bordered={false} className="mb-4">
        <Form form={searchForm} layout="inline" className="flex flex-wrap gap-y-2">
          <Form.Item name="name" label="机构名称">
            <Input placeholder="请输入机构名称" allowClear style={{ width: 200 }} />
          </Form.Item>
          <Form.Item name="status" label="状态">
            <Select placeholder="请选择状态" allowClear style={{ width: 140 }}>
              <Select.Option value="active">正常</Select.Option>
              <Select.Option value="disabled">已停用</Select.Option>
              <Select.Option value="pending">待审核</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
                搜索
              </Button>
              <Button icon={<ReloadOutlined />} onClick={onReset}>
                重置
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>

      {/* 表格 */}
      <Card bordered={false}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={dataSource.length ? dataSource : mockData}
          loading={loading}
          pagination={{
            current: pageNum,
            pageSize,
            total: total || 100,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (t) => `共 ${t} 条`,
            onChange: onPageChange,
          }}
          scroll={{ x: 1200 }}
        />
      </Card>

      {/* 新增/编辑弹窗 */}
      <Modal
        title={editing ? '编辑机构' : '新增机构'}
        open={modalOpen}
        onOk={handleSubmit}
        onCancel={() => setModalOpen(false)}
        width={600}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="name" label="机构名称" rules={[{ required: true, message: '请输入机构名称' }]}>
            <Input placeholder="请输入机构名称" />
          </Form.Item>
          <Form.Item name="contactName" label="联系人" rules={[{ required: true, message: '请输入联系人' }]}>
            <Input placeholder="请输入联系人" />
          </Form.Item>
          <Form.Item name="contactPhone" label="联系电话" rules={[{ required: true, message: '请输入联系电话' }]}>
            <Input placeholder="请输入联系电话" />
          </Form.Item>
          <Form.Item name="address" label="地址" rules={[{ required: true, message: '请输入地址' }]}>
            <Input placeholder="请输入地址" />
          </Form.Item>
          <Form.Item name="businessLicense" label="营业执照号">
            <Input placeholder="请输入营业执照号" />
          </Form.Item>
          {editing && (
            <Form.Item name="status" label="状态">
              <Select>
                <Select.Option value="active">正常</Select.Option>
                <Select.Option value="disabled">已停用</Select.Option>
              </Select>
            </Form.Item>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default TenantPage;

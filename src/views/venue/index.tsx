// ============================================
// 场地管理
// ============================================
import React, { useState } from 'react';
import { Table, Button, Input, Tag, Space, Modal, Form, InputNumber, Select, message, Popconfirm, Card, Calendar } from 'antd';
import { PlusOutlined, SearchOutlined, ReloadOutlined, EditOutlined, DeleteOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useTable } from '@/hooks/useTable';
import { usePermission } from '@/hooks/usePermission';
import { getVenueList, createVenue, updateVenue, deleteVenue } from '@/api/venue';
import { STATUS_COLOR_MAP, STATUS_LABEL_MAP } from '@/utils/common';
import type { Venue, VenueQuery } from '@/types';

const VenuePage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [editing, setEditing] = useState<Venue | null>(null);
  const [form] = Form.useForm();
  const [searchForm] = Form.useForm();
  const canEdit = usePermission('venue:manage');

  const { dataSource, total, loading, pageNum, pageSize, onSearch, onReset, onPageChange, fetchData } =
    useTable<Venue, VenueQuery>({ fetchApi: getVenueList });

  const handleAdd = () => { setEditing(null); form.resetFields(); setModalOpen(true); };
  const handleEdit = (record: Venue) => { setEditing(record); form.setFieldsValue(record); setModalOpen(true); };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editing) { await updateVenue(editing.id, values); message.success('更新成功'); }
      else { await createVenue(values); message.success('创建成功'); }
      setModalOpen(false); fetchData();
    } catch {}
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '场地名称', dataIndex: 'name', width: 200 },
    { title: '所属机构', dataIndex: 'tenantName', width: 150 },
    { title: '地址', dataIndex: 'address', ellipsis: true },
    { title: '容量', dataIndex: 'capacity', width: 80, render: (v: number) => `${v}人` },
    { title: '设施', dataIndex: 'facilities', width: 150, ellipsis: true },
    {
      title: '状态', dataIndex: 'status', width: 90,
      render: (s: string) => <Tag color={STATUS_COLOR_MAP[s]}>{STATUS_LABEL_MAP[s]}</Tag>,
    },
    {
      title: '操作', key: 'action', width: 250,
      render: (_: any, record: Venue) => (
        <Space>
          {canEdit && (
            <>
              <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
              <Button type="link" size="small" icon={<ClockCircleOutlined />} onClick={() => { setEditing(record); setCalendarOpen(true); }}>预约日历</Button>
              <Popconfirm title="确认删除？" onConfirm={async () => { await deleteVenue(record.id); message.success('删除成功'); fetchData(); }}>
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
        <h2 className="text-xl font-semibold">场地管理</h2>
        {canEdit && <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>新增场地</Button>}
      </div>

      <Card bordered={false} className="mb-4">
        <Form form={searchForm} layout="inline" className="flex flex-wrap gap-y-2">
          <Form.Item name="name" label="场地名称"><Input placeholder="请输入" allowClear style={{ width: 200 }} /></Form.Item>
          <Form.Item name="status" label="状态">
            <Select placeholder="请选择" allowClear style={{ width: 120 }}>
              <Select.Option value="available">可用</Select.Option>
              <Select.Option value="maintenance">维护中</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" icon={<SearchOutlined />} onClick={() => onSearch(searchForm.getFieldsValue())}>搜索</Button>
              <Button icon={<ReloadOutlined />} onClick={onReset}>重置</Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>

      <Card bordered={false}>
        <Table rowKey="id" columns={columns} dataSource={dataSource} loading={loading}
          pagination={{ current: pageNum, pageSize, total, showSizeChanger: true, showTotal: (t) => `共 ${t} 条`, onChange: onPageChange }}
          scroll={{ x: 1200 }}
        />
      </Card>

      <Modal title={editing ? '编辑场地' : '新增场地'} open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} width={640}>
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="name" label="场地名称" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="address" label="地址" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="capacity" label="容量" rules={[{ required: true }]}><InputNumber min={1} className="w-full" /></Form.Item>
          <Form.Item name="facilities" label="设施"><Input.TextArea rows={2} placeholder="如：投影仪、白板、空调" /></Form.Item>
          <Form.Item name="status" label="状态">
            <Select><Select.Option value="available">可用</Select.Option><Select.Option value="maintenance">维护中</Select.Option></Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* 预约日历 */}
      <Modal title={`预约日历 - ${editing?.name || ''}`} open={calendarOpen} onCancel={() => setCalendarOpen(false)} footer={null} width={800}>
        <Calendar fullscreen={false} />
        <div className="mt-4 p-4 bg-gray-50 rounded">
          <p className="text-sm text-gray-500">时段状态说明：</p>
          <Space className="mt-2">
            <Tag color="green">可预约</Tag>
            <Tag color="blue">已预约</Tag>
            <Tag color="orange">已锁定</Tag>
          </Space>
        </div>
      </Modal>
    </div>
  );
};

export default VenuePage;

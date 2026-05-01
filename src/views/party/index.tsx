// ============================================
// 党群特色服务 - 活动管理
// ============================================
import React, { useState } from 'react';
import { Table, Button, Input, Tag, Space, Modal, Form, Select, DatePicker, InputNumber, message, Popconfirm, Card, Tabs } from 'antd';
import { PlusOutlined, SearchOutlined, ReloadOutlined, EditOutlined, DeleteOutlined, ClockCircleOutlined, TeamOutlined } from '@ant-design/icons';
import { useTable } from '@/hooks/useTable';
import { usePermission } from '@/hooks/usePermission';
import { getActivityList, createActivity, updateActivity, deleteActivity } from '@/api/party';
import { STATUS_COLOR_MAP, STATUS_LABEL_MAP, formatDate } from '@/utils/common';
import type { PartyActivity } from '@/types';

const ACTIVITY_TYPE_MAP: Record<string, { label: string; color: string }> = {
  meeting: { label: '三会一课', color: 'blue' },
  lesson: { label: '党课', color: 'purple' },
  volunteer: { label: '志愿活动', color: 'green' },
  feedback: { label: '民意反馈', color: 'orange' },
};

const PartyPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PartyActivity | null>(null);
  const [form] = Form.useForm();
  const [searchForm] = Form.useForm();
  const canEdit = usePermission('party:activity');

  const { dataSource, total, loading, pageNum, pageSize, onSearch, onReset, onPageChange, fetchData } =
    useTable<PartyActivity, any>({ fetchApi: getActivityList });

  const handleAdd = () => { setEditing(null); form.resetFields(); setModalOpen(true); };
  const handleEdit = (record: PartyActivity) => { setEditing(record); form.setFieldsValue(record); setModalOpen(true); };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editing) { await updateActivity(editing.id, values); message.success('更新成功'); }
      else { await createActivity(values); message.success('创建成功'); }
      setModalOpen(false); fetchData();
    } catch {}
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '活动名称', dataIndex: 'title', width: 200, ellipsis: true },
    {
      title: '类型', dataIndex: 'type', width: 100,
      render: (t: string) => {
        const info = ACTIVITY_TYPE_MAP[t];
        return info ? <Tag color={info.color}>{info.label}</Tag> : <Tag>{t}</Tag>;
      },
    },
    { title: '地点', dataIndex: 'location', width: 150, ellipsis: true },
    {
      title: '参与人数', key: 'participants', width: 120,
      render: (_: any, r: PartyActivity) => (
        <span><TeamOutlined className="mr-1" />{r.currentParticipants}/{r.maxParticipants}</span>
      ),
    },
    { title: '开始时间', dataIndex: 'startTime', width: 170, render: (v: string) => formatDate(v) },
    {
      title: '状态', dataIndex: 'status', width: 90,
      render: (s: string) => <Tag color={STATUS_COLOR_MAP[s]}>{STATUS_LABEL_MAP[s]}</Tag>,
    },
    {
      title: '操作', key: 'action', width: 200,
      render: (_: any, record: PartyActivity) => (
        <Space>
          {canEdit && (
            <>
              <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
              <Popconfirm title="确认删除？" onConfirm={async () => { await deleteActivity(record.id); message.success('删除成功'); fetchData(); }}>
                <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
              </Popconfirm>
            </>
          )}
        </Space>
      ),
    },
  ];

  const mockData: PartyActivity[] = [
    { id: 1, tenantId: 1, title: '2026年第二季度党员大会', type: 'meeting', description: '季度工作总结', location: '三楼会议室', startTime: '2026-05-10 09:00:00', endTime: '2026-05-10 11:00:00', maxParticipants: 50, currentParticipants: 32, status: 'upcoming', createdAt: '2026-04-20' },
    { id: 2, tenantId: 1, title: '学习二十大精神专题党课', type: 'lesson', description: '深入学习', location: '多功能厅', startTime: '2026-05-15 14:00:00', endTime: '2026-05-15 16:00:00', maxParticipants: 100, currentParticipants: 68, status: 'upcoming', createdAt: '2026-04-25' },
    { id: 3, tenantId: 1, title: '社区环保志愿服务', type: 'volunteer', description: '清理社区环境', location: '社区广场', startTime: '2026-05-01 08:00:00', endTime: '2026-05-01 12:00:00', maxParticipants: 30, currentParticipants: 30, status: 'completed', createdAt: '2026-04-15' },
    { id: 4, tenantId: 1, title: '群众意见征集会', type: 'feedback', description: '收集居民建议', location: '一楼大厅', startTime: '2026-05-20 15:00:00', endTime: '2026-05-20 17:00:00', maxParticipants: 40, currentParticipants: 12, status: 'upcoming', createdAt: '2026-04-28' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">党群特色服务</h2>
        {canEdit && <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>新增活动</Button>}
      </div>

      <Tabs
        defaultActiveKey="activities"
        items={[
          {
            key: 'activities',
            label: '活动管理',
            children: (
              <>
                <Card bordered={false} className="mb-4">
                  <Form form={searchForm} layout="inline" className="flex flex-wrap gap-y-2">
                    <Form.Item name="type" label="类型">
                      <Select placeholder="请选择" allowClear style={{ width: 140 }}>
                        <Select.Option value="meeting">三会一课</Select.Option>
                        <Select.Option value="lesson">党课</Select.Option>
                        <Select.Option value="volunteer">志愿活动</Select.Option>
                        <Select.Option value="feedback">民意反馈</Select.Option>
                      </Select>
                    </Form.Item>
                    <Form.Item name="status" label="状态">
                      <Select placeholder="请选择" allowClear style={{ width: 120 }}>
                        <Select.Option value="upcoming">未开始</Select.Option>
                        <Select.Option value="ongoing">进行中</Select.Option>
                        <Select.Option value="completed">已结束</Select.Option>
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
                  <Table rowKey="id" columns={columns} dataSource={dataSource.length ? dataSource : mockData} loading={loading}
                    pagination={{ current: pageNum, pageSize, total: total || 20, showSizeChanger: true, showTotal: (t) => `共 ${t} 条`, onChange: onPageChange }}
                    scroll={{ x: 1300 }}
                  />
                </Card>
              </>
            ),
          },
          {
            key: 'timebank',
            label: '时间银行',
            children: (
              <Card bordered={false}>
                <div className="text-center py-12 text-gray-400">
                  <ClockCircleOutlined className="text-5xl mb-4" />
                  <p className="text-lg">时间银行功能</p>
                  <p className="text-sm">记录志愿者服务时长，可兑换社区服务</p>
                </div>
              </Card>
            ),
          },
        ]}
      />

      <Modal title={editing ? '编辑活动' : '新增活动'} open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} width={640}>
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="title" label="活动名称" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="type" label="类型" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="meeting">三会一课</Select.Option>
              <Select.Option value="lesson">党课</Select.Option>
              <Select.Option value="volunteer">志愿活动</Select.Option>
              <Select.Option value="feedback">民意反馈</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="location" label="地点" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="maxParticipants" label="最大参与人数" rules={[{ required: true }]}><InputNumber min={1} className="w-full" /></Form.Item>
          <Form.Item name="description" label="描述"><Input.TextArea rows={3} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PartyPage;

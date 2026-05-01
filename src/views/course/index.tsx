// ============================================
// 课程管理
// ============================================
import React, { useState } from 'react';
import { Table, Button, Input, Tag, Space, Modal, Form, Select, InputNumber, message, Popconfirm, Card, Switch } from 'antd';
import { PlusOutlined, SearchOutlined, ReloadOutlined, EditOutlined, DeleteOutlined, SendOutlined } from '@ant-design/icons';
import { useTable } from '@/hooks/useTable';
import { usePermission } from '@/hooks/usePermission';
import { getCourseList, createCourse, updateCourse, deleteCourse, publishCourse, distributeCourse } from '@/api/course';
import { STATUS_COLOR_MAP, STATUS_LABEL_MAP, formatMoney } from '@/utils/common';
import type { Course, CourseQuery } from '@/types';

const CoursePage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [distModalOpen, setDistModalOpen] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);
  const [form] = Form.useForm();
  const [searchForm] = Form.useForm();
  const canEdit = usePermission('course:manage');
  const isSuperAdmin = localStorage.getItem('tenantId') === null;

  const { dataSource, total, loading, pageNum, pageSize, onSearch, onReset, onPageChange, fetchData } =
    useTable<Course, CourseQuery>({ fetchApi: getCourseList });

  const handleAdd = () => { setEditing(null); form.resetFields(); setModalOpen(true); };
  const handleEdit = (record: Course) => { setEditing(record); form.setFieldsValue(record); setModalOpen(true); };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editing) { await updateCourse(editing.id, values); message.success('更新成功'); }
      else { await createCourse(values); message.success('创建成功'); }
      setModalOpen(false); fetchData();
    } catch {}
  };

  const handlePublish = async (id: number) => {
    try { await publishCourse(id); message.success('已发布到公共库'); fetchData(); } catch {}
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '课程名称', dataIndex: 'title', width: 200, ellipsis: true },
    { title: '分类', dataIndex: 'category', width: 100 },
    { title: '所属机构', dataIndex: 'tenantName', width: 150 },
    { title: '价格', dataIndex: 'price', width: 100, render: (v: number) => formatMoney(v) },
    {
      title: '公开库', dataIndex: 'isPublic', width: 80,
      render: (v: boolean) => v ? <Tag color="green">是</Tag> : <Tag>否</Tag>,
    },
    {
      title: '状态', dataIndex: 'status', width: 90,
      render: (s: string) => <Tag color={STATUS_COLOR_MAP[s]}>{STATUS_LABEL_MAP[s]}</Tag>,
    },
    { title: '创建时间', dataIndex: 'createdAt', width: 170 },
    {
      title: '操作', key: 'action', width: 260,
      render: (_: any, record: Course) => (
        <Space>
          {canEdit && (
            <>
              <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
              {isSuperAdmin && record.status === 'draft' && (
                <Button type="link" size="small" icon={<SendOutlined />} onClick={() => handlePublish(record.id)}>发布</Button>
              )}
              {isSuperAdmin && record.status === 'published' && (
                <Button type="link" size="small" icon={<SendOutlined />} onClick={() => { setEditing(record); setDistModalOpen(true); }}>下发</Button>
              )}
              <Popconfirm title="确认删除？" onConfirm={async () => { await deleteCourse(record.id); message.success('删除成功'); fetchData(); }}>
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
        <h2 className="text-xl font-semibold">课程管理</h2>
        {canEdit && <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>新增课程</Button>}
      </div>

      <Card bordered={false} className="mb-4">
        <Form form={searchForm} layout="inline" className="flex flex-wrap gap-y-2">
          <Form.Item name="title" label="课程名称"><Input placeholder="请输入" allowClear style={{ width: 200 }} /></Form.Item>
          <Form.Item name="category" label="分类">
            <Select placeholder="请选择" allowClear style={{ width: 140 }}>
              <Select.Option value="党建">党建</Select.Option>
              <Select.Option value="培训">培训</Select.Option>
              <Select.Option value="文化">文化</Select.Option>
              <Select.Option value="技能">技能</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="status" label="状态">
            <Select placeholder="请选择" allowClear style={{ width: 120 }}>
              <Select.Option value="draft">草稿</Select.Option>
              <Select.Option value="published">已发布</Select.Option>
              <Select.Option value="offline">已下线</Select.Option>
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
          scroll={{ x: 1400 }}
        />
      </Card>

      <Modal title={editing ? '编辑课程' : '新增课程'} open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} width={640}>
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="title" label="课程名称" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="category" label="分类" rules={[{ required: true }]}>
            <Select><Select.Option value="党建">党建</Select.Option><Select.Option value="培训">培训</Select.Option><Select.Option value="文化">文化</Select.Option><Select.Option value="技能">技能</Select.Option></Select>
          </Form.Item>
          <Form.Item name="price" label="价格（分）" rules={[{ required: true }]}><InputNumber min={0} className="w-full" /></Form.Item>
          <Form.Item name="description" label="描述"><Input.TextArea rows={4} /></Form.Item>
          <Form.Item name="isPublic" label="加入公共库" valuePropName="checked"><Switch /></Form.Item>
        </Form>
      </Modal>

      <Modal title="下发课程到机构" open={distModalOpen} onCancel={() => setDistModalOpen(false)}
        onOk={async () => { message.success('已下发'); setDistModalOpen(false); }}>
        <p className="mb-2">课程：{editing?.title}</p>
        <Select mode="multiple" placeholder="选择目标机构" className="w-full">
          <Select.Option value={1}>阳光社区服务中心</Select.Option>
          <Select.Option value={2}>红旗街道党群中心</Select.Option>
          <Select.Option value={3}>和平社区活动中心</Select.Option>
        </Select>
      </Modal>
    </div>
  );
};

export default CoursePage;

// ============================================
// 商品管理
// ============================================
import React, { useState } from 'react';
import { Table, Button, Input, Tag, Space, Modal, Form, Select, InputNumber, message, Popconfirm, Card } from 'antd';
import { PlusOutlined, SearchOutlined, ReloadOutlined, EditOutlined, DeleteOutlined, ShopOutlined } from '@ant-design/icons';
import { useTable } from '@/hooks/useTable';
import { usePermission } from '@/hooks/usePermission';
import { getProductList, createProduct, updateProduct, deleteProduct, toggleProductStatus } from '@/api/product';
import { STATUS_COLOR_MAP, STATUS_LABEL_MAP, formatMoney } from '@/utils/common';
import type { Product, ProductQuery } from '@/types';

const ProductPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form] = Form.useForm();
  const [searchForm] = Form.useForm();
  const canEdit = usePermission('product:manage');

  const { dataSource, total, loading, pageNum, pageSize, onSearch, onReset, onPageChange, fetchData } =
    useTable<Product, ProductQuery>({ fetchApi: getProductList });

  const handleAdd = () => { setEditing(null); form.resetFields(); setModalOpen(true); };
  const handleEdit = (record: Product) => { setEditing(record); form.setFieldsValue(record); setModalOpen(true); };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editing) { await updateProduct(editing.id, values); message.success('更新成功'); }
      else { await createProduct(values); message.success('创建成功'); }
      setModalOpen(false); fetchData();
    } catch {}
  };

  const handleToggle = async (record: Product) => {
    const newStatus = record.status === 'on' ? 'off' : 'on';
    try { await toggleProductStatus(record.id, newStatus); message.success('操作成功'); fetchData(); } catch {}
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '商品名称', dataIndex: 'name', width: 200, ellipsis: true },
    { title: '分类', dataIndex: 'category', width: 100 },
    { title: '所属机构', dataIndex: 'tenantName', width: 150 },
    { title: '价格', dataIndex: 'price', width: 100, render: (v: number) => formatMoney(v) },
    { title: '库存', dataIndex: 'stock', width: 80 },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (s: string) => <Tag color={STATUS_COLOR_MAP[s]}>{STATUS_LABEL_MAP[s]}</Tag>,
    },
    { title: '创建时间', dataIndex: 'createdAt', width: 170 },
    {
      title: '操作', key: 'action', width: 220,
      render: (_: any, record: Product) => (
        <Space>
          {canEdit && (
            <>
              <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
              <Popconfirm title={`确认${record.status === 'on' ? '下架' : '上架'}？`} onConfirm={() => handleToggle(record)}>
                <Button type="link" size="small" icon={<ShopOutlined />}>
                  {record.status === 'on' ? '下架' : '上架'}
                </Button>
              </Popconfirm>
              <Popconfirm title="确认删除？" onConfirm={async () => { await deleteProduct(record.id); message.success('删除成功'); fetchData(); }}>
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
        <h2 className="text-xl font-semibold">商品管理</h2>
        {canEdit && <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>新增商品</Button>}
      </div>

      <Card bordered={false} className="mb-4">
        <Form form={searchForm} layout="inline" className="flex flex-wrap gap-y-2">
          <Form.Item name="name" label="商品名称"><Input placeholder="请输入" allowClear style={{ width: 200 }} /></Form.Item>
          <Form.Item name="status" label="状态">
            <Select placeholder="请选择" allowClear style={{ width: 120 }}>
              <Select.Option value="on">上架</Select.Option><Select.Option value="off">下架</Select.Option>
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
          scroll={{ x: 1300 }}
        />
      </Card>

      <Modal title={editing ? '编辑商品' : '新增商品'} open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} width={640}>
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="name" label="商品名称" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="category" label="分类" rules={[{ required: true }]}>
            <Select><Select.Option value="文创">文创</Select.Option><Select.Option value="食品">食品</Select.Option><Select.Option value="日用">日用</Select.Option><Select.Option value="服务">服务</Select.Option></Select>
          </Form.Item>
          <Form.Item name="price" label="价格（分）" rules={[{ required: true }]}><InputNumber min={0} className="w-full" /></Form.Item>
          <Form.Item name="stock" label="库存" rules={[{ required: true }]}><InputNumber min={0} className="w-full" /></Form.Item>
          <Form.Item name="description" label="描述"><Input.TextArea rows={3} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProductPage;

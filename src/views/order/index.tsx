// ============================================
// 订单管理
// ============================================
import React, { useState } from 'react';
import { Table, Button, Input, Tag, Space, Card, Modal, Descriptions, message, Popconfirm, Select } from 'antd';
import { SearchOutlined, ReloadOutlined, EyeOutlined, StopOutlined, QrcodeOutlined } from '@ant-design/icons';
import { useTable } from '@/hooks/useTable';
import { usePermission } from '@/hooks/usePermission';
import { getOrderList, refundOrder, cancelOrder, generateVerifyQr } from '@/api/order';
import { STATUS_COLOR_MAP, STATUS_LABEL_MAP, formatMoney, formatDate } from '@/utils/common';
import type { Order, OrderQuery } from '@/types';

const OrderPage: React.FC = () => {
  const [detailOpen, setDetailOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [current, setCurrent] = useState<Order | null>(null);
  const [qrCode, setQrCode] = useState('');
  const [searchForm] = React.useForm();
  const canRefund = usePermission('order:manage');

  const { dataSource, total, loading, pageNum, pageSize, onSearch, onReset, onPageChange, fetchData } =
    useTable<Order, OrderQuery>({ fetchApi: getOrderList });

  const handleRefund = async (id: number) => {
    try { await refundOrder(id, '用户申请退款'); message.success('退款成功'); fetchData(); } catch {}
  };

  const handleQr = async (record: Order) => {
    try {
      const res = await generateVerifyQr(record.id);
      setQrCode(res.data.qrCode);
      setCurrent(record);
      setQrOpen(true);
    } catch {
      setQrCode(`QR-${record.orderNo}-${Date.now()}`);
      setCurrent(record);
      setQrOpen(true);
    }
  };

  const columns = [
    { title: '订单号', dataIndex: 'orderNo', width: 200 },
    { title: '所属机构', dataIndex: 'tenantName', width: 150 },
    { title: '用户', dataIndex: 'userName', width: 100 },
    {
      title: '金额', dataIndex: 'payAmount', width: 100,
      render: (v: number) => <span className="font-semibold text-orange-500">{formatMoney(v)}</span>,
    },
    {
      title: '状态', dataIndex: 'status', width: 100,
      render: (s: string) => <Tag color={STATUS_COLOR_MAP[s]}>{STATUS_LABEL_MAP[s]}</Tag>,
    },
    { title: '下单时间', dataIndex: 'createdAt', width: 170 },
    {
      title: '操作', key: 'action', width: 260,
      render: (_: any, record: Order) => (
        <Space>
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => { setCurrent(record); setDetailOpen(true); }}>详情</Button>
          {record.status === 'paid' && (
            <>
              <Button type="link" size="small" icon={<QrcodeOutlined />} onClick={() => handleQr(record)}>核销码</Button>
              {canRefund && (
                <Popconfirm title="确认退款？" onConfirm={() => handleRefund(record.id)}>
                  <Button type="link" size="small" danger icon={<StopOutlined />}>退款</Button>
                </Popconfirm>
              )}
            </>
          )}
        </Space>
      ),
    },
  ];

  // Mock
  const mockOrders: Order[] = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    orderNo: `ORD20260501${String(i).padStart(4, '0')}`,
    tenantId: (i % 3) + 1,
    tenantName: ['阳光社区', '红旗街道', '和平社区'][i % 3],
    userId: 100 + i,
    userName: `用户${i + 1}`,
    items: [{ id: 1, itemType: 'course', itemId: 1, itemName: '党建基础课', price: 9900, quantity: 1 }],
    totalAmount: 9900 + i * 1000,
    payAmount: 9900 + i * 1000,
    status: (['pending', 'paid', 'verified', 'refunded', 'cancelled'] as const)[i % 5],
    payTime: i % 5 >= 1 ? '2026-05-01 12:00:00' : null,
    verifyTime: i % 5 === 2 ? '2026-05-01 14:00:00' : null,
    createdAt: `2026-05-01 ${String(8 + i).padStart(2, '0')}:00:00`,
  }));

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">订单管理</h2>

      <Card bordered={false} className="mb-4">
        <Form form={searchForm} layout="inline" className="flex flex-wrap gap-y-2">
          <Form.Item name="orderNo" label="订单号"><Input placeholder="请输入" allowClear style={{ width: 200 }} /></Form.Item>
          <Form.Item name="status" label="状态">
            <Select placeholder="请选择" allowClear style={{ width: 140 }}>
              <Select.Option value="pending">待支付</Select.Option>
              <Select.Option value="paid">已支付</Select.Option>
              <Select.Option value="verified">已核销</Select.Option>
              <Select.Option value="refunded">已退款</Select.Option>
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
        <Table rowKey="id" columns={columns} dataSource={dataSource.length ? dataSource : mockOrders} loading={loading}
          pagination={{ current: pageNum, pageSize, total: total || 100, showSizeChanger: true, showTotal: (t) => `共 ${t} 条`, onChange: onPageChange }}
          scroll={{ x: 1300 }}
        />
      </Card>

      {/* 订单详情 */}
      <Modal title="订单详情" open={detailOpen} onCancel={() => setDetailOpen(false)} footer={null} width={640}>
        {current && (
          <Descriptions bordered column={2} size="small">
            <Descriptions.Item label="订单号">{current.orderNo}</Descriptions.Item>
            <Descriptions.Item label="状态"><Tag color={STATUS_COLOR_MAP[current.status]}>{STATUS_LABEL_MAP[current.status]}</Tag></Descriptions.Item>
            <Descriptions.Item label="所属机构">{current.tenantName}</Descriptions.Item>
            <Descriptions.Item label="用户">{current.userName}</Descriptions.Item>
            <Descriptions.Item label="订单金额">{formatMoney(current.totalAmount)}</Descriptions.Item>
            <Descriptions.Item label="实付金额">{formatMoney(current.payAmount)}</Descriptions.Item>
            <Descriptions.Item label="下单时间">{current.createdAt}</Descriptions.Item>
            <Descriptions.Item label="支付时间">{current.payTime || '-'}</Descriptions.Item>
            <Descriptions.Item label="核销时间" span={2}>{current.verifyTime || '-'}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>

      {/* 核销二维码 */}
      <Modal title="核销二维码" open={qrOpen} onCancel={() => setQrOpen(false)} footer={null} width={360}>
        <div className="text-center py-6">
          <div className="mb-4 text-lg font-medium">{current?.orderNo}</div>
          <div className="inline-block p-4 bg-white border-2 border-dashed border-gray-300 rounded-lg">
            <div className="w-48 h-48 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
              QR Code: {qrCode}
            </div>
          </div>
          <p className="mt-4 text-gray-500 text-sm">请出示此二维码供核销人员扫码</p>
        </div>
      </Modal>
    </div>
  );
};

export default OrderPage;

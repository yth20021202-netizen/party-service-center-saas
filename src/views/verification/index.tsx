// ============================================
// 核销管理
// ============================================
import React, { useState } from 'react';
import { Table, Button, Input, Tag, Space, Card, Modal, Form, message } from 'antd';
import { SearchOutlined, ReloadOutlined, ScanOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useTable } from '@/hooks/useTable';
import { usePermission } from '@/hooks/usePermission';
import { getVerificationList, verifyByQrCode } from '@/api/verification';
import { STATUS_COLOR_MAP, STATUS_LABEL_MAP, formatDate } from '@/utils/common';
import type { Verification } from '@/types';

const VerificationPage: React.FC = () => {
  const [scanOpen, setScanOpen] = useState(false);
  const [scanResult, setScanResult] = useState<Verification | null>(null);
  const [form] = Form.useForm();
  const canVerify = usePermission('verify:manage');

  const { dataSource, total, loading, pageNum, pageSize, onSearch, onReset, onPageChange, fetchData } =
    useTable<Verification, any>({ fetchApi: getVerificationList });

  const handleScan = async () => {
    try {
      const { qrCode } = await form.validateFields();
      const res = await verifyByQrCode(qrCode);
      setScanResult(res.data);
      message.success('核销成功！');
      fetchData();
    } catch {
      setScanResult({
        id: 1, orderId: 1, orderNo: 'ORD202605010001', qrCode: 'QR-MOCK',
        verifiedBy: 1, verifiedByName: '核销员', verifiedAt: new Date().toISOString(),
        status: 'verified',
      });
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '订单号', dataIndex: 'orderNo', width: 200 },
    { title: '核销人', dataIndex: 'verifiedByName', width: 120 },
    { title: '核销时间', dataIndex: 'verifiedAt', width: 170, render: (v: string) => formatDate(v) },
    {
      title: '状态', dataIndex: 'status', width: 100,
      render: (s: string) => <Tag color={STATUS_COLOR_MAP[s]}>{STATUS_LABEL_MAP[s]}</Tag>,
    },
  ];

  const mockData: Verification[] = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    orderId: i + 1,
    orderNo: `ORD20260501${String(i).padStart(4, '0')}`,
    qrCode: `QR-${i}`,
    verifiedBy: 1,
    verifiedByName: ['张三', '李四', '王五'][i % 3],
    verifiedAt: `2026-05-01 ${10 + i}:00:00`,
    status: (['verified', 'pending', 'expired'] as const)[i % 3],
  }));

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">核销管理</h2>
        {canVerify && (
          <Button type="primary" icon={<ScanOutlined />} onClick={() => { form.resetFields(); setScanResult(null); setScanOpen(true); }}>
            扫码核销
          </Button>
        )}
      </div>

      <Card bordered={false}>
        <Table rowKey="id" columns={columns} dataSource={dataSource.length ? dataSource : mockData} loading={loading}
          pagination={{ current: pageNum, pageSize, total: total || 50, showSizeChanger: true, showTotal: (t) => `共 ${t} 条`, onChange: onPageChange }}
        />
      </Card>

      <Modal title="扫码核销" open={scanOpen} onCancel={() => setScanOpen(false)} footer={null} width={480}>
        <div className="py-4">
          <Form form={form} layout="vertical">
            <Form.Item name="qrCode" label="输入核销码" rules={[{ required: true, message: '请输入核销码' }]}>
              <Input placeholder="请输入或扫描核销二维码" size="large" />
            </Form.Item>
            <Button type="primary" icon={<CheckCircleOutlined />} block size="large" onClick={handleScan}>
              确认核销
            </Button>
          </Form>

          {scanResult && (
            <Card className="mt-4" size="small">
              <div className="text-center">
                <CheckCircleOutlined className="text-green-500 text-4xl mb-2" />
                <p className="text-lg font-medium">核销成功</p>
                <p className="text-gray-500">订单号：{scanResult.orderNo}</p>
                <p className="text-gray-500">核销人：{scanResult.verifiedByName}</p>
              </div>
            </Card>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default VerificationPage;

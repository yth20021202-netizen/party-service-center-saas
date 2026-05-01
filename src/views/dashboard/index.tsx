// ============================================
// 数据大盘 - 平台总览
// ============================================
import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Table, Tag } from 'antd';
import {
  DollarOutlined,
  ShoppingCartOutlined,
  BankOutlined,
  UserOutlined,
  ArrowUpOutlined,
} from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import { getDashboardStats } from '@/api/dashboard';
import type { DashboardStats } from '@/types';

const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getDashboardStats();
        setStats(res.data);
      } catch {
        // 使用 mock 数据
        setStats({
          totalRevenue: 1285600,
          totalOrders: 3842,
          activeTenants: 56,
          totalUsers: 12680,
          revenueTrend: Array.from({ length: 30 }, (_, i) => ({
            date: `2026-04-${String(i + 1).padStart(2, '0')}`,
            amount: Math.floor(Math.random() * 50000) + 10000,
          })),
          tenantRanking: [
            { tenantId: 1, tenantName: '阳光社区服务中心', revenue: 328000 },
            { tenantId: 2, tenantName: '红旗街道党群中心', revenue: 256000 },
            { tenantId: 3, tenantName: '和平社区活动中心', revenue: 198000 },
            { tenantId: 4, tenantName: '星光培训学校', revenue: 165000 },
            { tenantId: 5, tenantName: '蓝天志愿服务站', revenue: 142000 },
          ],
        });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // 收入趋势图配置
  const revenueChartOption = {
    tooltip: { trigger: 'axis' as const },
    xAxis: {
      type: 'category' as const,
      data: stats?.revenueTrend.map((i) => i.date.slice(5)) || [],
      axisLabel: { rotate: 45 },
    },
    yAxis: { type: 'value' as const, name: '元' },
    series: [
      {
        name: '交易额',
        type: 'line',
        smooth: true,
        data: stats?.revenueTrend.map((i) => i.amount) || [],
        areaStyle: { color: 'rgba(22,119,255,0.1)' },
        lineStyle: { color: '#1677ff', width: 2 },
        itemStyle: { color: '#1677ff' },
      },
    ],
    grid: { left: 60, right: 20, top: 40, bottom: 60 },
  };

  const rankingColumns = [
    { title: '排名', key: 'rank', render: (_: any, __: any, index: number) => index + 1 },
    { title: '机构名称', dataIndex: 'tenantName' },
    {
      title: '交易额',
      dataIndex: 'revenue',
      render: (v: number) => `¥${(v / 100).toFixed(2)}`,
    },
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">数据大盘</h2>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="stat-card">
            <Statistic
              title="总交易额"
              value={stats?.totalRevenue ? stats.totalRevenue / 100 : 0}
              precision={2}
              prefix="¥"
              suffix={<ArrowUpOutlined className="text-green-500 text-sm" />}
              loading={loading}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="stat-card">
            <Statistic
              title="总订单数"
              value={stats?.totalOrders || 0}
              prefix={<ShoppingCartOutlined />}
              loading={loading}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="stat-card">
            <Statistic
              title="活跃租户"
              value={stats?.activeTenants || 0}
              prefix={<BankOutlined />}
              loading={loading}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="stat-card">
            <Statistic
              title="总用户数"
              value={stats?.totalUsers || 0}
              prefix={<UserOutlined />}
              loading={loading}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        {/* 交易趋势 */}
        <Col xs={24} lg={16}>
          <Card title="近30天交易趋势" bordered={false}>
            <ReactECharts option={revenueChartOption} style={{ height: 350 }} />
          </Card>
        </Col>

        {/* 机构排行 */}
        <Col xs={24} lg={8}>
          <Card title="机构交易排行" bordered={false}>
            <Table
              columns={rankingColumns}
              dataSource={stats?.tenantRanking || []}
              rowKey="tenantId"
              pagination={false}
              size="small"
              loading={loading}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;

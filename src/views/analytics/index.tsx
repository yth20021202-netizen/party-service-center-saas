// ============================================
// 数据统计 - 图表大盘
// ============================================
import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, DatePicker, Select, Space } from 'antd';
import ReactECharts from 'echarts-for-react';
import { getDashboardStats } from '@/api/dashboard';
import type { DashboardStats } from '@/types';

const { RangePicker } = DatePicker;

const AnalyticsPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    // Mock 数据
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
        { tenantId: 1, tenantName: '阳光社区', revenue: 328000 },
        { tenantId: 2, tenantName: '红旗街道', revenue: 256000 },
        { tenantId: 3, tenantName: '和平社区', revenue: 198000 },
        { tenantId: 4, tenantName: '星光培训', revenue: 165000 },
        { tenantId: 5, tenantName: '蓝天志愿', revenue: 142000 },
        { tenantId: 6, tenantName: '红星文化', revenue: 120000 },
        { tenantId: 7, tenantName: '翠园社区', revenue: 98000 },
      ],
    });
  }, []);

  // 饼图 - 订单状态分布
  const pieOption = {
    tooltip: { trigger: 'item' },
    legend: { bottom: 0 },
    series: [{
      name: '订单状态',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      itemStyle: { borderRadius: 8, borderColor: '#fff', borderWidth: 2 },
      label: { show: true, formatter: '{b}: {c}' },
      data: [
        { value: 1200, name: '已核销', itemStyle: { color: '#52c41a' } },
        { value: 800, name: '已支付', itemStyle: { color: '#1677ff' } },
        { value: 400, name: '待支付', itemStyle: { color: '#faad14' } },
        { value: 200, name: '已退款', itemStyle: { color: '#ff4d4f' } },
        { value: 100, name: '已取消', itemStyle: { color: '#d9d9d9' } },
      ],
    }],
  };

  // 柱状图 - 机构排行
  const barOption = {
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: stats?.tenantRanking.map((t) => t.tenantName) || [],
      axisLabel: { rotate: 30 },
    },
    yAxis: { type: 'value', name: '元' },
    series: [{
      name: '交易额',
      type: 'bar',
      data: stats?.tenantRanking.map((t) => t.revenue / 100) || [],
      itemStyle: {
        color: (params: any) => {
          const colors = ['#1677ff', '#52c41a', '#faad14', '#ff4d4f', '#722ed1', '#13c2c2', '#eb2f96'];
          return colors[params.dataIndex % colors.length];
        },
        borderRadius: [4, 4, 0, 0],
      },
    }],
    grid: { left: 60, right: 20, top: 30, bottom: 60 },
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">数据统计</h2>
        <Space>
          <RangePicker />
          <Select defaultValue="all" style={{ width: 140 }}>
            <Select.Option value="all">全部机构</Select.Option>
            <Select.Option value="1">阳光社区</Select.Option>
            <Select.Option value="2">红旗街道</Select.Option>
          </Select>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="订单状态分布" bordered={false}>
            <ReactECharts option={pieOption} style={{ height: 350 }} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="机构交易排行" bordered={false}>
            <ReactECharts option={barOption} style={{ height: 350 }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} className="mt-4">
        <Col xs={24}>
          <Card title="近30天交易趋势" bordered={false}>
            <ReactECharts
              option={{
                tooltip: { trigger: 'axis' },
                xAxis: { type: 'category', data: stats?.revenueTrend.map((i) => i.date.slice(5)) || [] },
                yAxis: { type: 'value', name: '元' },
                series: [{
                  name: '交易额', type: 'line', smooth: true,
                  data: stats?.revenueTrend.map((i) => i.amount / 100) || [],
                  areaStyle: { color: 'rgba(22,119,255,0.08)' },
                  lineStyle: { color: '#1677ff', width: 2 },
                }],
                grid: { left: 60, right: 20, top: 30, bottom: 40 },
              }}
              style={{ height: 300 }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AnalyticsPage;

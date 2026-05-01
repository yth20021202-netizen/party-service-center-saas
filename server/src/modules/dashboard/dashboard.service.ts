import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../order/entities/order.entity';
import { Tenant } from '../tenant/entities/tenant.entity';
import { SysUser } from '../user/entities/user.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(Tenant) private tenantRepo: Repository<Tenant>,
    @InjectRepository(SysUser) private userRepo: Repository<SysUser>,
  ) {}

  async getStats(tenantId?: number) {
    const orderQb = this.orderRepo.createQueryBuilder('o');
    const tenantQb = this.tenantRepo.createQueryBuilder('t');
    const userQb = this.userRepo.createQueryBuilder('u');

    if (tenantId) {
      orderQb.where('o.tenantId = :tenantId', { tenantId });
    }

    const totalRevenue = await orderQb.select('SUM(o.payAmount)', 'sum').getRawOne().then((r) => parseInt(r?.sum || '0'));
    const totalOrders = await orderQb.getCount();
    const activeTenants = await tenantQb.where("t.status = 'active'").getCount();
    const totalUsers = await userQb.getCount();

    // 近30天趋势
    const revenueTrend = await this.orderRepo.query(
      `SELECT DATE(created_at) as date, SUM(pay_amount) as amount FROM biz_order WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) ${tenantId ? 'AND tenant_id = ' + tenantId : ''} GROUP BY DATE(created_at) ORDER BY date`,
    );

    // 机构排行
    const tenantRanking = await this.orderRepo.query(
      `SELECT o.tenant_id as tenantId, t.name as tenantName, SUM(o.pay_amount) as revenue FROM biz_order o LEFT JOIN sys_tenant t ON o.tenant_id = t.id GROUP BY o.tenant_id, t.name ORDER BY revenue DESC LIMIT 10`,
    );

    return { totalRevenue, totalOrders, activeTenants, totalUsers, revenueTrend, tenantRanking };
  }
}

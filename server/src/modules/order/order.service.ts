import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';

@Injectable()
export class OrderService {
  constructor(@InjectRepository(Order) private repo: Repository<Order>) {}

  async findAll(query: any) {
    const { pageNum = 1, pageSize = 10, orderNo, status, tenantId } = query;
    const qb = this.repo.createQueryBuilder('o');
    qb.leftJoinAndSelect('o.tenant', 'tenant');
    if (orderNo) qb.andWhere('o.orderNo LIKE :orderNo', { orderNo: `%${orderNo}%` });
    if (status) qb.andWhere('o.status = :status', { status });
    if (tenantId) qb.andWhere('o.tenantId = :tenantId', { tenantId });
    const [list, total] = await qb.orderBy('o.id', 'DESC').skip((pageNum - 1) * pageSize).take(pageSize).getManyAndCount();
    return { list: list.map((o) => ({ ...o, tenantName: o.tenant?.name || '' })), total, pageNum: +pageNum, pageSize: +pageSize };
  }

  findOne(id: number) { return this.repo.findOneBy({ id }); }

  async create(data: Partial<Order>) {
    data.orderNo = 'ORD' + Date.now() + Math.random().toString(36).slice(2, 6).toUpperCase();
    return this.repo.save(this.repo.create(data));
  }

  async refund(id: number) { await this.repo.update(id, { status: 'refunded' }); return { message: '退款成功' }; }
  async cancel(id: number) { await this.repo.update(id, { status: 'cancelled' }); return { message: '已取消' }; }
  async generateVerifyQr(id: number) { return { qrCode: `QR-${id}-${Date.now()}` }; }
}

import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Verification } from './entities/verification.entity';
import { Order } from '../order/entities/order.entity';

@Injectable()
export class VerificationService {
  constructor(
    @InjectRepository(Verification) private repo: Repository<Verification>,
    @InjectRepository(Order) private orderRepo: Repository<Order>,
  ) {}

  async findAll(query: any) {
    const { pageNum = 1, pageSize = 10, status } = query;
    const qb = this.repo.createQueryBuilder('v');
    if (status) qb.andWhere('v.status = :status', { status });
    const [list, total] = await qb.orderBy('v.id', 'DESC').skip((pageNum - 1) * pageSize).take(pageSize).getManyAndCount();
    return { list, total, pageNum: +pageNum, pageSize: +pageSize };
  }

  async verify(qrCode: string, verifiedBy: number, verifiedByName: string) {
    // 根据 qrCode 查找订单（格式：QR-{orderId}-{timestamp}）
    const parts = qrCode.split('-');
    if (parts.length < 2) throw new BadRequestException('无效的核销码');
    const orderId = parseInt(parts[1]);
    const order = await this.orderRepo.findOneBy({ id: orderId });
    if (!order) throw new BadRequestException('订单不存在');
    if (order.status !== 'paid') throw new BadRequestException('订单状态不可核销');

    // 更新订单状态
    await this.orderRepo.update(orderId, { status: 'verified', verifyTime: new Date() });

    // 创建核销记录
    const verification = this.repo.create({
      orderId,
      orderNo: order.orderNo,
      qrCode,
      verifiedBy,
      verifiedByName,
      verifiedAt: new Date(),
      status: 'verified',
    });
    return this.repo.save(verification);
  }
}

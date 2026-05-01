import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Venue, VenueTimeSlot } from './entities/venue.entity';

@Injectable()
export class VenueService {
  constructor(
    @InjectRepository(Venue) private repo: Repository<Venue>,
    @InjectRepository(VenueTimeSlot) private slotRepo: Repository<VenueTimeSlot>,
  ) {}

  async findAll(query: any) {
    const { pageNum = 1, pageSize = 10, name, status, tenantId } = query;
    const qb = this.repo.createQueryBuilder('v');
    qb.leftJoinAndSelect('v.tenant', 'tenant');
    if (name) qb.andWhere('v.name LIKE :name', { name: `%${name}%` });
    if (status) qb.andWhere('v.status = :status', { status });
    if (tenantId) qb.andWhere('v.tenantId = :tenantId', { tenantId });
    const [list, total] = await qb.orderBy('v.id', 'DESC').skip((pageNum - 1) * pageSize).take(pageSize).getManyAndCount();
    return { list: list.map((v) => ({ ...v, tenantName: v.tenant?.name || '' })), total, pageNum: +pageNum, pageSize: +pageSize };
  }

  findOne(id: number) { return this.repo.findOneBy({ id }); }
  create(data: Partial<Venue>) { return this.repo.save(this.repo.create(data)); }
  async update(id: number, data: Partial<Venue>) { await this.repo.update(id, data); return this.repo.findOneBy({ id }); }
  async remove(id: number) { await this.repo.delete(id); return { message: 'ok' }; }

  async getTimeSlots(venueId: number, date: string) {
    return this.slotRepo.find({ where: { venueId, date } });
  }

  async book(data: { venueId: number; date: string; startTime: string; endTime: string }) {
    // 防超卖：检查时段是否已被预约
    const existing = await this.slotRepo.findOne({
      where: { venueId: data.venueId, date: data.date, startTime: data.startTime, endTime: data.endTime, status: 'booked' },
    });
    if (existing) throw new BadRequestException('该时段已被预约');

    const slot = this.slotRepo.create({ ...data, status: 'booked' });
    return this.slotRepo.save(slot);
  }
}

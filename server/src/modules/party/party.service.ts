import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PartyActivity, TimeBankRecord } from './entities/party.entity';

@Injectable()
export class PartyService {
  constructor(
    @InjectRepository(PartyActivity) private activityRepo: Repository<PartyActivity>,
    @InjectRepository(TimeBankRecord) private recordRepo: Repository<TimeBankRecord>,
  ) {}

  async findAllActivities(query: any) {
    const { pageNum = 1, pageSize = 10, type, status, tenantId } = query;
    const qb = this.activityRepo.createQueryBuilder('a');
    if (type) qb.andWhere('a.type = :type', { type });
    if (status) qb.andWhere('a.status = :status', { status });
    if (tenantId) qb.andWhere('a.tenantId = :tenantId', { tenantId });
    const [list, total] = await qb.orderBy('a.id', 'DESC').skip((pageNum - 1) * pageSize).take(pageSize).getManyAndCount();
    return { list, total, pageNum: +pageNum, pageSize: +pageSize };
  }

  findOneActivity(id: number) { return this.activityRepo.findOneBy({ id }); }
  createActivity(data: Partial<PartyActivity>) { return this.activityRepo.save(this.activityRepo.create(data)); }
  async updateActivity(id: number, data: Partial<PartyActivity>) { await this.activityRepo.update(id, data); return this.activityRepo.findOneBy({ id }); }
  async removeActivity(id: number) { await this.activityRepo.delete(id); return { message: 'ok' }; }

  async checkIn(activityId: number, userId: number, userName: string) {
    const activity = await this.activityRepo.findOneBy({ id: activityId });
    if (!activity) throw new Error('活动不存在');
    await this.activityRepo.update(activityId, { currentParticipants: activity.currentParticipants + 1 });
    const record = this.recordRepo.create({
      userId, userName, activityId, activityTitle: activity.title,
      hours: 2, checkInTime: new Date(),
    });
    return this.recordRepo.save(record);
  }

  async getTimeBankRecords(query: any) {
    const { pageNum = 1, pageSize = 10, userId } = query;
    const qb = this.recordRepo.createQueryBuilder('r');
    if (userId) qb.andWhere('r.userId = :userId', { userId });
    const [list, total] = await qb.orderBy('r.id', 'DESC').skip((pageNum - 1) * pageSize).take(pageSize).getManyAndCount();
    return { list, total, pageNum: +pageNum, pageSize: +pageSize };
  }
}

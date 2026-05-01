import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from './entities/tenant.entity';

@Injectable()
export class TenantService {
  constructor(@InjectRepository(Tenant) private repo: Repository<Tenant>) {}

  async findAll(query: any) {
    const { pageNum = 1, pageSize = 10, name, status } = query;
    const qb = this.repo.createQueryBuilder('t');
    if (name) qb.andWhere('t.name LIKE :name', { name: `%${name}%` });
    if (status) qb.andWhere('t.status = :status', { status });
    const [list, total] = await qb
      .orderBy('t.id', 'DESC')
      .skip((pageNum - 1) * pageSize)
      .take(pageSize)
      .getManyAndCount();
    return { list, total, pageNum: +pageNum, pageSize: +pageSize };
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id });
  }

  create(data: Partial<Tenant>) {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  async update(id: number, data: Partial<Tenant>) {
    await this.repo.update(id, data);
    return this.repo.findOneBy({ id });
  }

  async updateStatus(id: number, status: string) {
    await this.repo.update(id, { status });
    return { message: 'ok' };
  }

  async remove(id: number) {
    await this.repo.delete(id);
    return { message: 'ok' };
  }
}

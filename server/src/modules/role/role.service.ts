import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SysRole } from './entities/role.entity';

@Injectable()
export class RoleService {
  constructor(@InjectRepository(SysRole) private repo: Repository<SysRole>) {}

  findAll(tenantId?: number) {
    const where: any = {};
    if (tenantId) where.tenantId = tenantId;
    return this.repo.find({ where, order: { id: 'ASC' } });
  }

  create(data: Partial<SysRole>) {
    return this.repo.save(this.repo.create(data));
  }

  async update(id: number, data: Partial<SysRole>) {
    await this.repo.update(id, data);
    return this.repo.findOneBy({ id });
  }

  async remove(id: number) {
    await this.repo.delete(id);
    return { message: 'ok' };
  }
}

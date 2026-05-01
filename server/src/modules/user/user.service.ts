import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { SysUser } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(@InjectRepository(SysUser) private repo: Repository<SysUser>) {}

  async findAll(query: any) {
    const { pageNum = 1, pageSize = 10, username, nickname, status, tenantId } = query;
    const qb = this.repo.createQueryBuilder('u');
    if (username) qb.andWhere('u.username LIKE :username', { username: `%${username}%` });
    if (nickname) qb.andWhere('u.nickname LIKE :nickname', { nickname: `%${nickname}%` });
    if (status) qb.andWhere('u.status = :status', { status });
    if (tenantId) qb.andWhere('u.tenantId = :tenantId', { tenantId });
    const [list, total] = await qb.orderBy('u.id', 'DESC').skip((pageNum - 1) * pageSize).take(pageSize).getManyAndCount();
    return { list: list.map(({ password, ...u }) => u), total, pageNum: +pageNum, pageSize: +pageSize };
  }

  async create(data: any) {
    data.password = await bcrypt.hash(data.password || '123456', 10);
    const entity = this.repo.create(data);
    const saved = await this.repo.save(entity);
    const { password, ...result } = saved;
    return result;
  }

  async update(id: number, data: any) {
    delete data.password;
    await this.repo.update(id, data);
    const { password, ...result } = await this.repo.findOneBy({ id });
    return result;
  }

  async resetPassword(id: number) {
    const hashed = await bcrypt.hash('123456', 10);
    await this.repo.update(id, { password: hashed });
    return { message: '密码已重置为 123456' };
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

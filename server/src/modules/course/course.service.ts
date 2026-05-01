import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './entities/course.entity';

@Injectable()
export class CourseService {
  constructor(@InjectRepository(Course) private repo: Repository<Course>) {}

  async findAll(query: any) {
    const { pageNum = 1, pageSize = 10, title, category, status, tenantId, isPublic } = query;
    const qb = this.repo.createQueryBuilder('c');
    qb.leftJoinAndSelect('c.tenant', 'tenant');
    if (title) qb.andWhere('c.title LIKE :title', { title: `%${title}%` });
    if (category) qb.andWhere('c.category = :category', { category });
    if (status) qb.andWhere('c.status = :status', { status });
    if (tenantId) qb.andWhere('c.tenantId = :tenantId', { tenantId });
    if (isPublic !== undefined) qb.andWhere('c.isPublic = :isPublic', { isPublic: isPublic === 'true' || isPublic === true });
    const [list, total] = await qb.orderBy('c.id', 'DESC').skip((pageNum - 1) * pageSize).take(pageSize).getManyAndCount();
    return { list: list.map((c) => ({ ...c, tenantName: c.tenant?.name || '' })), total, pageNum: +pageNum, pageSize: +pageSize };
  }

  findOne(id: number) { return this.repo.findOneBy({ id }); }

  create(data: Partial<Course>) { return this.repo.save(this.repo.create(data)); }

  async update(id: number, data: Partial<Course>) { await this.repo.update(id, data); return this.repo.findOneBy({ id }); }

  async publish(id: number) { await this.repo.update(id, { status: 'published', isPublic: true }); return { message: '已发布' }; }

  async distribute(courseId: number, tenantIds: number[]) {
    const course = await this.repo.findOneBy({ id: courseId });
    if (!course) throw new NotFoundException('课程不存在');
    const results = [];
    for (const tid of tenantIds) {
      const copy = this.repo.create({ ...course, id: undefined, tenantId: tid, status: 'draft', isPublic: false });
      results.push(await this.repo.save(copy));
    }
    return { message: `已下发到 ${tenantIds.length} 个机构`, data: results };
  }

  async online(id: number) { await this.repo.update(id, { status: 'published' }); return { message: '已上架' }; }

  async remove(id: number) { await this.repo.delete(id); return { message: 'ok' }; }
}

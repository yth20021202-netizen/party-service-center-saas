import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductService {
  constructor(@InjectRepository(Product) private repo: Repository<Product>) {}

  async findAll(query: any) {
    const { pageNum = 1, pageSize = 10, name, category, status, tenantId } = query;
    const qb = this.repo.createQueryBuilder('p');
    qb.leftJoinAndSelect('p.tenant', 'tenant');
    if (name) qb.andWhere('p.name LIKE :name', { name: `%${name}%` });
    if (category) qb.andWhere('p.category = :category', { category });
    if (status) qb.andWhere('p.status = :status', { status });
    if (tenantId) qb.andWhere('p.tenantId = :tenantId', { tenantId });
    const [list, total] = await qb.orderBy('p.id', 'DESC').skip((pageNum - 1) * pageSize).take(pageSize).getManyAndCount();
    return { list: list.map((p) => ({ ...p, tenantName: p.tenant?.name || '' })), total, pageNum: +pageNum, pageSize: +pageSize };
  }

  findOne(id: number) { return this.repo.findOneBy({ id }); }
  create(data: Partial<Product>) { return this.repo.save(this.repo.create(data)); }
  async update(id: number, data: Partial<Product>) { await this.repo.update(id, data); return this.repo.findOneBy({ id }); }
  async toggleStatus(id: number, status: string) { await this.repo.update(id, { status }); return { message: 'ok' }; }
  async remove(id: number) { await this.repo.delete(id); return { message: 'ok' }; }
}

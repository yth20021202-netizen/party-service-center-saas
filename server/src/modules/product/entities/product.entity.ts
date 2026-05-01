import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Tenant } from '../tenant/entities/tenant.entity';

@Entity('biz_product')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tenantId: number;

  @Column({ length: 200 })
  name: string;

  @Column({ length: 500, default: '' })
  cover: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ length: 50, default: '' })
  category: string;

  @Column({ type: 'int', default: 0 })
  price: number;

  @Column({ type: 'int', default: 0 })
  stock: number;

  @Column({ type: 'enum', enum: ['on', 'off'], default: 'on' })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Tenant, (t) => t.products)
  @JoinColumn({ name: 'tenantId' })
  tenant: Tenant;
}

import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Tenant } from '../tenant/entities/tenant.entity';

@Entity('biz_course')
export class Course {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tenantId: number;

  @Column({ length: 200 })
  title: string;

  @Column({ length: 500, default: '' })
  cover: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ length: 50, default: '' })
  category: string;

  @Column({ type: 'int', default: 0 })
  price: number;

  @Column({ type: 'enum', enum: ['draft', 'published', 'offline'], default: 'draft' })
  status: string;

  @Column({ default: false })
  isPublic: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Tenant, (t) => t.courses)
  @JoinColumn({ name: 'tenantId' })
  tenant: Tenant;
}

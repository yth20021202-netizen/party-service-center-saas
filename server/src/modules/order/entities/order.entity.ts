import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Tenant } from '../tenant/entities/tenant.entity';

@Entity('biz_order')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 30, unique: true })
  orderNo: string;

  @Column()
  tenantId: number;

  @Column()
  userId: number;

  @Column({ length: 50, default: '' })
  userName: string;

  @Column({ type: 'simple-json', default: '[]' })
  items: any[];

  @Column({ type: 'int', default: 0 })
  totalAmount: number;

  @Column({ type: 'int', default: 0 })
  payAmount: number;

  @Column({ type: 'enum', enum: ['pending', 'paid', 'verified', 'refunded', 'cancelled'], default: 'pending' })
  status: string;

  @Column({ type: 'datetime', nullable: true })
  payTime: Date;

  @Column({ type: 'datetime', nullable: true })
  verifyTime: Date;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Tenant, (t) => t.orders)
  @JoinColumn({ name: 'tenantId' })
  tenant: Tenant;
}

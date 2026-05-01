import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { SysUser } from '../user/entities/user.entity';
import { Course } from '../course/entities/course.entity';
import { Product } from '../product/entities/product.entity';
import { Order } from '../order/entities/order.entity';
import { Venue } from '../venue/entities/venue.entity';

@Entity('sys_tenant')
export class Tenant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 50, default: '' })
  contactName: string;

  @Column({ length: 20, default: '' })
  contactPhone: string;

  @Column({ length: 255, default: '' })
  address: string;

  @Column({ length: 50, default: '' })
  businessLicense: string;

  @Column({ type: 'enum', enum: ['active', 'disabled', 'pending'], default: 'pending' })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => SysUser, (u) => u.tenant)
  users: SysUser[];

  @OneToMany(() => Course, (c) => c.tenant)
  courses: Course[];

  @OneToMany(() => Product, (p) => p.tenant)
  products: Product[];

  @OneToMany(() => Order, (o) => o.tenant)
  orders: Order[];

  @OneToMany(() => Venue, (v) => v.tenant)
  venues: Venue[];
}

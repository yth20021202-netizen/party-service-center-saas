import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Tenant } from '../tenant/entities/tenant.entity';

@Entity('sys_user')
export class SysUser {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  username: string;

  @Column({ length: 255 })
  password: string;

  @Column({ length: 50, default: '' })
  nickname: string;

  @Column({ length: 255, default: '' })
  avatar: string;

  @Column({ length: 20, default: '' })
  phone: string;

  @Column({ length: 100, default: '' })
  email: string;

  @Column({ nullable: true })
  tenantId: number;

  @Column({ default: 0 })
  roleId: number;

  @Column({ length: 50, default: '' })
  roleName: string;

  @Column({ type: 'enum', enum: ['active', 'disabled'], default: 'active' })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Tenant, (t) => t.users, { nullable: true })
  @JoinColumn({ name: 'tenantId' })
  tenant: Tenant;
}

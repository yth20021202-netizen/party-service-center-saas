import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('sys_role')
export class SysRole {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  name: string;

  @Column({ length: 50, unique: true })
  code: string;

  @Column({ length: 255, default: '' })
  description: string;

  @Column({ nullable: true })
  tenantId: number;

  @Column({ type: 'simple-json', default: '[]' })
  permissions: string[];

  @CreateDateColumn()
  createdAt: Date;
}

import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('biz_verification')
export class Verification {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  orderId: number;

  @Column({ length: 30 })
  orderNo: string;

  @Column({ length: 100 })
  qrCode: string;

  @Column()
  verifiedBy: number;

  @Column({ length: 50, default: '' })
  verifiedByName: string;

  @Column({ type: 'datetime', nullable: true })
  verifiedAt: Date;

  @Column({ type: 'enum', enum: ['pending', 'verified', 'expired'], default: 'pending' })
  status: string;
}

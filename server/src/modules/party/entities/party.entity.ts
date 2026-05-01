import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('biz_party_activity')
export class PartyActivity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tenantId: number;

  @Column({ length: 200 })
  title: string;

  @Column({ type: 'enum', enum: ['meeting', 'lesson', 'volunteer', 'feedback'] })
  type: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ length: 200, default: '' })
  location: string;

  @Column({ type: 'datetime' })
  startTime: Date;

  @Column({ type: 'datetime' })
  endTime: Date;

  @Column({ type: 'int', default: 0 })
  maxParticipants: number;

  @Column({ type: 'int', default: 0 })
  currentParticipants: number;

  @Column({ type: 'enum', enum: ['upcoming', 'ongoing', 'completed', 'cancelled'], default: 'upcoming' })
  status: string;

  @CreateDateColumn()
  createdAt: Date;
}

@Entity('biz_time_bank_record')
export class TimeBankRecord {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column({ length: 50, default: '' })
  userName: string;

  @Column()
  activityId: number;

  @Column({ length: 200, default: '' })
  activityTitle: string;

  @Column({ type: 'float', default: 0 })
  hours: number;

  @Column({ type: 'datetime' })
  checkInTime: Date;
}

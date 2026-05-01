import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Tenant } from '../tenant/entities/tenant.entity';

@Entity('biz_venue')
export class Venue {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tenantId: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 255, default: '' })
  address: string;

  @Column({ type: 'int', default: 0 })
  capacity: number;

  @Column({ length: 500, default: '' })
  facilities: string;

  @Column({ length: 500, default: '' })
  cover: string;

  @Column({ type: 'enum', enum: ['available', 'maintenance'], default: 'available' })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Tenant, (t) => t.venues)
  @JoinColumn({ name: 'tenantId' })
  tenant: Tenant;

  @OneToMany(() => VenueTimeSlot, (s) => s.venue)
  timeSlots: VenueTimeSlot[];
}

@Entity('biz_venue_time_slot')
export class VenueTimeSlot {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  venueId: number;

  @Column({ type: 'date' })
  date: string;

  @Column({ length: 10 })
  startTime: string;

  @Column({ length: 10 })
  endTime: string;

  @Column({ type: 'enum', enum: ['available', 'booked', 'locked'], default: 'available' })
  status: string;

  @Column({ nullable: true })
  orderId: number;

  @ManyToOne(() => Venue, (v) => v.timeSlots)
  @JoinColumn({ name: 'venueId' })
  venue: Venue;
}

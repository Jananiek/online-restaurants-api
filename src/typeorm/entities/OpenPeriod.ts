import { Min, Max } from 'class-validator';
import { Entity, Column, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Restaurants } from './Restaurants';

@Entity()
export class OpenPeriods {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  @Min(0)
  @Max(6)
  dayOfTheWeek: number;

  @Column({ type: 'time' })
  openTime: string;

  @Column({ type: 'time' })
  closeTime: string;

  @Column()
  validFrom: Date;

  @Column({ nullable: true })
  validThru: Date;

  @ManyToOne(() => Restaurants, restaurant => restaurant.openPeriods)
  restaurant: Restaurants;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}

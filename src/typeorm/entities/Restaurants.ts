import {
  Entity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
  Unique,
  ManyToMany,
  JoinTable,
  OneToMany,
  Index,
} from 'typeorm';
import { Menus } from './Menus';
import { OpenPeriods } from './OpenPeriod';

@Entity()
@Unique('restaurant_uk', ['restaurantName'])
export class Restaurants {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  @Index()
  restaurantName: string;

  @Column({ type: 'decimal', precision: 6, scale: 2, default: 0 })
  cashBalance: number;

  @ManyToMany(() => Menus, menu => menu, {
    cascade: true,
  })
  @JoinTable()
  menus: Menus[];

  @OneToMany(() => OpenPeriods, openPeriod => openPeriod.restaurant, {
    cascade: true,
  })
  openPeriods: OpenPeriods[];

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}

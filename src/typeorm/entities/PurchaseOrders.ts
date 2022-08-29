import { Entity, Column, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn, ManyToOne, Unique } from 'typeorm';
import { Users } from './Users';
import { PurchaseOrderStatus } from '../../utils/constants/enums';
import { Menus } from './Menus';

@Entity()
export class PurchaseOrders {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  dishName: string;

  @Column()
  restaurantName: string;

  @Column({ type: 'decimal', precision: 6, scale: 2, default: 0 })
  transactionAmount: number;

  @Column()
  transactionDate: Date;

  //Using this column can be soft delete orders and show purchase history for specific user
  //values:pending,completed,deleted
  @Column({ default: PurchaseOrderStatus.PENDING })
  status: string;

  @ManyToOne(() => Menus, menu => menu.purchaseOrders)
  menu: Menus;

  @ManyToOne(() => Users, user => user.purchaseOrders)
  user: Users;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}
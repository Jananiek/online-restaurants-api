import { Entity, Column, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { PurchaseOrders } from './PurchaseOrders';

@Entity()
export class Users {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'decimal', precision: 6, scale: 2, default: 0 })
  cashBalance: number;

  @OneToMany(() => PurchaseOrders, purchaseOrder => purchaseOrder.user, {
    cascade: true,
  })
  purchaseOrders: PurchaseOrders[];

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}

import { Entity, Column, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn, Unique, Index, OneToMany } from 'typeorm';
import { PurchaseOrders } from './PurchaseOrders';

@Entity()
@Unique('menu_uk', ['id', 'dishName'])
export class Menus {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  @Index()
  dishName: string;

  @Column({ type: 'decimal', precision: 6, scale: 2, default: 0 })
  price: number;

  @OneToMany(() => PurchaseOrders, purchaseOrder => purchaseOrder.menu,{
    cascade: true,
  })
  purchaseOrders: PurchaseOrders[];

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}

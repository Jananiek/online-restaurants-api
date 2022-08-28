import { Entity, Column, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn, Unique, Index } from 'typeorm';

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

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}

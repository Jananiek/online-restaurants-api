import { EntityManager, getManager, getRepository, UpdateResult } from 'typeorm';
import { IListResult } from '../../../interfaces/IListResult';
import { PurchaseOrders } from '../../../typeorm/entities/PurchaseOrders';
import { Restaurants } from '../../../typeorm/entities/Restaurants';
import { Users } from '../../../typeorm/entities/Users';
import { PurchaseOrderFilterDto } from '../../purchaseOrder/dto/purchaseOrderFilterDto';
import { PurchaseOrderDto } from '../../users/dto/purchaseOrdersDto';

export class PurchaseOrderRepository {
  async getOne(id: number): Promise<PurchaseOrders> {
    return getRepository(PurchaseOrders).findOne({ where: { id }, relations: ['user'] });
  }
  async getAll(filterOptions: PurchaseOrderFilterDto): Promise<IListResult<PurchaseOrders>> {
    const { page, pageSize, ...rest } = filterOptions;

    const [list, total] = await getRepository(PurchaseOrders).findAndCount({
      where: { ...rest },
      order: { restaurantName: 'ASC' },
      relations: ['user'],
      take: pageSize,
      skip: (page - 1) * pageSize,
    });

    return {
      list,
      total,
      page,
      pageSize,
    };
  }

  async createOrder(purchase: PurchaseOrderDto): Promise<PurchaseOrders> {
    const orderRepository = getRepository(PurchaseOrders);
    const purchaseOrder = orderRepository.create(purchase);
    return orderRepository.save(purchaseOrder);
  }

  async updateOrder(purchase: PurchaseOrderDto, quantity: number): Promise<boolean> {
    const { id, restaurantName, user } = purchase;
    return await getManager().transaction(async (transactionalEntityManager: EntityManager) => {
      const { affected } = await transactionalEntityManager
        .createQueryBuilder()
        .update(PurchaseOrders)
        .set(purchase)
        .where('id = :id', { id })
        .execute();
      //Quantity will be considered from restaurant side
      await transactionalEntityManager.decrement(Users, { id: user.id }, 'cashBalance', quantity);
      await transactionalEntityManager.increment(Restaurants, { restaurantName }, 'cashBalance', quantity);
      return affected && affected > 0;
    });
  }
}

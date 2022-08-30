import { PurchaseOrderRepository } from '../repositories';
import { removeNullOrUndefinedValues } from '../../../utils/helpers';
import { IPagination } from '../../../interfaces/IPagination';
import { IResponseListResult } from '../../../interfaces/IResponseListResult';
import { CreateOrderDto } from '../../purchaseOrder/dto/createOrderDto';
import { PurchaseOrderDto } from '../../users/dto/purchaseOrdersDto';
import { PurchaseOrderStatus } from '../../../utils/constants/enums';
import { CustomError } from '../../../utils/errorHandle/customErrors';
import { PurchaseOrders } from '../../../typeorm/entities/PurchaseOrders';
import { PurchaseOrderFilterDto } from '../../purchaseOrder/dto/purchaseOrderFilterDto';
import { UserService } from '../../users/services';
import { RestaurantService } from '../../restaurants/services';

export class PurchaseOrderService {
  protected purchaseRepo: PurchaseOrderRepository;
  protected userService: UserService;
  protected restaurantService: RestaurantService;
  constructor() {
    this.purchaseRepo = new PurchaseOrderRepository();
    this.userService = new UserService();
    this.restaurantService = new RestaurantService();
  }
  public getPurchaseOrderFilterOptions(data: PurchaseOrderFilterDto): PurchaseOrderFilterDto {
    const filterOptions: PurchaseOrderFilterDto = {
      page: data.page ? Number(data.page) : 1,
      pageSize: data.pageSize ? Number(data.pageSize) : 10,
      dishName: data.dishName ? String(data.dishName).trim() : undefined,
      restaurantName: data.restaurantName ? String(data.restaurantName).trim() : undefined,
    };
    return filterOptions;
  }
  public async getOne(id: number): Promise<PurchaseOrders> {
    const purchaseOrder = await this.purchaseRepo.getOne(id);
    if (!purchaseOrder) {
      return null;
    }
    return purchaseOrder;
  }

  public async getAll(query: PurchaseOrderFilterDto): Promise<IResponseListResult<PurchaseOrders>> {
    try {
      const filterOptions = this.getPurchaseOrderFilterOptions(query);
      const filteredOptions = removeNullOrUndefinedValues(filterOptions);
      const { page, pageSize, list, total } = await this.purchaseRepo.getAll(filteredOptions);
      const paginationInfo: IPagination = {
        pages: Math.ceil(total / pageSize),
        pageSize,
        items: total,
        currentPage: page,
      };
      return {
        items: list,
        pagination: paginationInfo,
      };
    } catch (e) {
      throw new Error(e.message);
    }
  }

  public async createPurchaseOrder(inputPurchase: CreateOrderDto): Promise<PurchaseOrders> {
    const user = await this.userService.getOne(inputPurchase.userId);
    if (!user) {
      throw new CustomError('Invalid User');
    }
    const restaurant = await this.restaurantService.getOneByName(inputPurchase.restaurantName);
    if (!restaurant) {
      throw new CustomError('Invalid Restaurant');
    }
    const menu = restaurant.menus.find(menu => menu.dishName === inputPurchase.dishName);
    if (!menu) {
      throw new CustomError('Invalid Menu');
    }
    const purchase: PurchaseOrderDto = {
      transactionDate: new Date(),
      status: PurchaseOrderStatus.PENDING,
      menu,
      user,
      ...inputPurchase,
    };
    return await this.purchaseRepo.createOrder(purchase);
  }

  public async updatePurchaseOrder(inputPurchase: PurchaseOrderDto): Promise<boolean> {
    //Quantity will be considered from restaurant side
    let quantity = 0;
    const existingOrder = await this.purchaseRepo.getOne(inputPurchase.id);
    if (!existingOrder) {
      throw new CustomError('Order does not exists');
    }
    if (existingOrder.status !== PurchaseOrderStatus.PENDING) {
      throw new CustomError('Can not update. Purchase order has to be in pending status');
    }
    const currentStatus = inputPurchase.status ? inputPurchase.status : existingOrder.status;
    const purchase: PurchaseOrderDto = {
      ...existingOrder,
      status: inputPurchase.status ? inputPurchase.status : existingOrder.status,
      transactionAmount:
        currentStatus === PurchaseOrderStatus.PENDING && inputPurchase.transactionAmount
          ? inputPurchase.transactionAmount
          : existingOrder.transactionAmount,
      transactionDate:
        currentStatus === PurchaseOrderStatus.PENDING && inputPurchase.transactionDate
          ? inputPurchase.transactionDate
          : existingOrder.transactionDate,
    };
    if (inputPurchase?.status === PurchaseOrderStatus.DELETED) {
      return await this.purchaseRepo.updateOrder(purchase, quantity);
    }
    if (inputPurchase?.status === PurchaseOrderStatus.COMPLETED) {
      quantity = 1 * purchase.transactionAmount;
      return await this.purchaseRepo.updateOrder(purchase, quantity);
    }
    return await this.purchaseRepo.updateOrder(purchase, quantity);
  }
}

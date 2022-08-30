import { Router, Request, Response } from 'express';
import { plainToInstance } from 'class-transformer';
import { Validator } from 'class-validator';
import { PurchaseOrderService } from '../../modules/purchaseOrder/services';
import { ErrorResponse, ErrorResponseHandler, SuccessResponse } from '../../utils/responseHandler';
import logger, { modules } from '../../loaders/logger/index';
import { CreateOrderDto } from '../../modules/purchaseOrder/dto/createOrderDto';
import { PurchaseOrderDto } from '../../modules/users/dto/purchaseOrdersDto';
import { PurchaseOrderFilterDto } from '../../modules/purchaseOrder/dto/purchaseOrderFilterDto';
const purchaseOrderService = new PurchaseOrderService();
const route = Router();
const validator = new Validator();

export default (app: Router): void => {
  app.use('/purchase-order', route);

  route.post('/', async (req: Request, res: Response) => {
    const purchaseOrder: CreateOrderDto = plainToInstance(CreateOrderDto, req.body, {
      excludeExtraneousValues: true,
    });
    if (validator.isEmpty(purchaseOrder.userId)) {
      return ErrorResponse(res, { message: 'Missing User ID' });
    }
    try {
      const result = await purchaseOrderService.createPurchaseOrder(purchaseOrder);
      return SuccessResponse(res, result, null, 201);
    } catch (e) {
      logger.error('Create Purchase order', {
        module: modules.purchaseOrder,
        service: 'purchase-order',
        data: e.message,
      });
      return ErrorResponseHandler(res, { message: e.message, name: e.name });
    }
  });

  route.put('/', async (req: Request, res: Response) => {
    const purchaseInputObject: PurchaseOrderDto = plainToInstance(PurchaseOrderDto, req.body, {
      excludeExtraneousValues: true,
    });
     if (validator.isEmpty(purchaseInputObject.id)) {
       return ErrorResponse(res, { message: 'Missing Purchase Order Id' });
     }
    try {
      const result = await purchaseOrderService.updatePurchaseOrder(purchaseInputObject);
      return SuccessResponse(res, result, null, 200);
    } catch (e) {
      logger.error('Update Purchase Order', {
        module: modules.purchaseOrder,
        service: 'purchase-order',
        data: e.message,
      });
      return ErrorResponseHandler(res, { message: e.message, name: e.name });
    }
  });
  route.get('single/:id', async (req: Request, res: Response) => {
    const id = req.params.id ? Number(req.params.id) : undefined;
    if (validator.isEmpty(id)) {
      return ErrorResponse(res, { message: 'Missing Purchase Order ID' });
    }
    try {
      const result = await purchaseOrderService.getOne(id);
      return SuccessResponse(res, result, null, 200);
    } catch (e) {
      logger.error('Get Purchase Order', {
        module: modules.purchaseOrder,
        service: 'purchase-order',
        data: e.message,
      });
      return ErrorResponseHandler(res, { message: e.message, name: e.name });
    }
  });
  route.get('/', async (req: Request, res: Response) => {
    const searchFilterObject: PurchaseOrderFilterDto = plainToInstance(PurchaseOrderFilterDto, req.query, {
      excludeExtraneousValues: true,
    });
    try {
      const result = await purchaseOrderService.getAll(searchFilterObject);
      return SuccessResponse(res, result, null, 200);
    } catch (e) {
      logger.error('Get Purchase Orders', {
        module: modules.purchaseOrder,
        service: 'purchase-order',
        data: e.message,
      });
      return ErrorResponseHandler(res, { message: e.message, name: e.name });
    }
  });
};

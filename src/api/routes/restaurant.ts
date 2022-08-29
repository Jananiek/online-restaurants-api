import { Router, Request, Response } from 'express';
import { plainToInstance } from 'class-transformer';
import { Validator } from 'class-validator';
import { RestaurantService } from '../../modules/restaurants/services';
import { OpenRestaurantFilterDto } from '../../modules/restaurants/dto/openRestaurantFilterDto';
import { ErrorResponse, ErrorResponseHandler, SuccessResponse } from '../../utils/responseHandler';
import logger, { modules } from '../../loaders/logger/index';
import { SearchRestaurantFilterDto } from '../../modules/restaurants/dto/searchRestaurantFilterDto';
import { AdvSearchRestaurantFilterDto } from '../../modules/restaurants/dto/advSearchRestaurantFilterDto';
const restaurantService = new RestaurantService();
const route = Router();
const validator = new Validator();

export default (app: Router): void => {
  app.use('/restaurant', route);

  route.get('/', async (req: Request, res: Response) => {
    const restaurantFilterObject: OpenRestaurantFilterDto = plainToInstance(OpenRestaurantFilterDto, req.query, {
      excludeExtraneousValues: true,
    });
    if (validator.isEmpty(restaurantFilterObject.seekDate) || validator.isEmpty(restaurantFilterObject.seekTime)) {
      return ErrorResponse(res, { message: 'Missing Date or Time' });
    }
    try {
      const result = await restaurantService.getAll(restaurantFilterObject);
      return SuccessResponse(res, result, null, 200);
    } catch (e) {
      logger.error('Get open Restaurants', {
        module: modules.restaurants,
        service: 'restaurants',
        data: e.message,
      });
      return ErrorResponseHandler(res, { message: e.message, name: e.name });
    }
  });

  route.get('/search', async (req: Request, res: Response) => {
    const searchFilterObject: SearchRestaurantFilterDto = plainToInstance(SearchRestaurantFilterDto, req.query, {
      excludeExtraneousValues: true,
    });
    try {
      const result = await restaurantService.search(searchFilterObject);
      return SuccessResponse(res, result, null, 200);
    } catch (e) {
      logger.error('Search Restaurants and dishes', {
        module: modules.restaurants,
        service: 'restaurants',
        data: e.message,
      });
      return ErrorResponseHandler(res, { message: e.message, name: e.name });
    }
  });
  route.get('/advance-search', async (req: Request, res: Response) => {
    const searchFilterObject: AdvSearchRestaurantFilterDto = plainToInstance(AdvSearchRestaurantFilterDto, req.query, {
      excludeExtraneousValues: true,
    });
    
    if (validator.isEmpty(searchFilterObject.isMoreThan) || validator.isEmpty(searchFilterObject.numberOfDishes)) {
      return ErrorResponse(res, { message: 'Bad Request, Invalid Query Params. Please refer documentation.' });
    }
    try {
      const result = await restaurantService.advanceSearch(searchFilterObject);
      return SuccessResponse(res, result, null, 200);
    } catch (e) {
      logger.error('Advance Search dishes', {
        module: modules.restaurants,
        service: 'restaurants',
        data: e.message,
      });
      return ErrorResponseHandler(res, { message: e.message, name: e.name });
    }
  });
};

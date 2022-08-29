import moment from 'moment';
import { getRepository } from 'typeorm';
import { IListResult } from '../../../interfaces/IListResult';
import { OpenPeriods } from '../../../typeorm/entities/OpenPeriod';
import { Restaurants } from '../../../typeorm/entities/Restaurants';
import { AdvSearchRestaurantFilterDto } from '../dto/advSearchRestaurantFilterDto';
import { OpenRestaurantFilterDto } from '../dto/openRestaurantFilterDto';

export class RestaurantRepository {
  async getOne(restaurantName: string): Promise<Restaurants> {
    return getRepository(Restaurants).findOne({ where: { restaurantName },relations:['menus'] });
  }
  async getOpenRestaurants(filterOptions: OpenRestaurantFilterDto): Promise<IListResult<Restaurants>> {
    const { page, pageSize, seekTime, seekDate } = filterOptions;
    const formattedDate = new Date(moment(seekDate, 'YYYY/MM/DD').format());

    const [list, total] = await getRepository(Restaurants)
      .createQueryBuilder('r')
      .innerJoinAndMapMany('r.openPeriods', OpenPeriods, 'o', 'r.id = o.restaurantId')
      .where('o.openTime <= :seekTime AND o.closeTime >= :seekTime AND o.validFrom <= :formattedDate', {
        seekTime,
        formattedDate,
      })
      .andWhere('o.validThru >= :formattedDate OR (o.validThru is null)', {
        formattedDate,
      })
      .skip((page - 1) * pageSize)
      .take(pageSize)
      .orderBy('r.restaurantName', 'DESC')
      .getManyAndCount();

    return {
      list,
      total,
      page,
      pageSize,
    };
  }

  async searchRestaurantsOrDishes(searchTerm: string): Promise<Restaurants[]> {
    return await getRepository(Restaurants)
      .createQueryBuilder('r')
      .leftJoinAndSelect('r.menus', 'menu')
      .where(searchTerm ? 'r.restaurantName ILIKE :searchString OR menu.dishName ILIKE :searchString' : '1=1', {
        searchString: '%' + searchTerm + '%',
      })
      .orderBy('r.restaurantName', 'ASC')
      .addOrderBy('menu.dishName', 'ASC')
      .getMany();
  }

  async advanceSearchRestaurantsAndDishes(filterOptions: AdvSearchRestaurantFilterDto): Promise<Restaurants[]> {
    const { minPrice = 0, maxPrice = 0 } = filterOptions;
    return await getRepository(Restaurants)
      .createQueryBuilder('r')
      .leftJoinAndSelect('r.menus', 'm')
      .where('m.price > :minPrice AND m.price < :maxPrice', {
        minPrice,
        maxPrice,
      })
      .orderBy('r.restaurantName', 'ASC')
      .getMany();
  }
}

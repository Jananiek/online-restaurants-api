import { plainToInstance } from 'class-transformer';
import { MenuDto } from '../modules/restaurants/dto/menuDto';
import { OpeningPeriodDto } from '../modules/restaurants/dto/openPeriodDto';
import { RestaurantDto } from '../modules/restaurants/dto/restaurantDto';
import { PurchaseOrderDto } from '../modules/users/dto/purchaseOrdersDto';
import { UserDto } from '../modules/users/dto/userDto';
import { formatOpeningHours, formatTime } from './helpers';

export const validateBeforeSeedRestaurantData = async (restaurants: Record<string, any>): Promise<RestaurantDto[]> => {
  const restaurantList: RestaurantDto[] = restaurants.map(restaurant => {
    const restaurantObject: RestaurantDto = plainToInstance(RestaurantDto, restaurant, {
      excludeExtraneousValues: true,
    });
    const menus: MenuDto[] = restaurant.menu;
    const openingPeriods: OpeningPeriodDto[] = formatOpeningHours(restaurant.openingHours);

    const menuList: MenuDto[] = plainToInstance(MenuDto, menus, {
      excludeExtraneousValues: true,
    });
    const openHours = openingPeriods.map((period, index) => {
      const updatedOpenHourObject = {
        dayOfTheWeek: index,
        openTime: formatTime(period[0]),
        closeTime: formatTime(period[1]),
        validFrom: new Date(),
        validThru: null,
      };
      return plainToInstance(OpeningPeriodDto, updatedOpenHourObject, {
        excludeExtraneousValues: true,
      });
    });
    restaurantObject.menus = menuList;
    restaurantObject.openingPeriod = openHours;
    return restaurantObject;
  });
  return restaurantList;
};

export const validateBeforeSeedUserData = async (users: Record<string, any>[]): Promise<UserDto[]> => {
  const userList: UserDto[] = users.map(user => {
    const userObject: UserDto = plainToInstance(UserDto, user, {
      excludeExtraneousValues: true,
    });

    const purchaseOrders: PurchaseOrderDto[] = user.purchaseHistory;
    const purchaseHistory: PurchaseOrderDto[] = plainToInstance(PurchaseOrderDto, purchaseOrders, {
      excludeExtraneousValues: true,
    });
    userObject.purchaseOrders = purchaseHistory;
    return userObject;
  });
  return userList;
};

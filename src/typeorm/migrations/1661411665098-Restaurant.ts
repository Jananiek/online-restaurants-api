import { MigrationInterface, QueryRunner } from 'typeorm';
import { restaurantSeed } from '../seeds/restaurant.seeds';

import { validateBeforeSeedRestaurantData } from '../../utils/validations';
import { OpenPeriods } from '../entities/OpenPeriod';
import { Restaurants } from '../entities/Restaurants';
export class Restaurant1661411665098 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const restaurantList = await validateBeforeSeedRestaurantData(restaurantSeed);
      restaurantList.map(async restaurant => {
        const restaurantObject = queryRunner.manager.create(Restaurants, restaurant);
        const insertedRestaurant = await queryRunner.manager.save(restaurantObject);
        restaurant.openingPeriod.map(async period => (period.restaurant = insertedRestaurant));
        const openPeriodList = queryRunner.manager.create(OpenPeriods, restaurant.openingPeriod);
        await queryRunner.manager.save(openPeriodList);
      });

      await queryRunner.commitTransaction();
    } catch (err) {
      console.log('err', err);
      // since we have errors let's rollback changes we made
      await queryRunner.rollbackTransaction();
    } finally {
      // you need to release query runner which is manually created:
      //  await queryRunner.release();
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "restaurant", "menu","open_period"`, undefined);
  }
}

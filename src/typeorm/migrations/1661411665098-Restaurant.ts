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
      const  restaurantList  = await validateBeforeSeedRestaurantData(restaurantSeed);
      restaurantList.map(async restaurant => {
        const openPeriods = queryRunner.manager.create(OpenPeriods, restaurant.openingPeriod);
        const insertedOpenPeriods = await queryRunner.manager.save(openPeriods);
        restaurant.openHours = insertedOpenPeriods;
        const RestaurantObject = queryRunner.manager.create(Restaurants, restaurant);
        await queryRunner.manager.save(RestaurantObject);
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

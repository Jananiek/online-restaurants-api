import { MigrationInterface, QueryRunner } from 'typeorm';
import { validateBeforeSeedUserData } from '../../utils/validations';
import { PurchaseOrders } from '../entities/PurchaseOrders';
import { Users } from '../entities/Users';
import { userSeed } from '../seeds/user.seeds';

export class User1661541064943 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const userList = await validateBeforeSeedUserData(userSeed);
      userList.map(async user => {
        const userObject = queryRunner.manager.create(Users, user);
        const insertedUser = await queryRunner.manager.save(userObject);
        user.purchaseOrders.map(purchaseOrder => (purchaseOrder.user = insertedUser));
        const purchaseOrders = queryRunner.manager.create(PurchaseOrders, user.purchaseOrders);
       await queryRunner.manager.save(purchaseOrders);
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
    await queryRunner.query(`DROP TABLE "purchase_order", "user"`, undefined);
  }
}

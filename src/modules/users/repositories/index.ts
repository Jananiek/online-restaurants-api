import {getRepository } from 'typeorm';
import { Users } from '../../../typeorm/entities/Users';

export class UserRepository {
  async getOne(id: number): Promise<Users> {
    return getRepository(Users).findOne({ where: { id } });
  }
}

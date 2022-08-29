import { UserRepository } from '../repositories';
import { Users } from '../../../typeorm/entities/Users';

export class UserService {
  protected userRepo: UserRepository;
  constructor() {
    this.userRepo = new UserRepository();
  }
  public async getOne(id: number): Promise<Users> {
    const user = await this.userRepo.getOne(id);
    if (!user) return null;
    return user;
  }
}

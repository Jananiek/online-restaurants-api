import { RestaurantRepository } from '../repositories';
import { removeNullOrUndefinedValues } from '../../../utils/helpers';
import { IPagination } from '../../../interfaces/IPagination';
import { IResponseListResult } from '../../../interfaces/IResponseListResult';
import { OpenRestaurantFilterDto } from '../dto/openRestaurantFilterDto';
import { Restaurants } from '../../../typeorm/entities/Restaurants';
import { SearchRestaurantFilterDto } from '../dto/searchRestaurantFilterDto';

export class RestaurantService {
  protected resRepo: RestaurantRepository;
  constructor() {
    this.resRepo = new RestaurantRepository();
  }
  public getRestaurantFilterOptions(data: OpenRestaurantFilterDto): OpenRestaurantFilterDto {
    const filterOptions: OpenRestaurantFilterDto = {
      page: data.page ? Number(data.page) : 1,
      pageSize: data.pageSize ? Number(data.pageSize) : 10,
      seekTime: data.seekTime ? String(data.seekTime).trim() : undefined,
      seekDate: data.seekDate ? String(data.seekDate).trim() : undefined,
    };
    return filterOptions;
  }

  public getSearchFilterOptions(data: SearchRestaurantFilterDto): SearchRestaurantFilterDto {
    const filterOptions: SearchRestaurantFilterDto = {
      page: data.page ? Number(data.page) : 1,
      pageSize: data.pageSize ? Number(data.pageSize) : 10,
      searchTerm: data.searchTerm ? String(data.searchTerm).trim() : undefined,
    };
    return filterOptions;
  }
  public async getAll(query: OpenRestaurantFilterDto): Promise<IResponseListResult<Restaurants>> {
    try {
      const filterOptions = this.getRestaurantFilterOptions(query);
      const filteredOptions = removeNullOrUndefinedValues(filterOptions);
      const { page, pageSize, list, total } = await this.resRepo.getOpenRestaurants(filteredOptions);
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

  public async search(query: SearchRestaurantFilterDto): Promise<IResponseListResult<Restaurants>> {
    try {
      const filterOptions = this.getSearchFilterOptions(query);
      const allList = await this.resRepo.searchRestaurantsOrDishes(filterOptions.searchTerm);
      const offSet = (filterOptions.page - 1) * filterOptions.pageSize;
      const paginationInfo: IPagination = {
        pages: Math.ceil(allList.length / filterOptions.pageSize),
        pageSize: filterOptions.pageSize,
        items: allList.length,
        currentPage: filterOptions.page,
      };
      return {
        items: allList.slice(offSet).slice(0, filterOptions.pageSize),
        pagination: paginationInfo,
      };
    } catch (e) {
      throw new Error(e.message);
    }
  }
}

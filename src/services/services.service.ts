import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';
import { User } from '../users/user.entity';

@Injectable()
export class ServiceService {
  constructor(
    @InjectRepository(Service) private serviceRepository: Repository<Service>,
  ) {}

  async create(serviceData: Partial<Service>, user: User) {
    const newService = this.serviceRepository.create({
      ...serviceData,
      provider: user,
    });
    return await this.serviceRepository.save(newService);
  }

  async findAll() {
    return await this.serviceRepository.find({
      relations: {
        provider: true,
      },
    });
  }
}

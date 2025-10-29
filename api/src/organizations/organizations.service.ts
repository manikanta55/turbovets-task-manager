import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Organization } from '../organizations.entity';

@Injectable()
export class OrganizationsService {
  constructor(
    @InjectRepository(Organization)
    private orgRepo: Repository<Organization>,
  ) {}

  findAll() {
    return this.orgRepo.find({ relations: ['users'] });
  }

  create(name: string) {
    const org = this.orgRepo.create({ name });
    return this.orgRepo.save(org);
  }
}

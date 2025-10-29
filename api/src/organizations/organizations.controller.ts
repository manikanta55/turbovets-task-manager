import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { OrganizationsService } from './organizations.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guards';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../user.entity';

@Controller('orgs')
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrganizationsController {
  constructor(private readonly orgsService: OrganizationsService) {}

  @Get()
  @Roles(Role.ORG_ADMIN)
  getAll() {
    return this.orgsService.findAll();
  }

  @Post()
  @Roles(Role.ORG_ADMIN)
  create(@Body('name') name: string) {
    return this.orgsService.create(name);
  }
}
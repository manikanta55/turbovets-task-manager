import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guards';
import { Role } from '../user.entity';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles(Role.ORG_ADMIN)
  getAllUsers() {
    return this.usersService.findAll();
  }

  @Post()
  createUser(@Body() body: { email: string; name: string }) {
    return this.usersService.create(body);
  }
}
import { Body, Controller, Get, Post, Patch, Delete, Param, UseGuards, Req } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Role, User } from '../user.entity';
import { TaskStatus } from '../task.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guards';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('tasks')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  async getAll(@Req() req: any) {
    const user = req.user as User;
    return this.tasksService.findAllForUser(user);
  }

  @Post()
  async create(@Req() req: any, @Body() body: { title: string; description?: string }) {
    const user = req.user as User;
    return this.tasksService.createTask(user, body.title, body.description);
  }

  @Patch(':id')
  async updateStatus(@Req() req: any, @Param('id') id: number, @Body() body: { status: TaskStatus }) {
    const user = req.user as User;
    return this.tasksService.updateStatus(user, id, body.status);
  }

  @Delete(':id')
  async delete(@Req() req: any, @Param('id') id: number) {
    const user = req.user as User;
    return this.tasksService.deleteTask(user, id);
  }
}

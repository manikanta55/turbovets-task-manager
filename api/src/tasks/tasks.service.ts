import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus } from '../task.entity';
import { User, Role } from '../user.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,
  ) {}

  async findAllForUser(user: User) {
    if (user.role === Role.ORG_ADMIN) {
      return this.taskRepo.find({
        where: { organization: { id: user.organization.id } },
        order: { createdAt: 'DESC' },
      });
    }
    return this.taskRepo.find({
      where: { createdBy: { id: user.id } },
      order: { createdAt: 'DESC' },
    });
  }

  async createTask(user: User, title: string, description?: string) {
    const task = this.taskRepo.create({
      title,
      description,
      createdBy: user,
      organization: user.organization,
      status: TaskStatus.TODO,
    });
    return this.taskRepo.save(task);
  }

  async updateStatus(user: User, id: number, status: TaskStatus) {
    const task = await this.taskRepo.findOne({ where: { id } });
    if (!task) throw new NotFoundException('Task not found');

    if (user.role !== Role.ORG_ADMIN && task.createdBy.id !== user.id)
      throw new ForbiddenException('You can only update your own tasks');

    task.status = status;
    return this.taskRepo.save(task);
  }

  async deleteTask(user: User, id: number) {
    const task = await this.taskRepo.findOne({ where: { id } });
    if (!task) throw new NotFoundException('Task not found');

    if (user.role !== Role.ORG_ADMIN && task.createdBy.id !== user.id)
      throw new ForbiddenException('You can only delete your own tasks');

    await this.taskRepo.remove(task);
    return { message: 'Task deleted successfully' };
  }
}

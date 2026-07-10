import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateTaskDto, TaskStatus } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(projectId: number, createTaskDto: CreateTaskDto) {
    // Ensure project exists
    const project = await this.prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      throw new NotFoundException(`Project with ID ${projectId} not found`);
    }

    return this.prisma.task.create({
      data: {
        ...createTaskDto,
        projectId,
      },
    });
  }

  async findAll(projectId: number, filterDto: GetTasksFilterDto) {
    // Ensure project exists
    const project = await this.prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      throw new NotFoundException(`Project with ID ${projectId} not found`);
    }

    const { status, priority, assignee, search, sort, order, page, limit } = filterDto;

    const where: Prisma.TaskWhereInput = {
      projectId,
    };

    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (assignee) where.assignee = assignee;
    
    if (search) {
      where.title = {
        contains: search,
      }; // Note: SQLite contains is case-insensitive by default in Prisma. For Postgres we'd use mode: 'insensitive'.
    }

    const orderBy: Prisma.TaskOrderByWithRelationInput = {};
    if (sort) {
      orderBy[sort] = order || 'asc';
    }

    const skip = (page! - 1) * limit!;
    
    const [data, total] = await Promise.all([
      this.prisma.task.findMany({
        where,
        orderBy,
        skip,
        take: limit,
      }),
      this.prisma.task.count({ where }),
    ]);

    const lastPage = Math.ceil(total / limit!);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        lastPage,
      },
    };
  }

  async findOne(id: number) {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto) {
    // Ensure task exists
    await this.findOne(id);
    return this.prisma.task.update({
      where: { id },
      data: updateTaskDto,
    });
  }

  async remove(id: number) {
    // Ensure task exists
    await this.findOne(id);
    return this.prisma.task.delete({
      where: { id },
    });
  }

  async updateStatus(id: number, updateTaskStatusDto: UpdateTaskStatusDto) {
    const task = await this.findOne(id);
    const oldStatus = task.status as TaskStatus;
    const newStatus = updateTaskStatusDto.status;

    // Validate transition: todo -> done is NOT allowed
    if (oldStatus === TaskStatus.TODO && newStatus === TaskStatus.DONE) {
      throw new ConflictException('Cannot transition directly from todo to done. Must go through in_progress.');
    }

    return this.prisma.task.update({
      where: { id },
      data: { status: newStatus },
    });
  }
}

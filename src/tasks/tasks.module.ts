import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { ProjectTasksController } from './project-tasks.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [TasksController, ProjectTasksController],
  providers: [TasksService, PrismaService],
  exports: [TasksService],
})
export class TasksModule {}

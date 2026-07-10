import { Controller, Get, Post, Body, Param, ParseIntPipe, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('project tasks')
@Controller('projects/:projectId/tasks')
export class ProjectTasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ summary: 'Create task under a project' })
  @ApiResponse({ status: 201, description: 'Task created successfully.' })
  @ApiResponse({ status: 404, description: 'Project not found.' })
  create(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Body() createTaskDto: CreateTaskDto,
  ) {
    return this.tasksService.create(projectId, createTaskDto);
  }

  @Get()
  @ApiOperation({ summary: 'List tasks under a project' })
  findAll(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Query() filterDto: GetTasksFilterDto,
  ) {
    return this.tasksService.findAll(projectId, filterDto);
  }
}

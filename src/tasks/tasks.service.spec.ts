import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { PrismaService } from '../prisma.service';
import { ConflictException } from '@nestjs/common';
import { TaskStatus } from './dto/create-task.dto';

describe('TasksService - Status Transitions', () => {
  let service: TasksService;
  let prismaService: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        {
          provide: PrismaService,
          useValue: {
            task: {
              findUnique: jest.fn(),
              update: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('updateStatus', () => {
    it('should allow transition from todo to in_progress', async () => {
      const taskId = 1;
      const mockTask = { id: taskId, status: TaskStatus.TODO };
      jest.spyOn(service, 'findOne').mockResolvedValue(mockTask as any);
      const updateSpy = jest.spyOn(prismaService.task, 'update').mockResolvedValue({ ...mockTask, status: TaskStatus.IN_PROGRESS } as any);

      await service.updateStatus(taskId, { status: TaskStatus.IN_PROGRESS });
      
      expect(updateSpy).toHaveBeenCalledWith({
        where: { id: taskId },
        data: { status: TaskStatus.IN_PROGRESS },
      });
    });

    it('should allow backwards transition from in_progress to todo', async () => {
      const taskId = 1;
      const mockTask = { id: taskId, status: TaskStatus.IN_PROGRESS };
      jest.spyOn(service, 'findOne').mockResolvedValue(mockTask as any);
      const updateSpy = jest.spyOn(prismaService.task, 'update').mockResolvedValue({ ...mockTask, status: TaskStatus.TODO } as any);

      await service.updateStatus(taskId, { status: TaskStatus.TODO });
      
      expect(updateSpy).toHaveBeenCalledWith({
        where: { id: taskId },
        data: { status: TaskStatus.TODO },
      });
    });

    it('should throw ConflictException for transition from todo directly to done', async () => {
      const taskId = 1;
      const mockTask = { id: taskId, status: TaskStatus.TODO };
      jest.spyOn(service, 'findOne').mockResolvedValue(mockTask as any);

      await expect(service.updateStatus(taskId, { status: TaskStatus.DONE }))
        .rejects
        .toThrow(ConflictException);
    });
  });
});

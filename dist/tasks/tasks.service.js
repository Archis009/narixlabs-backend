"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const create_task_dto_1 = require("./dto/create-task.dto");
let TasksService = class TasksService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(projectId, createTaskDto) {
        const project = await this.prisma.project.findUnique({ where: { id: projectId } });
        if (!project) {
            throw new common_1.NotFoundException(`Project with ID ${projectId} not found`);
        }
        return this.prisma.task.create({
            data: {
                ...createTaskDto,
                projectId,
            },
        });
    }
    async findAll(projectId, filterDto) {
        const project = await this.prisma.project.findUnique({ where: { id: projectId } });
        if (!project) {
            throw new common_1.NotFoundException(`Project with ID ${projectId} not found`);
        }
        const { status, priority, assignee, search, sort, order, page, limit } = filterDto;
        const where = {
            projectId,
        };
        if (status)
            where.status = status;
        if (priority)
            where.priority = priority;
        if (assignee)
            where.assignee = assignee;
        if (search) {
            where.title = {
                contains: search,
            };
        }
        const orderBy = {};
        if (sort) {
            orderBy[sort] = order || 'asc';
        }
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.prisma.task.findMany({
                where,
                orderBy,
                skip,
                take: limit,
            }),
            this.prisma.task.count({ where }),
        ]);
        const lastPage = Math.ceil(total / limit);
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
    async findOne(id) {
        const task = await this.prisma.task.findUnique({ where: { id } });
        if (!task) {
            throw new common_1.NotFoundException(`Task with ID ${id} not found`);
        }
        return task;
    }
    async update(id, updateTaskDto) {
        await this.findOne(id);
        return this.prisma.task.update({
            where: { id },
            data: updateTaskDto,
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.task.delete({
            where: { id },
        });
    }
    async updateStatus(id, updateTaskStatusDto) {
        const task = await this.findOne(id);
        const oldStatus = task.status;
        const newStatus = updateTaskStatusDto.status;
        if (oldStatus === create_task_dto_1.TaskStatus.TODO && newStatus === create_task_dto_1.TaskStatus.DONE) {
            throw new common_1.ConflictException('Cannot transition directly from todo to done. Must go through in_progress.');
        }
        return this.prisma.task.update({
            where: { id },
            data: { status: newStatus },
        });
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TasksService);
//# sourceMappingURL=tasks.service.js.map
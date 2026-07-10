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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectTasksController = void 0;
const common_1 = require("@nestjs/common");
const tasks_service_1 = require("./tasks.service");
const create_task_dto_1 = require("./dto/create-task.dto");
const get_tasks_filter_dto_1 = require("./dto/get-tasks-filter.dto");
const swagger_1 = require("@nestjs/swagger");
let ProjectTasksController = class ProjectTasksController {
    constructor(tasksService) {
        this.tasksService = tasksService;
    }
    create(projectId, createTaskDto) {
        return this.tasksService.create(projectId, createTaskDto);
    }
    findAll(projectId, filterDto) {
        return this.tasksService.findAll(projectId, filterDto);
    }
};
exports.ProjectTasksController = ProjectTasksController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create task under a project' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Task created successfully.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Project not found.' }),
    __param(0, (0, common_1.Param)('projectId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, create_task_dto_1.CreateTaskDto]),
    __metadata("design:returntype", void 0)
], ProjectTasksController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List tasks under a project' }),
    __param(0, (0, common_1.Param)('projectId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, get_tasks_filter_dto_1.GetTasksFilterDto]),
    __metadata("design:returntype", void 0)
], ProjectTasksController.prototype, "findAll", null);
exports.ProjectTasksController = ProjectTasksController = __decorate([
    (0, swagger_1.ApiTags)('project tasks'),
    (0, common_1.Controller)('projects/:projectId/tasks'),
    __metadata("design:paramtypes", [tasks_service_1.TasksService])
], ProjectTasksController);
//# sourceMappingURL=project-tasks.controller.js.map
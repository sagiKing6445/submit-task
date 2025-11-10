import { Component, OnInit } from '@angular/core';
import { TaskService } from '../task/task';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskItem } from '../task-item/task-item';
import { TaskMain } from '../task-main/task-main';
@Component({
selector: 'app-task-list',
standalone: true,
imports: [CommonModule, FormsModule, TaskItem],
templateUrl: './task-list.html',
styleUrls: ['./task-list.css']
})
export class TaskListComponent implements OnInit {
tasks: TaskMain[] = [];
newTask: TaskMain = { description: '', done: false };

constructor(private taskService: TaskService) {}
ngOnInit() {
this.refreshTasks();
}
addTask() {
if (this.newTask.description.trim()) {
this.taskService.addTask(this.newTask.description.trim());
this.newTask.description = '';
this.refreshTasks();
}

}
onRemoveTask(index: number) {
this.taskService.removeTask(index);
this.refreshTasks();
}
onToggleDone(index: number){
this.taskService.toggleTask(index);
}
refreshTasks() {
this.tasks = this.taskService.getTasks();
}
}
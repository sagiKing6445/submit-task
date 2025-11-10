import { Injectable } from '@angular/core';
import { TaskMain } from '../task-main/task-main';
@Injectable({
providedIn: 'root'
})
export class TaskService {
private tasks: TaskMain[] = [];
getTasks(): TaskMain[] {
return this.tasks;
}
addTask(description: string): void {
this.tasks.push({ description: description,
      done: false})
}
removeTask(index: number): void {
this.tasks.splice(index, 1);
}
toggleTask(index: number): void {
    this.tasks[index].done = !this.tasks[index].done;
  }
}



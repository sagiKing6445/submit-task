import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskMain } from '../task-main/task-main';
@Component({
selector: 'app-task-item',
templateUrl: './task-item.html',
standalone: true,
styleUrl: './task-item.css'
})
export class TaskItem {
@Input() task!: TaskMain;
@Input() index!: number;
@Output() remove = new EventEmitter<number>();
@Output() toggle = new EventEmitter<number>();

deleteTask() {
this.remove.emit(this.index);
}
toggleTask(){
  this.toggle.emit(this.index)
}
}
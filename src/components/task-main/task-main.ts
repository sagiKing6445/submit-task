import { Component } from '@angular/core';

@Component({
  selector: 'app-task-main',
  imports: [],
  templateUrl: './task-main.html',
  styleUrl: './task-main.css',
})
export class TaskMain {
  description: string = '';
  done: boolean = false;
}

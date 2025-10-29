import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TasksService, Task } from './tasks.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html',
})
export class TasksComponent implements OnInit {
  tasks: Task[] = [];
  newTask: Task = { title: '', description: '', status: 'TODO' };
  loading = false;
  error = '';

  constructor(private tasksService: TasksService) {}

  ngOnInit() {
    this.fetchTasks();
  }

  fetchTasks() {
    this.loading = true;
    this.tasksService.getAll().subscribe({
      next: (res) => {
        this.tasks = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to load tasks';
        this.loading = false;
      },
    });
  }

  addTask() {
    if (!this.newTask.title.trim()) return;
    this.tasksService.create(this.newTask).subscribe({
      next: (task) => {
        this.tasks.push(task);
        this.newTask = { title: '', description: '', status: 'TODO' };
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to create task';
      },
    });
  }

  deleteTask(id: number) {
    if (!confirm('Are you sure you want to delete this task?')) return;
    this.tasksService.delete(id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter((t) => t.id !== id);
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to delete task';
      },
    });
  }
}

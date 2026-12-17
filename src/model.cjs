'use strict';

const statuses = ['todo', 'doing', 'done'];

function requiredText(value, field) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${field} must be a nonempty string`);
  }
  return value.trim();
}

function assertStatus(status) {
  if (!statuses.includes(status)) throw new Error('Unknown task status');
}

function addTask(tasks, input) {
  const id = requiredText(input?.id, 'id');
  const title = requiredText(input?.title, 'title');
  if (tasks.some((task) => task.id.trim() === id)) throw new Error('Duplicate task id');
  return [...tasks, { id, title, status: 'todo' }];
}

function moveTask(tasks, id, status) {
  const taskId = requiredText(id, 'id');
  assertStatus(status);
  const index = tasks.findIndex((task) => task.id.trim() === taskId);
  if (index === -1) throw new Error('Task not found');
  const current = tasks[index];
  if (current.status === status) return [...tasks];
  if (statuses.indexOf(status) !== statuses.indexOf(current.status) + 1) {
    throw new Error('Invalid task status transition');
  }
  return tasks.map((task, position) => position === index ? { ...task, status } : task);
}

function filterTasks(tasks, status) {
  if (status === null) return [...tasks];
  assertStatus(status);
  return tasks.filter((task) => task.status === status);
}

module.exports = { addTask, moveTask, filterTasks };

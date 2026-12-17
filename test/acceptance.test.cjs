'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const model = require('../src/model.cjs');
// Public acceptance tests: starter ban đầu đỏ vì TODO; không phải hidden suite.
test('tạo todo rồi chuyển theo thứ tự, không sửa input', () => {
  const created = model.addTask([], { id: 't1', title: '  Học Git  ', status: 'done' });
  assert.deepEqual(created[0], { id: 't1', title: 'Học Git', status: 'todo' });
  const doing = model.moveTask(created, 't1', 'doing');
  assert.equal(created[0].status, 'todo');
  const done = model.moveTask(doing, 't1', 'done');
  assert.deepEqual(model.filterTasks(done, 'done'), done);
  assert.deepEqual(model.moveTask(done, 't1', 'done'), done);
});
test('chặn nhảy bước, trùng id và tiêu đề rỗng', () => {
  const tasks = [{ id: 't1', title: 'Git', status: 'todo' }];
  assert.throws(() => model.moveTask(tasks, 't1', 'done'));
  assert.throws(() => model.moveTask(tasks, 'missing', 'doing'));
  assert.throws(() => model.addTask(tasks, { id: 't1', title: 'Git' }));
  assert.throws(() => model.addTask(tasks, { id: 't2', title: ' ' }));
});

'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { addTask, moveTask, filterTasks } = require('../src/model.cjs');

test('normalize new text and reject equivalent ids', () => {
  const initial = Object.freeze([]);
  const items = addTask(initial, { id: ' a ', title: ' one ', status: 'done' });
  assert.deepEqual(items, [{ id: 'a', title: 'one', status: 'todo' }]);
  assert.throws(() => addTask(items, { id: ' a ', title: 'duplicate' }), /Duplicate/);
  assert.throws(() => addTask(items, { id: 1, title: 'invalid' }), /id/);
  assert.throws(() => addTask(items, { id: 'b', title: '\t' }), /title/);
});

test('normalize legacy stored identifiers without altering the source records', () => {
  const input = Object.freeze([Object.freeze({ id: ' old ', title: 'Old task', status: 'todo' })]);
  assert.throws(() => addTask(input, { id: 'old', title: 'Duplicate' }), /Duplicate/);
  assert.equal(moveTask(input, 'old', 'doing')[0].status, 'doing');
  assert.deepEqual(input[0], { id: ' old ', title: 'Old task', status: 'todo' });
});

test('return new arrays and preserve order and frozen records', () => {
  const initial = Object.freeze([
    Object.freeze({ id: 'a', title: 'one', status: 'todo' }),
    Object.freeze({ id: 'b', title: 'two', status: 'doing' }),
    Object.freeze({ id: 'c', title: 'three', status: 'doing' }),
  ]);
  const unchanged = moveTask(initial, 'b', 'doing');
  assert.notEqual(unchanged, initial);
  assert.deepEqual(unchanged, initial);
  const moved = moveTask(initial, 'a', 'doing');
  assert.deepEqual(moved.map(({ id }) => id), ['a', 'b', 'c']);
  assert.equal(moved[0].status, 'doing');
  assert.equal(initial[0].status, 'todo');
  assert.deepEqual(filterTasks(initial, 'doing').map(({ id }) => id), ['b', 'c']);
  assert.deepEqual(filterTasks(initial, null), initial);
  assert.notEqual(filterTasks(initial, null), initial);
});

test('reject backward, skipped, and unknown transitions', () => {
  const items = [{ id: 'a', title: 'one', status: 'doing' }];
  assert.throws(() => moveTask(items, 'a', 'todo'), /Invalid/);
  assert.throws(() => moveTask(items, 'a', 'waiting'), /Unknown/);
  assert.throws(() => moveTask(items, 'missing', 'done'), /not found/);
  assert.throws(() => filterTasks(items, 'invalid'), /Unknown/);
  const completed = moveTask(items, 'a', 'done');
  assert.throws(() => moveTask(completed, 'a', 'doing'), /Invalid/);
});

test('each result owns its records, including unchanged and filtered tasks', () => {
  const initial = [{ id: 'a', title: 'one', status: 'todo' }];
  const results = [
    addTask(initial, { id: 'b', title: 'two' }),
    moveTask(initial, 'a', 'todo'),
    moveTask(initial, 'a', 'doing'),
    filterTasks(initial, null),
    filterTasks(initial, 'todo'),
  ];
  for (const result of results) {
    assert.notEqual(result[0], initial[0]);
    result[0].title = 'edited result';
    assert.equal(initial[0].title, 'one');
  }
});

test('reject an existing task whose stored status is invalid', () => {
  const initial = [{ id: 'a', title: 'one', status: 'unknown' }];
  assert.throws(() => moveTask(initial, 'a', 'todo'), /Unknown task status/);
  assert.equal(initial[0].status, 'unknown');
});

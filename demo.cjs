'use strict';
const sample = require('./data/sample.json');
const model = require('./src/model.cjs');
console.log("Bảng công việc cá nhân — dữ liệu mẫu; chưa phải kết quả nghiệm thu");
console.log(JSON.stringify(sample, null, 2));
if (process.argv.includes('--run')) {
  const created = model.addTask(sample, { id: 't2', title: 'Viết kiểm thử', status: 'done' });
  console.log('Trạng thái khi tạo:', created[1].status);
  const doing = model.moveTask(created, 't2', 'doing');
  const done = model.moveTask(doing, 't2', 'done');
  console.log('Công việc đã hoàn thành:', JSON.stringify(model.filterTasks(done, 'done'), null, 2));
} else {
  console.log('Dùng --run để thực hiện luồng tạo và hoàn thành công việc.');
}

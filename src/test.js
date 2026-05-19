const { TaskManager } = require('./taskManager');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`);
    passed++;
  } else {
    console.log(`  ✗ ${message}`);
    failed++;
  }
}

console.log('Running tests...\n');

// Test: 添加任务
const manager = new TaskManager();
const task = manager.addTask('测试任务', '高');
assert(task.id === 1, '任务 ID 从 1 开始');
assert(task.title === '测试任务', '任务标题正确');
assert(task.completed === false, '新任务默认未完成');

// Test: 完成任务
const result = manager.completeTask(1);
assert(result === true, '完成存在的任务返回 true');
assert(manager.tasks[0].completed === true, '任务状态变为已完成');

// Test: 完成不存在的任务
const result2 = manager.completeTask(999);
assert(result2 === false, '完成不存在的任务返回 false');

// Test: 删除任务
manager.addTask('待删除', '低');
const deleted = manager.deleteTask(2);
assert(deleted === true, '删除存在的任务返回 true');
assert(manager.tasks.length === 1, '删除后任务数量减少');

// Test: 统计
const stats = manager.getStats();
assert(stats.total === 1, '统计总数正确');
assert(stats.completed === 1, '统计已完成数正确');

// Test: 按截止日期排序
const sortManager = new TaskManager();
sortManager.addTask('稍后', '中', '2026-06-10');
sortManager.addTask('最早', '高', '2026-05-20');
sortManager.addTask('无截止', '低');
sortManager.addTask('居中', '中', '2026-05-25');

const ascSorted = sortManager.sortByDueDate();
assert(ascSorted[0].title === '最早', '升序排序第一个是最早的截止日期');
assert(ascSorted[1].title === '居中', '升序排序第二个是居中的截止日期');
assert(ascSorted[2].title === '稍后', '升序排序第三个是较晚的截止日期');
assert(ascSorted[3].title === '无截止', '没有截止日期的任务排在最后');

const descSorted = sortManager.sortByDueDate('desc');
assert(descSorted[0].title === '稍后', '降序排序第一个是最晚的截止日期');
assert(descSorted[3].title === '无截止', '降序排序中没有截止日期的任务依然在最后');

assert(sortManager.tasks[0].title === '稍后', '排序不修改原始任务顺序');

console.log(`\nResults: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);

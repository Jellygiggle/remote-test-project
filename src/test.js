const fs = require('fs');
const path = require('path');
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

// Test: add task
const manager = new TaskManager();
const task = manager.addTask('测试任务', '高');
assert(task.id === 1, '任务 ID 从 1 开始');
assert(task.title === '测试任务', '任务标题正确');
assert(task.completed === false, '新任务默认未完成');

// Test: priority validation
try {
  manager.addTask('无效优先级', '极高');
  assert(false, '无效优先级应抛出异常');
} catch (error) {
  assert(true, '无效优先级应抛出异常');
}

// Test: complete task
const result = manager.completeTask(1);
assert(result === true, '完成存在的任务返回 true');
assert(manager.tasks[0].completed === true, '任务状态变为已完成');

// Test: complete non-existent task
const result2 = manager.completeTask(999);
assert(result2 === false, '完成不存在的任务返回 false');

// Test: uncomplete task
const result3 = manager.uncompleteTask(1);
assert(result3 === true, '反完成存在的任务返回 true');
assert(manager.tasks[0].completed === false, '任务状态变回未完成');

// Test: update task
const updateResult = manager.updateTask(1, { title: '已更新', priority: '低' });
assert(updateResult === true, '更新存在的任务返回 true');
assert(manager.tasks[0].title === '已更新', '任务标题已更新');
assert(manager.tasks[0].priority === '低', '任务优先级已更新');

// Test: update task with invalid priority
try {
  manager.updateTask(1, { priority: 'invalid' });
  assert(false, '更新为无效优先级应抛出异常');
} catch (error) {
  assert(true, '更新为无效优先级应抛出异常');
}

// Test: delete task
manager.addTask('待删除', '低');
const deleted = manager.deleteTask(2);
assert(deleted === true, '删除存在的任务返回 true');
assert(manager.tasks.length === 1, '删除后任务数量减少');

// Test: search tasks
manager.addTask('学习 Node.js', '中');
const searchResults = manager.searchTasks('Node');
assert(searchResults.length === 1, '搜索返回匹配的任务');
assert(searchResults[0].title === '学习 Node.js', '搜索结果标题正确');

// Test: stats
const stats = manager.getStats();
assert(stats.total === 2, '统计总数正确');
assert(stats.completed === 0, '统计已完成数正确');
assert(stats.pending === 2, '统计待完成数正确');

// Test: persistence
const tempFile = path.join(__dirname, '..', 'test-tasks.json');
try {
  manager.save(tempFile);
  const newManager = new TaskManager();
  const loaded = newManager.load(tempFile);
  assert(loaded === true, '从文件加载成功');
  assert(newManager.tasks.length === 2, '加载后任务数量正确');
  assert(newManager.nextId === 4, '加载后 nextId 正确');
} finally {
  if (fs.existsSync(tempFile)) {
    fs.unlinkSync(tempFile);
  }
}

console.log(`\nResults: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);

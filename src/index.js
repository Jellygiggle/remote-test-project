const { TaskManager } = require('./taskManager');

const manager = new TaskManager();

// 添加示例任务
manager.addTask('学习 qodercli --remote 用法', '高');
manager.addTask('搭建测试项目', '中');
manager.addTask('编写单元测试', '低');

// 显示所有任务
console.log('=== 任务列表 ===');
manager.listTasks();

// 完成一个任务
manager.completeTask(1);
console.log('\n=== 更新后 ===');
manager.listTasks();

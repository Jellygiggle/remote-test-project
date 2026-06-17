const fs = require('fs');

const VALID_PRIORITIES = ['高', '中', '低'];

class TaskManager {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  addTask(title, priority = '中') {
    if (!VALID_PRIORITIES.includes(priority)) {
      throw new Error(`优先级必须是 ${VALID_PRIORITIES.join('、')} 之一`);
    }

    const task = {
      id: this.nextId++,
      title,
      priority,
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.tasks.push(task);
    return task;
  }

  completeTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = true;
      task.completedAt = new Date().toISOString();
      return true;
    }
    return false;
  }

  uncompleteTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = false;
      delete task.completedAt;
      return true;
    }
    return false;
  }

  updateTask(id, updates) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) {
      return false;
    }

    if (updates.title !== undefined) {
      task.title = updates.title;
    }
    if (updates.priority !== undefined) {
      if (!VALID_PRIORITIES.includes(updates.priority)) {
        throw new Error(`优先级必须是 ${VALID_PRIORITIES.join('、')} 之一`);
      }
      task.priority = updates.priority;
    }

    return true;
  }

  deleteTask(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      return true;
    }
    return false;
  }

  searchTasks(keyword) {
    const lower = keyword.toLowerCase();
    return this.tasks.filter(t => t.title.toLowerCase().includes(lower));
  }

  listTasks(filter = 'all') {
    let tasks = this.tasks;
    if (filter === 'completed') {
      tasks = this.tasks.filter(t => t.completed);
    } else if (filter === 'pending') {
      tasks = this.tasks.filter(t => !t.completed);
    }

    tasks.forEach(task => {
      const status = task.completed ? '✓' : '○';
      console.log(`  ${status} [#${task.id}] [${task.priority}] ${task.title}`);
    });
  }

  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.completed).length;
    return { total, completed, pending: total - completed };
  }

  load(path) {
    if (!fs.existsSync(path)) {
      return false;
    }

    const data = JSON.parse(fs.readFileSync(path, 'utf8'));
    this.tasks = data.tasks || [];
    this.nextId = data.nextId || 1;
    return true;
  }

  save(path) {
    const data = { tasks: this.tasks, nextId: this.nextId };
    fs.writeFileSync(path, JSON.stringify(data, null, 2));
    return true;
  }
}

module.exports = { TaskManager, VALID_PRIORITIES };

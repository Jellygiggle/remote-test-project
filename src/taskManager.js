class TaskManager {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  addTask(title, priority = '中', dueDate = null) {
    const task = {
      id: this.nextId++,
      title,
      priority,
      dueDate: dueDate ? new Date(dueDate).toISOString() : null,
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.tasks.push(task);
    return task;
  }

  sortByDueDate(order = 'asc') {
    const dir = order === 'desc' ? -1 : 1;
    return [...this.tasks].sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return dir * (new Date(a.dueDate) - new Date(b.dueDate));
    });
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

  deleteTask(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      return true;
    }
    return false;
  }

  listTasks() {
    this.tasks.forEach(task => {
      const status = task.completed ? '✓' : '○';
      console.log(`  ${status} [${task.priority}] ${task.title}`);
    });
  }

  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.completed).length;
    return { total, completed, pending: total - completed };
  }
}

module.exports = { TaskManager };

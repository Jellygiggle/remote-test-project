const path = require('path');
const { TaskManager } = require('./taskManager');

const DATA_FILE = path.join(__dirname, '..', 'tasks.json');
const manager = new TaskManager();

function load() {
  manager.load(DATA_FILE);
}

function save() {
  manager.save(DATA_FILE);
}

function showUsage() {
  console.log(`
Usage:
  npm start -- add <title> [priority]     Add a new task (priority: 高|中|低, default 中)
  npm start -- list [all|pending|completed] List tasks (default all)
  npm start -- complete <id>              Mark a task as completed
  npm start -- uncomplete <id>            Mark a task as pending
  npm start -- delete <id>                Delete a task
  npm start -- update <id> [title] [priority] Update a task
  npm start -- stats                      Show task statistics
`);
}

function main() {
  load();

  const args = process.argv.slice(2);
  const command = args[0];

  try {
    switch (command) {
      case 'add': {
        const title = args[1];
        const priority = args[2] || '中';
        if (!title) {
          console.error('Error: task title is required');
          process.exit(1);
        }
        const task = manager.addTask(title, priority);
        save();
        console.log(`Added task #${task.id}: [${task.priority}] ${task.title}`);
        break;
      }

      case 'list': {
        const filter = args[1] || 'all';
        console.log('=== Tasks ===');
        manager.listTasks(filter);
        break;
      }

      case 'complete': {
        const id = parseInt(args[1], 10);
        if (manager.completeTask(id)) {
          save();
          console.log(`Task #${id} completed`);
        } else {
          console.error(`Error: task #${id} not found`);
          process.exit(1);
        }
        break;
      }

      case 'uncomplete': {
        const id = parseInt(args[1], 10);
        if (manager.uncompleteTask(id)) {
          save();
          console.log(`Task #${id} marked as pending`);
        } else {
          console.error(`Error: task #${id} not found`);
          process.exit(1);
        }
        break;
      }

      case 'delete': {
        const id = parseInt(args[1], 10);
        if (manager.deleteTask(id)) {
          save();
          console.log(`Task #${id} deleted`);
        } else {
          console.error(`Error: task #${id} not found`);
          process.exit(1);
        }
        break;
      }

      case 'update': {
        const id = parseInt(args[1], 10);
        const title = args[2];
        const priority = args[3];
        const updates = {};
        if (title) updates.title = title;
        if (priority) updates.priority = priority;

        if (manager.updateTask(id, updates)) {
          save();
          console.log(`Task #${id} updated`);
        } else {
          console.error(`Error: task #${id} not found`);
          process.exit(1);
        }
        break;
      }

      case 'stats': {
        const stats = manager.getStats();
        console.log(`Total: ${stats.total}, Completed: ${stats.completed}, Pending: ${stats.pending}`);
        break;
      }

      default: {
        showUsage();
        break;
      }
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

main();

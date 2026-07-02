const COLORS = ['#0f3460', '#533483', '#2b7a4b', '#b8860b', '#8b2252'];

const board = document.getElementById('board');
const addBtn = document.getElementById('add-btn');

let notes = JSON.parse(localStorage.getItem('sticky-notes') || '[]');

function save() {
  localStorage.setItem('sticky-notes', JSON.stringify(notes));
}

function render() {
  board.innerHTML = '';
  notes.forEach((note, index) => {
    const el = document.createElement('div');
    el.className = 'note';
    el.style.background = note.color;

    const textarea = document.createElement('textarea');
    textarea.value = note.text;
    textarea.placeholder = 'Write something...';
    textarea.addEventListener('input', () => {
      notes[index].text = textarea.value;
      save();
    });

    const actions = document.createElement('div');
    actions.className = 'note-actions';

    const colors = document.createElement('div');
    colors.className = 'note-colors';
    COLORS.forEach(c => {
      const dot = document.createElement('span');
      dot.className = 'color-dot' + (note.color === c ? ' active' : '');
      dot.style.background = c;
      dot.addEventListener('click', () => {
        notes[index].color = c;
        save();
        render();
      });
      colors.appendChild(dot);
    });

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.textContent = '\u00D7';
    del.addEventListener('click', () => {
      notes.splice(index, 1);
      save();
      render();
    });

    actions.appendChild(colors);
    actions.appendChild(del);
    el.appendChild(textarea);
    el.appendChild(actions);
    board.appendChild(el);
  });
}

addBtn.addEventListener('click', () => {
  notes.push({ text: '', color: COLORS[0] });
  save();
  render();
});

render();

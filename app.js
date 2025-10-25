
const STUDENT = { name: "Magzhan", group: "MT 2404" };
document.getElementById('studentName').textContent = STUDENT.name;
document.getElementById('studentGroup').textContent = STUDENT.group;

// Part 1 — Task 0
document.getElementById('helloBtn').addEventListener('click', () => {
  alert('Hello, JavaScript World!');
});
console.log('Student:', STUDENT.name, 'Group:', STUDENT.group);

// Part 1 — Task 1
document.getElementById('runDemo').addEventListener('click', () => {
  const str = "JS";
  const num = 7;
  const bool = false;
  const sum = 3 + 4, diff = 9 - 2, prod = 6 * 2, quot = 8 / 2;
  const concat = "Hello " + str;

  const out = [
    'Variables:',
    `  string=${str}`,
    `  number=${num}`,
    `  boolean=${bool}`,
    '',
    'Arithmetic:',
    `  sum=${sum} diff=${diff} prod=${prod} quot=${quot}`,
    '',
    'Concatenation:',
    `  ${concat}`
  ].join('\n');

  console.log(out);
  document.getElementById('demoOut').textContent = out;
});

// Part 2 — Task 2
document.getElementById('changeText').addEventListener('click', () => {
  document.getElementById('targetText').textContent = 'Text updated via JS';
});

// Part 2 — Task 3
const box = document.getElementById('box');
let bgOn = false, fsOn = false;
document.querySelectorAll('#p2 [data-action]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const act = e.currentTarget.dataset.action;
    if (act === 'bg') {
      bgOn = !bgOn;
      box.style.background = bgOn ? '#fde68a' : '#ffffff';
    } else if (act === 'fs') {
      fsOn = !fsOn;
      box.style.fontSize = fsOn ? '1.25rem' : '1rem';
    }
  });
});

// Part 2 — Task 4
const list = document.getElementById('items');
let count = list.children.length;
document.getElementById('addItem').addEventListener('click', () => {
  count++;
  const li = document.createElement('li');
  li.textContent = `Item ${count}`;
  list.appendChild(li);
});
document.getElementById('removeItem').addEventListener('click', () => {
  if (list.lastElementChild) list.removeChild(list.lastElementChild);
  count = list.children.length;
});

// Part 3 — Task 5
const hover = document.getElementById('hover');
hover.addEventListener('mouseover', () => hover.style.background = '#bbf7d0');
hover.addEventListener('mouseout',  () => hover.style.background = '#dbeafe');

// Part 3 — Task 6
const input = document.getElementById('typeHere');
const live = document.getElementById('liveText');
input.addEventListener('keyup', e => {
  const v = e.target.value.trim();
  live.textContent = v || '(empty)';
});

// Part 3 — Task 7 (optional)
const frm = document.getElementById('frm');
const eName = document.getElementById('eName');
const eEmail = document.getElementById('eEmail');
const ePass = document.getElementById('ePass');
const fStatus = document.getElementById('fStatus');

frm.addEventListener('submit', (ev) => {
  ev.preventDefault();
  eName.textContent = eEmail.textContent = ePass.textContent = '';
  fStatus.textContent = '';

  const name = document.getElementById('fName').value.trim();
  const email = document.getElementById('fEmail').value.trim();
  const pass = document.getElementById('fPass').value.trim();

  let ok = true;
  if (!name) { eName.textContent = 'Name required'; ok = false; }
  if (!email) { eEmail.textContent = 'Email required'; ok = false; }
  if (!pass) { ePass.textContent = 'Password required'; ok = false; }

  if (!ok) {
    fStatus.style.color = '#ef4444';
    fStatus.textContent = 'Fix errors to submit.';
    return;
  }
  fStatus.style.color = '#10b981';
  fStatus.textContent = 'Submitted';
});

// Part 4 — To-Do (array in memory)
const tasks = [];
const newTask = document.getElementById('newTask');
const addTaskBtn = document.getElementById('addTask');
const tasksUl = document.getElementById('tasks');

function render() {
  tasksUl.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    const title = document.createElement('span');
    title.className = 'todo-title' + (t.done ? ' done' : '');
    title.textContent = t.title;
    title.addEventListener('click', () => { tasks[i].done = !tasks[i].done; render(); });
    const del = document.createElement('button');
    del.className = 'del';
    del.textContent = '✖';
    del.addEventListener('click', () => { tasks.splice(i, 1); render(); });
    li.appendChild(title); li.appendChild(del);
    tasksUl.appendChild(li);
  });
}
addTaskBtn.addEventListener('click', () => {
  const t = newTask.value.trim();
  if (!t) return;
  tasks.push({ title: t, done: false });
  newTask.value = '';
  render();
});
newTask.addEventListener('keydown', e => { if (e.key === 'Enter') addTaskBtn.click(); });

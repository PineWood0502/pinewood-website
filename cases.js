// Pinewood Cases — filter + reveal
document.getElementById('yr').textContent = new Date().getFullYear();

const filters = { direction: 'all', stage: 'all' };
const grid = document.getElementById('grid');
const count = document.getElementById('count');
const allCases = [...document.querySelectorAll('.case')];

document.querySelectorAll('.filter__row').forEach(row => {
  const group = row.dataset.group;
  row.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    row.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    filters[group] = btn.dataset.filter;
    applyFilters();
  });
});

applyFilters();
function applyFilters() {
  let visible = 0;
  allCases.forEach(c => {
    const dirOk = filters.direction === 'all' || c.dataset.direction === filters.direction;
    const stgOk = filters.stage === 'all' || c.dataset.stage === filters.stage;
    if (dirOk && stgOk) {
      c.classList.remove('hidden');
      visible++;
    } else {
      c.classList.add('hidden');
    }
  });
  count.textContent = `显示 ${visible} / ${allCases.length} 个案例`;
  // empty state
  let empty = grid.querySelector('.empty');
  if (visible === 0 && !empty) {
    empty = document.createElement('div');
    empty.className = 'empty';
    empty.innerHTML = '<h3>暂无匹配的案例</h3><p>试着清除筛选条件，或告诉我们你的具体方向，我们也许有更贴近的故事。</p>';
    grid.appendChild(empty);
  } else if (visible > 0 && empty) {
    empty.remove();
  }
}

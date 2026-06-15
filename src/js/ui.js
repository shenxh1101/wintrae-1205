function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'ℹ️';
  if (type === 'success') icon = '✅';
  if (type === 'error') icon = '❌';
  if (type === 'warning') icon = '⚠️';
  
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

function showModal(title, content, closeText = '关闭') {
  const overlay = document.getElementById('modal-overlay');
  const modalContent = document.getElementById('modal-content');
  
  modalContent.innerHTML = `
    <div class="modal-header">
      <h2>${title}</h2>
      <button class="modal-close" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">${content}</div>
    <div class="modal-footer text-right mt-16">
      <button class="btn btn-primary" onclick="closeModal()">${closeText}</button>
    </div>
  `;
  
  overlay.classList.remove('hidden');
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('hidden');
}

function updateStatsUI() {
  document.getElementById('stat-reputation').textContent = GameState.reputation;
  document.getElementById('stat-coins').textContent = GameState.coins;
  document.getElementById('stat-day').textContent = GameState.day;
  
  const weather = WeatherTypes[GameState.weather];
  document.getElementById('weather-icon').textContent = weather.icon;
  document.getElementById('weather-text').textContent = weather.name;
}

function updateNavButtons(activeScene) {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.scene === activeScene) {
      btn.classList.add('active');
    }
  });
}

function getHealthBarClass(healthPercent) {
  if (healthPercent < 30) return 'low';
  if (healthPercent < 70) return 'medium';
  return '';
}

function getHealthPercent(animal) {
  return Math.floor((animal.currentHealth / animal.baseHealth) * 100);
}

function getStatusText(animal) {
  if (animal.status === 'injured') return `受伤：${animal.injury}`;
  if (animal.status === 'recovering') return '恢复中...';
  if (animal.status === 'healthy') return '已康复 ✨';
  return '未知';
}

function getRarityText(rarity) {
  const map = {
    common: '普通',
    uncommon: '稀有',
    rare: '珍稀',
    legendary: '传说'
  };
  return map[rarity] || '普通';
}

function getRarityColor(rarity) {
  const map = {
    common: '#78909C',
    uncommon: '#4CAF50',
    rare: '#2196F3',
    legendary: '#FF9800'
  };
  return map[rarity] || '#78909C';
}

function formatNumber(num) {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万';
  }
  return num.toString();
}

document.getElementById('modal-overlay').addEventListener('click', (e) => {
  if (e.target.id === 'modal-overlay') {
    closeModal();
  }
});

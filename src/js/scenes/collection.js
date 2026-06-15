const CollectionScene = {
  selectedAnimal: null,
  
  render() {
    const container = document.getElementById('scene-container');
    
    const allAnimals = Object.values(AnimalData);
    const discovered = GameState.discoveredAnimals.length;
    const total = allAnimals.length;
    const released = GameState.releasedAnimals.length;
    
    const animalsHtml = allAnimals.map(animal => {
      const isDiscovered = GameState.discoveredAnimals.includes(animal.id);
      const releasedCount = GameState.releasedAnimals.filter(a => a.id === animal.id).length;
      
      return `
        <div class="collection-item ${isDiscovered ? 'unlocked' : 'locked'}"
             onclick="CollectionScene.showAnimal('${animal.id}')"
             style="cursor: pointer;">
          <div class="collection-emoji">${isDiscovered ? animal.emoji : '❓'}</div>
          <div class="collection-name">${isDiscovered ? animal.name : '???'}</div>
          ${isDiscovered ? `
            <div style="font-size: 11px; color: ${getRarityColor(animal.rarity)}; margin-top: 4px;">
              ${getRarityText(animal.rarity)}
            </div>
            <div style="font-size: 11px; color: #78909C; margin-top: 2px;">
              放归: ${releasedCount}只
            </div>
          ` : `
            <div style="font-size: 11px; color: #90A4AE; margin-top: 4px;">未发现</div>
          `}
        </div>
      `;
    }).join('');
    
    container.innerHTML = `
      <div class="scene collection-scene">
        <div class="card">
          <h2>📖 动物图鉴</h2>
          <div class="flex-between mb-16">
            <p style="color: #78909C;">
              已发现：<strong style="color: #4CAF50;">${discovered}</strong> / ${total}
            </p>
            <p style="color: #78909C;">
              累计放归：<strong style="color: #2196F3;">${released}</strong> 只
            </p>
          </div>
          
          <div class="health-bar mb-20">
            <div class="health-fill" 
                 style="width: ${(discovered / total) * 100}%; 
                        background: linear-gradient(90deg, #66BB6A, #43A047);">
            </div>
          </div>
          
          <div class="collection-grid">
            ${animalsHtml}
          </div>
        </div>
        
        <div class="card">
          <h2>🏆 成就</h2>
          <div class="grid grid-3">
            ${this.renderAchievements()}
          </div>
        </div>
      </div>
    `;
  },
  
  renderAchievements() {
    const achievements = [
      { id: 'first_rescue', name: '初次救助', desc: '救助第一只动物', icon: '🆕', check: () => GameState.discoveredAnimals.length >= 1 },
      { id: 'rescue_10', name: '救助达人', desc: '累计救助10只动物', icon: '🌟', check: () => GameState.releasedAnimals.length >= 10 },
      { id: 'rescue_50', name: '海洋守护者', desc: '累计放归50只动物', icon: '👑', check: () => GameState.releasedAnimals.length >= 50 },
      { id: 'collect_all', name: '图鉴大师', desc: '发现所有动物', icon: '📚', check: () => GameState.discoveredAnimals.length >= Object.keys(AnimalData).length },
      { id: 'rare_find', name: '稀客', desc: '发现一只珍稀动物', icon: '💎', check: () => GameState.discoveredAnimals.some(id => AnimalData[id]?.rarity === 'rare') },
      { id: 'legend', name: '传说', desc: '发现一只传说级动物', icon: '🏅', check: () => GameState.discoveredAnimals.some(id => AnimalData[id]?.rarity === 'legendary') }
    ];
    
    return achievements.map(ach => {
      const unlocked = ach.check();
      return `
        <div style="background: ${unlocked ? '#FFF9C4' : '#F5F5F5'}; 
                    padding: 16px; 
                    border-radius: 12px;
                    text-align: center;
                    ${unlocked ? '' : 'opacity: 0.6;'}">
          <div style="font-size: 32px; margin-bottom: 8px;">${ach.icon}</div>
          <div style="font-weight: bold; color: #37474F; font-size: 14px;">${ach.name}</div>
          <div style="font-size: 12px; color: #78909C; margin-top: 4px;">${ach.desc}</div>
        </div>
      `;
    }).join('');
  },
  
  showAnimal(animalId) {
    const animal = AnimalData[animalId];
    if (!animal) return;
    
    const isDiscovered = GameState.discoveredAnimals.includes(animalId);
    const releasedCount = GameState.releasedAnimals.filter(a => a.id === animalId).length;
    
    if (!isDiscovered) {
      showToast('还没有发现这种动物哦~', 'info');
      return;
    }
    
    const story = releasedCount > 0 ? animal.story : '还没有放归过这种动物，等你救助一只并放归后就能看到它的故事了~';
    
    showModal(
      `${animal.emoji} ${animal.name}`,
      `
        <div class="text-center">
          <div style="font-size: 80px; margin-bottom: 16px;">${animal.emoji}</div>
          <h3 style="color: #37474F; margin-bottom: 4px;">${animal.name}</h3>
          <p style="color: ${getRarityColor(animal.rarity)}; font-size: 14px; margin-bottom: 16px;">
            ${getRarityText(animal.rarity)}品质
          </p>
          
          <div style="text-align: left; background: #F5F5F5; padding: 16px; border-radius: 12px; margin-bottom: 16px;">
            <p style="margin-bottom: 8px;"><strong>描述：</strong>${animal.description}</p>
            <p style="margin-bottom: 8px;"><strong>基础生命值：</strong>${animal.baseHealth}</p>
            <p style="margin-bottom: 8px;"><strong>恢复时间：</strong>${animal.recoveryTime} 天</p>
            <p><strong>放归奖励：</strong>⭐${animal.reward.reputation} 🐚${animal.reward.coins}</p>
          </div>
          
          <div style="text-align: left;">
            <h4 style="color: #37474F; margin-bottom: 8px;">📖 康复故事</h4>
            <div class="story-text">
              ${story}
            </div>
          </div>
          
          <p style="color: #78909C; font-size: 13px; margin-top: 16px;">
            累计放归：${releasedCount} 只
          </p>
        </div>
      `
    );
  }
};

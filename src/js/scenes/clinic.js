const ClinicScene = {
  selectedTool: null,
  selectedBed: null,
  
  render() {
    const container = document.getElementById('scene-container');
    
    const bedsHtml = GameState.clinicBeds.map((animal, index) => {
      if (!animal) {
        return `
          <div class="bed empty" onclick="ClinicScene.selectBed(${index})">
            <div style="font-size: 48px; color: #BDBDBD;">➕</div>
            <div style="color: #9E9E9E; font-size: 14px;">空位</div>
            <div style="font-size: 12px; color: #BDBDBD; margin-top: 4px;">第 ${index + 1} 号</div>
          </div>
        `;
      }
      
      const healthPercent = getHealthPercent(animal);
      const healthClass = getHealthBarClass(healthPercent);
      
      return `
        <div class="bed ${animal.status}" 
             onclick="ClinicScene.selectBed(${index})"
             style="cursor: pointer;">
          <div class="bed-animal">${animal.emoji}</div>
          <div class="bed-name">${animal.name}</div>
          <div class="animal-status" style="font-size: 12px; margin-bottom: 8px;">
            ${getStatusText(animal)}
          </div>
          <div class="health-bar">
            <div class="health-fill ${healthClass}" style="width: ${healthPercent}%;"></div>
          </div>
          <div style="font-size: 11px; color: #78909C; margin-top: 4px;">
            ${animal.currentHealth} / ${animal.baseHealth}
          </div>
          ${animal.status === 'healthy' ? `
            <button class="btn btn-secondary mt-12" 
                    style="width: 100%;"
                    onclick="event.stopPropagation(); ClinicScene.releaseAnimal(${index})">
              🌊 放归
            </button>
          ` : ''}
        </div>
      `;
    }).join('');
    
    const toolsHtml = ToolItems.map(toolId => {
      const tool = ItemData[toolId];
      const count = GameState.inventory[toolId] || 0;
      const isSelected = this.selectedTool === toolId;
      
      return `
        <div class="tool-item ${isSelected ? 'selected' : ''} ${count === 0 ? '' : ''}" 
             onclick="ClinicScene.selectTool('${toolId}')"
             style="${count === 0 ? 'opacity: 0.5; cursor: not-allowed;' : ''}">
          <span class="tool-icon">${tool.emoji}</span>
          <div>
            <div class="tool-name">${tool.name}</div>
            <div style="font-size: 11px; color: #78909C;">数量: ${count}</div>
          </div>
        </div>
      `;
    }).join('');
    
    const foodHtml = FoodItems.map(foodId => {
      const food = ItemData[foodId];
      const count = GameState.inventory[foodId] || 0;
      const isSelected = this.selectedTool === foodId;
      
      return `
        <div class="tool-item ${isSelected ? 'selected' : ''}" 
             onclick="ClinicScene.selectTool('${foodId}')"
             style="${count === 0 ? 'opacity: 0.5; cursor: not-allowed;' : ''}">
          <span class="tool-icon">${food.emoji}</span>
          <div>
            <div class="tool-name">${food.name}</div>
            <div style="font-size: 11px; color: #78909C;">数量: ${count}</div>
          </div>
        </div>
      `;
    }).join('');
    
    const upgradeCost = 100 + (GameState.maxBeds - 3) * 80;
    
    container.innerHTML = `
      <div class="scene clinic-scene">
        <div class="card">
          <h2>🏥 诊疗室</h2>
          <p style="color: #78909C; margin-bottom: 16px;">
            照护位：${GameState.clinicBeds.filter(b => b !== null).length} / ${GameState.maxBeds}
          </p>
          <div class="clinic-beds">
            ${bedsHtml}
          </div>
        </div>
        
        <div class="card">
          <h2>🧰 治疗工具</h2>
          <p style="color: #78909C; margin-bottom: 12px; font-size: 14px;">
            ${this.selectedTool 
              ? `已选择：${ItemData[this.selectedTool]?.name || ''}，点击动物使用` 
              : '选择一个工具，然后点击受伤的动物进行治疗'}
          </p>
          <div class="tools-panel">
            ${toolsHtml}
          </div>
          
          <h3 style="margin-top: 20px; margin-bottom: 12px; color: #5D4037;">🍽️ 食物</h3>
          <div class="tools-panel">
            ${foodHtml}
          </div>
        </div>
        
        <div class="card">
          <h2>🔧 扩建</h2>
          <div class="flex-between">
            <div>
              <p style="color: #78909C; margin-bottom: 8px;">增加照护位，可以同时照顾更多动物</p>
              <p style="color: #FF9800; font-weight: bold;">💰 ${upgradeCost} 贝壳币</p>
            </div>
            <button class="btn btn-primary" onclick="ClinicScene.upgrade()">
              扩建 (+1)
            </button>
          </div>
        </div>
      </div>
    `;
  },
  
  selectTool(toolId) {
    const count = GameState.inventory[toolId] || 0;
    if (count === 0) {
      showToast('这个物品用完了！', 'warning');
      return;
    }
    
    this.selectedTool = this.selectedTool === toolId ? null : toolId;
    this.render();
  },
  
  selectBed(bedIndex) {
    const animal = GameState.clinicBeds[bedIndex];
    
    if (!animal) {
      showToast('这是空位~', 'info');
      return;
    }
    
    if (this.selectedTool) {
      if (animal.status === 'healthy') {
        showToast('这只动物已经康复了，可以放归了~', 'info');
        return;
      }
      
      if (healAnimal(bedIndex, this.selectedTool)) {
        this.render();
        updateStatsUI();
      }
    } else {
      this.showAnimalDetail(animal, bedIndex);
    }
  },
  
  showAnimalDetail(animal, bedIndex) {
    const healthPercent = getHealthPercent(animal);
    
    showModal(
      `${animal.emoji} ${animal.name}`,
      `
        <div class="text-center">
          <div style="font-size: 80px; margin-bottom: 16px;">${animal.emoji}</div>
          <h3 style="color: #37474F; margin-bottom: 8px;">${animal.name}</h3>
          <p style="color: ${getRarityColor(animal.rarity)}; font-size: 14px; margin-bottom: 16px;">
            ${getRarityText(animal.rarity)}品质
          </p>
          
          <div style="text-align: left; background: #F5F5F5; padding: 16px; border-radius: 12px; margin-bottom: 16px;">
            <p style="margin-bottom: 8px;"><strong>状态：</strong>${getStatusText(animal)}</p>
            <p style="margin-bottom: 8px;"><strong>伤势：</strong>${animal.injury}</p>
            <p><strong>健康值：</strong>${animal.currentHealth} / ${animal.baseHealth}</p>
            <div class="health-bar mt-8">
              <div class="health-fill ${getHealthBarClass(healthPercent)}" style="width: ${healthPercent}%;"></div>
            </div>
          </div>
          
          <p style="color: #78909C; font-size: 14px; text-align: left;">
            ${animal.description}
          </p>
          
          ${animal.status === 'healthy' ? `
            <button class="btn btn-secondary release-btn" 
                    onclick="closeModal(); ClinicScene.releaseAnimal(${bedIndex})">
              🌊 放归大海
            </button>
          ` : ''}
        </div>
      `
    );
  },
  
  releaseAnimal(bedIndex) {
    if (releaseAnimal(bedIndex)) {
      this.render();
      updateStatsUI();
    }
  },
  
  upgrade() {
    if (upgradeClinic()) {
      this.render();
      updateStatsUI();
    }
  }
};

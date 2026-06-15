const WarehouseScene = {
  activeTab: 'items',
  
  render() {
    const container = document.getElementById('scene-container');
    
    const slotsHtml = this.renderInventory();
    const shopHtml = this.renderShop();
    const sellHtml = this.renderSell();
    const upgradeHtml = this.renderUpgrade();
    
    const decorationHtml = this.renderDecorations();
    
    container.innerHTML = `
      <div class="scene warehouse-scene">
        <div class="card">
          <h2>📦 仓库</h2>
          <div class="flex-between mb-16">
            <p style="color: #78909C;">
              容量：${getInventoryCount()} / ${GameState.inventoryCapacity}
            </p>
            <div style="display: flex; gap: 8px;">
              <button class="btn ${this.activeTab === 'items' ? 'btn-primary' : 'btn-secondary'}" 
                      onclick="WarehouseScene.switchTab('items')">
                物品
              </button>
              <button class="btn ${this.activeTab === 'shop' ? 'btn-primary' : 'btn-secondary'}" 
                      onclick="WarehouseScene.switchTab('shop')">
                商店
              </button>
              <button class="btn ${this.activeTab === 'sell' ? 'btn-primary' : 'btn-secondary'}" 
                      onclick="WarehouseScene.switchTab('sell')">
                出售
              </button>
              <button class="btn ${this.activeTab === 'decor' ? 'btn-primary' : 'btn-secondary'}" 
                      onclick="WarehouseScene.switchTab('decor')">
                装饰
              </button>
            </div>
          </div>
          
          <div class="health-bar mb-16">
            <div class="health-fill" 
                 style="width: ${(getInventoryCount() / GameState.inventoryCapacity) * 100}%; 
                        background: linear-gradient(90deg, #BA68C8, #8E24AA);">
            </div>
          </div>
          
          ${this.activeTab === 'items' ? slotsHtml : ''}
          ${this.activeTab === 'shop' ? shopHtml : ''}
          ${this.activeTab === 'sell' ? sellHtml : ''}
          ${this.activeTab === 'decor' ? decorationHtml : ''}
        </div>
        
        ${this.activeTab === 'items' ? upgradeHtml : ''}
      </div>
    `;
  },
  
  switchTab(tab) {
    this.activeTab = tab;
    this.render();
  },
  
  renderInventory() {
    const items = Object.entries(GameState.inventory);
    
    if (items.length === 0) {
      return `
        <div class="empty-state">
          <div class="empty-state-icon">📦</div>
          <div class="empty-state-text">仓库是空的，去海边收集一些漂流物吧~</div>
        </div>
      `;
    }
    
    const itemsHtml = items.map(([itemId, count]) => {
      const item = ItemData[itemId];
      if (!item) return '';
      
      return `
        <div class="warehouse-slot filled" onclick="WarehouseScene.showItemDetail('${itemId}')"
             title="${item.description}">
          <span class="slot-emoji">${item.emoji}</span>
          <span class="slot-count">×${count}</span>
        </div>
      `;
    }).join('');
    
    const emptySlots = GameState.inventoryCapacity - getInventoryCount();
    const emptySlotsHtml = Array(Math.min(emptySlots, 12)).fill(0).map(() => `
      <div class="warehouse-slot">
        <span style="color: #CFD8DC; font-size: 24px;">·</span>
      </div>
    `).join('');
    
    return `
      <div class="warehouse-grid">
        ${itemsHtml}
        ${emptySlotsHtml}
      </div>
    `;
  },
  
  renderShop() {
    const buyableItems = ['bandage', 'antiseptic', 'towel', 'medicine', 'food_fish', 'food_kelp'];
    
    const itemsHtml = buyableItems.map(itemId => {
      const item = ItemData[itemId];
      return `
        <div class="item-card" style="cursor: pointer;" 
             onclick="WarehouseScene.buyItem('${itemId}')">
          <div class="item-emoji">${item.emoji}</div>
          <div class="item-name">${item.name}</div>
          <div style="color: #FF9800; font-size: 13px; margin-top: 4px;">🐚 ${item.price}</div>
          <div style="font-size: 11px; color: #78909C; margin-top: 4px;">
            已有: ${GameState.inventory[itemId] || 0}
          </div>
        </div>
      `;
    }).join('');
    
    return `
      <p style="color: #78909C; margin-bottom: 12px;">点击物品购买</p>
      <div class="grid grid-4">
        ${itemsHtml}
      </div>
    `;
  },
  
  renderSell() {
    const items = Object.entries(GameState.inventory).filter(([itemId]) => {
      const item = ItemData[itemId];
      return item && (item.type === 'material' || item.sellPrice);
    });
    
    if (items.length === 0) {
      return `
        <div class="empty-state">
          <div class="empty-state-icon">💰</div>
          <div class="empty-state-text">没有可出售的物品，去收集漂流物吧~</div>
        </div>
      `;
    }
    
    const itemsHtml = items.map(([itemId, count]) => {
      const item = ItemData[itemId];
      const sellPrice = item.sellPrice || Math.floor(item.price / 2);
      
      return `
        <div class="item-card" style="cursor: pointer;" 
             onclick="WarehouseScene.sellItem('${itemId}')">
          <div class="item-emoji">${item.emoji}</div>
          <div class="item-name">${item.name}</div>
          <div style="color: #66BB6A; font-size: 13px; margin-top: 4px;">+🐚 ${sellPrice}/个</div>
          <div style="font-size: 11px; color: #78909C; margin-top: 4px;">
            数量: ${count}
          </div>
        </div>
      `;
    }).join('');
    
    return `
      <p style="color: #78909C; margin-bottom: 12px;">点击物品出售</p>
      <div class="grid grid-4">
        ${itemsHtml}
      </div>
    `;
  },
  
  renderUpgrade() {
    const cost = 80 + Math.floor(GameState.inventoryCapacity / 20) * 40;
    
    return `
      <div class="card upgrade-panel">
        <h2 style="margin-bottom: 12px;">🔧 仓库升级</h2>
        <div class="flex-between">
          <div>
            <p style="color: #78909C; margin-bottom: 4px;">
              当前容量：${GameState.inventoryCapacity} 格
            </p>
            <p style="color: #FF9800; font-weight: bold;">
              💰 ${cost} 贝壳币 → +10格
            </p>
          </div>
          <button class="btn btn-primary" onclick="WarehouseScene.upgrade()">
            升级扩容
          </button>
        </div>
      </div>
    `;
  },
  
  renderDecorations() {
    const decorHtml = Decorations.map(deco => {
      const owned = GameState.unlockedDecorations.includes(deco.id);
      const active = GameState.decoration === deco.id;
      
      return `
        <div class="decoration-item ${active ? 'active' : ''}" 
             onclick="WarehouseScene.buyDecoration('${deco.id}')"
             style="${!owned && deco.price > 0 ? 'opacity: 0.7;' : ''}">
          <div class="decoration-emoji">${deco.emoji}</div>
          <div class="decoration-name">${deco.name}</div>
          ${!owned && deco.price > 0 ? `
            <div style="font-size: 11px; color: #FF9800; margin-top: 2px;">🐚 ${deco.price}</div>
          ` : owned ? `
            <div style="font-size: 11px; color: #4CAF50; margin-top: 2px;">${active ? '使用中' : '已拥有'}</div>
          ` : `
            <div style="font-size: 11px; color: #4CAF50; margin-top: 2px;">${active ? '使用中' : '默认'}</div>
          `}
        </div>
      `;
    }).join('');
    
    return `
      <p style="color: #78909C; margin-bottom: 12px;">用装饰品点缀你的救助站吧~</p>
      <div class="decoration-items">
        ${decorHtml}
      </div>
    `;
  },
  
  showItemDetail(itemId) {
    const item = ItemData[itemId];
    const count = GameState.inventory[itemId] || 0;
    
    if (!item) return;
    
    showModal(
      `${item.emoji} ${item.name}`,
      `
        <div class="text-center">
          <div style="font-size: 64px; margin-bottom: 16px;">${item.emoji}</div>
          <p style="color: #78909C; margin-bottom: 16px;">${item.description}</p>
          <div style="background: #F5F5F5; padding: 12px; border-radius: 10px;">
            <p>数量：<strong>${count}</strong></p>
            ${item.effect ? `
              <p style="margin-top: 4px;">效果：恢复 <strong>${item.effect.health || 0}</strong> 点健康</p>
            ` : ''}
          </div>
        </div>
      `
    );
  },
  
  buyItem(itemId) {
    if (buyItem(itemId)) {
      this.render();
      updateStatsUI();
    }
  },
  
  sellItem(itemId) {
    if (sellItem(itemId, 1)) {
      this.render();
      updateStatsUI();
    }
  },
  
  upgrade() {
    if (upgradeWarehouse()) {
      this.render();
      updateStatsUI();
    }
  },
  
  buyDecoration(decoId) {
    if (buyDecoration(decoId)) {
      this.render();
      updateStatsUI();
    }
  }
};

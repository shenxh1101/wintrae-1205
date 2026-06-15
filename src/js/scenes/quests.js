const QuestsScene = {
  render() {
    const container = document.getElementById('scene-container');
    
    const dailyQuestsHtml = this.renderDailyQuests();
    
    const statsHtml = this.renderStats();
    
    container.innerHTML = `
      <div class="scene quests-scene">
        <div class="card">
          <h2>📋 每日任务</h2>
          <p style="color: #78909C; margin-bottom: 16px;">
            完成每日任务获取丰厚奖励！任务每天刷新。
          </p>
          ${dailyQuestsHtml}
        </div>
        
        <div class="card">
          <h2>📊 今日数据</h2>
          ${statsHtml}
        </div>
        
        <div class="card">
          <h2>🏅 总览</h2>
          <div class="grid grid-4">
            <div style="text-align: center; padding: 16px; background: #E3F2FD; border-radius: 12px;">
              <div style="font-size: 32px; margin-bottom: 8px;">🐢</div>
              <div style="font-size: 24px; font-weight: bold; color: #1976D2;">${GameState.discoveredAnimals.length}</div>
              <div style="font-size: 12px; color: #78909C;">发现种类</div>
            </div>
            <div style="text-align: center; padding: 16px; background: #E8F5E9; border-radius: 12px;">
              <div style="font-size: 32px; margin-bottom: 8px;">🌊</div>
              <div style="font-size: 24px; font-weight: bold; color: #388E3C;">${GameState.releasedAnimals.length}</div>
              <div style="font-size: 12px; color: #78909C;">累计放归</div>
            </div>
          </div>
          <div style="text-align: center; padding: 16px; background: #FFF3E0; border-radius: 12px;">
            <div style="font-size: 32px; margin-bottom: 8px;">⭐</div>
            <div style="font-size: 24px; font-weight: bold; color: #F57C00;">${GameState.reputation}</div>
            <div style="font-size: 12px; color: #78909C;">总声望</div>
          </div>
          <div style="text-align: center; padding: 16px; background: #F3E5F5; border-radius: 12px;">
            <div style="font-size: 32px; margin-bottom: 8px;">📅</div>
            <div style="font-size: 24px; font-weight: bold; color: #7B1FA2;">${GameState.day}</div>
            <div style="font-size: 12px; color: #78909C;">经营天数</div>
          </div>
        </div>
      </div>
    `;
  },
  
  renderDailyQuests() {
    const quests = GameState.dailyQuests;
    
    if (quests.length === 0) {
      return `
        <div class="empty-state">
          <div class="empty-state-icon">📋</div>
          <div class="empty-state-text">暂无任务，明天再来看看吧~</div>
        </div>
      `;
    }
    
    return quests.map((quest, index) => {
      const progressPercent = (quest.progress / quest.target) * 100;
      const isCompleted = quest.completed;
      const isClaimed = quest.claimed;
      
      return `
        <div class="quest-item ${isCompleted ? 'completed' : ''}">
          <div class="quest-info">
            <h3>${quest.title}</h3>
            <p>${quest.description}</p>
            <div class="quest-progress">
              <div class="health-bar">
                <div class="health-fill" 
                     style="width: ${Math.min(progressPercent, 100)}%; 
                            background: ${isCompleted ? '#66BB6A' : '#42A5F5'};">
                </div>
              </div>
              <p style="font-size: 12px; color: #78909C; margin-top: 4px;">
                进度：${quest.progress} / ${quest.target}
              </p>
            </div>
          </div>
          <div class="quest-reward">
            <div class="reward-item">
              ⭐ ${quest.reward.reputation}
            </div>
            <div class="reward-item" style="margin-top: 4px;">
              🐚 ${quest.reward.coins}
            </div>
            <div style="margin-top: 12px;">
              ${isClaimed 
                ? '<span style="color: #9E9E9E; font-size: 13px;">已领取</span>'
                : isCompleted 
                  ? `<button class="btn btn-primary" onclick="QuestsScene.claimReward(${index})">领取</button>`
                  : '<span style="color: #BDBDBD; font-size: 13px;">进行中</span>'
              }
            </div>
          </div>
        </div>
      `;
    }).join('');
  },
  
  renderStats() {
    return `
      <div class="grid grid-4">
        <div style="text-align: center; padding: 12px; background: #FFF3E0; border-radius: 10px;">
          <div style="font-size: 20px;">🚑</div>
          <div style="font-weight: bold; color: #E65100; font-size: 18px;">${GameState.todayRescued}</div>
          <div style="font-size: 11px; color: #78909C;">救助动物</div>
        </div>
        <div style="text-align: center; padding: 12px; background: #E8F5E9; border-radius: 10px;">
          <div style="font-size: 20px;">💚</div>
          <div style="font-weight: bold; color: #2E7D32; font-size: 18px;">${GameState.todayHealed}</div>
          <div style="font-size: 11px; color: #78909C;">治愈动物</div>
        </div>
        <div style="text-align: center; padding: 12px; background: #E3F2FD; border-radius: 10px;">
          <div style="font-size: 20px;">🌊</div>
          <div style="font-weight: bold; color: #1565C0; font-size: 18px;">${GameState.todayReleased}</div>
          <div style="font-size: 11px; color: #78909C;">放归动物</div>
        </div>
        <div style="text-align: center; padding: 12px; background: #FFF9C4; border-radius: 10px;">
          <div style="font-size: 20px;">💰</div>
          <div style="font-weight: bold; color: #F57F17; font-size: 18px;">${GameState.todayEarned}</div>
          <div style="font-size: 11px; color: #78909C;">今日收入</div>
        </div>
      </div>
    `;
  },
  
  claimReward(index) {
    if (claimQuestReward(index)) {
      this.render();
      updateStatsUI();
    }
  }
};

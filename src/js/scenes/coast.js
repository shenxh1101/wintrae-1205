const CoastScene = {
  render() {
    const container = document.getElementById('scene-container');
    const weather = WeatherTypes[GameState.weather];
    
    let festivalBanner = '';
    if (GameState.currentFestival) {
      const festival = FestivalEvents[GameState.currentFestival];
      festivalBanner = `
        <div class="event-banner">
          <div class="event-icon">${festival.icon}</div>
          <div class="event-info">
            <h3>${festival.name}进行中！</h3>
            <p>${festival.description}</p>
            <p style="font-size: 12px; margin-top: 4px;">剩余 ${GameState.festivalDaysLeft} 天</p>
          </div>
        </div>
      `;
    }
    
    let skyClass = 'sunny';
    let skyContent = '<div class="sun">☀️</div>';
    
    if (weather.id === 'cloudy') {
      skyClass = 'cloudy';
      skyContent = `
        <div class="cloud">☁️</div>
        <div class="cloud">☁️</div>
        <div class="cloud">⛅</div>
      `;
    } else if (weather.id === 'rainy' || weather.id === 'stormy') {
      skyClass = 'rainy';
      skyContent = weather.id === 'stormy' 
        ? '<div style="position:absolute;top:20px;right:100px;font-size:50px;">⛈️</div>'
        : '<div style="position:absolute;top:30px;right:100px;font-size:50px;">🌧️</div>';
    }
    
    const animalsHtml = GameState.coastAnimals.map((animal, index) => `
      <div class="coast-animal" 
           style="left: ${animal.positionX}%; animation-delay: ${index * 0.3}s;"
           onclick="CoastScene.rescueAnimal(${index})"
           title="${animal.name} - ${animal.injury}">
        ${animal.emoji}
      </div>
    `).join('');
    
    const driftwoodHtml = GameState.coastDriftwood.map((item, index) => {
      const itemData = ItemData[item.itemId];
      return `
        <div class="driftwood" 
             style="left: ${item.positionX}%; bottom: ${item.positionY}%;"
             onclick="CoastScene.collectDriftwood(${index})"
             title="${itemData.name}">
          ${itemData.emoji}
        </div>
      `;
    }).join('');
    
    container.innerHTML = `
      <div class="scene coast-scene">
        ${festivalBanner}
        
        <div class="card" style="min-height: 500px; position: relative; overflow: hidden;">
          <div class="coast-bg">
            <div class="sky ${skyClass}">
              ${skyContent}
            </div>
            <div class="sea">
              <div class="waves"></div>
            </div>
            <div class="beach">
            </div>
          </div>
          
          <div class="coast-animals">
            ${animalsHtml}
          </div>
          
          ${driftwoodHtml}
          
          <div class="coast-controls">
            <button class="btn btn-secondary" onclick="CoastScene.refreshCoast()">
              🔍 巡查海岸
            </button>
          </div>
          
          <div style="position: absolute; top: 20px; left: 20px; z-index: 20;">
            <div style="background: rgba(255,255,255,0.9); padding: 12px 20px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
              <div style="font-weight: bold; color: #37474F; margin-bottom: 4px;">
                ${weather.icon} ${weather.name}
              </div>
              <div style="font-size: 12px; color: #78909C;">
                ${weather.description}
              </div>
            </div>
          </div>
        </div>
        
        <div class="grid grid-2">
          <div class="card">
            <h2>🐚 今日发现</h2>
            <div class="flex-between mb-8">
              <span style="color: #78909C;">受伤动物</span>
              <span style="font-weight: bold; color: #EF5350;">${GameState.coastAnimals.length} 只</span>
            </div>
            <div class="flex-between">
              <span style="color: #78909C;">漂流物</span>
              <span style="font-weight: bold; color: #2196F3;">${GameState.coastDriftwood.length} 件</span>
            </div>
          </div>
          
          <div class="card">
            <h2>💡 小提示</h2>
            <p style="color: #78909C; line-height: 1.8; font-size: 14px;">
              ${weather.id === 'stormy' 
                ? '暴风雨天气不适合长时间逗留，但海岸上可能有被冲上来的稀有动物和漂流物哦！'
                : weather.id === 'rainy'
                ? '雨天会有更多漂流物，也更容易发现稀有的海洋生物。记得带好雨具~'
                : '阳光明媚的日子，动物们都出来活动啦！多去海边走走说不定会有新发现。'}
            </p>
          </div>
        </div>
      </div>
    `;
  },
  
  rescueAnimal(index) {
    if (rescueCoastAnimal(index)) {
      this.render();
      updateStatsUI();
    }
  },
  
  collectDriftwood(index) {
    if (collectDriftwood(index)) {
      this.render();
      updateStatsUI();
    }
  },
  
  refreshCoast() {
    if (GameState.coastScanned) {
      showToast('今天已经巡查过了，明天再来吧~', 'warning');
      return;
    }
    
    GameState.coastScanned = true;
    generateCoastContent();
    this.render();
    showToast('巡查完成！发现了一些新东西', 'success');
    saveGame();
  }
};

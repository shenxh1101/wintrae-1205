const Game = {
  scenes: {
    coast: CoastScene,
    clinic: ClinicScene,
    warehouse: WarehouseScene,
    collection: CollectionScene,
    quests: QuestsScene
  },
  
  init() {
    this.setupEventListeners();
    
    const hasSave = localStorage.getItem('islandRescueSave') !== null;
    if (hasSave) {
      document.getElementById('btn-continue').style.display = 'block';
    }
    
    this.addStartDecorations();
  },
  
  addStartDecorations() {
    const startScreen = document.getElementById('start-screen');
    for (let i = 0; i < 3; i++) {
      const cloud = document.createElement('div');
      cloud.className = 'cloud-start';
      cloud.textContent = '☁️';
      startScreen.appendChild(cloud);
    }
    
    const wave = document.createElement('div');
    wave.className = 'wave-bottom';
    startScreen.appendChild(wave);
  },
  
  startNewGame() {
    localStorage.removeItem('islandRescueSave');
    initGameState();
    this.enterGame();
    showToast('欢迎来到海岛救助站！', 'success');
    this.showTutorial();
  },
  
  continueGame() {
    if (loadGame()) {
      this.enterGame();
      showToast('欢迎回来！', 'success');
    } else {
      showToast('没有找到存档，开始新游戏吧~', 'warning');
      this.startNewGame();
    }
  },
  
  enterGame() {
    document.getElementById('start-screen').classList.add('hidden');
    this.switchScene(GameState.currentScene || 'coast');
    updateStatsUI();
  },
  
  showTutorial() {
    setTimeout(() => {
      showModal(
        '🐢 欢迎来到海岛救助站！',
        `
          <div style="line-height: 1.8; color: #546E7A;">
            <p style="margin-bottom: 12px;">你现在是这座海岛救助站的管理员啦！你的任务是：</p>
            <ul style="list-style: none; padding: 0;">
              <li style="margin-bottom: 8px;">🌊 <strong>海岸</strong> - 巡查海岸，发现受伤的动物和漂流物</li>
              <li style="margin-bottom: 8px;">🏥 <strong>诊疗室</strong> - 用工具治疗受伤的动物</li>
              <li style="margin-bottom: 8px;">📦 <strong>仓库</strong> - 管理物资，购买道具</li>
              <li style="margin-bottom: 8px;">📖 <strong>图鉴</strong> - 查看收集的动物和故事</li>
              <li>📋 <strong>任务</strong> - 完成每日任务获得奖励</li>
            </ul>
            <p style="margin-top: 16px;">小动物们都在等着你哦~ 快去吧！</p>
          </div>
        `,
        '开始冒险！'
      );
    }, 500);
  },
  
  setupEventListeners() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const scene = btn.dataset.scene;
        this.switchScene(scene);
      });
    });
    
    document.getElementById('btn-next-day').addEventListener('click', () => {
      this.nextDay();
    });
  },
  
  switchScene(sceneName) {
    if (!this.scenes[sceneName]) return;
    
    GameState.currentScene = sceneName;
    updateNavButtons(sceneName);
    this.scenes[sceneName].render();
    
    saveGame();
  },
  
  nextDay() {
    showModal(
      '🌅 进入下一天？',
      `
        <div class="text-center">
          <p style="color: #78909C; margin-bottom: 16px;">
            确定要结束今天，进入下一天吗？
          </p>
          <div style="background: #F5F5F5; padding: 16px; border-radius: 12px; text-align: left;">
            <p style="margin-bottom: 8px;">📅 今天是第 <strong>${GameState.day}</strong> 天</p>
            <p style="margin-bottom: 8px;">🚑 救助了 <strong>${GameState.todayRescued}</strong> 只动物</p>
            <p style="margin-bottom: 8px;">💚 治愈了 <strong>${GameState.todayHealed}</strong> 只动物</p>
            <p>🌊 放归了 <strong>${GameState.todayReleased}</strong> 只动物</p>
          </div>
        </div>
      `,
      '取消'
    );
    
    setTimeout(() => {
      const modalFooter = document.querySelector('.modal-footer');
      if (modalFooter) {
        const confirmBtn = document.createElement('button');
        confirmBtn.className = 'btn btn-primary';
        confirmBtn.style.marginLeft = '12px';
        confirmBtn.textContent = '确认 ▶';
        confirmBtn.onclick = () => {
          closeModal();
          this.doNextDay();
        };
        modalFooter.appendChild(confirmBtn);
      }
    }, 10);
  },
  
  doNextDay() {
    nextDay();
    updateStatsUI();
    
    const currentScene = this.scenes[GameState.currentScene];
    if (currentScene && currentScene.render) {
      currentScene.render();
    }
    
    showToast(`第 ${GameState.day} 天开始了！`, 'info');
    
    const weather = WeatherTypes[GameState.weather];
    setTimeout(() => {
      showToast(`今天天气：${weather.icon} ${weather.name}`, 'info');
    }, 1000);
    
    if (GameState.currentFestival) {
      const festival = FestivalEvents[GameState.currentFestival];
      setTimeout(() => {
        showToast(`${festival.icon} ${festival.name}进行中！`, 'success');
      }, 2000);
    }
  },
  
  refreshCurrentScene() {
    const currentScene = this.scenes[GameState.currentScene];
    if (currentScene && currentScene.render) {
      currentScene.render();
    }
  }
};

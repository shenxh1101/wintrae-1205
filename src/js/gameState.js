const GameState = {
  day: 1,
  coins: 100,
  reputation: 0,
  weather: 'sunny',
  currentScene: 'coast',
  
  inventory: {},
  inventoryCapacity: 20,
  
  clinicBeds: [null, null, null],
  maxBeds: 3,
  
  discoveredAnimals: [],
  releasedAnimals: [],
  
  dailyQuests: [],
  
  currentFestival: null,
  festivalDaysLeft: 0,
  
  decoration: 'none',
  unlockedDecorations: ['none'],
  
  todayRescued: 0,
  todayHealed: 0,
  todayReleased: 0,
  todayEarned: 0,
  
  coastAnimals: [],
  coastDriftwood: [],
  coastScanned: false
};

function initGameState() {
  GameState.inventory = {
    bandage: 3,
    antiseptic: 2,
    towel: 3,
    food_fish: 5,
    food_kelp: 5
  };
  
  GameState.weather = getRandomWeather(GameState.day);
  GameState.dailyQuests = generateDailyQuests(GameState.day);
  GameState.currentFestival = checkFestival(GameState.day);
  if (GameState.currentFestival) {
    GameState.festivalDaysLeft = FestivalEvents[GameState.currentFestival].duration;
  }
  
  generateCoastContent();
}

function saveGame() {
  try {
    localStorage.setItem('islandRescueSave', JSON.stringify(GameState));
    return true;
  } catch (e) {
    console.error('保存失败:', e);
    return false;
  }
}

function loadGame() {
  try {
    const saved = localStorage.getItem('islandRescueSave');
    if (saved) {
      Object.assign(GameState, JSON.parse(saved));
      return true;
    }
  } catch (e) {
    console.error('读取失败:', e);
  }
  return false;
}

function addItem(itemId, count = 1) {
  const currentCount = getInventoryCount();
  if (currentCount + count > GameState.inventoryCapacity) {
    showToast('仓库空间不足！', 'error');
    return false;
  }
  
  if (!GameState.inventory[itemId]) {
    GameState.inventory[itemId] = 0;
  }
  GameState.inventory[itemId] += count;
  
  if (ItemData[itemId] && MaterialItems.includes(itemId)) {
    updateQuestProgress(GameState.dailyQuests, 'collect', count, itemId);
  }
  
  saveGame();
  return true;
}

function removeItem(itemId, count = 1) {
  if (!GameState.inventory[itemId] || GameState.inventory[itemId] < count) {
    return false;
  }
  
  GameState.inventory[itemId] -= count;
  if (GameState.inventory[itemId] <= 0) {
    delete GameState.inventory[itemId];
  }
  
  saveGame();
  return true;
}

function hasItem(itemId, count = 1) {
  return (GameState.inventory[itemId] || 0) >= count;
}

function getInventoryCount() {
  let total = 0;
  for (const itemId in GameState.inventory) {
    total += GameState.inventory[itemId];
  }
  return total;
}

function addCoins(amount) {
  let multiplier = 1;
  if (GameState.currentFestival && FestivalEvents[GameState.currentFestival].effects.coinsMultiplier) {
    multiplier = FestivalEvents[GameState.currentFestival].effects.coinsMultiplier;
  }
  const finalAmount = Math.floor(amount * multiplier);
  GameState.coins += finalAmount;
  GameState.todayEarned += finalAmount;
  updateQuestProgress(GameState.dailyQuests, 'earn', finalAmount);
  saveGame();
  return finalAmount;
}

function spendCoins(amount) {
  if (GameState.coins < amount) {
    return false;
  }
  GameState.coins -= amount;
  saveGame();
  return true;
}

function addReputation(amount) {
  let multiplier = 1;
  if (GameState.currentFestival && FestivalEvents[GameState.currentFestival].effects.reputationMultiplier) {
    multiplier = FestivalEvents[GameState.currentFestival].effects.reputationMultiplier;
  }
  const finalAmount = Math.floor(amount * multiplier);
  GameState.reputation += finalAmount;
  saveGame();
  return finalAmount;
}

function addAnimalToClinic(animalInstance) {
  const emptyIndex = GameState.clinicBeds.findIndex(bed => bed === null);
  if (emptyIndex === -1) {
    showToast('诊疗室没有空位了！', 'error');
    return false;
  }
  
  animalInstance.status = 'recovering';
  animalInstance.bedIndex = emptyIndex;
  GameState.clinicBeds[emptyIndex] = animalInstance;
  
  if (!GameState.discoveredAnimals.includes(animalInstance.id)) {
    GameState.discoveredAnimals.push(animalInstance.id);
    showToast(`🎉 发现新动物：${animalInstance.name}！已记录到图鉴中`, 'success');
    
    if (animalInstance.rarity === 'rare' || animalInstance.rarity === 'legendary') {
      updateQuestProgress(GameState.dailyQuests, 'discover_rare', 1);
    }
  }
  
  GameState.todayRescued++;
  updateQuestProgress(GameState.dailyQuests, 'rescue', 1);
  
  saveGame();
  return true;
}

function healAnimal(bedIndex, itemId) {
  const animal = GameState.clinicBeds[bedIndex];
  if (!animal || !itemId) return false;
  
  const item = ItemData[itemId];
  if (!item || !item.effect || !item.effect.health) return false;
  
  if (!hasItem(itemId)) {
    showToast(`${item.name}不够了！`, 'error');
    return false;
  }
  
  removeItem(itemId, 1);
  
  let healAmount = item.effect.health;
  if (GameState.currentFestival && FestivalEvents[GameState.currentFestival].effects.foodEffectiveness && item.type === 'food') {
    healAmount = Math.floor(healAmount * FestivalEvents[GameState.currentFestival].effects.foodEffectiveness);
  }
  
  animal.currentHealth = Math.min(animal.currentHealth + healAmount, animal.baseHealth);
  
  if (animal.currentHealth >= animal.baseHealth) {
    animal.status = 'healthy';
    GameState.todayHealed++;
    updateQuestProgress(GameState.dailyQuests, 'heal', 1);
    showToast(`✨ ${animal.name}已经完全康复了！`, 'success');
  } else {
    showToast(`使用了${item.name}，恢复了${healAmount}点健康值`, 'info');
  }
  
  saveGame();
  return true;
}

function releaseAnimal(bedIndex) {
  const animal = GameState.clinicBeds[bedIndex];
  if (!animal || animal.status !== 'healthy') return false;
  
  const repReward = addReputation(animal.reward.reputation);
  const coinReward = addCoins(animal.reward.coins);
  
  GameState.releasedAnimals.push({
    ...animal,
    releasedDay: GameState.day
  });
  
  GameState.clinicBeds[bedIndex] = null;
  GameState.todayReleased++;
  updateQuestProgress(GameState.dailyQuests, 'release', 1);
  
  showModal(
    `🎉 放归成功！`,
    `
      <div class="text-center">
        <div style="font-size: 80px; margin-bottom: 20px;">${animal.emoji}</div>
        <h3 style="color: #37474F; margin-bottom: 12px;">${animal.name}回到了大海的怀抱</h3>
        <p style="color: #78909C; margin-bottom: 20px;">${animal.story}</p>
        <div class="flex gap-16" style="justify-content: center;">
          <div class="reward-item">⭐ +${repReward} 声望</div>
          <div class="reward-item">🐚 +${coinReward} 贝壳币</div>
        </div>
      </div>
    `,
    '太好了！'
  );
  
  saveGame();
  return true;
}

function generateCoastContent() {
  const weather = WeatherTypes[GameState.weather];
  let animalCount = Math.floor(2 + Math.random() * 3 * weather.effect.animalSpawnRate);
  let driftwoodCount = Math.floor(3 + Math.random() * 4 * weather.effect.driftwoodSpawnRate);
  
  if (weather.effect.strandedAnimals) {
    animalCount += 2;
  }
  
  if (GameState.currentFestival && FestivalEvents[GameState.currentFestival].effects.animalSpawnRate) {
    animalCount = Math.floor(animalCount * FestivalEvents[GameState.currentFestival].effects.animalSpawnRate);
  }
  
  GameState.coastAnimals = [];
  for (let i = 0; i < animalCount; i++) {
    const animal = getRandomAnimal(GameState.weather);
    animal.positionX = 10 + Math.random() * 80;
    GameState.coastAnimals.push(animal);
  }
  
  GameState.coastDriftwood = [];
  for (let i = 0; i < driftwoodCount; i++) {
    const itemId = getRandomDriftwood();
    GameState.coastDriftwood.push({
      itemId,
      positionX: 5 + Math.random() * 90,
      positionY: 50 + Math.random() * 30
    });
  }
  
  GameState.coastScanned = false;
}

function rescueCoastAnimal(index) {
  const animal = GameState.coastAnimals[index];
  if (!animal) return false;
  
  if (addAnimalToClinic(animal)) {
    GameState.coastAnimals.splice(index, 1);
    showToast(`救助了一只${animal.name}！`, 'success');
    saveGame();
    return true;
  }
  return false;
}

function collectDriftwood(index) {
  const driftwood = GameState.coastDriftwood[index];
  if (!driftwood) return false;
  
  const item = ItemData[driftwood.itemId];
  if (addItem(driftwood.itemId, 1)) {
    GameState.coastDriftwood.splice(index, 1);
    showToast(`捡到了${item.name}！`, 'success');
    saveGame();
    return true;
  }
  return false;
}

function nextDay() {
  GameState.day++;
  GameState.todayRescued = 0;
  GameState.todayHealed = 0;
  GameState.todayReleased = 0;
  GameState.todayEarned = 0;
  
  GameState.weather = getRandomWeather(GameState.day);
  
  updateClinicRecovery();
  
  GameState.dailyQuests = generateDailyQuests(GameState.day);
  
  if (GameState.festivalDaysLeft > 0) {
    GameState.festivalDaysLeft--;
    if (GameState.festivalDaysLeft <= 0) {
      showToast(`${FestivalEvents[GameState.currentFestival].name}结束了`, 'info');
      GameState.currentFestival = null;
    }
  } else {
    const festival = checkFestival(GameState.day);
    if (festival) {
      GameState.currentFestival = festival;
      GameState.festivalDaysLeft = FestivalEvents[festival].duration;
      showToast(`🎉 ${FestivalEvents[festival].name}开始了！`, 'success');
    }
  }
  
  generateCoastContent();
  
  saveGame();
}

function updateClinicRecovery() {
  const weather = WeatherTypes[GameState.weather];
  
  GameState.clinicBeds.forEach((animal, index) => {
    if (!animal) return;
    
    let recoveryPerDay = Math.floor(animal.baseHealth / animal.recoveryTime);
    
    if (weather.effect.recoveryBonus < 0) {
      recoveryPerDay = Math.floor(recoveryPerDay * 0.5);
    }
    
    if (GameState.currentFestival && FestivalEvents[GameState.currentFestival].effects.recoverySpeed) {
      recoveryPerDay = Math.floor(recoveryPerDay * FestivalEvents[GameState.currentFestival].effects.recoverySpeed);
    }
    
    if (animal.status === 'recovering') {
      animal.currentHealth = Math.min(animal.currentHealth + recoveryPerDay, animal.baseHealth);
      animal.recoveryDays++;
      
      if (animal.currentHealth >= animal.baseHealth) {
        animal.status = 'healthy';
        GameState.todayHealed++;
        showToast(`✨ ${animal.name}康复了！可以放归了`, 'success');
      }
    }
  });
}

function upgradeWarehouse() {
  const cost = 80 + Math.floor(GameState.inventoryCapacity / 20) * 40;
  if (spendCoins(cost)) {
    GameState.inventoryCapacity += 10;
    showToast(`仓库扩容成功！当前容量：${GameState.inventoryCapacity}`, 'success');
    saveGame();
    return true;
  } else {
    showToast('贝壳币不足！', 'error');
    return false;
  }
}

function upgradeClinic() {
  const cost = 100 + (GameState.maxBeds - 3) * 80;
  if (spendCoins(cost)) {
    GameState.clinicBeds.push(null);
    GameState.maxBeds++;
    showToast(`诊疗室扩建成功！当前照护位：${GameState.maxBeds}`, 'success');
    saveGame();
    return true;
  } else {
    showToast('贝壳币不足！', 'error');
    return false;
  }
}

function buyItem(itemId) {
  const item = ItemData[itemId];
  if (!item || item.type === 'material') return false;
  
  if (spendCoins(item.price)) {
    addItem(itemId, 1);
    showToast(`购买了${item.name}！`, 'success');
    return true;
  } else {
    showToast('贝壳币不足！', 'error');
    return false;
  }
}

function sellItem(itemId, count = 1) {
  const item = ItemData[itemId];
  if (!item) return false;
  
  const sellPrice = item.sellPrice || Math.floor(item.price / 2);
  
  if (removeItem(itemId, count)) {
    const earned = addCoins(sellPrice * count);
    showToast(`卖出了${item.name}，获得${earned}贝壳币`, 'success');
    return true;
  }
  return false;
}

function buyDecoration(decorationId) {
  const deco = Decorations.find(d => d.id === decorationId);
  if (!deco) return false;
  
  if (GameState.unlockedDecorations.includes(decorationId)) {
    GameState.decoration = decorationId;
    saveGame();
    return true;
  }
  
  if (spendCoins(deco.price)) {
    GameState.unlockedDecorations.push(decorationId);
    GameState.decoration = decorationId;
    showToast(`解锁了新装饰：${deco.name}！`, 'success');
    saveGame();
    return true;
  } else {
    showToast('贝壳币不足！', 'error');
    return false;
  }
}

function claimQuestReward(questIndex) {
  const quest = GameState.dailyQuests[questIndex];
  if (!quest || !quest.completed || quest.claimed) return false;
  
  const repReward = addReputation(quest.reward.reputation);
  const coinReward = addCoins(quest.reward.coins);
  
  quest.claimed = true;
  
  showToast(`任务完成！获得 ⭐${repReward} 🐚${coinReward}`, 'success');
  saveGame();
  return true;
}

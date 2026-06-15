const WeatherTypes = {
  sunny: {
    id: 'sunny',
    name: '晴天',
    icon: '☀️',
    description: '阳光明媚，适合出海巡查',
    effect: {
      animalSpawnRate: 1.0,
      driftwoodSpawnRate: 1.0,
      recoveryBonus: 0
    }
  },
  cloudy: {
    id: 'cloudy',
    name: '多云',
    icon: '⛅',
    description: '天气阴沉，动物们可能躲起来了',
    effect: {
      animalSpawnRate: 0.8,
      driftwoodSpawnRate: 1.2,
      recoveryBonus: 0
    }
  },
  rainy: {
    id: 'rainy',
    name: '雨天',
    icon: '🌧️',
    description: '下雨了，会有更多漂流物，也可能发现稀有动物',
    effect: {
      animalSpawnRate: 0.7,
      driftwoodSpawnRate: 1.5,
      recoveryBonus: -1,
      rareAnimalBonus: true
    }
  },
  stormy: {
    id: 'stormy',
    name: '暴风雨',
    icon: '⛈️',
    description: '暴风雨天气！不适合出海，但岸上可能有被冲上来的动物',
    effect: {
      animalSpawnRate: 0.5,
      driftwoodSpawnRate: 2.0,
      recoveryBonus: -1,
      strandedAnimals: true
    }
  }
};

const FestivalEvents = {
  spring_festival: {
    id: 'spring_festival',
    name: '春日庆典',
    icon: '🌸',
    description: '春天来啦！救助站举办春日庆典，声望获取翻倍！',
    duration: 3,
    effects: {
      reputationMultiplier: 2,
      animalSpawnRate: 1.2
    },
    decoration: '🌸'
  },
  summer_festival: {
    id: 'summer_festival',
    name: '海洋节',
    icon: '🏖️',
    description: '一年一度的海洋节！游客增多，贝壳币收入增加！',
    duration: 3,
    effects: {
      coinsMultiplier: 1.5,
      driftwoodSpawnRate: 1.3
    },
    decoration: '🏖️'
  },
  autumn_festival: {
    id: 'autumn_festival',
    name: '丰收祭',
    icon: '🍂',
    description: '秋天是丰收的季节，漂流物和食物更加丰富！',
    duration: 3,
    effects: {
      driftwoodSpawnRate: 1.5,
      foodEffectiveness: 1.5
    },
    decoration: '🍂'
  },
  winter_festival: {
    id: 'winter_festival',
    name: '冬灯节',
    icon: '❄️',
    description: '冬日的灯节，温暖的灯光吸引了许多珍稀动物！',
    duration: 3,
    effects: {
      rareAnimalRate: 2,
      recoverySpeed: 1.2
    },
    decoration: '🎄'
  },
  anniversary: {
    id: 'anniversary',
    name: '救助站周年庆',
    icon: '🎂',
    description: '救助站成立纪念日！所有收益翻倍，还有特别礼物！',
    duration: 1,
    effects: {
      reputationMultiplier: 2,
      coinsMultiplier: 2,
      animalSpawnRate: 1.5
    },
    decoration: '🎂'
  }
};

const Decorations = [
  { id: 'none', name: '无装饰', emoji: '➖', price: 0 },
  { id: 'flower', name: '小花', emoji: '🌸', price: 20 },
  { id: 'palm', name: '棕榈树', emoji: '🌴', price: 30 },
  { id: 'umbrella', name: '遮阳伞', emoji: '⛱️', price: 25 },
  { id: 'surfboard', name: '冲浪板', emoji: '🏄', price: 35 },
  { id: 'lighthouse', name: '小灯塔', emoji: '🗼', price: 50 },
  { id: 'anchor', name: '船锚', emoji: '⚓', price: 40 },
  { id: 'wheel', name: '船舵', emoji: '🎡', price: 45 }
];

function getRandomWeather(day) {
  const weathers = ['sunny', 'sunny', 'sunny', 'cloudy', 'cloudy', 'rainy', 'stormy'];
  
  if (day > 5) {
    weathers.push('stormy');
  }
  
  return weathers[Math.floor(Math.random() * weathers.length)];
}

function checkFestival(day) {
  if (day % 30 === 0) {
    return 'anniversary';
  }
  
  const monthDay = day % 90;
  
  if (monthDay >= 1 && monthDay <= 3) {
    return 'spring_festival';
  }
  if (monthDay >= 31 && monthDay <= 33) {
    return 'summer_festival';
  }
  if (monthDay >= 61 && monthDay <= 63) {
    return 'autumn_festival';
  }
  if (monthDay >= 85 && monthDay <= 87) {
    return 'winter_festival';
  }
  
  return null;
}

const AnimalData = {
  turtle: {
    id: 'turtle',
    name: '小海龟',
    emoji: '🐢',
    rarity: 'common',
    baseHealth: 100,
    recoveryTime: 2,
    description: '海洋中最可爱的爬行动物，喜欢在温暖的海水中游泳。',
    story: '这只小海龟被渔网缠住了，幸好被及时发现。经过精心照料，它终于恢复了健康，可以回到大海的怀抱了。',
    injuries: ['渔网缠绕', '外壳擦伤', '虚弱脱水'],
    reward: { reputation: 10, coins: 15 }
  },
  seagull: {
    id: 'seagull',
    name: '海鸥',
    emoji: '🐦',
    rarity: 'common',
    baseHealth: 80,
    recoveryTime: 1,
    description: '海边最常见的鸟类，叫声响亮，喜欢在天空中翱翔。',
    story: '这只海鸥的翅膀受伤了，无法飞翔。在救助站的悉心照料下，它的翅膀慢慢愈合，终于可以再次展翅高飞了。',
    injuries: ['翅膀受伤', '羽毛凌乱', '饥饿虚弱'],
    reward: { reputation: 8, coins: 10 }
  },
  seal: {
    id: 'seal',
    name: '小海豹',
    emoji: '🦭',
    rarity: 'uncommon',
    baseHealth: 120,
    recoveryTime: 3,
    description: '圆滚滚的身体，萌萌的大眼睛，是海边的人气明星。',
    story: '这只小海豹和妈妈走散了，还不小心伤到了鳍。在救助站，它得到了温暖的照顾，身体一天天好起来。放归那天，它在海边徘徊了好久，好像在说再见呢。',
    injuries: ['鳍部受伤', '迷失方向', '营养不良'],
    reward: { reputation: 20, coins: 25 }
  },
  dolphin: {
    id: 'dolphin',
    name: '海豚',
    emoji: '🐬',
    rarity: 'rare',
    baseHealth: 150,
    recoveryTime: 4,
    description: '海洋中最聪明的动物之一，喜欢和人类互动。',
    story: '这只海豚被船只撞伤了，被困在浅水区。救助站的大家齐心协力把它救了回来。经过漫长的恢复期，它终于重获健康。放归时，它跳跃着跃出水面，仿佛在向大家道谢。',
    injuries: ['身体撞伤', '感染发炎', '体力不支'],
    reward: { reputation: 35, coins: 40 }
  },
  crab: {
    id: 'crab',
    name: '小螃蟹',
    emoji: '🦀',
    rarity: 'common',
    baseHealth: 60,
    recoveryTime: 1,
    description: '横着走路的小家伙，钳子可有力气了。',
    story: '这只小螃蟹的壳受伤了，躲在礁石缝里瑟瑟发抖。救助站的小朋友们给它取了个名字叫"横行霸道"。在大家的照顾下，它的壳慢慢长好了，又可以快乐地横着走路了。',
    injuries: ['壳破损', '钳子受伤', '脱水虚弱'],
    reward: { reputation: 5, coins: 8 }
  },
  octopus: {
    id: 'octopus',
    name: '小章鱼',
    emoji: '🐙',
    rarity: 'uncommon',
    baseHealth: 100,
    recoveryTime: 2,
    description: '八条腿的聪明宝宝，会变色伪装自己。',
    story: '这只小章鱼被塑料垃圾缠住了，触手受了伤。在救助站里，它展示了神奇的变色能力，逗得大家哈哈大笑。恢复健康后，它挥舞着八条触手，仿佛在和大家告别。',
    injuries: ['触手受伤', '塑料缠绕', '应激反应'],
    reward: { reputation: 15, coins: 20 }
  },
  penguin: {
    id: 'penguin',
    name: '小企鹅',
    emoji: '🐧',
    rarity: 'rare',
    baseHealth: 110,
    recoveryTime: 3,
    description: '穿着燕尾服的小可爱，走路摇摇晃晃的。',
    story: '这只小企鹅在迁徙途中迷路了，漂到了这片海域。救助站给它准备了凉爽的房间和新鲜的鱼。虽然很舍不得，但大家还是决定帮它回到家乡。分别那天，它回头看了好多次呢。',
    injuries: ['疲劳过度', '羽毛受损', '体温过低'],
    reward: { reputation: 30, coins: 35 }
  },
  jellyfish: {
    id: 'jellyfish',
    name: '水母宝宝',
    emoji: '🪼',
    rarity: 'common',
    baseHealth: 50,
    recoveryTime: 1,
    description: '透明的身体，像一把小伞在水中飘荡。',
    story: '这只小水母被冲到了浅滩上，快要干了。救助站的小朋友们小心翼翼地把它送回水里。在观察确认它健康后，大家把它放回了大海深处。',
    injuries: ['搁浅脱水', '触手损伤', '环境不适'],
    reward: { reputation: 6, coins: 8 }
  },
  whale: {
    id: 'whale',
    name: '小鲸鱼',
    emoji: '🐋',
    rarity: 'legendary',
    baseHealth: 200,
    recoveryTime: 5,
    description: '海洋中最大的哺乳动物，歌声悠扬动听。',
    story: '这头小鲸鱼在迁徙途中受伤了，无法跟上鲸群。救助站联合了海洋专家一起救治它。经过漫长的五个日夜，小鲸鱼终于恢复了体力。放归那天，整个鲸群都在远处等待，场面非常感人。',
    injuries: ['严重受伤', '体力耗尽', '脱离鲸群'],
    reward: { reputation: 50, coins: 60 }
  },
  starfish: {
    id: 'starfish',
    name: '海星宝宝',
    emoji: '⭐',
    rarity: 'common',
    baseHealth: 40,
    recoveryTime: 1,
    description: '五角形的海洋小精灵，颜色非常漂亮。',
    story: '这只小海星被海浪冲到了岸边，还伤到了一只腕足。在救助站的悉心照料下，它的腕足慢慢再生了。放归时，它用五只腕足紧紧贴在玻璃上，好像舍不得大家呢。',
    injuries: ['腕足损伤', '搁浅脱水', '身体虚弱'],
    reward: { reputation: 5, coins: 6 }
  }
};

function getRandomAnimal(weather = 'sunny') {
  const animals = Object.values(AnimalData);
  
  let weights = animals.map(a => {
    if (a.rarity === 'common') return 40;
    if (a.rarity === 'uncommon') return 25;
    if (a.rarity === 'rare') return 10;
    if (a.rarity === 'legendary') return 3;
    return 20;
  });

  if (weather === 'rainy') {
    weights = weights.map((w, i) => {
      if (animals[i].rarity === 'rare' || animals[i].rarity === 'legendary') {
        return w * 1.5;
      }
      return w;
    });
  }

  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let random = Math.random() * totalWeight;
  
  for (let i = 0; i < animals.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      return createAnimalInstance(animals[i]);
    }
  }
  
  return createAnimalInstance(animals[0]);
}

function createAnimalInstance(animalData) {
  const injuryIndex = Math.floor(Math.random() * animalData.injuries.length);
  const healthPercent = 0.2 + Math.random() * 0.4;
  
  return {
    instanceId: 'animal_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
    ...animalData,
    currentHealth: Math.floor(animalData.baseHealth * healthPercent),
    injury: animalData.injuries[injuryIndex],
    recoveryDays: 0,
    status: 'injured',
    discoveredDay: GameState ? GameState.day : 1
  };
}

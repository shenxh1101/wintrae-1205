const ItemData = {
  bandage: {
    id: 'bandage',
    name: '绷带',
    emoji: '🩹',
    type: 'tool',
    description: '用于包扎伤口，是最基本的医疗用品。',
    effect: { health: 20 },
    price: 10
  },
  antiseptic: {
    id: 'antiseptic',
    name: '消毒液',
    emoji: '🧴',
    type: 'tool',
    description: '清洁伤口，防止感染。',
    effect: { health: 15, clean: true },
    price: 15
  },
  towel: {
    id: 'towel',
    name: '毛巾',
    emoji: '🧺',
    type: 'tool',
    description: '给动物清洁身体，擦干水分。',
    effect: { health: 10, clean: true },
    price: 8
  },
  medicine: {
    id: 'medicine',
    name: '药物',
    emoji: '💊',
    type: 'tool',
    description: '治疗感染和炎症，效果显著。',
    effect: { health: 35 },
    price: 25
  },
  food_fish: {
    id: 'food_fish',
    name: '小鱼干',
    emoji: '🐟',
    type: 'food',
    description: '美味又营养，动物们都爱吃。',
    effect: { health: 10, happiness: 10 },
    price: 5
  },
  food_kelp: {
    id: 'food_kelp',
    name: '海草',
    emoji: '🌿',
    type: 'food',
    description: '新鲜海草，补充维生素。',
    effect: { health: 8, happiness: 5 },
    price: 3
  },
  driftwood: {
    id: 'driftwood',
    name: '漂流木',
    emoji: '🪵',
    type: 'material',
    description: '海上漂来的木头，可以用来建造和升级。',
    price: 0,
    sellPrice: 3
  },
  shell: {
    id: 'shell',
    name: '贝壳',
    emoji: '🐚',
    type: 'material',
    description: '漂亮的贝壳，可以收集也可以换钱。',
    price: 0,
    sellPrice: 2
  },
  bottle: {
    id: 'bottle',
    name: '漂流瓶',
    emoji: '🍾',
    type: 'material',
    description: '不知道里面装着什么的漂流瓶。',
    price: 0,
    sellPrice: 8
  },
  net: {
    id: 'net',
    name: '旧渔网',
    emoji: '🕸️',
    type: 'material',
    description: '废弃的渔网，可以回收利用。',
    price: 0,
    sellPrice: 5
  },
  coral: {
    id: 'coral',
    name: '珊瑚碎片',
    emoji: '🪸',
    type: 'material',
    description: '美丽的珊瑚碎片，很稀有。',
    price: 0,
    sellPrice: 15
  },
  feather: {
    id: 'feather',
    name: '羽毛',
    emoji: '🪶',
    type: 'material',
    description: '柔软的羽毛，做装饰品不错。',
    price: 0,
    sellPrice: 4
  },
  bed_upgrade: {
    id: 'bed_upgrade',
    name: '照护位扩建',
    emoji: '🛏️',
    type: 'upgrade',
    description: '增加一个照护位，可以同时照顾更多动物。',
    price: 100
  },
  warehouse_upgrade: {
    id: 'warehouse_upgrade',
    name: '仓库扩容',
    emoji: '📦',
    type: 'upgrade',
    description: '扩大仓库容量，可以存放更多物资。',
    price: 80
  }
};

const ToolItems = ['towel', 'antiseptic', 'bandage', 'medicine'];
const FoodItems = ['food_fish', 'food_kelp'];
const MaterialItems = ['driftwood', 'shell', 'bottle', 'net', 'coral', 'feather'];

function getRandomDriftwood() {
  const materials = MaterialItems.filter(m => m !== 'coral');
  const weights = [30, 25, 10, 15, 5, 15];
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let random = Math.random() * totalWeight;
  
  for (let i = 0; i < materials.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      return materials[i];
    }
  }
  
  return materials[0];
}

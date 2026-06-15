const QuestTemplates = [
  {
    id: 'rescue_3',
    title: '海岸小卫士',
    description: '今天救助 3 只受伤的海洋动物',
    type: 'rescue',
    target: 3,
    reward: { reputation: 15, coins: 20 }
  },
  {
    id: 'rescue_5',
    title: '海洋守护者',
    description: '今天救助 5 只受伤的海洋动物',
    type: 'rescue',
    target: 5,
    reward: { reputation: 30, coins: 40 }
  },
  {
    id: 'collect_driftwood',
    title: '漂流物收集',
    description: '收集 5 件漂流物',
    type: 'collect',
    itemType: 'driftwood',
    target: 5,
    reward: { reputation: 10, coins: 15 }
  },
  {
    id: 'collect_shell',
    title: '贝壳收藏家',
    description: '收集 8 个漂亮的贝壳',
    type: 'collect',
    itemType: 'shell',
    target: 8,
    reward: { reputation: 12, coins: 18 }
  },
  {
    id: 'release_2',
    title: '重获自由',
    description: '放归 2 只康复的动物',
    type: 'release',
    target: 2,
    reward: { reputation: 25, coins: 30 }
  },
  {
    id: 'heal_3',
    title: '妙手仁心',
    description: '治愈 3 只受伤的动物',
    type: 'heal',
    target: 3,
    reward: { reputation: 20, coins: 25 }
  },
  {
    id: 'earn_coins',
    title: '勤劳致富',
    description: '今天赚取 50 贝壳币',
    type: 'earn',
    target: 50,
    reward: { reputation: 15, coins: 25 }
  },
  {
    id: 'discover_rare',
    title: '稀客来访',
    description: '发现 1 只稀有或传说级动物',
    type: 'discover_rare',
    target: 1,
    reward: { reputation: 30, coins: 40 }
  }
];

const DailyQuestCount = 3;

function generateDailyQuests(day) {
  const shuffled = [...QuestTemplates].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, DailyQuestCount);
  
  return selected.map(template => ({
    ...template,
    progress: 0,
    completed: false,
    claimed: false
  }));
}

function updateQuestProgress(quests, type, amount = 1, itemType = null) {
  let updated = false;
  
  quests.forEach(quest => {
    if (quest.completed) return;
    if (quest.type !== type) return;
    if (type === 'collect' && quest.itemType !== itemType) return;
    
    quest.progress = Math.min(quest.progress + amount, quest.target);
    
    if (quest.progress >= quest.target) {
      quest.completed = true;
    }
    
    updated = true;
  });
  
  return updated;
}

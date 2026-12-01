import type { Question } from '../types'

// 50 题深度情景问卷
// 依据：选项目后括号内的字母计分（A/B 位置不固定，必须以括号字母为准）
// 例如第 2 题 A 标 N、B 标 S，与其他 SN 题顺序相反，这里如实保留
export const questions: Question[] = [
  {
    id: 1,
    text: '辛苦工作了一周，你更倾向于怎么回血？',
    dimension: 'EI',
    options: [
      { label: '约朋友聚餐、唱歌，在热闹中释放压力', pole: 'E' },
      { label: '宅在家里打游戏、看书，享受一个人的清净', pole: 'I' },
    ],
  },
  {
    id: 2,
    text: '面对一个全新的复杂项目，你通常怎么上手？',
    dimension: 'SN',
    options: [
      { label: '先抓大方向和未来可能性，不拘小节', pole: 'N' },
      { label: '先理清具体细节和过往经验，按部就班', pole: 'S' },
    ],
  },
  {
    id: 3,
    text: '朋友跟你倾诉他搞砸了的事情，你的第一反应是？',
    dimension: 'TF',
    options: [
      { label: '帮他分析哪里做错了，并给出解决方案', pole: 'T' },
      { label: '先安抚他的情绪，站在他这边一起吐槽', pole: 'F' },
    ],
  },
  {
    id: 4,
    text: '周末准备出门玩，你更喜欢哪种状态？',
    dimension: 'JP',
    options: [
      { label: '提前做好详细攻略，几点去哪都安排好', pole: 'J' },
      { label: '走到哪算哪，看心情随时改变计划', pole: 'P' },
    ],
  },
  {
    id: 5,
    text: '在团队开会时，你通常是？',
    dimension: 'EI',
    options: [
      { label: '想到什么就说什么，在交流中理清思路', pole: 'E' },
      { label: '习惯在心里默默打好草稿，想清楚了再发言', pole: 'I' },
    ],
  },
  {
    id: 6,
    text: '你更看重别人怎么评价你？',
    dimension: 'SN',
    options: [
      { label: '你是个靠谱、踏实的人', pole: 'S' },
      { label: '你是个有创意、脑洞大开的人', pole: 'N' },
    ],
  },
  {
    id: 7,
    text: '买了一件不太满意但能用的东西，你会？',
    dimension: 'TF',
    options: [
      { label: '果断去退换，维护自己的权益最重要', pole: 'T' },
      { label: '嫌麻烦就算了，不想因为这种事跟人起冲突', pole: 'F' },
    ],
  },
  {
    id: 8,
    text: '你的办公桌 / 房间通常是什么样的？',
    dimension: 'JP',
    options: [
      { label: '井井有条，东西都有固定的位置', pole: 'J' },
      { label: '看起来有点乱，但我自己能找到东西', pole: 'P' },
    ],
  },
  {
    id: 9,
    text: '参加一个全是陌生人的聚会，你会？',
    dimension: 'EI',
    options: [
      { label: '主动出击，去认识更多有趣的新朋友', pole: 'E' },
      { label: '找个熟人待在一起，或者默默观察', pole: 'I' },
    ],
  },
  {
    id: 10,
    text: '看一部悬疑电影，你更喜欢哪种剧情？',
    dimension: 'SN',
    options: [
      { label: '逻辑严密，细节铺垫无懈可击', pole: 'S' },
      { label: '脑洞大开，结局有出人意料的反转', pole: 'N' },
    ],
  },
  {
    id: 11,
    text: '领导给你安排了一个不合理的工作，你会？',
    dimension: 'TF',
    options: [
      { label: '摆事实讲道理，指出不合理的地方', pole: 'T' },
      { label: '先答应下来，心里觉得委屈但为了和谐先忍着', pole: 'F' },
    ],
  },
  {
    id: 12,
    text: '距离项目交付还有一周，你的状态是？',
    dimension: 'JP',
    options: [
      { label: '早就按计划做完了，现在在摸鱼', pole: 'J' },
      { label: '刚开始发力，在截止日期前效率奇高', pole: 'P' },
    ],
  },
  {
    id: 13,
    text: '你更喜欢哪种聊天方式？',
    dimension: 'EI',
    options: [
      { label: '语音或当面聊，直接高效', pole: 'E' },
      { label: '文字聊天，有思考缓冲的时间', pole: 'I' },
    ],
  },
  {
    id: 14,
    text: '别人跟你描述一件事，你更希望他？',
    dimension: 'SN',
    options: [
      { label: '讲具体的事实和数据，别扯虚的', pole: 'S' },
      { label: '讲讲他的感受和背后的深意', pole: 'N' },
    ],
  },
  {
    id: 15,
    text: '朋友借了你的钱迟迟不还，你会？',
    dimension: 'TF',
    options: [
      { label: '找个机会直接提醒他，亲兄弟明算账', pole: 'T' },
      { label: '旁敲侧击，或者干脆自己消化掉这笔烂账', pole: 'F' },
    ],
  },
  {
    id: 16,
    text: '面对突然的生活变故（如突然被裁员），你会？',
    dimension: 'SN',
    options: [
      { label: '感到焦虑，因为打破了原有的安稳计划', pole: 'S' },
      { label: '觉得无所谓，正好趁机休息或换个活法', pole: 'N' },
    ],
  },
  {
    id: 17,
    text: '你的朋友圈状态通常是？',
    dimension: 'EI',
    options: [
      { label: '经常更新，分享生活的点点滴滴', pole: 'E' },
      { label: '很少发，或者设置了仅三天可见', pole: 'I' },
    ],
  },
  {
    id: 18,
    text: '学习一项新技能，你更倾向于？',
    dimension: 'SN',
    options: [
      { label: '看说明书，按照标准步骤一步步来', pole: 'S' },
      { label: '直接上手瞎折腾，在实践中摸索规律', pole: 'N' },
    ],
  },
  {
    id: 19,
    text: '评价一部电影好不好，你的标准是？',
    dimension: 'TF',
    options: [
      { label: '剧情是否合理，制作是否精良', pole: 'T' },
      { label: '有没有深深打动我，让我产生共鸣', pole: 'F' },
    ],
  },
  {
    id: 20,
    text: '对于未来的职业规划，你更倾向于？',
    dimension: 'JP',
    options: [
      { label: '定下一个清晰的目标，然后努力去实现它', pole: 'J' },
      { label: '走一步看一步，保持开放，随时迎接新机会', pole: 'P' },
    ],
  },
  {
    id: 21,
    text: '当你感到极度愤怒时，你会？',
    dimension: 'EI',
    options: [
      { label: '直接爆发出来，不吐不快', pole: 'E' },
      { label: '默默消化，或者找个没人的地方发泄', pole: 'I' },
    ],
  },
  {
    id: 22,
    text: '如果去旅游，你更看重什么？',
    dimension: 'SN',
    options: [
      { label: '当地的历史文化、真实风土人情', pole: 'S' },
      { label: '独特的体验、未知的冒险感', pole: 'N' },
    ],
  },
  {
    id: 23,
    text: '在团队合作中，如果有人拖后腿，你会？',
    dimension: 'TF',
    options: [
      { label: '明确指出问题，要求对方改进', pole: 'T' },
      { label: '尽量包容，或者自己默默帮他把活干了', pole: 'F' },
    ],
  },
  {
    id: 24,
    text: '你更喜欢哪种生活节奏？',
    dimension: 'JP',
    options: [
      { label: '规律、稳定、一切尽在掌握', pole: 'J' },
      { label: '自由、随性、充满未知惊喜', pole: 'P' },
    ],
  },
  {
    id: 25,
    text: '在商场里，你通常怎么逛街？',
    dimension: 'JP',
    options: [
      { label: '目标明确，买完东西就走', pole: 'J' },
      { label: '随便逛逛，看到喜欢的就买', pole: 'P' },
    ],
  },
  {
    id: 26,
    text: '你更享受哪种社交状态？',
    dimension: 'EI',
    options: [
      { label: '在人群中成为焦点，享受被关注的感觉', pole: 'E' },
      { label: '和几个知心好友深度交流', pole: 'I' },
    ],
  },
  {
    id: 27,
    text: '面对别人的批评，你的反应是？',
    dimension: 'TF',
    options: [
      { label: '如果对方说得有道理，我会虚心接受', pole: 'T' },
      { label: '会感到受伤，觉得对方不理解我', pole: 'F' },
    ],
  },
  {
    id: 28,
    text: '你更相信哪种信息？',
    dimension: 'SN',
    options: [
      { label: '亲眼所见、亲身经历的实事', pole: 'S' },
      { label: '自己的直觉和灵感', pole: 'N' },
    ],
  },
  {
    id: 29,
    text: '你更喜欢哪种工作环境？',
    dimension: 'JP',
    options: [
      { label: '有明确的规章制度和流程', pole: 'J' },
      { label: '灵活自由，没有太多条条框框', pole: 'P' },
    ],
  },
  {
    id: 30,
    text: '在聚会上，你通常是？',
    dimension: 'EI',
    options: [
      { label: '活跃气氛的人，带动大家玩', pole: 'E' },
      { label: '安静的倾听者，偶尔插几句话', pole: 'I' },
    ],
  },
  {
    id: 31,
    text: '你更看重工作的哪一点？',
    dimension: 'SN',
    options: [
      { label: '薪资待遇和实际回报', pole: 'S' },
      { label: '发展前景和个人成长', pole: 'N' },
    ],
  },
  {
    id: 32,
    text: '面对两难的选择，你更倾向于？',
    dimension: 'TF',
    options: [
      { label: '理性分析利弊，做出最优解', pole: 'T' },
      { label: '听从内心的声音，选择让自己开心的', pole: 'F' },
    ],
  },
  {
    id: 33,
    text: '你更喜欢的旅行方式是？',
    dimension: 'JP',
    options: [
      { label: '提前做好详细攻略，按计划执行', pole: 'J' },
      { label: '说走就走，随遇而安', pole: 'P' },
    ],
  },
  {
    id: 34,
    text: '你更享受哪种娱乐方式？',
    dimension: 'EI',
    options: [
      { label: '和朋友一起热闹的游戏或活动', pole: 'E' },
      { label: '一个人看书、听音乐或看电影', pole: 'I' },
    ],
  },
  {
    id: 35,
    text: '你更看重朋友的哪一点？',
    dimension: 'SN',
    options: [
      { label: '诚实守信，说到做到', pole: 'S' },
      { label: '有趣有梗，能聊到一起', pole: 'N' },
    ],
  },
  {
    id: 36,
    text: '面对冲突，你更倾向于？',
    dimension: 'TF',
    options: [
      { label: '直面问题，据理力争', pole: 'T' },
      { label: '避免冲突，寻求和解', pole: 'F' },
    ],
  },
  {
    id: 37,
    text: '你更喜欢哪种学习方式？',
    dimension: 'SN',
    options: [
      { label: '系统学习，打好基础', pole: 'S' },
      { label: '跳跃式学习，兴趣驱动', pole: 'N' },
    ],
  },
  {
    id: 38,
    text: '你更看重生活的哪一点？',
    dimension: 'JP',
    options: [
      { label: '稳定、安全、有保障', pole: 'J' },
      { label: '新鲜、刺激、有变化', pole: 'P' },
    ],
  },
  {
    id: 39,
    text: '在团队中，你更倾向于扮演什么角色？',
    dimension: 'EI',
    options: [
      { label: '领导者，带领大家前进', pole: 'E' },
      { label: '执行者，默默做好自己的事', pole: 'I' },
    ],
  },
  {
    id: 40,
    text: '你更看重别人的哪一点？',
    dimension: 'TF',
    options: [
      { label: '能力和实力', pole: 'T' },
      { label: '人品和性格', pole: 'F' },
    ],
  },
  {
    id: 41,
    text: '你更喜欢的购物方式是？',
    dimension: 'SN',
    options: [
      { label: '列好清单，按需购买', pole: 'S' },
      { label: '看到喜欢的就买，不管需不需要', pole: 'N' },
    ],
  },
  {
    id: 42,
    text: '你更看重感情的哪一点？',
    dimension: 'JP',
    options: [
      { label: '忠诚、稳定、长久', pole: 'J' },
      { label: '激情、浪漫、新鲜感', pole: 'P' },
    ],
  },
  {
    id: 43,
    text: '在社交场合，你更倾向于？',
    dimension: 'EI',
    options: [
      { label: '主动开启话题，打破尴尬', pole: 'E' },
      { label: '等待别人主动，或者保持沉默', pole: 'I' },
    ],
  },
  {
    id: 44,
    text: '你更看重信息的哪一点？',
    dimension: 'SN',
    options: [
      { label: '准确性和可靠性', pole: 'S' },
      { label: '创新性和启发性', pole: 'N' },
    ],
  },
  {
    id: 45,
    text: '面对压力，你更倾向于？',
    dimension: 'TF',
    options: [
      { label: '分析问题，寻找解决办法', pole: 'T' },
      { label: '寻求情感支持，倾诉烦恼', pole: 'F' },
    ],
  },
  {
    id: 46,
    text: '你更喜欢哪种时间安排？',
    dimension: 'JP',
    options: [
      { label: '提前规划好每一天', pole: 'J' },
      { label: '随性而为，不做太多计划', pole: 'P' },
    ],
  },
  {
    id: 47,
    text: '你更享受哪种成就感？',
    dimension: 'EI',
    options: [
      { label: '被大家认可和赞赏', pole: 'E' },
      { label: '自我满足和内心平静', pole: 'I' },
    ],
  },
  {
    id: 48,
    text: '你更看重工作的哪一点？',
    dimension: 'SN',
    options: [
      { label: '实际收益和稳定性', pole: 'S' },
      { label: '意义感和价值感', pole: 'N' },
    ],
  },
  {
    id: 49,
    text: '面对别人的求助，你更倾向于？',
    dimension: 'TF',
    options: [
      { label: '给出具体的建议和帮助', pole: 'T' },
      { label: '给予情感上的安慰和支持', pole: 'F' },
    ],
  },
  {
    id: 50,
    text: '你更喜欢哪种生活状态？',
    dimension: 'JP',
    options: [
      { label: '一切尽在掌握，有条不紊', pole: 'J' },
      { label: '充满未知和惊喜，自由随性', pole: 'P' },
    ],
  },
]

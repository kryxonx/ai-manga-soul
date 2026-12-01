import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

/* ============================================================
 * 一、类型定义
 * ========================================================== */
type Dimension = 'EI' | 'SN' | 'TF' | 'JP'
type Pole = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P'
type Stage = 'home' | 'quiz' | 'result'

interface QuestionOption {
  label: string
  pole: Pole
}
interface Question {
  id: number
  text: string
  dimension: Dimension
  options: [QuestionOption, QuestionOption]
}
interface DramaCharacter {
  id: number
  title: string
  character: string
  mbti: string
  tagline: string
  description: string
  tags: string[]
  color: string
  archetype: string
}

// 角色卡通形象参数：按人设配置，做到形象与剧集有对应关系
interface CharVisual {
  gender: 'male' | 'female'
  hair: 'long' | 'short' | 'spiky' | 'bob' | 'ponytail' | 'buzz' | 'twin' | 'wavy' | 'messy' | 'topknot'
  hairColor: string
  eyeColor: string
  skin: string
  outfit: string
  accent: string
  accessory: 'none' | 'glasses' | 'headband' | 'scar' | 'headphones' | 'hairpin' | 'cap'
  expression: 'serious' | 'smile' | 'flat' | 'wink' | 'cheer'
}

interface ScoreResult {
  type: string
  scores: Record<Dimension, { positive: number; negative: number; winner: Pole }>
}

/* ============================================================
 * 二、50 道灵魂情景题（计分以括号字母为准，不按 A/B 位置）
 * ========================================================== */
const QUESTIONS: Question[] = [
  { id: 1, text: '辛苦工作了一周，你更倾向于怎么回血？', dimension: 'EI', options: [
    { label: '约朋友聚餐、唱歌，在热闹中释放压力', pole: 'E' },
    { label: '宅在家里打游戏、看书，享受一个人的清净', pole: 'I' }]},
  { id: 2, text: '面对一个全新的复杂项目，你通常怎么上手？', dimension: 'SN', options: [
    { label: '先抓大方向和未来可能性，不拘小节', pole: 'N' },
    { label: '先理清具体细节和过往经验，按部就班', pole: 'S' }]},
  { id: 3, text: '朋友跟你倾诉他搞砸了的事情，你的第一反应是？', dimension: 'TF', options: [
    { label: '帮他分析哪里做错了，并给出解决方案', pole: 'T' },
    { label: '先安抚他的情绪，站在他这边一起吐槽', pole: 'F' }]},
  { id: 4, text: '周末准备出门玩，你更喜欢哪种状态？', dimension: 'JP', options: [
    { label: '提前做好详细攻略，几点去哪都安排好', pole: 'J' },
    { label: '走到哪算哪，看心情随时改变计划', pole: 'P' }]},
  { id: 5, text: '在团队开会时，你通常是？', dimension: 'EI', options: [
    { label: '想到什么就说什么，在交流中理清思路', pole: 'E' },
    { label: '习惯在心里默默打好草稿，想清楚了再发言', pole: 'I' }]},
  { id: 6, text: '你更看重别人怎么评价你？', dimension: 'SN', options: [
    { label: '你是个靠谱、踏实的人', pole: 'S' },
    { label: '你是个有创意、脑洞大开的人', pole: 'N' }]},
  { id: 7, text: '买了一件不太满意但能用的东西，你会？', dimension: 'TF', options: [
    { label: '果断去退换，维护自己的权益最重要', pole: 'T' },
    { label: '嫌麻烦就算了，不想因为这种事跟人起冲突', pole: 'F' }]},
  { id: 8, text: '你的办公桌 / 房间通常是什么样的？', dimension: 'JP', options: [
    { label: '井井有条，东西都有固定的位置', pole: 'J' },
    { label: '看起来有点乱，但我自己能找到东西', pole: 'P' }]},
  { id: 9, text: '参加一个全是陌生人的聚会，你会？', dimension: 'EI', options: [
    { label: '主动出击，去认识更多有趣的新朋友', pole: 'E' },
    { label: '找个熟人待在一起，或者默默观察', pole: 'I' }]},
  { id: 10, text: '看一部悬疑电影，你更喜欢哪种剧情？', dimension: 'SN', options: [
    { label: '逻辑严密，细节铺垫无懈可击', pole: 'S' },
    { label: '脑洞大开，结局有出人意料的反转', pole: 'N' }]},
  { id: 11, text: '领导给你安排了一个不合理的工作，你会？', dimension: 'TF', options: [
    { label: '摆事实讲道理，指出不合理的地方', pole: 'T' },
    { label: '先答应下来，心里觉得委屈但为了和谐先忍着', pole: 'F' }]},
  { id: 12, text: '距离项目交付还有一周，你的状态是？', dimension: 'JP', options: [
    { label: '早就按计划做完了，现在在摸鱼', pole: 'J' },
    { label: '刚开始发力，在截止日期前效率奇高', pole: 'P' }]},
  { id: 13, text: '你更喜欢哪种聊天方式？', dimension: 'EI', options: [
    { label: '语音或当面聊，直接高效', pole: 'E' },
    { label: '文字聊天，有思考缓冲的时间', pole: 'I' }]},
  { id: 14, text: '别人跟你描述一件事，你更希望他？', dimension: 'SN', options: [
    { label: '讲具体的事实和数据，别扯虚的', pole: 'S' },
    { label: '讲讲他的感受和背后的深意', pole: 'N' }]},
  { id: 15, text: '朋友借了你的钱迟迟不还，你会？', dimension: 'TF', options: [
    { label: '找个机会直接提醒他，亲兄弟明算账', pole: 'T' },
    { label: '旁敲侧击，或者干脆自己消化掉这笔烂账', pole: 'F' }]},
  { id: 16, text: '面对突然的生活变故（如突然被裁员），你会？', dimension: 'SN', options: [
    { label: '感到焦虑，因为打破了原有的安稳计划', pole: 'S' },
    { label: '觉得无所谓，正好趁机休息或换个活法', pole: 'N' }]},
  { id: 17, text: '你的朋友圈状态通常是？', dimension: 'EI', options: [
    { label: '经常更新，分享生活的点点滴滴', pole: 'E' },
    { label: '很少发，或者设置了仅三天可见', pole: 'I' }]},
  { id: 18, text: '学习一项新技能，你更倾向于？', dimension: 'SN', options: [
    { label: '看说明书，按照标准步骤一步步来', pole: 'S' },
    { label: '直接上手瞎折腾，在实践中摸索规律', pole: 'N' }]},
  { id: 19, text: '评价一部电影好不好，你的标准是？', dimension: 'TF', options: [
    { label: '剧情是否合理，制作是否精良', pole: 'T' },
    { label: '有没有深深打动我，让我产生共鸣', pole: 'F' }]},
  { id: 20, text: '对于未来的职业规划，你更倾向于？', dimension: 'JP', options: [
    { label: '定下一个清晰的目标，然后努力去实现它', pole: 'J' },
    { label: '走一步看一步，保持开放，随时迎接新机会', pole: 'P' }]},
  { id: 21, text: '当你感到极度愤怒时，你会？', dimension: 'EI', options: [
    { label: '直接爆发出来，不吐不快', pole: 'E' },
    { label: '默默消化，或者找个没人的地方发泄', pole: 'I' }]},
  { id: 22, text: '如果去旅游，你更看重什么？', dimension: 'SN', options: [
    { label: '当地的历史文化、真实风土人情', pole: 'S' },
    { label: '独特的体验、未知的冒险感', pole: 'N' }]},
  { id: 23, text: '在团队合作中，如果有人拖后腿，你会？', dimension: 'TF', options: [
    { label: '明确指出问题，要求对方改进', pole: 'T' },
    { label: '尽量包容，或者自己默默帮他把活干了', pole: 'F' }]},
  { id: 24, text: '你更喜欢哪种生活节奏？', dimension: 'JP', options: [
    { label: '规律、稳定、一切尽在掌握', pole: 'J' },
    { label: '自由、随性、充满未知惊喜', pole: 'P' }]},
  { id: 25, text: '在商场里，你通常怎么逛街？', dimension: 'JP', options: [
    { label: '目标明确，买完东西就走', pole: 'J' },
    { label: '随便逛逛，看到喜欢的就买', pole: 'P' }]},
  { id: 26, text: '你更享受哪种社交状态？', dimension: 'EI', options: [
    { label: '在人群中成为焦点，享受被关注的感觉', pole: 'E' },
    { label: '和几个知心好友深度交流', pole: 'I' }]},
  { id: 27, text: '面对别人的批评，你的反应是？', dimension: 'TF', options: [
    { label: '如果对方说得有道理，我会虚心接受', pole: 'T' },
    { label: '会感到受伤，觉得对方不理解我', pole: 'F' }]},
  { id: 28, text: '你更相信哪种信息？', dimension: 'SN', options: [
    { label: '亲眼所见、亲身经历的实事', pole: 'S' },
    { label: '自己的直觉和灵感', pole: 'N' }]},
  { id: 29, text: '你更喜欢哪种工作环境？', dimension: 'JP', options: [
    { label: '有明确的规章制度和流程', pole: 'J' },
    { label: '灵活自由，没有太多条条框框', pole: 'P' }]},
  { id: 30, text: '在聚会上，你通常是？', dimension: 'EI', options: [
    { label: '活跃气氛的人，带动大家玩', pole: 'E' },
    { label: '安静的倾听者，偶尔插几句话', pole: 'I' }]},
  { id: 31, text: '你更看重工作的哪一点？', dimension: 'SN', options: [
    { label: '薪资待遇和实际回报', pole: 'S' },
    { label: '发展前景和个人成长', pole: 'N' }]},
  { id: 32, text: '面对两难的选择，你更倾向于？', dimension: 'TF', options: [
    { label: '理性分析利弊，做出最优解', pole: 'T' },
    { label: '听从内心的声音，选择让自己开心的', pole: 'F' }]},
  { id: 33, text: '你更喜欢的旅行方式是？', dimension: 'JP', options: [
    { label: '提前做好详细攻略，按计划执行', pole: 'J' },
    { label: '说走就走，随遇而安', pole: 'P' }]},
  { id: 34, text: '你更享受哪种娱乐方式？', dimension: 'EI', options: [
    { label: '和朋友一起热闹的游戏或活动', pole: 'E' },
    { label: '一个人看书、听音乐或看电影', pole: 'I' }]},
  { id: 35, text: '你更看重朋友的哪一点？', dimension: 'SN', options: [
    { label: '诚实守信，说到做到', pole: 'S' },
    { label: '有趣有梗，能聊到一起', pole: 'N' }]},
  { id: 36, text: '面对冲突，你更倾向于？', dimension: 'TF', options: [
    { label: '直面问题，据理力争', pole: 'T' },
    { label: '避免冲突，寻求和解', pole: 'F' }]},
  { id: 37, text: '你更喜欢哪种学习方式？', dimension: 'SN', options: [
    { label: '系统学习，打好基础', pole: 'S' },
    { label: '跳跃式学习，兴趣驱动', pole: 'N' }]},
  { id: 38, text: '你更看重生活的哪一点？', dimension: 'JP', options: [
    { label: '稳定、安全、有保障', pole: 'J' },
    { label: '新鲜、刺激、有变化', pole: 'P' }]},
  { id: 39, text: '在团队中，你更倾向于扮演什么角色？', dimension: 'EI', options: [
    { label: '领导者，带领大家前进', pole: 'E' },
    { label: '执行者，默默做好自己的事', pole: 'I' }]},
  { id: 40, text: '你更看重别人的哪一点？', dimension: 'TF', options: [
    { label: '能力和实力', pole: 'T' },
    { label: '人品和性格', pole: 'F' }]},
  { id: 41, text: '你更喜欢的购物方式是？', dimension: 'SN', options: [
    { label: '列好清单，按需购买', pole: 'S' },
    { label: '看到喜欢的就买，不管需不需要', pole: 'N' }]},
  { id: 42, text: '你更看重感情的哪一点？', dimension: 'JP', options: [
    { label: '忠诚、稳定、长久', pole: 'J' },
    { label: '激情、浪漫、新鲜感', pole: 'P' }]},
  { id: 43, text: '在社交场合，你更倾向于？', dimension: 'EI', options: [
    { label: '主动开启话题，打破尴尬', pole: 'E' },
    { label: '等待别人主动，或者保持沉默', pole: 'I' }]},
  { id: 44, text: '你更看重信息的哪一点？', dimension: 'SN', options: [
    { label: '准确性和可靠性', pole: 'S' },
    { label: '创新性和启发性', pole: 'N' }]},
  { id: 45, text: '面对压力，你更倾向于？', dimension: 'TF', options: [
    { label: '分析问题，寻找解决办法', pole: 'T' },
    { label: '寻求情感支持，倾诉烦恼', pole: 'F' }]},
  { id: 46, text: '你更喜欢哪种时间安排？', dimension: 'JP', options: [
    { label: '提前规划好每一天', pole: 'J' },
    { label: '随性而为，不做太多计划', pole: 'P' }]},
  { id: 47, text: '你更享受哪种成就感？', dimension: 'EI', options: [
    { label: '被大家认可和赞赏', pole: 'E' },
    { label: '自我满足和内心平静', pole: 'I' }]},
  { id: 48, text: '你更看重工作的哪一点？', dimension: 'SN', options: [
    { label: '实际收益和稳定性', pole: 'S' },
    { label: '意义感和价值感', pole: 'N' }]},
  { id: 49, text: '面对别人的求助，你更倾向于？', dimension: 'TF', options: [
    { label: '给出具体的建议和帮助', pole: 'T' },
    { label: '给予情感上的安慰和支持', pole: 'F' }]},
  { id: 50, text: '你更喜欢哪种生活状态？', dimension: 'JP', options: [
    { label: '一切尽在掌握，有条不紊', pole: 'J' },
    { label: '充满未知和惊喜，自由随性', pole: 'P' }]},
]

/* ============================================================
 * 三、30 部 AI 漫剧主角库（覆盖 16 型）
 * ========================================================== */
const CHARACTERS: DramaCharacter[] = [
  { id: 1, title: '《逆熵棋局》', character: '沈砚', mbti: 'INTJ', tagline: '在所有人还在下第一手棋时，他已经看到了终局。', description: '负债亿万的天才 architect 被系统流放到废土，用一辆破旧的义体维修车重建城市秩序。他从不解释，只在结局揭晓那天把整座城的账本摊在所有人面前。', tags: ['废土', '智斗', '爽文'], color: '#7B77F0', archetype: '孤独的战略家' },
  { id: 2, title: '《沉默协议》', character: '零号', mbti: 'INTJ', tagline: '他删掉了自己的名字，只为让世界记住一个真相。', description: '记忆可以被买卖的近未来，他是唯一拒绝备份的人。每当有人试图篡改历史，他的记忆就会多出一道伤痕。这是一场一个人对一整个系统的战争。', tags: ['记忆', '悬疑', '赛博'], color: '#00F0FF', archetype: '系统的叛逃者' },
  { id: 3, title: '《万物解析者》', character: '陆析', mbti: 'INTP', tagline: '别人问「为什么」，他问「凭什么不可能」。', description: '一个把魔法拆成公式的少年，在学院里被当成怪胎。直到他推导出世界运行的底层代码，才发现自己才是唯一能修补漏洞的人。', tags: ['异世界', '科幻', '成长'], color: '#B026FF', archetype: '流浪的观察者' },
  { id: 4, title: '《第十三种可能》', character: '苏墨', mbti: 'INTP', tagline: '她活在第十二次失败里，却算出了第十三天的答案。', description: '时间循环的出租屋里，她试过救下所有人，也试过毁掉一切。最后她选择坐下来，把整件事当成一道题重新解。', tags: ['时间循环', '推理', '治愈'], color: '#39FF14', archetype: '执拗的解题人' },
  { id: 5, title: '《王座之下》', character: '萧烬', mbti: 'ENTJ', tagline: '他不要王冠，他要制定戴着王冠的规则。', description: '被家族抛弃的私生子，用三年时间吞并了七座城邦的商会。当旧王族终于低头，他只说了一句：坐下来，我们谈谈新的秩序。', tags: ['权谋', '争霸', '大男主'], color: '#FF2E97', archetype: '天生的掌权者' },
  { id: 6, title: '《重启纪元》', character: '姜临', mbti: 'ENTJ', tagline: '末日不是终点，是她重排世界的起跑线。', description: '全球 awakening 后，她是第一个把幸存者组织成军队的人。别人在废墟里找食物，她在废墟上画版图。', tags: ['末世', '领袖', '群像'], color: '#FF6B35', archetype: '废墟里的建筑师' },
  { id: 7, title: '《辩神者》', character: '顾言', mbti: 'ENTP', tagline: '他能把黑的说成白的，也能把白的说回黑的。', description: '法庭上是让人又恨又爱的毒舌律师，私下却专门接那些「必输」的案子。因为对他来说，赢不是目的，把规则问到无话可说才是。', tags: ['法庭', '嘴炮', '爽剧'], color: '#FFD60A', archetype: '规则的挑战者' },
  { id: 8, title: '《玩法之外》', character: '季川', mbti: 'ENTP', tagline: '别人在通关，他在研究怎么重写游戏。', description: '全息网游里最著名的「漏洞制造机」，靠一个破账号搅动整个服务器。直到某天他发现，这个游戏本身就是某个真实世界的投影。', tags: ['游戏', '脑洞', '冒险'], color: '#00F0FF', archetype: '无序的发明家' },
  { id: 9, title: '《渡梦人》', character: '温辞', mbti: 'INFJ', tagline: '她能看见每个人心里的伤口，却唯独看不见自己的。', description: '在梦里替人缝合遗憾的神秘少女，每一单都收费一句真话。直到她走进自己的梦境，才发现最难渡的那个人一直是我。', tags: ['梦境', '治愈', '催泪'], color: '#7B77F0', archetype: '灵魂的摆渡人' },
  { id: 10, title: '《无声之约》', character: '林澈', mbti: 'INFJ', tagline: '他答应过一个人，要替她看完剩下的世界。', description: '末世后的广播员，每天对着空城说一段话。没人知道他在等谁，直到第十三季的雪夜，收音机里第一次传来了回应。', tags: ['末世', '等待', '温情'], color: '#3A86FF', archetype: '坚定的守诺者' },
  { id: 11, title: '《碎光收集者》', character: '许知遥', mbti: 'INFP', tagline: '她把别人不要的回忆，一片片捡回了家。', description: '旧物店里能听见物品心声的少女，替每一件弃物完成最后的心愿。她自己那件从未说出口的心事，被压在箱底很久很久。', tags: ['奇幻', '治愈', '文艺'], color: '#FF8FD8', archetype: '温柔的理想主义' },
  { id: 12, title: '《如果这个世界有回声》', character: '苏念', mbti: 'INFP', tagline: '她写给你的信，从来都没打算寄出。', description: '一个替别人代写信件的职业，让她听见了上千种爱而不得。直到某天，她收到一封署着自己名字的回信。', tags: ['都市', '暗恋', '细腻'], color: '#FFB3C1', archetype: '沉默的浪漫家' },
  { id: 13, title: '《童话尽头》', character: '阿澈', mbti: 'INFP', tagline: '他知道童话是假的，还是选择相信。', description: '被剧情设定为「注定失败」的配角，决定按自己的方式重写结局。这不是反抗世界，只是想好好爱一个人。', tags: ['童话', '反套路', '成长'], color: '#B026FF', archetype: '不肯妥协的梦者' },
  { id: 14, title: '《同频之光》', character: '沈星回', mbti: 'ENFJ', tagline: '他把所有人都带上了岸，自己却忘了怎么上岸。', description: '灾害频发世界里最强的救援队队长，记得每个队员的生日和顾虑。直到有一天，镜头第一次拍到他一个人在车里哭。', tags: ['灾难', '群像', '热血'], color: '#FFD60A', archetype: '燃烧自己的人' },
  { id: 15, title: '《心跳议会》', character: '白栀', mbti: 'ENFJ', tagline: '她听得到所有人的心声，唯独听不到自己的。', description: '校园里被全校信赖的「心灵倾听者」，秘密是能听见别人没说出口的话。当她遇见那个心声彻底空白的转学生，一切都乱了。', tags: ['校园', '超能力', '群像'], color: '#FF2E97', archetype: '人群中的灯塔' },
  { id: 16, title: '《万分之一的可能性》', character: '夏栀', mbti: 'ENFP', tagline: '她这一生最大的天赋，就是在绝境里找到好玩的事。', description: '被流放到荒星的元气少女，凭着一股子热情把废土过成了节日。别人在求生，她在办派对，然后顺便拯救了世界。', tags: ['科幻', '喜剧', '元气'], color: '#FF6B35', archetype: '永远的冒险家' },
  { id: 17, title: '《心动频率》', character: '林小满', mbti: 'ENFP', tagline: '她的心动有一百种理由，每一种都成立。', description: '能听见「心动声音」的电台 DJ，每天在午夜帮陌生人辨认爱情。直到某个夜里，她自己的频率被人先听见了。', tags: ['都市', '甜宠', '音乐'], color: '#FF8FD8', archetype: '热烈的初学者' },
  { id: 18, title: '《不按剧本出牌》', character: '洛星辰', mbti: 'ENFP', tagline: '拿到反派剧本那天，她决定演一个不一样的反派。', description: '穿进自己写的小说，成了注定要死的女配。她既不抢女主男人，也不认命，干脆开了一家店，把剧情改成了自己的样子。', tags: ['穿书', '搞笑', '逆袭'], color: '#39FF14', archetype: '剧本的越狱者' },
  { id: 19, title: '《最后一道防线》', character: '顾准则', mbti: 'ISTJ', tagline: '所有人的例外，都是他眼里的规则。', description: '末世城里最后一个坚持按流程办事的守门人。所有人都笑他迂腐，直到那场感染潮爆发，只有他的那道门没有失守。', tags: ['末世', '责任', '硬核'], color: '#3A86FF', archetype: '秩序的守门人' },
  { id: 20, title: '《旧约档案》', character: '秦执', mbti: 'ISTJ', tagline: '他把每一句承诺，都写成了合同的格式。', description: '记忆档案馆的修复师，一辈子只做一件事：把被篡改的历史一点点抄回来。他不相信任何口头保证，只相信白纸黑字。', tags: ['档案', '悬疑', '执念'], color: '#7B77F0', archetype: '历史的抄写员' },
  { id: 21, title: '《灯火可亲》', character: '宋晚', mbti: 'ISFJ', tagline: '她记得每个人的忌口，却忘了自己也在饿。', description: '废土上开小餐馆的老板娘，收留了所有被世界抛弃的人。她从不问来处，只问一句：吃了吗？', tags: ['废土', '美食', '治愈'], color: '#FFB3C1', archetype: '人间的守护者' },
  { id: 22, title: '《未寄出的家书》', character: '叶宁', mbti: 'ISFJ', tagline: '她把想说的话都写进了信里，然后锁进抽屉。', description: '战地护士，给每个伤员都写过一封给家人的信。她自己的那封，写了七年，始终差最后一句。', tags: ['战争', '温情', '催泪'], color: '#FF8FD8', archetype: '沉默的照顾者' },
  { id: 23, title: '《铁律之城》', character: '雷烈', mbti: 'ESTJ', tagline: '这座城能活下来，因为他从不说「算了」。', description: '灾后重建的总指挥，用最不讲人情的制度保住了三十万人。有人恨他，但所有人都在他定的规则里活了下来。', tags: ['重建', '强人', '现实'], color: '#FF6B35', archetype: '效率的执行者' },
  { id: 24, title: '《邻里宇宙》', character: '方圆圆', mbti: 'ESFJ', tagline: '她知道整栋楼所有人的秘密，一个都没说出去。', description: '一栋老楼里的「万事通」，谁家吵架、谁家生病她全知道。她的人生目标是让所有人都和和睦睦，除了她自己。', tags: ['都市', '烟火气', '群像'], color: '#FFD60A', archetype: '关系的编织者' },
  { id: 25, title: '《团圆计划》', character: '安琪', mbti: 'ESFJ', tagline: '她要把走散的人，一个一个带回饭桌上。', description: '星际移民时代，她经营着全宇宙最贵的「团圆饭」。只要付得起代价，她就能让你见上想见的人最后一面。', tags: ['科幻', '温情', '奇幻'], color: '#FF2E97', archetype: '团圆的经营者' },
  { id: 26, title: '《无声拆解》', character: '江野', mbti: 'ISTP', tagline: '他话不多，但手里的东西没有修不好的。', description: '全城最后一位机械师，能用手边任何废料拼出一台能跑的义体。他不问你从哪来，只问：坏了哪儿？', tags: ['机械', '废土', '酷'], color: '#00F0FF', archetype: '沉默的手艺人' },
  { id: 27, title: '《极限观察》', character: '谢临', mbti: 'ISTP', tagline: '他总在事故发生的三秒前，刚好路过。', description: '天生对危险有直觉的急救员，用最少的动作救最多的人。别人问他怎么做到的，他想了想说：没想，手先动了。', tags: ['救援', '动作', '冷静'], color: '#39FF14', archetype: '本能的行动派' },
  { id: 28, title: '《颜色之外》', character: '苏禾', mbti: 'ISFP', tagline: '她不解释画里的意思，看懂的人自然会哭。', description: '在一个禁止涂鸦的城市里，她每晚用会消失的颜料画一面墙。天亮前作品就会蒸发，但看过的人一辈子都忘不掉。', tags: ['艺术', '治愈', '隐秘'], color: '#FF8FD8', archetype: '安静的创作者' },
  { id: 29, title: '《现在就出发》', character: '陆燃', mbti: 'ESTP', tagline: '犹豫一秒，机会就是别人的了。', description: '地下赛车手兼临时英雄，哪有热闹哪有他。别人规划三个月，他踩一脚油门就出发，然后总能歪打正着地赢。', tags: ['赛车', '热血', '冒险'], color: '#FF6B35', archetype: '现场的王者' },
  { id: 30, title: '《今天也要好好过》', character: '柚子', mbti: 'ESFP', tagline: '世界明天毁灭也没关系，今天要先吃顿好的。', description: '把每一天都过成节日的流浪少女，走到哪儿都能交到朋友。她的背包里永远有糖，分给每一个不开心的人。', tags: ['公路', '治愈', '温暖'], color: '#FF2E97', archetype: '快乐的传播者' },
]

/* ------------------------------------------------------------
 * 角色形象配置：按人设匹配发色 / 发型 / 表情 / 服装 / 配饰
 * 例：雷烈是《铁律之城》的硬汉执行者 → 寸头 + 疤痕 + 军装 + 严肃脸
 * ---------------------------------------------------------- */
const DEFAULT_VISUAL: CharVisual = {
  gender: 'male', hair: 'short', hairColor: '#2b2b3a', eyeColor: '#3a86ff',
  skin: '#f0c9a8', outfit: '#3a4a6a', accent: '#FFD60A', accessory: 'none', expression: 'smile',
}

const CHAR_VISUALS: Record<number, CharVisual> = {
  1:  { gender: 'male',   hair: 'short',    hairColor: '#2b2b3a', eyeColor: '#5b8cff', skin: '#efc6a8', outfit: '#2f3b57', accent: '#7B77F0', accessory: 'glasses',   expression: 'serious' }, // 沈砚·战略家
  2:  { gender: 'male',   hair: 'buzz',     hairColor: '#d8dbe8', eyeColor: '#00F0FF', skin: '#f0d8c8', outfit: '#1f2233', accent: '#00F0FF', accessory: 'none',      expression: 'flat' },    // 零号·叛逃者
  3:  { gender: 'male',   hair: 'messy',    hairColor: '#6b4a2f', eyeColor: '#8b5a2b', skin: '#f0c9a8', outfit: '#e8eaf0', accent: '#B026FF', accessory: 'glasses',   expression: 'flat' },    // 陆析·观察者
  4:  { gender: 'female', hair: 'ponytail', hairColor: '#2b2b3a', eyeColor: '#39a86b', skin: '#ffe0cc', outfit: '#dfe6f5', accent: '#39FF14', accessory: 'glasses',   expression: 'serious' }, // 苏墨·解题人
  5:  { gender: 'male',   hair: 'long',     hairColor: '#1a1a2e', eyeColor: '#c0392b', skin: '#e6b38f', outfit: '#6b1f3a', accent: '#FF2E97', accessory: 'none',      expression: 'serious' }, // 萧烬·掌权者
  6:  { gender: 'female', hair: 'short',    hairColor: '#7a2338', eyeColor: '#e8734a', skin: '#f0c9a8', outfit: '#3a3a4a', accent: '#FF6B35', accessory: 'headband',  expression: 'serious' }, // 姜临·建筑师
  7:  { gender: 'male',   hair: 'short',    hairColor: '#b8860b', eyeColor: '#2c3e50', skin: '#f0c9a8', outfit: '#2c3e50', accent: '#FFD60A', accessory: 'none',      expression: 'wink' },    // 顾言·毒舌律师
  8:  { gender: 'male',   hair: 'messy',    hairColor: '#7b5cff', eyeColor: '#00a8c8', skin: '#efc6a8', outfit: '#36405c', accent: '#00F0FF', accessory: 'headphones',expression: 'cheer' },   // 季川·漏洞制造机
  9:  { gender: 'female', hair: 'long',     hairColor: '#b9a3e8', eyeColor: '#7b6cc0', skin: '#ffe0cc', outfit: '#6c5b9e', accent: '#7B77F0', accessory: 'hairpin',   expression: 'smile' },   // 温辞·渡梦人
  10: { gender: 'male',   hair: 'short',    hairColor: '#2c3e6b', eyeColor: '#3A86FF', skin: '#e6b38f', outfit: '#3a4a6a', accent: '#3A86FF', accessory: 'none',      expression: 'serious' }, // 林澈·守诺者
  11: { gender: 'female', hair: 'long',     hairColor: '#f7c1d9', eyeColor: '#d4759e', skin: '#ffe0cc', outfit: '#fff0f5', accent: '#FF8FD8', accessory: 'hairpin',   expression: 'smile' },   // 许知遥·理想主义
  12: { gender: 'female', hair: 'bob',      hairColor: '#8b5a3c', eyeColor: '#6b4226', skin: '#ffe0cc', outfit: '#e8d5c4', accent: '#FFB3C1', accessory: 'none',      expression: 'flat' },    // 苏念·浪漫家
  13: { gender: 'male',   hair: 'short',    hairColor: '#f0c75e', eyeColor: '#5a9e8f', skin: '#f0c9a8', outfit: '#5b8c8c', accent: '#B026FF', accessory: 'none',      expression: 'smile' },   // 阿澈·梦者
  14: { gender: 'male',   hair: 'short',    hairColor: '#e8b84b', eyeColor: '#3a86ff', skin: '#e6b38f', outfit: '#e8734a', accent: '#FFD60A', accessory: 'headband',  expression: 'cheer' },   // 沈星回·救援队长
  15: { gender: 'female', hair: 'bob',      hairColor: '#e8e8f0', eyeColor: '#b18cff', skin: '#ffe0cc', outfit: '#f0f4ff', accent: '#FF2E97', accessory: 'hairpin',   expression: 'smile' },   // 白栀·心灵倾听者
  16: { gender: 'female', hair: 'twin',     hairColor: '#ff8c42', eyeColor: '#ff6b35', skin: '#f0c9a8', outfit: '#4a7c59', accent: '#FF6B35', accessory: 'headband',  expression: 'cheer' },   // 夏栀·元气少女
  17: { gender: 'female', hair: 'short',    hairColor: '#ff9ec4', eyeColor: '#e8438a', skin: '#ffe0cc', outfit: '#fff0f8', accent: '#FF8FD8', accessory: 'headphones',expression: 'cheer' },   // 林小满·电台DJ
  18: { gender: 'female', hair: 'messy',    hairColor: '#a855f7', eyeColor: '#39FF14', skin: '#f0c9a8', outfit: '#2b2b3a', accent: '#39FF14', accessory: 'hairpin',   expression: 'wink' },    // 洛星辰·越狱者
  19: { gender: 'male',   hair: 'buzz',     hairColor: '#2b2b3a', eyeColor: '#3A86FF', skin: '#e6b38f', outfit: '#2c3e50', accent: '#3A86FF', accessory: 'none',      expression: 'serious' }, // 顾准则·守门人
  20: { gender: 'male',   hair: 'short',    hairColor: '#2b2b3a', eyeColor: '#7B77F0', skin: '#f0c9a8', outfit: '#d8d0c0', accent: '#7B77F0', accessory: 'glasses',   expression: 'serious' }, // 秦执·抄写员
  21: { gender: 'female', hair: 'topknot',  hairColor: '#8b5a3c', eyeColor: '#c98a5e', skin: '#f5d6be', outfit: '#f5e6d3', accent: '#FFB3C1', accessory: 'none',      expression: 'smile' },   // 宋晚·餐馆老板娘
  22: { gender: 'female', hair: 'short',    hairColor: '#4a3525', eyeColor: '#6b7c93', skin: '#ffe0cc', outfit: '#e8f4f8', accent: '#FF8FD8', accessory: 'cap',       expression: 'flat' },    // 叶宁·战地护士
  23: { gender: 'male',   hair: 'buzz',     hairColor: '#2b2b3a', eyeColor: '#c0392b', skin: '#d4a373', outfit: '#3a3f4a', accent: '#FF6B35', accessory: 'scar',      expression: 'serious' }, // 雷烈·硬汉执行者
  24: { gender: 'female', hair: 'bob',      hairColor: '#a0673f', eyeColor: '#8b5a2b', skin: '#f5d6be', outfit: '#f5c26b', accent: '#FFD60A', accessory: 'none',      expression: 'smile' },   // 方圆圆·万事通
  25: { gender: 'female', hair: 'long',     hairColor: '#f5d76e', eyeColor: '#7B77F0', skin: '#ffe0cc', outfit: '#b8860b', accent: '#FF2E97', accessory: 'hairpin',   expression: 'smile' },   // 安琪·团圆饭
  26: { gender: 'male',   hair: 'short',    hairColor: '#2b2b3a', eyeColor: '#00F0FF', skin: '#e6b38f', outfit: '#4a5a5a', accent: '#00F0FF', accessory: 'none',      expression: 'flat' },    // 江野·机械师
  27: { gender: 'male',   hair: 'short',    hairColor: '#6b4a2f', eyeColor: '#39FF14', skin: '#e6b38f', outfit: '#2e7d6b', accent: '#39FF14', accessory: 'none',      expression: 'serious' }, // 谢临·急救员
  28: { gender: 'female', hair: 'wavy',     hairColor: '#6fa8dc', eyeColor: '#7B77F0', skin: '#ffe0cc', outfit: '#f0e6d2', accent: '#FF8FD8', accessory: 'hairpin',   expression: 'flat' },    // 苏禾·街头画家
  29: { gender: 'male',   hair: 'spiky',    hairColor: '#e84242', eyeColor: '#ff6b35', skin: '#d4a373', outfit: '#c0392b', accent: '#FF6B35', accessory: 'headband',  expression: 'cheer' },   // 陆燃·赛车手
  30: { gender: 'female', hair: 'short',    hairColor: '#ffa94d', eyeColor: '#FF8FD8', skin: '#f5d6be', outfit: '#ffd166', accent: '#FF2E97', accessory: 'none',      expression: 'cheer' },   // 柚子·流浪少女
}

/* ============================================================
 * 四、计分逻辑（平局取 E / S / T / J）
 * ========================================================== */
const DIM_META: Record<Dimension, { first: Pole; second: Pole }> = {
  EI: { first: 'E', second: 'I' },
  SN: { first: 'S', second: 'N' },
  TF: { first: 'T', second: 'F' },
  JP: { first: 'J', second: 'P' },
}
const DIMS: Dimension[] = ['EI', 'SN', 'TF', 'JP']

function calculateScore(answers: number[]): ScoreResult {
  const count: Record<Dimension, [number, number]> = {
    EI: [0, 0], SN: [0, 0], TF: [0, 0], JP: [0, 0],
  }
  answers.forEach((choice, i) => {
    const q = QUESTIONS[i]
    const opt = q?.options[choice]
    if (!q || !opt) return
    const meta = DIM_META[q.dimension]
    if (opt.pole === meta.first) count[q.dimension][0] += 1
    else if (opt.pole === meta.second) count[q.dimension][1] += 1
  })
  const scores = {} as ScoreResult['scores']
  let type = ''
  DIMS.forEach((dim) => {
    const [a, b] = count[dim]
    const winner = a >= b ? DIM_META[dim].first : DIM_META[dim].second
    scores[dim] = { positive: a, negative: b, winner }
    type += winner
  })
  return { type, scores }
}

const clamp = (n: number) => Math.max(58, Math.min(98, n))

function getAttributes(score: ScoreResult) {
  const { scores } = score
  return [
    { name: '战斗力', value: clamp(66 + (scores.TF.positive - scores.TF.negative) * 4 + (scores.EI.positive - scores.EI.negative) * 2), icon: '⚔️' },
    { name: '智力', value: clamp(70 + (scores.SN.positive - scores.SN.negative) * 4), icon: '📘' },
    { name: '魅力', value: clamp(68 + (scores.EI.positive - scores.EI.negative) * 4 + (scores.TF.negative - scores.TF.positive) * 2), icon: '✨' },
    { name: '幸运', value: clamp(64 + (scores.JP.positive - scores.JP.negative) * 4 + (scores.SN.negative - scores.SN.positive) * 2), icon: '🍀' },
  ]
}

/* ============================================================
 * 五、共用视觉零件
 * ========================================================== */
function HeroSilhouette({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 320" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="heroHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b2b3a" />
          <stop offset="100%" stopColor="#4a3a72" />
        </linearGradient>
      </defs>
      <path d="M120 32C58 32 44 92 50 168L38 268C36 284 58 296 78 282L92 196H148L162 282C182 296 204 284 202 268L190 168C196 92 182 32 120 32Z" fill="url(#heroHair)" />
      <path d="M62 214Q120 186 178 214L214 320H26Z" fill="#2b2b3a" />
      <ellipse cx="120" cy="112" rx="47" ry="54" fill="#fff1e6" stroke="#2b2b3a" strokeWidth="3" />
      <path d="M73 104Q68 50 120 46Q172 50 167 104Q152 82 140 96Q120 72 100 96Q88 82 73 104Z" fill="url(#heroHair)" />
      <ellipse cx="102" cy="120" rx="8" ry="11" fill="#2b2b3a" />
      <ellipse cx="138" cy="120" rx="8" ry="11" fill="#2b2b3a" />
      <circle cx="105" cy="116" r="3" fill="#fff" />
      <circle cx="141" cy="116" r="3" fill="#fff" />
      <path d="M113 144Q120 150 127 144" stroke="#2b2b3a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="90" cy="134" rx="8" ry="4" fill="#ff9eb5" opacity=".55" />
      <ellipse cx="150" cy="134" rx="8" ry="4" fill="#ff9eb5" opacity=".55" />
    </svg>
  )
}

/* 按角色人设参数绘制的卡通形象：发型 / 发色 / 表情 / 服装 / 配饰各不同 */
function CharacterAvatar({ v, className = '' }: { v: CharVisual; className?: string }) {
  const backHair: Record<CharVisual['hair'], ReactNode> = {
    long: <path d="M100 32 C56 32 48 70 50 114 L44 182 Q66 194 84 178 L88 112 L112 112 L116 178 Q134 194 156 182 L150 114 C152 70 144 32 100 32 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    wavy: <path d="M100 32 C56 32 46 72 50 116 Q40 138 52 158 Q44 178 60 188 Q74 196 86 180 L90 112 L110 112 L114 180 Q126 196 140 188 Q156 178 148 158 Q160 138 150 116 C154 72 144 32 100 32 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    bob: <path d="M100 34 C60 34 52 68 54 106 L52 136 Q70 144 88 134 L90 104 L110 104 L112 134 Q130 144 148 136 L146 106 C148 68 140 34 100 34 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    short: <path d="M100 36 C62 36 54 68 56 102 L54 122 Q72 130 86 120 L88 96 L112 96 L114 120 Q128 130 146 122 L144 102 C146 68 138 36 100 36 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    messy: <path d="M100 36 C62 36 52 70 56 104 L54 124 Q72 132 86 122 L88 96 L112 96 L114 122 Q128 132 146 124 L144 104 C148 70 138 36 100 36 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    spiky: <path d="M100 36 C64 36 56 70 58 104 L56 122 Q74 130 88 120 L90 96 L110 96 L112 120 Q126 130 144 122 L142 104 C144 70 136 36 100 36 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    ponytail: <path d="M100 36 C62 36 54 68 56 104 L54 124 Q72 132 86 122 L88 96 L112 96 L114 122 Q128 132 146 124 L144 104 C146 68 138 36 100 36 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    twin: <path d="M100 36 C62 36 54 68 56 104 L54 124 Q72 132 86 122 L88 96 L112 96 L114 122 Q128 132 146 124 L144 104 C146 68 138 36 100 36 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    buzz: <path d="M100 40 C68 40 60 68 62 96 L62 88 Q80 74 100 76 Q120 74 138 88 L138 96 C140 68 132 40 100 40 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    topknot: <path d="M100 38 C62 38 54 70 56 104 L54 124 Q72 132 86 122 L88 96 L112 96 L114 122 Q128 132 146 124 L144 104 C146 70 138 38 100 38 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
  }

  const bangPath =
    v.hair === 'buzz'
      ? 'M64 84 Q74 62 100 60 Q126 62 136 84 Q116 74 100 78 Q84 74 64 84 Z'
      : v.hair === 'spiky'
        ? 'M58 92 L64 68 L76 80 L82 54 L94 76 L100 48 L108 76 L120 54 L126 80 L138 68 L142 92 Q124 74 100 82 Q76 74 58 92 Z'
        : v.hair === 'messy'
          ? 'M60 90 Q62 54 84 58 Q92 44 106 56 Q128 46 138 90 Q122 70 110 84 Q98 66 86 86 Q74 74 60 90 Z'
          : v.gender === 'male'
            ? 'M62 90 Q68 54 100 50 Q132 54 138 90 Q120 74 100 80 Q80 74 62 90 Z'
            : 'M62 92 Q64 52 100 48 Q136 52 138 92 Q124 72 112 84 Q100 66 88 84 Q76 72 62 92 Z'

  return (
    <svg viewBox="0 0 200 210" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 身体与衣领 */}
      <path d="M44 210 Q46 158 100 150 Q154 158 156 210 Z" fill={v.outfit} stroke="#2b2b3a" strokeWidth="3" strokeLinejoin="round" />
      <path d="M82 152 L100 174 L118 152" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M92 162 L100 174 L108 162 Z" fill={v.accent} stroke="#2b2b3a" strokeWidth="1.5" />

      {/* 后发与马尾 / 双马尾 */}
      {backHair[v.hair]}
      {v.hair === 'ponytail' && <path d="M136 74 Q168 88 162 132 Q158 152 144 148 Q154 120 140 94 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />}
      {v.hair === 'twin' && (
        <>
          <path d="M60 74 Q32 90 38 134 Q42 154 56 148 Q46 120 62 94 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M140 74 Q168 90 162 134 Q158 154 144 148 Q154 120 138 94 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />
        </>
      )}

      {/* 脸与耳朵 */}
      <ellipse cx="100" cy="94" rx="38" ry="43" fill={v.skin} stroke="#2b2b3a" strokeWidth="2.5" />
      <ellipse cx="63" cy="98" rx="6" ry="9" fill={v.skin} stroke="#2b2b3a" strokeWidth="2" />
      <ellipse cx="137" cy="98" rx="6" ry="9" fill={v.skin} stroke="#2b2b3a" strokeWidth="2" />
      {v.hair === 'topknot' && <circle cx="100" cy="30" r="16" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" />}

      {/* 刘海 */}
      <path d={bangPath} fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />

      {/* 眉毛 */}
      {v.expression === 'serious' || v.expression === 'flat' ? (
        <>
          <path d="M76 86 L93 90" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M124 86 L107 90" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M77 88 Q85 84 93 88" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M107 88 Q115 84 123 88" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {/* 眼睛 */}
      <ellipse cx="85" cy="100" rx="6" ry="8" fill={v.eyeColor} stroke="#2b2b3a" strokeWidth="2" />
      {v.expression !== 'wink' && <ellipse cx="115" cy="100" rx="6" ry="8" fill={v.eyeColor} stroke="#2b2b3a" strokeWidth="2" />}
      {v.expression === 'wink' ? (
        <path d="M109 100 Q116 93 123 100" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <>
          <circle cx="87" cy="97" r="2" fill="#fff" />
          <circle cx="117" cy="97" r="2" fill="#fff" />
        </>
      )}

      {/* 腮红 */}
      {(v.gender === 'female' || v.expression === 'cheer') && (
        <>
          <ellipse cx="74" cy="110" rx="7" ry="3.5" fill="#ff7a99" opacity=".45" />
          <ellipse cx="126" cy="110" rx="7" ry="3.5" fill="#ff7a99" opacity=".45" />
        </>
      )}

      {/* 嘴 */}
      {v.expression === 'cheer' ? (
        <path d="M88 116 Q100 132 112 116 Z" fill="#2b2b3a" />
      ) : v.expression === 'smile' || v.expression === 'wink' ? (
        <path d="M90 116 Q100 124 110 116" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
      ) : v.expression === 'serious' ? (
        <path d="M92 118 L108 118" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <path d="M95 118 Q100 121 105 118" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
      )}

      {/* 配饰 */}
      {v.accessory === 'glasses' && (
        <g fill="none" stroke="#2b2b3a" strokeWidth="2.5">
          <rect x="70" y="93" width="26" height="18" rx="5" />
          <rect x="104" y="93" width="26" height="18" rx="5" />
          <path d="M96 100 L104 100" />
        </g>
      )}
      {v.accessory === 'headband' && <path d="M62 80 Q100 60 138 80" fill="none" stroke={v.accent} strokeWidth="7" strokeLinecap="round" />}
      {v.accessory === 'headphones' && (
        <>
          <path d="M58 100 Q58 56 100 56 Q142 56 142 100" fill="none" stroke="#2b2b3a" strokeWidth="6" />
          <rect x="50" y="94" width="16" height="26" rx="5" fill={v.accent} stroke="#2b2b3a" strokeWidth="2.5" />
          <rect x="134" y="94" width="16" height="26" rx="5" fill={v.accent} stroke="#2b2b3a" strokeWidth="2.5" />
        </>
      )}
      {v.accessory === 'scar' && <path d="M120 110 L132 122" stroke="#e8438a" strokeWidth="2.5" strokeLinecap="round" />}
      {v.accessory === 'hairpin' && (
        <>
          <circle cx="130" cy="72" r="6" fill={v.accent} stroke="#2b2b3a" strokeWidth="2" />
          <circle cx="130" cy="72" r="2" fill="#fff" />
        </>
      )}
      {v.accessory === 'cap' && (
        <>
          <path d="M58 84 Q100 48 142 84 Z" fill={v.accent} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M56 84 Q100 94 144 84 L150 94 Q100 104 50 94 Z" fill={v.accent} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />
        </>
      )}
    </svg>
  )
}

function Sparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <span className="twinkle absolute left-[8%] top-[16%] font-comic text-3xl text-white">✦</span>
      <span className="twinkle absolute right-[12%] top-[24%] font-comic text-2xl text-gold" style={{ animationDelay: '.5s' }}>✧</span>
      <span className="twinkle absolute left-[16%] bottom-[22%] font-comic text-2xl text-white" style={{ animationDelay: '1s' }}>★</span>
      <span className="twinkle absolute right-[18%] bottom-[14%] font-comic text-3xl text-sakura" style={{ animationDelay: '1.4s' }}>♡</span>
    </div>
  )
}

/* ============================================================
 * 六、首页：开场动画画面
 * ========================================================== */
function Home({ onStart }: { onStart: () => void }) {
  return (
    <div className="anime-bg relative flex min-h-[100dvh] flex-col items-center overflow-hidden px-5 pb-10 pt-[8vh]">
      <div className="conic-lines absolute left-1/2 top-[38%] h-[135vw] w-[135vw] -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
      <div className="speed-lines absolute inset-x-0 top-0 h-24 opacity-70" aria-hidden="true" />
      <Sparkles />

      <div className="relative z-10 mb-4 flex items-center gap-2 rounded-full border-2 border-ink bg-gold px-4 py-1 font-comic text-sm text-ink shadow-manga-sm">
        <span>✦</span> 第 1 话 · 命运的起点 <span>✦</span>
      </div>

      <div className="relative z-10 flex h-[42vh] max-h-[380px] w-full items-end justify-center">
        <div className="conic-lines-soft absolute inset-0" aria-hidden="true" />
        <HeroSilhouette className="relative h-full w-auto max-w-[70%] drop-shadow-[6px_6px_0_rgba(43,43,58,.25)]" />
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-white/85 px-3 py-1 font-comic text-xs text-ink shadow-manga-sm">
          「你的主角光环，正在加载…」
        </div>
      </div>

      <div className="relative z-10 mt-5 w-full max-w-sm">
        <div className="relative mx-auto mb-7 w-fit px-6 py-5 text-center">
          <div className="absolute inset-0 rotate-[7deg] border-[3px] border-ink bg-gold shadow-manga" aria-hidden="true" />
          <div className="absolute inset-0 -rotate-[5deg] border-[3px] border-ink bg-white shadow-manga-sm" aria-hidden="true" />
          <h1 className="relative font-comic text-[30px] leading-tight text-ink drop-shadow-[2px_2px_0_#fff]">
            AI漫剧主角<br /><span className="text-[36px] text-[#e8438a]">灵魂测试</span>
          </h1>
          <span className="twinkle absolute -right-3 -top-4 font-comic text-3xl text-white">✦</span>
        </div>

        <p className="mb-7 text-center font-body text-sm leading-relaxed text-ink/80">
          如果人生是一部番剧，<br />你就是哪个主角？<br />
          <span className="font-comic text-sakura">50 道灵魂拷问 · 30 部漫剧主角</span>
        </p>

        <button
          onClick={onStart}
          className="pressable mx-auto flex w-full items-center justify-center gap-3 rounded-2xl border-[3px] border-ink bg-gradient-to-b from-gold to-[#ffab3d] px-6 py-4 font-comic text-2xl text-ink shadow-manga-lg animate-float"
        >
          <span className="text-xl">⚔️</span> 开始冒险 <span className="text-xl">→</span>
        </button>
        <div className="mt-3 text-center font-comic text-xs text-ink/60">✨ 凭第一直觉作答，约需 3 分钟 ✨</div>
      </div>
    </div>
  )
}

/* ============================================================
 * 七、答题页：HP 条 + 对话气泡 + 技能卡
 * ========================================================== */
function Quiz({
  current, picked, onPick, onBack,
}: {
  current: number
  picked: number | null
  onPick: (i: number) => void
  onBack: () => void
}) {
  const q = QUESTIONS[current]
  const progress = Math.round((current / QUESTIONS.length) * 100)
  const locked = picked !== null

  return (
    <div className="anime-bg relative flex min-h-[100dvh] flex-col overflow-hidden px-5 pb-8 pt-6">
      <div className="speed-lines absolute inset-x-0 top-0 h-16 opacity-50" aria-hidden="true" />
      <Sparkles />

      <div className="relative z-10 mb-5 flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-gold font-comic text-lg shadow-manga">✦</div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-baseline justify-between font-comic text-xs text-ink">
            <span>LV.{String(current + 1).padStart(2, '0')} · 灵魂检定中</span>
            <span>{progress}%</span>
          </div>
          <div className="hp-track h-4">
            <div className="hp-fill h-full" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div key={current} className="animate-popin relative z-10 mt-16">
        <div className="mb-3 flex items-center gap-2 font-comic text-sm text-ink">
          <span className="rounded-md border-2 border-ink bg-white px-2 py-0.5 shadow-manga-sm">第 {current + 1} 话</span>
          <span className="text-xs text-ink/60">/ 共 50 话</span>
        </div>

        <div className="speech-bubble mb-12">
          <div className="mb-2 font-comic text-xs text-[#e8438a]">???</div>
          <p className="font-comic text-[21px] leading-relaxed text-ink">{q.text}</p>
        </div>

        <div className="flex flex-col gap-4">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => onPick(i)}
              disabled={locked}
              className={`pressable group relative overflow-hidden rounded-2xl border-[3px] border-ink px-4 py-4 text-left shadow-manga animate-popin ${
                picked === i ? 'choice-picked bg-gold' : 'bg-white hover:bg-[#fff0c2]'
              }`}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <div className="speed-lines pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" aria-hidden="true" />
              <div className="relative flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-gold font-comic text-lg text-ink shadow-manga-sm">
                  {i === 0 ? 'A' : 'B'}
                </span>
                <span className="font-body text-[15px] font-medium leading-snug text-ink">{opt.label}</span>
              </div>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 font-comic text-lg text-ink/30 transition-transform group-hover:translate-x-1">»</span>
            </button>
          ))}
        </div>
      </div>

      {current > 0 && (
        <button
          onClick={onBack}
          disabled={locked}
          className="pressable relative z-10 mt-7 self-start rounded-xl border-2 border-ink bg-white/80 px-4 py-2 font-comic text-sm text-ink shadow-manga-sm disabled:opacity-50"
        >
          ← 回上一话
        </button>
      )}

      {locked && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
          <div className="animate-decide font-comic text-[64px] text-gold drop-shadow-[4px_4px_0_#2b2b3a]">决定！</div>
        </div>
      )}
      <div className="mt-auto pt-6 text-center font-comic text-[11px] text-ink/50">ANSWER WITH YOUR INSTINCT ✦</div>
    </div>
  )
}

/* ============================================================
 * 八、结果页：SSR 角色卡
 * ========================================================== */
function Result({
  score, main, others, onRestart, onPoster,
}: {
  score: ScoreResult
  main: DramaCharacter
  others: DramaCharacter[]
  onRestart: () => void
  onPoster: () => void
}) {
  const attrs = getAttributes(score)
  const visual = CHAR_VISUALS[main.id] ?? DEFAULT_VISUAL
  const [copied, setCopied] = useState(false)

  const shareText = `我在《AI漫剧主角灵魂测试》里觉醒成了 ${main.mbti} · ${main.character}！\n你的专属番剧是哪部？快来测测 →`

  const copyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="anime-bg relative min-h-[100dvh] overflow-hidden px-5 pb-12 pt-8">
      <div className="speed-lines-v absolute inset-0 opacity-40" aria-hidden="true" />
      <Sparkles />

      <div className="relative z-10 mb-4 text-center">
        <div className="mb-2 inline-block rotate-[-3deg] rounded-full border-2 border-ink bg-gold px-4 py-1 font-comic text-sm text-ink shadow-manga-sm">🎉 觉醒成功！</div>
        <h2 className="font-comic text-2xl text-ink drop-shadow-[2px_2px_0_#fff]">你的主角人设是——</h2>
      </div>

      <div className="ssr-shine relative z-10 mx-auto max-w-sm overflow-hidden rounded-[28px] border-[4px] border-ink bg-gradient-to-b from-[#fff3b0] via-[#ffd98a] to-[#ffb8d0] shadow-manga-lg">
        <div className="m-2 rounded-[20px] border-2 border-ink/70 bg-white/40 p-3">
          <div className="mb-3 flex items-center justify-between">
            <span className="rounded-md border-2 border-ink bg-gold px-2 py-0.5 font-comic text-xs text-ink shadow-manga-sm">SSR</span>
            <span className="font-comic text-xs text-ink/70">CHARACTER AWAKENED ✦</span>
          </div>

          <div className="relative mb-3 h-52 overflow-hidden rounded-2xl border-[3px] border-ink bg-gradient-to-b from-[#a8d8ea] to-[#ffc0d4]">
            <div className="conic-lines absolute inset-0" aria-hidden="true" />
            <CharacterAvatar v={visual} className="absolute bottom-0 left-1/2 h-[94%] w-auto -translate-x-1/2 drop-shadow-[4px_4px_0_rgba(43,43,58,.2)]" />
            <div className="absolute left-3 top-3 rounded-lg border-2 border-ink bg-white/90 px-2 py-1 font-comic text-xs text-ink shadow-manga-sm">
              {main.mbti} · {main.archetype}
            </div>
          </div>

          <div className="mb-2 text-center">
            <div className="font-comic text-2xl leading-tight text-ink">{main.character}</div>
            <div className="font-comic text-lg text-[#e8438a]">{main.title}</div>
            <div className="mt-1 font-comic text-[13px] text-ink/70">「{main.tagline}」</div>
          </div>

          <div className="my-3 space-y-2 rounded-2xl border-2 border-ink bg-white/70 p-3">
            {attrs.map((a) => (
              <div key={a.name} className="flex items-center gap-2">
                <span className="w-16 shrink-0 font-comic text-xs text-ink">{a.icon} {a.name}</span>
                <div className="hp-track h-3 flex-1">
                  <div className="hp-fill h-full" style={{ width: `${a.value}%` }} />
                </div>
                <span className="w-8 shrink-0 text-right font-comic text-xs text-ink">{a.value}</span>
              </div>
            ))}
          </div>

          <div className="narration-box font-body text-[13px] leading-relaxed text-ink/85">
            <span className="font-comic text-[#e8438a]">【剧情旁白】</span><br />{main.description}
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {main.tags.map((t) => (
              <span key={t} className="rounded-full border-2 border-ink bg-white px-2.5 py-0.5 font-comic text-[11px] text-ink shadow-manga-sm">#{t}</span>
            ))}
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <div className="relative z-10 mx-auto mt-6 max-w-sm">
          <div className="mb-2 text-center font-comic text-sm text-ink">✦ 同类型的其他主角 ✦</div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {others.map((c) => (
              <div key={c.id} className="min-w-[130px] rounded-xl border-2 border-ink bg-white/85 p-2 shadow-manga-sm">
                <div className="font-comic text-sm text-ink">{c.character}</div>
                <div className="font-comic text-[11px] text-[#e8438a]">{c.title}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="relative z-10 mx-auto mt-6 flex max-w-sm flex-col gap-3">
        <button onClick={onPoster} className="pressable rounded-2xl border-[3px] border-ink bg-gradient-to-b from-gold to-[#ffab3d] px-5 py-3 font-comic text-xl text-ink shadow-manga-lg">
          📜 保存我的主角海报
        </button>
        <button onClick={copyShare} className="pressable rounded-2xl border-[3px] border-ink bg-white px-5 py-3 font-comic text-lg text-ink shadow-manga">
          {copied ? '✅ 文案已复制！' : '🔗 分享我的番剧'}
        </button>
        <button onClick={onRestart} className="pressable rounded-xl border-2 border-ink bg-white/70 px-5 py-2 font-comic text-sm text-ink shadow-manga-sm">
          ↻ 重新测试一次
        </button>
        <details className="mx-auto mt-1 w-full">
          <summary className="cursor-pointer text-center font-comic text-xs text-ink/60">看看你是怎么被匹配的 ▾</summary>
          <div className="mt-2 space-y-1 rounded-xl border-2 border-ink bg-white/80 p-3 font-body text-xs text-ink/80">
            {DIMS.map((d) => {
              const s = score.scores[d]
              return <div key={d} className="flex justify-between"><span>{d}</span><span>{s.positive} : {s.negative} → <b>{s.winner}</b></span></div>
            })}
          </div>
        </details>
      </div>
    </div>
  )
}

/* ============================================================
 * 九、海报弹层
 * ========================================================== */
function PosterModal({ main, onClose }: { main: DramaCharacter; onClose: () => void }) {
  const visual = CHAR_VISUALS[main.id] ?? DEFAULT_VISUAL
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/60 px-5 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-xs" onClick={(e) => e.stopPropagation()}>
        <div className="relative overflow-hidden rounded-[26px] border-[4px] border-ink bg-gradient-to-b from-[#fff3b0] via-[#ffd98a] to-[#ffb8d0] p-4 shadow-manga-lg">
          <div className="conic-lines pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative text-center">
            <div className="font-comic text-sm text-ink">✦ 我的主角觉醒卡 ✦</div>
            <div className="my-2 font-comic text-5xl text-[#e8438a] drop-shadow-[3px_3px_0_#fff]">{main.mbti}</div>
            <div className="mx-auto mb-1 h-20 w-fit"><CharacterAvatar v={visual} className="h-full w-auto drop-shadow-[2px_2px_0_rgba(43,43,58,.2)]" /></div>
            <div className="font-comic text-2xl text-ink">{main.character}</div>
            <div className="font-comic text-lg text-ink/80">{main.title}</div>
            <div className="my-3 font-comic text-xs text-ink/70">「{main.tagline}」</div>
            <div className="rounded-xl border-2 border-ink bg-white/80 p-2 font-comic text-[11px] text-ink/70">
              长按截图保存，发到小红书<br />配文「我的主角是 {main.character}」✨
            </div>
          </div>
        </div>
        <button onClick={onClose} className="pressable mx-auto mt-4 block rounded-xl border-2 border-ink bg-white px-6 py-2 font-comic text-sm text-ink shadow-manga">关闭</button>
      </div>
    </div>
  )
}

/* ============================================================
 * 十、主应用：状态与翻页转场
 * ========================================================== */
export default function App() {
  const [stage, setStage] = useState<Stage>('home')
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [picked, setPicked] = useState<number | null>(null)
  const [wiping, setWiping] = useState(false)
  const [poster, setPoster] = useState(false)

  const score = useMemo(() => calculateScore(answers), [answers])
  const matches = useMemo(
    () => CHARACTERS.filter((c) => c.mbti === score.type),
    [score.type],
  )
  const main = matches[0] ?? CHARACTERS[0]
  const others = matches.slice(1)

  const transitionTo = (next: Stage) => {
    if (wiping) return
    setWiping(true)
    window.setTimeout(() => {
      setStage(next)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }, 300)
    window.setTimeout(() => setWiping(false), 640)
  }

  const handlePick = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    const next = [...answers]
    next[current] = i
    setAnswers(next)
    window.setTimeout(() => {
      setPicked(null)
      if (current === QUESTIONS.length - 1) {
        transitionTo('result')
      } else {
        setCurrent((c) => c + 1)
      }
    }, 620)
  }

  const handleBack = () => {
    if (current === 0 || picked !== null) return
    setCurrent((c) => c - 1)
  }

  const handleRestart = () => {
    setAnswers([])
    setCurrent(0)
    setPicked(null)
    transitionTo('home')
  }

  useEffect(() => {
    document.title = stage === 'result'
      ? `觉醒！${main.character} · AI漫剧主角灵魂测试`
      : 'AI漫剧主角灵魂测试 · 开启你的番剧'
  }, [stage, main.character])

  return (
    <>
      {stage === 'home' && <Home onStart={() => transitionTo('quiz')} />}
      {stage === 'quiz' && (
        <Quiz current={current} picked={picked} onPick={handlePick} onBack={handleBack} />
      )}
      {stage === 'result' && (
        <Result score={score} main={main} others={others} onRestart={handleRestart} onPoster={() => setPoster(true)} />
      )}
      {poster && <PosterModal main={main} onClose={() => setPoster(false)} />}
      <div className="noise-layer" aria-hidden="true" />
      {wiping && <div className="page-wipe" aria-hidden="true" />}
    </>
  )
}

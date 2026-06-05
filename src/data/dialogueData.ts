export interface Choice {
  text: string;
  next: string;
}

export interface Dialogue {
  id: string;
  speaker: string;
  avatar: 'me' | 'yuanan' | 'friend' | 'narrator';
  text: string;
  choices?: Choice[];
  scene: number;
}

export const dialogueData: Dialogue[] = [
  {
    id: 'intro_1',
    speaker: '旁白',
    avatar: 'narrator',
    text: '那年夏天，蝉鸣格外响亮。我即将开始大学生活，却收到了一个特殊的请求。',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'intro_2' }
    ]
  },
  {
    id: 'intro_2',
    speaker: '同学',
    avatar: 'friend',
    text: '嘿，我有个事想求你帮忙。',
    scene: 1,
    choices: [
      { text: '"什么事？"', next: 'intro_3a' },
      { text: '"先说说看。"', next: 'intro_3b' },
      { text: '"最近有点忙..."', next: 'intro_3c' }
    ]
  },
  {
    id: 'intro_3a',
    speaker: '同学',
    avatar: 'friend',
    text: '是这样的，我认识一个女生，她今年高三，学美术的。',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'intro_4' }
    ]
  },
  {
    id: 'intro_3b',
    speaker: '同学',
    avatar: 'friend',
    text: '我认识一个学美术的女生，她...情况有点特殊。',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'intro_4' }
    ]
  },
  {
    id: 'intro_3c',
    speaker: '同学',
    avatar: 'friend',
    text: '我知道你忙，但这事真的很重要。她...需要帮助。',
    scene: 1,
    choices: [
      { text: '"好吧，你说。"', next: 'intro_4' }
    ]
  },
  {
    id: 'intro_4',
    speaker: '同学',
    avatar: 'friend',
    text: '她心理状态不太好，有过消极的念头。与家里的关系不太好，想靠文化课考个好大学，但数学总是跟不上...',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'intro_5' }
    ]
  },
  {
    id: 'intro_5',
    speaker: '同学',
    avatar: 'friend',
    text: '我知道你数学好，人也耐心...能不能...帮帮她？',
    scene: 1,
    choices: [
      { text: '"好，我试试看。"', next: 'decision_accept' },
      { text: '"我考虑一下。"', next: 'decision_think' },
      { text: '"我能帮上什么忙呢？"', next: 'decision_ask' }
    ]
  },
  {
    id: 'decision_accept',
    speaker: '我',
    avatar: 'me',
    text: '好，我试试看。',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'first_meeting_1' }
    ]
  },
  {
    id: 'decision_think',
    speaker: '我',
    avatar: 'me',
    text: '让我想想...毕竟这不是小事。',
    scene: 1,
    choices: [
      { text: '"好吧，我帮她。"', next: 'first_meeting_1' },
      { text: '"我还是有点犹豫..."', next: 'decision_hesitate' }
    ]
  },
  {
    id: 'decision_hesitate',
    speaker: '同学',
    avatar: 'friend',
    text: '我理解，这确实需要勇气。但她真的很需要一个能听她说话的人。',
    scene: 1,
    choices: [
      { text: '"好吧，我试试。"', next: 'first_meeting_1' }
    ]
  },
  {
    id: 'decision_ask',
    speaker: '同学',
    avatar: 'friend',
    text: '就是陪她聊聊天，帮她讲讲数学题。她很孤独，需要有人陪伴。',
    scene: 1,
    choices: [
      { text: '"好，我试试看。"', next: 'first_meeting_1' }
    ]
  },
  {
    id: 'first_meeting_1',
    speaker: '旁白',
    avatar: 'narrator',
    text: '就这样，我加上了那个女生的微信。她的昵称很特别——愿安。',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'first_meeting_2' }
    ]
  },
  {
    id: 'first_meeting_2',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '你好...我是愿安。',
    scene: 1,
    choices: [
      { text: '"你好，我是来帮你学数学的。我叫cc"', next: 'first_meeting_3a' },
      { text: '"你好，很高兴认识你。"', next: 'first_meeting_3b' },
      { text: '"你好，我是同学介绍来的。"', next: 'first_meeting_3c' }
    ]
  },
  {
    id: 'first_meeting_3a',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '谢谢...可是我真的很笨，可能学不会...',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'first_meeting_4' }
    ]
  },
  {
    id: 'first_meeting_3b',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '嗯...你就是那个...愿意帮我的人吗？',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'first_meeting_4' }
    ]
  },
  {
    id: 'first_meeting_3c',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '哦...你好...谢谢你愿意帮我...',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'first_meeting_4' }
    ]
  },
  {
    id: 'first_meeting_4',
    speaker: '我',
    avatar: 'me',
    text: '别这么说。每个人都有自己的节奏。你不是笨，只是还没找到适合你的方法而已。',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'first_meeting_5' }
    ]
  },
  {
    id: 'first_meeting_5',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '...你说话的方式，和别人不太一样。',
    scene: 1,
    choices: [
      { text: '"怎么不一样？"', next: 'first_meeting_6a' },
      { text: '"可能是因为我相信每个人都有闪光点吧。"', next: 'first_meeting_6b' }
    ]
  },
  {
    id: 'first_meeting_6a',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '别人都说我没用，说我肯定考不上大学...但你说的话，让我感觉...被理解了。',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'chapter1_end' }
    ]
  },
  {
    id: 'first_meeting_6b',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '谢谢你...我已经很久没有听到这样的话了。',
    scene: 1,
    choices: [
      { text: '点击继续...', next: 'chapter1_end' }
    ]
  },
  {
    id: 'chapter1_end',
    speaker: '旁白',
    avatar: 'narrator',
    text: '就这样，我们的故事开始了。一个关于数学、绘画、救赎与成长的故事。',
    scene: 1,
    choices: [
      { text: '第二章: 数学课堂', next: 'chapter2_1' }
    ]
  },
  {
    id: 'chapter2_1',
    speaker: '旁白',
    avatar: 'narrator',
    text: '接下来的日子里，我开始教愿安数学。她的题本里总夹着没画完的速写，铅笔痕里藏着她的世界。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_2' }
    ]
  },
  {
    id: 'chapter2_2',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '这道二次函数...我怎么都理解不了...抛物线到底是什么东西啊...',
    scene: 2,
    choices: [
      { text: '"你看，这抛物线像不像远山？"', next: 'chapter2_3a' },
      { text: '"我们换个思路，用画画来理解。"', next: 'chapter2_3b' },
      { text: '"没关系，我们从头开始讲。"', next: 'chapter2_3c' }
    ]
  },
  {
    id: 'chapter2_3a',
    speaker: '我',
    avatar: 'me',
    text: '你看这抛物线的曲线，像不像你画的远山？谷底不是终点，是下一段山棱的起点。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_4' }
    ]
  },
  {
    id: 'chapter2_3b',
    speaker: '我',
    avatar: 'me',
    text: '我们换个思路。你画画的时候，画布就是值域，画笔就是自变量。不管用粗笔还是细笔，都在这片天地里。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_4' }
    ]
  },
  {
    id: 'chapter2_3c',
    speaker: '我',
    avatar: 'me',
    text: '没关系，我们从头开始讲。二次函数其实就是一个U形曲线，它可以描述很多自然现象。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_4' }
    ]
  },
  {
    id: 'chapter2_4',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '...好像有点懂了。你把数学讲成画了，这样我好像能想象出来了。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_5' }
    ]
  },
  {
    id: 'chapter2_5',
    speaker: '我',
    avatar: 'me',
    text: '数学和画画其实很像。都是在找规律，都是在创造。对称轴就是你画布的中线，顶点就是画的焦点。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_6' }
    ]
  },
  {
    id: 'chapter2_6',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '噗...你这么一说，公式都变得可爱了。以前我总觉得数学冷冰冰的，像一堵墙。',
    scene: 2,
    choices: [
      { text: '"墙也可以是画布啊。"', next: 'chapter2_7a' },
      { text: '"数学也可以很温柔的。"', next: 'chapter2_7b' }
    ]
  },
  {
    id: 'chapter2_7a',
    speaker: '我',
    avatar: 'me',
    text: '墙也可以是画布啊。你可以在上面画出任何你想象的东西，数学也一样。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_8' }
    ]
  },
  {
    id: 'chapter2_7b',
    speaker: '我',
    avatar: 'me',
    text: '数学也可以很温柔的。只要找对了方式，它会成为你表达自己的另一种语言。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_8' }
    ]
  },
  {
    id: 'chapter2_8',
    speaker: '我',
    avatar: 'me',
    text: '对了，愿安，你画的那些画...能让我看看吗？',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_9' }
    ]
  },
  {
    id: 'chapter2_9',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '啊...这些都是随便画的，不太好看...',
    scene: 2,
    choices: [
      { text: '"没关系，我很期待。"', next: 'chapter2_10' },
      { text: '"不想分享也没关系。"', next: 'chapter2_10b' }
    ]
  },
  {
    id: 'chapter2_10',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '那...好吧。这是我最近画的雏菊，还没画完...',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_11' }
    ]
  },
  {
    id: 'chapter2_10b',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '谢谢你理解...下次吧，等我画得更好一点。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_11' }
    ]
  },
  {
    id: 'chapter2_11',
    speaker: '旁白',
    avatar: 'narrator',
    text: '她发来一张未完成的雏菊水彩画，花瓣边缘晕着水痕。那一刻，我仿佛看到了她内心的柔软和对美好的渴望。',
    scene: 2,
    choices: [
      { text: '"这朵雏菊花很美，有水彩特有的温柔。"', next: 'chapter2_12a' },
      { text: '"你画的雏菊让我想起梵高的作品。"', next: 'chapter2_12b' },
      { text: '"你最喜欢画什么题材？"', next: 'chapter2_12c' }
    ]
  },
  {
    id: 'chapter2_12a',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '真的吗？我很喜欢水彩的质感，颜料在纸上晕开的感觉...就像心事慢慢舒展一样。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_13' }
    ]
  },
  {
    id: 'chapter2_12b',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '梵高...我很喜欢他的向日葵。那种热烈的生命力，让我觉得...即使渺小也可以很耀眼。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_13' }
    ]
  },
  {
    id: 'chapter2_12c',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '我喜欢画自然景物，花草、天空、小动物...它们很安静，不会评判我。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_13' }
    ]
  },
  {
    id: 'chapter2_13',
    speaker: '我',
    avatar: 'me',
    text: '对了，周末有空吗？我知道附近有个画展，要不要一起去看看？',
    scene: 2,
    choices: [
      { text: '"当然想去！"', next: 'chapter2_14a' },
      { text: '"我...不太敢去人多的地方..."', next: 'chapter2_14b' }
    ]
  },
  {
    id: 'chapter2_14a',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '真的吗！太好了！我一直想去看那个画展，但不敢一个人去...谢谢你！',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_15' }
    ]
  },
  {
    id: 'chapter2_14b',
    speaker: '我',
    avatar: 'me',
    text: '没关系，那我们可以挑一个人少的时间去。或者...我可以把画展的画册发给你看。',
    scene: 2,
    choices: [
      { text: '"那...还是一起去吧。"', next: 'chapter2_14a' },
      { text: '"先看画册吧，谢谢你。"', next: 'chapter2_14c' }
    ]
  },
  {
    id: 'chapter2_14c',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '谢谢你理解我...等我准备好了，我们再一起去。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_15' }
    ]
  },
  {
    id: 'chapter2_15',
    speaker: '旁白',
    avatar: 'narrator',
    text: '那天下午，我们聊了很多。从数学到绘画，从喜欢的颜色到梦想的大学。窗外的阳光透过树叶，在屏幕上投下斑驳的光影。',
    scene: 2,
    choices: [
      { text: '点击继续...', next: 'chapter2_end' }
    ]
  },
  {
    id: 'chapter2_end',
    speaker: '旁白',
    avatar: 'narrator',
    text: '从那以后，我们的交流不再只是数学题。她会分享她的画，我会分享我的想法，两颗孤独的心慢慢靠近。',
    scene: 2,
    choices: [
      { text: '第三章: 深夜倾诉', next: 'chapter3_1' }
    ]
  },
  {
    id: 'chapter3_1',
    speaker: '旁白',
    avatar: 'narrator',
    text: '某天深夜，我收到了愿安的消息。字里行间都是崩溃和无助。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_2' }
    ]
  },
  {
    id: 'chapter3_2',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '我连这道题都做不对...活着有什么用...为什么我这么笨...',
    scene: 3,
    choices: [
      { text: '"别这么说，你已经很棒了。"', next: 'chapter3_3a' },
      { text: '"哭吧，我陪着你。"', next: 'chapter3_3b' },
      { text: '"我懂这种感觉。"', next: 'chapter3_3c' }
    ]
  },
  {
    id: 'chapter3_3a',
    speaker: '我',
    avatar: 'me',
    text: '别这么说。能坚持到现在，你已经比很多人都勇敢了。做不对没关系，我们慢慢学，总有一天会懂的。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_4' }
    ]
  },
  {
    id: 'chapter3_3b',
    speaker: '我',
    avatar: 'me',
    text: '想哭就哭吧。我看不见，所以不用不好意思。难过也可以是温柔的，只要有人肯等它洇成好看的形状。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_4' }
    ]
  },
  {
    id: 'chapter3_3c',
    speaker: '我',
    avatar: 'me',
    text: '我懂这种感觉。曾经我也觉得自己什么都做不好，但后来发现，不是我们不行，只是还没找到方法而已。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_4' }
    ]
  },
  {
    id: 'chapter3_4',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '...你知道吗，我把眼泪擦在草稿纸上，洇出了一个小太阳。像你说的那样，让难过也变成了温柔的形状。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_5' }
    ]
  },
  {
    id: 'chapter3_5',
    speaker: '我',
    avatar: 'me',
    text: '那一定是个很温暖的小太阳。就像你画的那朵雏菊，水痕糊了瓣尖，却依然很美。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_6' }
    ]
  },
  {
    id: 'chapter3_6',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '为什么...她们都不理解我...为什么慢慢离我越来越远...我只是想好好画画，好好读书...',
    scene: 3,
    choices: [
      { text: '"我理解你。"', next: 'chapter3_7a' },
      { text: '"你不是一个人。"', next: 'chapter3_7b' },
      { text: '"有些人注定无法理解你的世界。"', next: 'chapter3_7c' }
    ]
  },
  {
    id: 'chapter3_7a',
    speaker: '我',
    avatar: 'me',
    text: '我理解你。真的。现在会伤心、会在意，才是少女啊。想伤心就伤心，但开心的时候也要真的开心。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_8' }
    ]
  },
  {
    id: 'chapter3_7b',
    speaker: '我',
    avatar: 'me',
    text: '你不是一个人。我在这里。跟着自由的风翻山越岭地走，愿你遇见的每个人都温柔。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_8' }
    ]
  },
  {
    id: 'chapter3_7c',
    speaker: '我',
    avatar: 'me',
    text: '有些人注定无法理解你的世界，那不是你的问题。你的价值不需要他们来定义，你就是独一无二的。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_8' }
    ]
  },
  {
    id: 'chapter3_8',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '谢谢你...真的谢谢你...每次和你聊天，我都觉得...活着好像也没那么糟糕。',
    scene: 3,
    choices: [
      { text: '"你值得被温柔对待。"', next: 'chapter3_9a' },
      { text: '"其实我也很感谢遇见你。"', next: 'chapter3_9b' },
      { text: '"睡吧，明天又是新的一天。"', next: 'chapter3_9c' }
    ]
  },
  {
    id: 'chapter3_9a',
    speaker: '我',
    avatar: 'me',
    text: '你值得被温柔对待。这个世界可能不够好，但你要相信，总有人会为你而来，给你温暖和力量。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_10' }
    ]
  },
  {
    id: 'chapter3_9b',
    speaker: '我',
    avatar: 'me',
    text: '其实我也很感谢遇见你。在帮你的过程中，我也找到了自己的方向。是你让我明白，陪伴是相互的救赎。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_10' }
    ]
  },
  {
    id: 'chapter3_9c',
    speaker: '我',
    avatar: 'me',
    text: '睡吧，明天又是新的一天。无论今天有多难，太阳总会照常升起。你也要像太阳一样，照亮自己的天空。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_10' }
    ]
  },
  {
    id: 'chapter3_10',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '嗯...我画了一幅画送给你...虽然不太好，但这是我的心意...',
    scene: 3,
    choices: [
      { text: '"我很期待！"', next: 'chapter3_11a' },
      { text: '"你不用勉强自己的。"', next: 'chapter3_11b' }
    ]
  },
  {
    id: 'chapter3_11a',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '是一片星空...我把你画成了其中一颗星星。谢谢你做我的星星。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_12' }
    ]
  },
  {
    id: 'chapter3_11b',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '不勉强...这是我想做的。等我画得更好了，一定送给你。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_12' }
    ]
  },
  {
    id: 'chapter3_12',
    speaker: '我',
    avatar: 'me',
    text: '无论什么时候，你都是最棒的。记住，我永远是你的听众，你的朋友。',
    scene: 3,
    choices: [
      { text: '点击继续...', next: 'chapter3_end' }
    ]
  },
  {
    id: 'chapter3_end',
    speaker: '旁白',
    avatar: 'narrator',
    text: '那天深夜，我们聊了很久。我忽然明白，共情不是"我懂你"，而是"我陪着你，不用急着变好"。',
    scene: 3,
    choices: [
      { text: '第四章: 蝴蝶蜕变', next: 'chapter4_1' }
    ]
  },
  {
    id: 'chapter4_1',
    speaker: '旁白',
    avatar: 'narrator',
    text: '日子一天天过去，愿安的数学成绩慢慢有了起色。她开始主动分享生活中的小事，笑容也多了起来。',
    scene: 4,
    choices: [
      { text: '点击继续...', next: 'chapter4_2' }
    ]
  },
  {
    id: 'chapter4_2',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '今天数学测验...我及格了！！！！！',
    scene: 4,
    choices: [
      { text: '"太棒了！我就知道你可以！"', next: 'chapter4_3a' },
      { text: '"看，我说过你能行的。"', next: 'chapter4_3b' },
      { text: '"这是你努力的结果！"', next: 'chapter4_3c' }
    ]
  },
  {
    id: 'chapter4_3a',
    speaker: '我',
    avatar: 'me',
    text: '太棒了！我就知道你可以！这是你努力的结果，继续加油！你比自己想象中要厉害得多！',
    scene: 4,
    choices: [
      { text: '点击继续...', next: 'chapter4_4' }
    ]
  },
  {
    id: 'chapter4_3b',
    speaker: '我',
    avatar: 'me',
    text: '看，我说过你能行的。你的潜力，远比你想象的要大。记住这种感觉，这就是成长。',
    scene: 4,
    choices: [
      { text: '点击继续...', next: 'chapter4_4' }
    ]
  },
  {
    id: 'chapter4_3c',
    speaker: '我',
    avatar: 'me',
    text: '这是你努力的结果！每一道题，每一个夜晚，都在积累。你值得这份成绩！',
    scene: 4,
    choices: [
      { text: '点击继续...', next: 'chapter4_4' }
    ]
  },
  {
    id: 'chapter4_4',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '我在卷子上画了一只蝴蝶！翅膀上写着"今天的拐点，是蝴蝶要飞啦"！你看！',
    scene: 4,
    choices: [
      { text: '点击继续...', next: 'chapter4_5' }
    ]
  },
  {
    id: 'chapter4_5',
    speaker: '我',
    avatar: 'me',
    text: '画得真好。原来公式也能长出翅膀。你看，数学和绘画，在你这里完美地融合了。',
    scene: 4,
    choices: [
      { text: '点击继续...', next: 'chapter4_6' }
    ]
  },
  {
    id: 'chapter4_6',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '谢谢你...是你让我知道，我自己就是能发光的颜料。以前我总觉得自己一无是处，现在我知道我也可以很棒。',
    scene: 4,
    choices: [
      { text: '点击继续...', next: 'chapter4_7' }
    ]
  },
  {
    id: 'chapter4_7',
    speaker: '我',
    avatar: 'me',
    text: '不是我让你发光，是你本来就会发光。我只是帮你擦去了蒙在上面的灰尘而已。',
    scene: 4,
    choices: [
      { text: '点击继续...', next: 'chapter4_end' }
    ]
  },
  {
    id: 'chapter4_end',
    speaker: '旁白',
    avatar: 'narrator',
    text: '我盯着那张画看了很久。原来"帮人"从不是递过去一束光，而是蹲下来告诉她——你自己，就是光源。',
    scene: 4,
    choices: [
      { text: '第五章: 画室时光', next: 'chapter5_1' }
    ]
  },
  {
    id: 'chapter5_1',
    speaker: '旁白',
    avatar: 'narrator',
    text: '一个周末，愿安邀请我去她的画室看看。那是一间小小的房间，堆满了画具和颜料，阳光从窗户洒落，空气中弥漫着松节油的味道。',
    scene: 5,
    choices: [
      { text: '点击继续...', next: 'chapter5_2' }
    ]
  },
  {
    id: 'chapter5_2',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '这里有点乱...不过这是我最喜欢的地方。每次画画的时候，我都觉得很安心。',
    scene: 5,
    choices: [
      { text: '"这里很温馨。"', next: 'chapter5_3a' },
      { text: '"你画了很多画啊。"', next: 'chapter5_3b' },
      { text: '"能给我讲讲你的画吗？"', next: 'chapter5_3c' }
    ]
  },
  {
    id: 'chapter5_3a',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '真的吗？我一直担心这里太乱了...谢谢你这么说。',
    scene: 5,
    choices: [
      { text: '点击继续...', next: 'chapter5_4' }
    ]
  },
  {
    id: 'chapter5_3b',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '嗯...这些都是我这几年画的。有些是课堂作业，有些是自己想画的。',
    scene: 5,
    choices: [
      { text: '点击继续...', next: 'chapter5_4' }
    ]
  },
  {
    id: 'chapter5_3c',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '当然可以...不过我画得不好，你别笑我。',
    scene: 5,
    choices: [
      { text: '点击继续...', next: 'chapter5_4' }
    ]
  },
  {
    id: 'chapter5_4',
    speaker: '我',
    avatar: 'me',
    text: '墙上这幅画是...一个女孩站在向日葵花田里？',
    scene: 5,
    choices: [
      { text: '点击继续...', next: 'chapter5_5' }
    ]
  },
  {
    id: 'chapter5_5',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '这是我去年画的...我想象中的自己，站在一片向日葵里。它们都朝着太阳，我也想成为那样的人。',
    scene: 5,
    choices: [
      { text: '"你已经做到了。"', next: 'chapter5_6a' },
      { text: '"这幅画很有生命力。"', next: 'chapter5_6b' }
    ]
  },
  {
    id: 'chapter5_6a',
    speaker: '我',
    avatar: 'me',
    text: '你已经做到了。从那个觉得自己一无是处的女孩，到现在自信地追逐梦想，你就是那片向日葵中最耀眼的一朵。',
    scene: 5,
    choices: [
      { text: '点击继续...', next: 'chapter5_7' }
    ]
  },
  {
    id: 'chapter5_6b',
    speaker: '我',
    avatar: 'me',
    text: '这幅画很有生命力。每一片花瓣都像是在努力向上生长，就像你一样。',
    scene: 5,
    choices: [
      { text: '点击继续...', next: 'chapter5_7' }
    ]
  },
  {
    id: 'chapter5_7',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '我...我有一幅画想送给你。是我画了很久的...',
    scene: 5,
    choices: [
      { text: '"我很荣幸。"', next: 'chapter5_8a' },
      { text: '"你不用这样的。"', next: 'chapter5_8b' }
    ]
  },
  {
    id: 'chapter5_8a',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '是一片星空下的蒲公英...我希望你能像蒲公英一样，自由地飞翔，把希望的种子带到每个角落。',
    scene: 5,
    choices: [
      { text: '点击继续...', next: 'chapter5_9' }
    ]
  },
  {
    id: 'chapter5_8b',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '不，我想送你。是你让我明白，即使是渺小的蒲公英，也能飞向远方。',
    scene: 5,
    choices: [
      { text: '"谢谢你，我很喜欢。"', next: 'chapter5_8a' }
    ]
  },
  {
    id: 'chapter5_9',
    speaker: '我',
    avatar: 'me',
    text: '谢谢你，愿安。这幅画我会好好珍藏的。它让我想起，每个人都有自己的花期，只要耐心等待，总会绽放。',
    scene: 5,
    choices: [
      { text: '点击继续...', next: 'chapter5_end' }
    ]
  },
  {
    id: 'chapter5_end',
    speaker: '旁白',
    avatar: 'narrator',
    text: '那天在画室里，我们聊了很久。阳光透过窗户，在画纸上投下金色的光斑，像是上天也在为这个重生的灵魂祝福。',
    scene: 5,
    choices: [
      { text: '第六章: 夏日约定', next: 'chapter6_1' }
    ]
  },
  {
    id: 'chapter6_1',
    speaker: '旁白',
    avatar: 'narrator',
    text: '高考前的最后一个月，愿安的状态越来越好。她不再焦虑，而是把更多精力放在复习和画画上。',
    scene: 6,
    choices: [
      { text: '点击继续...', next: 'chapter6_2' }
    ]
  },
  {
    id: 'chapter6_2',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '我画了一幅画，想在高考结束后送给老师...你觉得这样可以吗？',
    scene: 6,
    choices: [
      { text: '"当然可以，老师一定会很感动。"', next: 'chapter6_3a' },
      { text: '"画的是什么？"', next: 'chapter6_3b' }
    ]
  },
  {
    id: 'chapter6_3a',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '真的吗？我画的是老师站在讲台上，身后是我们全班同学...希望老师会喜欢。',
    scene: 6,
    choices: [
      { text: '点击继续...', next: 'chapter6_4' }
    ]
  },
  {
    id: 'chapter6_3b',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '是我们班的毕业照...不过是我画的版本。每个人的脸上都带着笑容，老师站在中间。',
    scene: 6,
    choices: [
      { text: '点击继续...', next: 'chapter6_4' }
    ]
  },
  {
    id: 'chapter6_4',
    speaker: '我',
    avatar: 'me',
    text: '高考结束后，有什么想做的吗？',
    scene: 6,
    choices: [
      { text: '点击继续...', next: 'chapter6_5' }
    ]
  },
  {
    id: 'chapter6_5',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '我想去看看大海...从小到大还没见过真正的海。然后...我想继续画画，说不定以后能开个画展。',
    scene: 6,
    choices: [
      { text: '"大海一定很美。"', next: 'chapter6_6a' },
      { text: '"你的梦想一定会实现。"', next: 'chapter6_6b' },
      { text: '"到时候我一定去看你的画展。"', next: 'chapter6_6c' }
    ]
  },
  {
    id: 'chapter6_6a',
    speaker: '我',
    avatar: 'me',
    text: '大海一定很美。海浪会带走所有的烦恼，留下一片蔚蓝。你值得去看看这个世界的美好。',
    scene: 6,
    choices: [
      { text: '点击继续...', next: 'chapter6_7' }
    ]
  },
  {
    id: 'chapter6_6b',
    speaker: '我',
    avatar: 'me',
    text: '你的梦想一定会实现。你有天赋，也很努力，只要坚持下去，总有一天会站在属于你的舞台上。',
    scene: 6,
    choices: [
      { text: '点击继续...', next: 'chapter6_7' }
    ]
  },
  {
    id: 'chapter6_6c',
    speaker: '我',
    avatar: 'me',
    text: '到时候我一定去看你的画展。我要告诉所有人，这是我认识的最勇敢、最有才华的女孩。',
    scene: 6,
    choices: [
      { text: '点击继续...', next: 'chapter6_7' }
    ]
  },
  {
    id: 'chapter6_7',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '谢谢你...有你在，我觉得什么都不怕了。我们...以后还会见面吗？',
    scene: 6,
    choices: [
      { text: '"当然会，我们是朋友。"', next: 'chapter6_8a' },
      { text: '"无论你去哪里，我都会支持你。"', next: 'chapter6_8b' }
    ]
  },
  {
    id: 'chapter6_8a',
    speaker: '我',
    avatar: 'me',
    text: '当然会，我们是朋友。无论你考去哪里，我们都可以保持联系。朋友是一辈子的事。',
    scene: 6,
    choices: [
      { text: '点击继续...', next: 'chapter6_end' }
    ]
  },
  {
    id: 'chapter6_8b',
    speaker: '我',
    avatar: 'me',
    text: '无论你去哪里，我都会支持你。你的人生才刚刚开始，而我们的故事，也才刚刚开始。',
    scene: 6,
    choices: [
      { text: '点击继续...', next: 'chapter6_end' }
    ]
  },
  {
    id: 'chapter6_end',
    speaker: '旁白',
    avatar: 'narrator',
    text: '高考前的那个夏天，我们约定了很多事。约定一起看海，约定一起看画展，约定无论多久都要保持联系。',
    scene: 6,
    choices: [
      { text: '生日与高考祝福', next: 'chapter7_1' }
    ]
  },
  {
    id: 'chapter7_1',
    speaker: '旁白',
    avatar: 'narrator',
    text: '高考前一天，正好是愿安的生日。于是我便制作了这款生日与高考祝福的游戏给你。烛光映着她的脸，愿安发来消息。',
    scene: 8,
    choices: [
      { text: '点击继续...', next: 'chapter7_2' }
    ]
  },
  {
    id: 'chapter7_2',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '明天就要高考了...有点紧张...但也有点期待...',
    scene: 8,
    choices: [
      { text: '"别怕，你已经准备得很好了。"', next: 'chapter7_3a' },
      { text: '"相信自己，你能行的。"', next: 'chapter7_3b' },
      { text: '"放轻松，就像平时练习一样。"', next: 'chapter7_3c' }
    ]
  },
  {
    id: 'chapter7_3a',
    speaker: '我',
    avatar: 'me',
    text: '别怕，你已经准备得很好了。无论结果如何，你都已经战胜了那个曾经想放弃的自己。这本身就是一种胜利。',
    scene: 8,
    choices: [
      { text: '点击继续...', next: 'chapter7_4' }
    ]
  },
  {
    id: 'chapter7_3b',
    speaker: '我',
    avatar: 'me',
    text: '相信自己。你画过那么多画，每一笔都是你的底气。明天，就像画画一样，尽情发挥吧。',
    scene: 8,
    choices: [
      { text: '点击继续...', next: 'chapter7_4' }
    ]
  },
  {
    id: 'chapter7_3c',
    speaker: '我',
    avatar: 'me',
    text: '放轻松，就像平时练习一样。深呼吸，你已经准备好了。记住，无论发生什么，我都为你骄傲。',
    scene: 8,
    choices: [
      { text: '点击继续...', next: 'chapter7_4' }
    ]
  },
  {
    id: 'chapter7_4',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '嗯！我会加油的！谢谢你一直陪着我...',
    scene: 8,
    choices: [
      { text: '点击继续...', next: 'chapter7_5' }
    ]
  },
  {
    id: 'chapter7_5',
    speaker: '我',
    avatar: 'me',
    text: '有心跳就会有感受，而当心跳停止了，便没有了感受。所以活着就是为了去感受——愉悦的，难过的，一切的一切。',
    scene: 8,
    choices: [
      { text: '点击继续...', next: 'chapter7_6' }
    ]
  },
  {
    id: 'chapter7_6',
    speaker: '我',
    avatar: 'me',
    text: '斑驳的阳光从窗户射进来，碎入你的眼睛。从此，你颜料里的太阳便醒了。',
    scene: 8,
    choices: [
      { text: '点击继续...', next: 'chapter7_7' }
    ]
  },
  {
    id: 'chapter7_7',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '我记住了。谢谢你，一直陪着我。无论结果如何，我都不会忘记这段日子。',
    scene: 8,
    choices: [
      { text: '点击继续...', next: 'chapter7_8' }
    ]
  },
  {
    id: 'chapter7_8',
    speaker: '我',
    avatar: 'me',
    text: '加油，愿安。无论什么时候，你都可以飞翔。',
    scene: 8,
    choices: [
      { text: '点击继续...', next: 'chapter7_9' }
    ]
  },
  {
    id: 'chapter7_9',
    speaker: '旁白',
    avatar: 'narrator',
    text: '第二天清晨，6月7日——高考的日子。阳光透过窗户洒进来，愿安精神饱满地走进考场。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'chapter7_10' }
    ]
  },
  {
    id: 'chapter7_10',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '今天是高考的日子...我有点紧张，但我会加油的。谢谢你一直陪着我。',
    scene: 7,
    choices: [
      { text: '"怎么会忘呢？加油！我相信你！"', next: 'chapter7_11a' },
      { text: '"祝你高考顺利！18岁的你，已经是个大人了。"', next: 'chapter7_11b' },
      { text: '"加油！这是你人生新的起点。"', next: 'chapter7_11c' }
    ]
  },
  {
    id: 'chapter7_11a',
    speaker: '我',
    avatar: 'me',
    text: '怎么会忘呢？加油！愿你的每一个愿望都能实现，高考顺利！',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'chapter7_12' }
    ]
  },
  {
    id: 'chapter7_11b',
    speaker: '我',
    avatar: 'me',
    text: '祝你高考顺利！18岁的你，已经是个大人了，这是最特别的成人礼。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'chapter7_12' }
    ]
  },
  {
    id: 'chapter7_11c',
    speaker: '我',
    avatar: 'me',
    text: '加油！这是你人生新的起点。从今天起，你的人生由你自己书写。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'chapter7_12' }
    ]
  },
  {
    id: 'chapter7_12',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '谢谢...这是我过得最特别的一个生日。有你的祝福，我相信自己能行，高考一定能发挥好。',
    scene: 7,
    choices: [
      { text: '"深呼吸，放轻松。"', next: 'chapter7_13a' },
      { text: '"记住，我为你骄傲。"', next: 'chapter7_13b' }
    ]
  },
  {
    id: 'chapter7_13a',
    speaker: '我',
    avatar: 'me',
    text: '深呼吸，放轻松。闭上眼睛，想想你想要的未来。希望你的每一个愿望都能成真。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'chapter7_14' }
    ]
  },
  {
    id: 'chapter7_13b',
    speaker: '我',
    avatar: 'me',
    text: '记住，无论发生什么，我都为你骄傲。你一路走来的勇气和坚持，就是你最大的力量。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'chapter7_14' }
    ]
  },
  {
    id: 'chapter7_14',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '我许了一个愿望...希望高考顺利，希望我们能一直做朋友，希望你也能找到属于你的幸福。',
    scene: 7,
    choices: [
      { text: '"傻瓜，你幸福就是我最大的幸福。"', next: 'chapter7_15a' },
      { text: '"我们的友谊会一直延续下去的。"', next: 'chapter7_15b' }
    ]
  },
  {
    id: 'chapter7_15a',
    speaker: '我',
    avatar: 'me',
    text: '傻瓜，你幸福就是我最大的幸福。能看到你重新找回笑容，比什么都重要。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'chapter7_16' }
    ]
  },
  {
    id: 'chapter7_15b',
    speaker: '我',
    avatar: 'me',
    text: '我们的友谊会一直延续下去的。无论你走到哪里，我都会为你加油。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'chapter7_16' }
    ]
  },
  {
    id: 'chapter7_16',
    speaker: '旁白',
    avatar: 'narrator',
    text: '那个夜晚，愿安发来一张照片——一个精致的生日蛋糕，蜡烛的火焰在黑暗中跳跃，映照着她灿烂的笑容。蛋糕上写着："吴佳琪，18岁快乐！"',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'chapter7_17' }
    ]
  },
  {
    id: 'chapter7_17',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '我把蛋糕分成两份，一份给自己，一份...等你来的时候，请你吃。',
    scene: 7,
    choices: [
      { text: '"好，我一定会来。"', next: 'chapter7_18a' },
      { text: '"那你要给我留最大的一块哦！"', next: 'chapter7_18b' }
    ]
  },
  {
    id: 'chapter7_18a',
    speaker: '我',
    avatar: 'me',
    text: '好，我一定会来。到时候我们一起吃蛋糕，一起看海，一起实现今天的约定。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'chapter7_end' }
    ]
  },
  {
    id: 'chapter7_18b',
    speaker: '我',
    avatar: 'me',
    text: '那你要给我留最大的一块哦！说定了，我一定会去找你的。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'chapter7_end' }
    ]
  },
  {
    id: 'chapter7_end',
    speaker: '旁白',
    avatar: 'narrator',
    text: '阳光洒进考场，照亮了愿安前方的路。从黑暗到光明，从绝望到希望，这就是成长的力量。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'ending_1' }
    ]
  },
  {
    id: 'ending_1',
    speaker: '旁白',
    avatar: 'narrator',
    text: '高考结束后，愿安发来一张照片——她站在阳光下，笑得很灿烂。身后是她画的那只蝴蝶，终于展开了翅膀。',
    scene: 7,
    choices: [
      { text: '"你做到了！"', next: 'ending_2a' },
      { text: '"我为你骄傲！"', next: 'ending_2b' },
      { text: '"还记得我们的约定吗？"', next: 'ending_2c' }
    ]
  },
  {
    id: 'ending_2a',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '嗯！我做到了！是你让我相信，我也可以做到！谢谢你！',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'ending_3' }
    ]
  },
  {
    id: 'ending_2b',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '谢谢你...没有你，我可能早就放弃了。你是我生命中最重要的人之一。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'ending_3' }
    ]
  },
  {
    id: 'ending_2c',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '记得！我们约定要一起去看海，一起看我的画展！我不会忘记的！',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'ending_3' }
    ]
  },
  {
    id: 'ending_3',
    speaker: '愿安',
    avatar: 'yuanan',
    text: '对了！我考上了！我考上理想的大学了！！！我做到了！！！',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'ending_4' }
    ]
  },
  {
    id: 'ending_4',
    speaker: '旁白',
    avatar: 'narrator',
    text: '看着屏幕那端传来的喜悦，我忽然明白了救赎的真正含义——不是拯救别人，而是在照亮他人的同时，也找到了自己的光。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'ending_final' }
    ]
  },
  {
    id: 'ending_final',
    speaker: '我',
    avatar: 'me',
    text: '愿安，愿安，愿你平安。愿你余生每一个日子，都能像你画的太阳一样，温暖而明亮。愿你永远记得，你就是那只破茧而出的蝴蝶，终将飞向属于你的天空。',
    scene: 7,
    choices: [
      { text: '点击继续...', next: 'ending_epilogue' }
    ]
  },
  {
    id: 'ending_epilogue',
    speaker: '旁白',
    avatar: 'narrator',
    text: '一年后，我收到了一个快递。打开一看，是一幅画——画中有两个身影，站在海边，望着远方的日出。旁边写着：谢谢你，让我学会飞翔。',
    scene: 9,
    choices: [
      { text: '"这是最好的礼物。"', next: 'end_a' },
      { text: '"我们的故事还在继续。"', next: 'end_b' }
    ]
  },
  {
    id: 'end_a',
    speaker: '我',
    avatar: 'me',
    text: '这是最好的礼物。我会好好珍藏它。愿安，我们的故事，还没有结束。',
    scene: 9,
    choices: [
      { text: '未完待续', next: 'end' }
    ]
  },
  {
    id: 'end_b',
    speaker: '我',
    avatar: 'me',
    text: '我们的故事还在继续。无论未来如何，我都会陪她一起走下去。愿安，愿你平安，愿我们的故事，永远未完待续。',
    scene: 9,
    choices: [
      { text: '未完待续', next: 'end' }
    ]
  },
  {
    id: 'end',
    speaker: '旁白',
    avatar: 'narrator',
    text: '【未完待续】\n\n愿每一个灵魂都能被温柔以待，愿每一个努力的人都能得到应有的回报。\n\n——这是一个关于救赎与成长的故事，献给每一个曾经迷茫但从未放弃的人。\n\n愿安，愿你平安。我们的故事，还在继续...',
    scene: 9,
    choices: [
      { text: '重新开始', next: 'intro_1' }
    ]
  }
];

export const getDialogueById = (id: string): Dialogue | undefined => {
  return dialogueData.find(d => d.id === id);
};

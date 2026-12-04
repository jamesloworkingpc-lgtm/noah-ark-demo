export const KIDS_STORIES = [
  {
    id: 'quake',
    title: '桌子是我的小房子',
    teaser: '阿樂在課室遇到地震，學會趴下、掩護、穩住。',
    pages: [
      '阿樂最喜歡坐在窗邊的位置。有一天，課室的吊燈輕輕搖了一搖，桌子也跟着抖。老師用平靜的聲音說：「孩子們，我們做練習：趴下、掩護、穩住。」',
      '阿樂立刻蹲低，躲到桌子下面，兩隻手護着頭，還輕輕抓住桌腳。同學小瑜有一點害怕，阿樂小聲說：「我們像小烏龜，桌子是我們的殼。」',
      '搖晃停了。老師數到三，大家才慢慢走出桌子，沿着樓梯到操場集合，沒有人去坐電梯。阿樂看見小瑜也安全到了，兩人對望一下，都覺得自己做得很好。',
      '回到家，阿樂把方法教給弟弟：「搖的時候不要跑去窗邊。先保護自己，再聽大人指示。」弟弟點點頭，還把 teddy 放在桌子下面，說那是 teddy 的小房子。',
    ],
    tip: '記住三個動作：趴下、掩護、穩住。搖停以後，才跟老師或家人走樓梯到集合的地方。',
    en: {
      title: 'The table is my little house',
      teaser: 'Lok is in class when the room shakes. He learns drop, cover, and hold.',
      pages: [
        'Lok likes the seat by the window. One day the light sways and the desks shake. The teacher says, in a calm voice, “Children, we practise: drop, cover, and hold.”',
        'Lok gets down under the desk, covers his head, and holds a leg of the desk. Yu is scared. Lok whispers, “We are turtles. The desk is our shell.”',
        'The shaking stops. The teacher counts to three. They walk the stairs to the playground. Nobody takes a lift. Lok sees Yu arrive safely.',
        'At home, Lok teaches his younger brother: “Do not run to the window. Protect yourself, then listen to an adult.” His brother puts a teddy under the table and calls it teddy’s house.',
      ],
      tip: 'Three moves: drop, cover, and hold. After the shaking stops, follow a teacher or an adult down the stairs to the meeting place.',
    },
  },
  {
    id: 'fire',
    title: '低低走，像小貓咪',
    teaser: '小晴聞到煙味，學會彎腰向前走，不乘電梯，到樓下空地集合。',
    pages: [
      '小晴在屋邨走廊看見一點煙，還聽見警報聲。鄰居張阿姨打開門，蹲下來對她說：「我們低低走，像小貓咪一樣，煙會往上飄。」',
      '小晴提起书包，跟着阿姨沿著樓梯往下走。她想搭電梯，阿姨搖搖頭：「火警時電梯不坐，我們用腳走。」兩人用袖子輕輕掩住口鼻，一步一步走到地面。',
      '空地很亮，也有很多鄰居。保安叔叔數人數，小晴舉起手，說爸爸的電話在書包的聯絡卡上。沒多久，爸爸趕到，蹲下來抱住她：「你離開得對，我們不要回到還有煙的地方。」',
      '晚上，小晴和爸爸一起找出兩條走樓梯的路，還在大門放了一支小手電筒。小晴說：「下次如果再聽見警報，我也會低低走。」',
    ],
    tip: '聞到煙或聽到火警鈴：彎腰向前走，用樓梯，到戶外空地等家人。不要躲在床底下，也不要折返回去拿玩具。',
    en: {
      title: 'Stay low, like a cat',
      teaser: 'Ching smells smoke. She learns to bend down, skip the lift, and meet people on open ground.',
      pages: [
        'Ching sees a little smoke in the corridor and hears an alarm. Auntie Cheung crouches and says, “We stay low, like cats. Smoke goes up.”',
        'Ching picks up her bag and follows Auntie down the stairs. She wants the lift. Auntie shakes her head: “In a fire we do not take the lift.” They cover nose and mouth with a sleeve and walk to the ground.',
        'The open ground is bright and full of neighbours. The guard counts people. Ching raises her hand and says her father’s number is on the card in her bag. Her father arrives and says, “You were right to leave. We do not go back while there is smoke.”',
        'That night they find two stair routes and put a small torch by the door. Ching says, “If I hear the alarm again, I will stay low.”',
      ],
      tip: 'If you smell smoke or hear a fire alarm: bend down, use the stairs, and wait for your family on open ground. Do not hide under a bed, and do not go back for a toy.',
    },
  },
]

export function storiesFor(locale) {
  if (locale !== 'en') return KIDS_STORIES
  return KIDS_STORIES.map((story) => ({ ...story, ...story.en }))
}

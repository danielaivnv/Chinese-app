const LESSONS = [
  {
    id: 1,
    emoji: '👋',
    title: 'Greetings',
    description: '你好, 再见 and basic phrases for meeting people',
    words: [
      { char: '你好',         pinyin: 'nǐ hǎo',                  translation: 'Hello',           emoji: '👋' },
      { char: '再见',         pinyin: 'zài jiàn',                 translation: 'Goodbye',          emoji: '👋' },
      { char: '谢谢',         pinyin: 'xiè xie',                  translation: 'Thank you',        emoji: '🙏' },
      { char: '对不起',       pinyin: 'duì bu qǐ',                translation: 'Sorry',            emoji: '😔' },
      { char: '你叫什么名字？', pinyin: 'nǐ jiào shén me míng zi?', translation: 'What is your name?', emoji: '❓' },
    ],
    exercises: {
      text: [
        {
          type: 'choice', subtype: 'char_to_pinyin',
          question: 'Choose the correct pronunciation',
          char: '你好', translation: 'Hello',
          options: ['nǐ hǎo', 'zài jiàn', 'xiè xie', 'duì bu qǐ'], correct: 0,
        },
        {
          type: 'choice', subtype: 'char_to_translation',
          question: 'Choose the correct translation',
          char: '再见', pinyin: 'zài jiàn',
          options: ['Thank you', 'Goodbye', 'Hello', 'Sorry'], correct: 1,
        },
        {
          type: 'flashcard', question: 'Tap the card to reveal the translation',
          char: '谢谢', pinyin: 'xiè xie', translation: 'Thank you', emoji: '🙏',
        },
        {
          type: 'flashcard', question: 'Tap the card to reveal the translation',
          char: '对不起', pinyin: 'duì bu qǐ', translation: 'Sorry', emoji: '😔',
        },
        {
          type: 'match_pairs', question: 'Match each character with its meaning',
          pairs: [
            { char: '你好', match: 'Hello' },
            { char: '再见', match: 'Goodbye' },
            { char: '谢谢', match: 'Thank you' },
            { char: '对不起', match: 'Sorry' },
          ],
        },
      ],
      mixed: [
        {
          type: 'audio_choice',
          question: 'Listen and choose the correct translation',
          char: '你好', pinyin: 'nǐ hǎo',
          options: ['Hello', 'Goodbye', 'Thank you', 'Sorry'], correct: 0,
        },
        {
          type: 'choice', subtype: 'char_to_pinyin',
          question: 'Choose the correct pronunciation',
          char: '再见', translation: 'Goodbye',
          options: ['xiè xie', 'nǐ hǎo', 'zài jiàn', 'duì bu qǐ'], correct: 2,
        },
        {
          type: 'text_input',
          question: 'Translate into English',
          char: '谢谢', pinyin: 'xiè xie',
          correctAnswers: ['thank you', 'thanks'],
          hint: 'T',
        },
        {
          type: 'audio_choice',
          question: 'Listen and choose the correct translation',
          char: '对不起', pinyin: 'duì bu qǐ',
          options: ['Goodbye', 'Thank you', 'Hello', 'Sorry'], correct: 3,
        },
        {
          type: 'match_pairs', question: 'Match each character with its meaning',
          pairs: [
            { char: '你好', match: 'Hello' },
            { char: '再见', match: 'Goodbye' },
            { char: '谢谢', match: 'Thank you' },
            { char: '对不起', match: 'Sorry' },
          ],
        },
      ],
    },
  },

  {
    id: 2,
    emoji: '🔢',
    title: 'Numbers',
    description: 'Numbers from 1 to 100 and how to count objects',
    words: [
      { char: '一',   pinyin: 'yī',     translation: 'One',         emoji: '1️⃣' },
      { char: '二',   pinyin: 'èr',     translation: 'Two',         emoji: '2️⃣' },
      { char: '三',   pinyin: 'sān',    translation: 'Three',       emoji: '3️⃣' },
      { char: '十',   pinyin: 'shí',    translation: 'Ten',         emoji: '🔟' },
      { char: '一百', pinyin: 'yì bǎi', translation: 'One hundred', emoji: '💯' },
    ],
    exercises: {
      text: [
        {
          type: 'choice', subtype: 'char_to_pinyin',
          question: 'Choose the correct pronunciation',
          char: '一', translation: 'One',
          options: ['èr', 'sān', 'yī', 'shí'], correct: 2,
        },
        {
          type: 'choice', subtype: 'char_to_translation',
          question: 'Choose the correct translation',
          char: '二', pinyin: 'èr',
          options: ['Three', 'One', 'Two', 'Ten'], correct: 2,
        },
        {
          type: 'flashcard', question: 'Tap the card to reveal the translation',
          char: '三', pinyin: 'sān', translation: 'Three', emoji: '3️⃣',
        },
        {
          type: 'flashcard', question: 'Tap the card to reveal the translation',
          char: '十', pinyin: 'shí', translation: 'Ten', emoji: '🔟',
        },
        {
          type: 'match_pairs', question: 'Match each character with its meaning',
          pairs: [
            { char: '一', match: 'One' },
            { char: '二', match: 'Two' },
            { char: '三', match: 'Three' },
            { char: '十', match: 'Ten' },
          ],
        },
      ],
      mixed: [
        {
          type: 'audio_choice',
          question: 'Listen and choose the correct translation',
          char: '一', pinyin: 'yī',
          options: ['One', 'Two', 'Three', 'Ten'], correct: 0,
        },
        {
          type: 'choice', subtype: 'char_to_pinyin',
          question: 'Choose the correct pronunciation',
          char: '二', translation: 'Two',
          options: ['yī', 'sān', 'shí', 'èr'], correct: 3,
        },
        {
          type: 'text_input',
          question: 'Translate into English',
          char: '三', pinyin: 'sān',
          correctAnswers: ['three'],
          hint: 'T',
        },
        {
          type: 'audio_choice',
          question: 'Listen and choose the correct translation',
          char: '一百', pinyin: 'yì bǎi',
          options: ['Ten', 'Two', 'One hundred', 'One'], correct: 2,
        },
        {
          type: 'match_pairs', question: 'Match each character with its meaning',
          pairs: [
            { char: '一', match: 'One' },
            { char: '二', match: 'Two' },
            { char: '三', match: 'Three' },
            { char: '一百', match: 'One hundred' },
          ],
        },
      ],
    },
  },

  {
    id: 3,
    emoji: '🍜',
    title: 'Food & Drinks',
    description: 'Ordering at a restaurant, names of dishes',
    words: [
      { char: '米饭', pinyin: 'mǐ fàn',   translation: 'Rice',      emoji: '🍚' },
      { char: '面条', pinyin: 'miàn tiáo', translation: 'Noodles',   emoji: '🍜' },
      { char: '茶',   pinyin: 'chá',       translation: 'Tea',       emoji: '🍵' },
      { char: '水',   pinyin: 'shuǐ',      translation: 'Water',     emoji: '💧' },
      { char: '好吃', pinyin: 'hǎo chī',   translation: 'Delicious', emoji: '😋' },
    ],
    exercises: {
      text: [
        {
          type: 'choice', subtype: 'char_to_pinyin',
          question: 'Choose the correct pronunciation',
          char: '米饭', translation: 'Rice',
          options: ['miàn tiáo', 'mǐ fàn', 'hǎo chī', 'shuǐ'], correct: 1,
        },
        {
          type: 'choice', subtype: 'char_to_translation',
          question: 'Choose the correct translation',
          char: '面条', pinyin: 'miàn tiáo',
          options: ['Water', 'Tea', 'Rice', 'Noodles'], correct: 3,
        },
        {
          type: 'flashcard', question: 'Tap the card to reveal the translation',
          char: '茶', pinyin: 'chá', translation: 'Tea', emoji: '🍵',
        },
        {
          type: 'flashcard', question: 'Tap the card to reveal the translation',
          char: '好吃', pinyin: 'hǎo chī', translation: 'Delicious', emoji: '😋',
        },
        {
          type: 'match_pairs', question: 'Match each character with its meaning',
          pairs: [
            { char: '米饭', match: 'Rice' },
            { char: '面条', match: 'Noodles' },
            { char: '茶', match: 'Tea' },
            { char: '水', match: 'Water' },
          ],
        },
      ],
      mixed: [
        {
          type: 'audio_choice',
          question: 'Listen and choose the correct translation',
          char: '米饭', pinyin: 'mǐ fàn',
          options: ['Noodles', 'Rice', 'Tea', 'Water'], correct: 1,
        },
        {
          type: 'choice', subtype: 'char_to_pinyin',
          question: 'Choose the correct pronunciation',
          char: '茶', translation: 'Tea',
          options: ['shuǐ', 'mǐ fàn', 'chá', 'hǎo chī'], correct: 2,
        },
        {
          type: 'text_input',
          question: 'Translate into English',
          char: '水', pinyin: 'shuǐ',
          correctAnswers: ['water'],
          hint: 'W',
        },
        {
          type: 'audio_choice',
          question: 'Listen and choose the correct translation',
          char: '好吃', pinyin: 'hǎo chī',
          options: ['Hot', 'Delicious', 'Cold', 'Spicy'], correct: 1,
        },
        {
          type: 'match_pairs', question: 'Match each character with its meaning',
          pairs: [
            { char: '米饭', match: 'Rice' },
            { char: '面条', match: 'Noodles' },
            { char: '茶', match: 'Tea' },
            { char: '好吃', match: 'Delicious' },
          ],
        },
      ],
    },
  },

  {
    id: 4,
    emoji: '🚇',
    title: 'Transport',
    description: 'Asking for directions and buying tickets',
    words: [
      { char: '出租车', pinyin: 'chū zū chē',  translation: 'Taxi',          emoji: '🚕' },
      { char: '地铁',   pinyin: 'dì tiě',       translation: 'Subway',        emoji: '🚇' },
      { char: '火车站', pinyin: 'huǒ chē zhàn', translation: 'Train station', emoji: '🚉' },
      { char: '机场',   pinyin: 'jī chǎng',     translation: 'Airport',       emoji: '✈️' },
      { char: '在哪里？', pinyin: 'zài nǎ lǐ?', translation: 'Where is it?',  emoji: '📍' },
    ],
    exercises: {
      text: [
        {
          type: 'choice', subtype: 'char_to_pinyin',
          question: 'Choose the correct pronunciation',
          char: '出租车', translation: 'Taxi',
          options: ['dì tiě', 'jī chǎng', 'chū zū chē', 'huǒ chē zhàn'], correct: 2,
        },
        {
          type: 'choice', subtype: 'char_to_translation',
          question: 'Choose the correct translation',
          char: '地铁', pinyin: 'dì tiě',
          options: ['Taxi', 'Subway', 'Airport', 'Train station'], correct: 1,
        },
        {
          type: 'flashcard', question: 'Tap the card to reveal the translation',
          char: '机场', pinyin: 'jī chǎng', translation: 'Airport', emoji: '✈️',
        },
        {
          type: 'flashcard', question: 'Tap the card to reveal the translation',
          char: '在哪里？', pinyin: 'zài nǎ lǐ?', translation: 'Where is it?', emoji: '📍',
        },
        {
          type: 'match_pairs', question: 'Match each character with its meaning',
          pairs: [
            { char: '出租车', match: 'Taxi' },
            { char: '地铁', match: 'Subway' },
            { char: '火车站', match: 'Train station' },
            { char: '机场', match: 'Airport' },
          ],
        },
      ],
      mixed: [
        {
          type: 'audio_choice',
          question: 'Listen and choose the correct translation',
          char: '地铁', pinyin: 'dì tiě',
          options: ['Taxi', 'Train station', 'Subway', 'Airport'], correct: 2,
        },
        {
          type: 'choice', subtype: 'char_to_pinyin',
          question: 'Choose the correct pronunciation',
          char: '机场', translation: 'Airport',
          options: ['dì tiě', 'jī chǎng', 'chū zū chē', 'zài nǎ lǐ?'], correct: 1,
        },
        {
          type: 'text_input',
          question: 'Translate into English',
          char: '在哪里？', pinyin: 'zài nǎ lǐ?',
          correctAnswers: ['where is it', 'where is it?', 'where'],
          hint: 'W',
        },
        {
          type: 'audio_choice',
          question: 'Listen and choose the correct translation',
          char: '火车站', pinyin: 'huǒ chē zhàn',
          options: ['Airport', 'Taxi', 'Subway', 'Train station'], correct: 3,
        },
        {
          type: 'match_pairs', question: 'Match each character with its meaning',
          pairs: [
            { char: '出租车', match: 'Taxi' },
            { char: '地铁', match: 'Subway' },
            { char: '机场', match: 'Airport' },
            { char: '在哪里？', match: 'Where is it?' },
          ],
        },
      ],
    },
  },

  {
    id: 5,
    emoji: '🛒',
    title: 'Shopping',
    description: 'Bargaining at the market, prices and sizes',
    words: [
      { char: '多少钱？', pinyin: 'duō shǎo qián?', translation: 'How much?',      emoji: '💰' },
      { char: '太贵了',   pinyin: 'tài guì le',      translation: 'Too expensive',  emoji: '😱' },
      { char: '便宜',     pinyin: 'pián yi',          translation: 'Cheap',          emoji: '🏷️' },
      { char: '大',       pinyin: 'dà',               translation: 'Big',            emoji: '🔷' },
      { char: '小',       pinyin: 'xiǎo',             translation: 'Small',          emoji: '🔹' },
    ],
    exercises: {
      text: [
        {
          type: 'choice', subtype: 'char_to_pinyin',
          question: 'Choose the correct pronunciation',
          char: '多少钱？', translation: 'How much?',
          options: ['tài guì le', 'duō shǎo qián?', 'pián yi', 'xiǎo'], correct: 1,
        },
        {
          type: 'choice', subtype: 'char_to_translation',
          question: 'Choose the correct translation',
          char: '太贵了', pinyin: 'tài guì le',
          options: ['Cheap', 'Too expensive', 'Big', 'Small'], correct: 1,
        },
        {
          type: 'flashcard', question: 'Tap the card to reveal the translation',
          char: '便宜', pinyin: 'pián yi', translation: 'Cheap', emoji: '🏷️',
        },
        {
          type: 'flashcard', question: 'Tap the card to reveal the translation',
          char: '大', pinyin: 'dà', translation: 'Big', emoji: '🔷',
        },
        {
          type: 'match_pairs', question: 'Match each character with its meaning',
          pairs: [
            { char: '多少钱？', match: 'How much?' },
            { char: '太贵了', match: 'Too expensive' },
            { char: '便宜', match: 'Cheap' },
            { char: '小', match: 'Small' },
          ],
        },
      ],
      mixed: [
        {
          type: 'audio_choice',
          question: 'Listen and choose the correct translation',
          char: '多少钱？', pinyin: 'duō shǎo qián?',
          options: ['Cheap', 'How much?', 'Expensive', 'Big'], correct: 1,
        },
        {
          type: 'choice', subtype: 'char_to_pinyin',
          question: 'Choose the correct pronunciation',
          char: '便宜', translation: 'Cheap',
          options: ['tài guì le', 'dà', 'pián yi', 'xiǎo'], correct: 2,
        },
        {
          type: 'text_input',
          question: 'Translate into English',
          char: '大', pinyin: 'dà',
          correctAnswers: ['big', 'large'],
          hint: 'B',
        },
        {
          type: 'audio_choice',
          question: 'Listen and choose the correct translation',
          char: '太贵了', pinyin: 'tài guì le',
          options: ['Cheap', 'Small', 'Too expensive', 'Big'], correct: 2,
        },
        {
          type: 'match_pairs', question: 'Match each character with its meaning',
          pairs: [
            { char: '多少钱？', match: 'How much?' },
            { char: '太贵了', match: 'Too expensive' },
            { char: '大', match: 'Big' },
            { char: '小', match: 'Small' },
          ],
        },
      ],
    },
  },
];

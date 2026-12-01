const LEVEL_META = [
  {
    code: "6.1",
    headerClass: "textbook-header-l1",
    titleKey: "l1Title",
    howKey: "l1How",
    badgeText: "Std-5 English • Term-2 (Nov W3)"
  },
  {
    code: "6.2",
    headerClass: "textbook-header-l2",
    titleKey: "l2Title",
    howKey: "l2How",
    badgeText: "Activity 6.2 • Word Choice"
  },
  {
    code: "6.3",
    headerClass: "textbook-header-l3",
    titleKey: "l3Title",
    howKey: "l3How",
    badgeText: "Activity 6.3 • Reading Passage"
  },
  {
    code: "6.4",
    headerClass: "textbook-header-l4",
    titleKey: "l4Title",
    howKey: "l4How",
    badgeText: "Activity 6.4 • Grammar & Usage"
  },
  {
    code: "6.5",
    headerClass: "textbook-header-l5",
    titleKey: "l5Title",
    howKey: "l5How",
    badgeText: "Activity 6.5 • Match the Following"
  },
  {
    code: "6.6",
    headerClass: "textbook-header-l6",
    titleKey: "l6Title",
    howKey: "l6How",
    badgeText: "Activity 6.6 • Sentence Practice"
  },
  {
    code: "6.7",
    headerClass: "textbook-header-l7",
    titleKey: "l7Title",
    howKey: "l7How",
    badgeText: "Activity 6.7 • Vocabulary Fill-ups"
  },
  {
    code: "6.8",
    headerClass: "textbook-header-l8",
    titleKey: "l8Title",
    howKey: "l8How",
    badgeText: "Activity 6.8 • Comprehension Check"
  }
];

const LEVEL1_SETS = [
  {
    title: "Priya's Diary — The Car Festival",
    fullReadText: "Today I went to the car festival with my parents. There was a huge crowd near the temple. I bought a bow and an arrow and a bottle of oil. My brother carried a green gourd and grandfather walked with a wooden walking stick.",
    wordBank: [
      { id: "w1", text: "crowd", isDistractor: false },
      { id: "w2", text: "a bow and an arrow", isDistractor: false },
      { id: "w3", text: "oil", isDistractor: false },
      { id: "w4", text: "gourd", isDistractor: false },
      { id: "w5", text: "walking stick", isDistractor: false },
      { id: "w6", text: "umbrella", isDistractor: true },
      { id: "w7", text: "basket", isDistractor: true }
    ],
    sentences: [
      {
        id: "l1s1",
        pre: "There was a huge ",
        clue: "crowd",
        post: " gathered near the temple car.",
        ans: "crowd",
        speakText: "There was a huge crowd gathered near the temple car."
      },
      {
        id: "l1s2",
        pre: "I bought ",
        clue: "arrow",
        post: " at the fair stall.",
        ans: "a bow and an arrow",
        speakText: "I bought a bow and an arrow at the fair stall."
      },
      {
        id: "l1s3",
        pre: "Mother poured lamp ",
        clue: "oil",
        post: " into a small brass vessel.",
        ans: "oil",
        speakText: "Mother poured lamp oil into a small brass vessel."
      },
      {
        id: "l1s4",
        pre: "Father picked a fresh green ",
        clue: "gourd",
        post: " from the vegetable shop.",
        ans: "gourd",
        speakText: "Father picked a fresh green gourd from the vegetable shop."
      },
      {
        id: "l1s5",
        pre: "Grandfather held his sturdy ",
        clue: "stick",
        post: " while walking along the street.",
        ans: "walking stick",
        speakText: "Grandfather held his sturdy walking stick while walking along the street."
      }
    ]
  },
  {
    title: "Priya's Diary — Fair Stall Visit (Trial 2)",
    fullReadText: "At the festival fair, a happy crowd cheered loudly. Priya held a bow and an arrow, while lamps burned brightly with oil. A fresh gourd lay in the basket and grandfather leaned on his walking stick.",
    wordBank: [
      { id: "t2w1", text: "crowd", isDistractor: false },
      { id: "t2w2", text: "a bow and an arrow", isDistractor: false },
      { id: "t2w3", text: "oil", isDistractor: false },
      { id: "t2w4", text: "gourd", isDistractor: false },
      { id: "t2w5", text: "walking stick", isDistractor: false },
      { id: "t2w6", text: "lantern", isDistractor: true },
      { id: "t2w7", text: "blanket", isDistractor: true }
    ],
    sentences: [
      {
        id: "t2l1s1",
        pre: "A cheerful ",
        clue: "crowd",
        post: " watched the festival procession.",
        ans: "crowd",
        speakText: "A cheerful crowd watched the festival procession."
      },
      {
        id: "t2l1s2",
        pre: "Priya showed ",
        clue: "arrow",
        post: " to her little brother.",
        ans: "a bow and an arrow",
        speakText: "Priya showed a bow and an arrow to her little brother."
      },
      {
        id: "t2l1s3",
        pre: "The clay lamps were filled with ",
        clue: "oil",
        post: " before dusk.",
        ans: "oil",
        speakText: "The clay lamps were filled with oil before dusk."
      },
      {
        id: "t2l1s4",
        pre: "A round ",
        clue: "gourd",
        post: " was kept beside the tomatoes.",
        ans: "gourd",
        speakText: "A round gourd was kept beside the tomatoes."
      },
      {
        id: "t2l1s5",
        pre: "Grandfather walked slowly with his ",
        clue: "stick",
        post: " near the shade tree.",
        ans: "walking stick",
        speakText: "Grandfather walked slowly with his walking stick near the shade tree."
      }
    ]
  },
  {
    title: "Priya's Diary — Returning Home (Trial 3)",
    fullReadText: "Before leaving the festival ground, the crowd slowly thinned. Priya packed a bow and an arrow, carried a bottle of oil, took a gourd home, and grandfather used his walking stick.",
    wordBank: [
      { id: "t3w1", text: "crowd", isDistractor: false },
      { id: "t3w2", text: "a bow and an arrow", isDistractor: false },
      { id: "t3w3", text: "oil", isDistractor: false },
      { id: "t3w4", text: "gourd", isDistractor: false },
      { id: "t3w5", text: "walking stick", isDistractor: false },
      { id: "t3w6", text: "kite", isDistractor: true },
      { id: "t3w7", text: "pillow", isDistractor: true }
    ],
    sentences: [
      {
        id: "t3l1s1",
        pre: "The evening ",
        clue: "crowd",
        post: " began heading toward the bus stop.",
        ans: "crowd",
        speakText: "The evening crowd began heading toward the bus stop."
      },
      {
        id: "t3l1s2",
        pre: "She kept ",
        clue: "arrow",
        post: " safely in her cloth bag.",
        ans: "a bow and an arrow",
        speakText: "She kept a bow and an arrow safely in her cloth bag."
      },
      {
        id: "t3l1s3",
        pre: "We bought extra ",
        clue: "oil",
        post: " for the evening lamps.",
        ans: "oil",
        speakText: "We bought extra oil for the evening lamps."
      },
      {
        id: "t3l1s4",
        pre: "Mother cooked soup with the tender ",
        clue: "gourd",
        post: " at night.",
        ans: "gourd",
        speakText: "Mother cooked soup with the tender gourd at night."
      },
      {
        id: "t3l1s5",
        pre: "Grandfather rested his ",
        clue: "stick",
        post: " beside the front door.",
        ans: "walking stick",
        speakText: "Grandfather rested his walking stick beside the front door."
      }
    ]
  }
];

const LEVEL2_SETS = [
  [
    { id: "l2_1", prompt: "The sky was ____ and bright in the morning.", options: ["clear", "heavy", "noisy"], ans: "clear" },
    { id: "l2_2", prompt: "Birds ____ sweet songs in the garden.", options: ["sang", "wrote", "built"], ans: "sang" },
    { id: "l2_3", prompt: "We ____ water before going out to play.", options: ["drank", "drew", "slept"], ans: "drank" },
    { id: "l2_4", prompt: "The train arrived ____ on the platform.", options: ["early", "loudly", "sweetly"], ans: "early" },
    { id: "l2_5", prompt: "Please ____ your books neatly in your bag.", options: ["pack", "dig", "melt"], ans: "pack" }
  ],
  [
    { id: "l2_2_1", prompt: "The breeze felt ____ under the banyan tree.", options: ["cool", "sharp", "sour"], ans: "cool" },
    { id: "l2_2_2", prompt: "Meena ____ a neat picture of a lotus.", options: ["drew", "ate", "flew"], ans: "drew" },
    { id: "l2_2_3", prompt: "Farmers ____ rice in the green fields.", options: ["grow", "read", "wash"], ans: "grow" },
    { id: "l2_2_4", prompt: "The children ran ____ across the playground.", options: ["quickly", "sadly", "silently"], ans: "quickly" },
    { id: "l2_2_5", prompt: "Always ____ your hands before eating.", options: ["wash", "throw", "hide"], ans: "wash" }
  ],
  [
    { id: "l2_3_1", prompt: "The mango tasted ____ and juicy.", options: ["sweet", "cold", "hard"], ans: "sweet" },
    { id: "l2_3_2", prompt: "Raju ____ his bicycle to school every day.", options: ["rode", "baked", "sewed"], ans: "rode" },
    { id: "l2_3_3", prompt: "Stars ____ brightly at night.", options: ["shine", "sink", "drop"], ans: "shine" },
    { id: "l2_3_4", prompt: "The teacher spoke ____ to the class.", options: ["kindly", "angrily", "roughly"], ans: "kindly" },
    { id: "l2_3_5", prompt: "Please ____ the door gently behind you.", options: ["close", "break", "tear"], ans: "close" }
  ]
];

const LEVEL3_PASSAGES = [
  "Usha wakes up early every morning to practise running on the school track. Her coach gives her tips on breathing and posture. Usha dreams of becoming a fast athlete and winning medals for her village.",
  "Every evening, Usha runs laps around the ground with her friends. She eats fruits, nuts, and home-cooked meals to stay strong. Her parents cheer for her whenever she takes part in sports meets.",
  "Hard work and daily practice help Usha improve her speed every week. Even when she feels tired, she does not give up. Usha knows steady effort will bring her closer to her goal as an athlete."
];

const LEVEL3_SETS = [
  [
    { id: "l3_1", prompt: "When does Usha wake up to practise running?", options: ["Early in the morning", "Late at night", "Only on Sundays"], ans: "Early in the morning" },
    { id: "l3_2", prompt: "Who helps Usha with breathing and posture?", options: ["Her coach", "The shopkeeper", "A postman"], ans: "Her coach" },
    { id: "l3_3", prompt: "What does Usha aim to become?", options: ["A fast athlete", "A painter", "A tailor"], ans: "A fast athlete" },
    { id: "l3_4", prompt: "Where does Usha practise running?", options: ["On the school track", "Inside a cinema", "On a boat"], ans: "On the school track" }
  ],
  [
    { id: "l3_2_1", prompt: "What does Usha eat to stay strong?", options: ["Fruits, nuts, and home-cooked meals", "Only ice cream", "Only candies"], ans: "Fruits, nuts, and home-cooked meals" },
    { id: "l3_2_2", prompt: "When does Usha run laps with her friends?", options: ["Every evening", "At midnight", "During heavy rain"], ans: "Every evening" },
    { id: "l3_2_3", prompt: "Who cheers for Usha at sports meets?", options: ["Her parents", "Strangers on a train", "Nobody"], ans: "Her parents" },
    { id: "l3_2_4", prompt: "What does Usha run around on the ground?", options: ["Laps", "Cars", "Rivers"], ans: "Laps" }
  ],
  [
    { id: "l3_3_1", prompt: "What helps Usha improve her speed every week?", options: ["Hard work and daily practice", "Skipping sleep", "Staying indoors all day"], ans: "Hard work and daily practice" },
    { id: "l3_3_2", prompt: "What does Usha do when she feels tired?", options: ["She does not give up", "She quits running", "She hides her shoes"], ans: "She does not give up" },
    { id: "l3_3_3", prompt: "What brings Usha closer to her goal?", options: ["Steady effort", "Laziness", "Guessing"], ans: "Steady effort" },
    { id: "l3_3_4", prompt: "How does Usha's speed change over time?", options: ["It improves every week", "It stops completely", "It disappears"], ans: "It improves every week" }
  ]
];

const LEVEL4_SETS = [
  [
    { id: "l4_1", prompt: "She ____ a story book yesterday.", options: ["read", "reads", "reading"], ans: "read" },
    { id: "l4_2", prompt: "They ____ playing cricket in the park.", options: ["are", "is", "am"], ans: "are" },
    { id: "l4_3", prompt: "I ____ an apple in my bag.", options: ["have", "has", "having"], ans: "have" },
    { id: "l4_4", prompt: "The sun ____ in the east.", options: ["rises", "rise", "rising"], ans: "rises" }
  ],
  [
    { id: "l4_2_1", prompt: "We ____ to the library last Friday.", options: ["went", "go", "going"], ans: "went" },
    { id: "l4_2_2", prompt: "He ____ a new blue shirt.", options: ["has", "have", "having"], ans: "has" },
    { id: "l4_2_3", prompt: "The dog ____ loudly at the gate.", options: ["barked", "bark", "barking"], ans: "barked" },
    { id: "l4_2_4", prompt: "My sister ____ music every evening.", options: ["learns", "learn", "learning"], ans: "learns" }
  ],
  [
    { id: "l4_3_1", prompt: "Birds ____ south in winter.", options: ["fly", "flies", "flying"], ans: "fly" },
    { id: "l4_3_2", prompt: "The baby ____ peacefully.", options: ["slept", "sleep", "sleeping"], ans: "slept" },
    { id: "l4_3_3", prompt: "You ____ very good at drawing.", options: ["are", "is", "am"], ans: "are" },
    { id: "l4_3_4", prompt: "Grandmother ____ us folk tales.", options: ["tells", "tell", "telling"], ans: "tells" }
  ]
];

const LEVEL5_SETS = [
  [
    { id: "l5_1", left: "Doctor", right: "Treats patients" },
    { id: "l5_2", left: "Teacher", right: "Guides students" },
    { id: "l5_3", left: "Farmer", right: "Grows crops" },
    { id: "l5_4", left: "Cobbler", right: "Mends shoes" }
  ],
  [
    { id: "l5_2_1", left: "Potter", right: "Shapes clay pots" },
    { id: "l5_2_2", left: "Carpenter", right: "Makes wooden furniture" },
    { id: "l5_2_3", left: "Baker", right: "Bakes bread and cakes" },
    { id: "l5_2_4", left: "Gardener", right: "Cares for plants" }
  ],
  [
    { id: "l5_3_1", left: "Pilot", right: "Flies aeroplanes" },
    { id: "l5_3_2", left: "Librarian", right: "Organises books" },
    { id: "l5_3_3", left: "Tailor", right: "Stitches clothes" },
    { id: "l5_3_4", left: "Nurse", right: "Cares for the sick" }
  ]
];

const LEVEL6_SETS = [
  [
    { id: "l6_1", prompt: "Opposite of 'hot' is ____.", options: ["cold", "tall", "fast"], ans: "cold" },
    { id: "l6_2", prompt: "Opposite of 'tall' is ____.", options: ["short", "wide", "clean"], ans: "short" },
    { id: "l6_3", prompt: "Opposite of 'happy' is ____.", options: ["sad", "loud", "rich"], ans: "sad" },
    { id: "l6_4", prompt: "Opposite of 'clean' is ____.", options: ["dirty", "soft", "light"], ans: "dirty" }
  ],
  [
    { id: "l6_2_1", prompt: "Opposite of 'fast' is ____.", options: ["slow", "bright", "full"], ans: "slow" },
    { id: "l6_2_2", prompt: "Opposite of 'full' is ____.", options: ["empty", "heavy", "sharp"], ans: "empty" },
    { id: "l6_2_3", prompt: "Opposite of 'heavy' is ____.", options: ["light", "deep", "warm"], ans: "light" },
    { id: "l6_2_4", prompt: "Opposite of 'day' is ____.", options: ["night", "morning", "noon"], ans: "night" }
  ],
  [
    { id: "l6_3_1", prompt: "Opposite of 'open' is ____.", options: ["closed", "high", "sweet"], ans: "closed" },
    { id: "l6_3_2", prompt: "Opposite of 'strong' is ____.", options: ["weak", "young", "clear"], ans: "weak" },
    { id: "l6_3_3", prompt: "Opposite of 'inside' is ____.", options: ["outside", "above", "under"], ans: "outside" },
    { id: "l6_3_4", prompt: "Opposite of 'win' is ____.", options: ["lose", "jump", "sing"], ans: "lose" }
  ]
];

const LEVEL7_SETS = [
  [
    { id: "l7_1", prompt: "A group of cows is called a ____.", options: ["herd", "flock", "swarm"], ans: "herd" },
    { id: "l7_2", prompt: "A group of birds flying together is a ____.", options: ["flock", "bunch", "pack"], ans: "flock" },
    { id: "l7_3", prompt: "A bunch of ____ on the table.", options: ["keys", "clouds", "rivers"], ans: "keys" },
    { id: "l7_4", prompt: "A slice of ____ for breakfast.", options: ["bread", "stone", "iron"], ans: "bread" }
  ],
  [
    { id: "l7_2_1", prompt: "A pair of ____ for school.", options: ["shoes", "trees", "stars"], ans: "shoes" },
    { id: "l7_2_2", prompt: "A glass of ____.", options: ["milk", "sand", "brick"], ans: "milk" },
    { id: "l7_2_3", prompt: "A sheet of ____.", options: ["paper", "water", "smoke"], ans: "paper" },
    { id: "l7_2_4", prompt: "A swarm of ____ near the flower.", options: ["bees", "boats", "chairs"], ans: "bees" }
  ],
  [
    { id: "l7_3_1", prompt: "A bouquet of ____.", options: ["flowers", "rocks", "nails"], ans: "flowers" },
    { id: "l7_3_2", prompt: "A cup of ____.", options: ["tea", "soil", "wood"], ans: "tea" },
    { id: "l7_3_3", prompt: "A pack of ____.", options: ["cards", "winds", "hills"], ans: "cards" },
    { id: "l7_3_4", prompt: "A bowl of ____.", options: ["soup", "glass", "wire"], ans: "soup" }
  ]
];

const LEVEL8_SETS = [
  [
    { id: "l8_1", prompt: "Which sentence uses a full stop properly?", options: ["I like reading stories.", "i like reading stories", "i like reading stories?"], ansIdx: 0 },
    { id: "l8_2", prompt: "Which word is a naming word (noun)?", options: ["school", "quickly", "under"], ansIdx: 0 },
    { id: "l8_3", prompt: "Which word is an action word (verb)?", options: ["jump", "green", "table"], ansIdx: 0 },
    { id: "l8_4", prompt: "Which word is a describing word (adjective)?", options: ["tall", "run", "book"], ansIdx: 0 },
    { id: "l8_5", prompt: "Choose the plural of 'leaf'.", options: ["leaves", "leafs", "leafes"], ansIdx: 0 }
  ],
  [
    { id: "l8_2_1", prompt: "Choose the plural of 'child'.", options: ["children", "childs", "childrens"], ansIdx: 0 },
    { id: "l8_2_2", prompt: "Which word is a noun?", options: ["river", "swim", "bright"], ansIdx: 0 },
    { id: "l8_2_3", prompt: "Which word is a verb?", options: ["write", "blue", "pencil"], ansIdx: 0 },
    { id: "l8_2_4", prompt: "Which word is an adjective?", options: ["round", "sing", "ball"], ansIdx: 0 },
    { id: "l8_2_5", prompt: "Choose the plural of 'box'.", options: ["boxes", "boxs", "boxen"], ansIdx: 0 }
  ],
  [
    { id: "l8_3_1", prompt: "Choose the plural of 'city'.", options: ["cities", "citys", "cites"], ansIdx: 0 },
    { id: "l8_3_2", prompt: "Which word is a noun?", options: ["garden", "walk", "soft"], ansIdx: 0 },
    { id: "l8_3_3", prompt: "Which word is a verb?", options: ["plant", "yellow", "flower"], ansIdx: 0 },
    { id: "l8_3_4", prompt: "Which word is an adjective?", options: ["kind", "play", "friend"], ansIdx: 0 },
    { id: "l8_3_5", prompt: "Choose the plural of 'tooth'.", options: ["teeth", "tooths", "toothes"], ansIdx: 0 }
  ]
];

window.E529_LEVEL_DATA = {
  level1Sets: [
    {
      title: "This is the travel diary of Priya’s visit to a car festival.",
      wordBank: [
        { id: "w1", text: "gourd", isDistractor: false },
        { id: "w2", text: "crowd", isDistractor: false },
        { id: "w3", text: "oil", isDistractor: false },
        { id: "w4", text: "a bow and an arrow", isDistractor: false },
        { id: "w5", text: "walking stick", isDistractor: false },
        { id: "d1", text: "chariot", isDistractor: true },
        { id: "d2", text: "basket", isDistractor: true }
      ],
      sentences: [
        { id: "b1", pre: "I saw a large", ans: "crowd", clue: "crowd", post: "of people on the street.", speakText: "I saw a large crowd of people on the street." },
        { id: "b2", pre: "An archer held", ans: "a bow and an arrow", clue: "bow", post: "in his hands.", speakText: "An archer held a bow and an arrow in his hands." },
        { id: "b3", pre: "A man was selling", ans: "oil", clue: "oil", post: "in a shop.", speakText: "A man was selling oil in a shop." },
        { id: "b4", pre: "He poured it into the", ans: "gourd", clue: "gourd", post: ". The gourd is pear shaped and strong.", speakText: "He poured it into the gourd. The gourd is pear shaped and strong." },
        { id: "b5", pre: "I saw an old man. He held a", ans: "walking stick", clue: "stick", post: "in his hands.", speakText: "I saw an old man. He held a walking stick in his hands." }
      ],
      fullReadText: "This is the travel diary of Priya's visit to a car festival. I saw a large crowd of people on the street. An archer held a bow and an arrow in his hands. A man was selling oil in a shop. He poured it into the gourd. The gourd is pear shaped and strong. I saw an old man. He held a walking stick in his hands."
    },
    {
      title: "This is the travel diary of Priya’s visit to a car festival. (Trial 2)",
      wordBank: [
        { id: "w1", text: "walking stick", isDistractor: false },
        { id: "w2", text: "oil", isDistractor: false },
        { id: "w3", text: "gourd", isDistractor: false },
        { id: "w4", text: "crowd", isDistractor: false },
        { id: "w5", text: "a bow and an arrow", isDistractor: false },
        { id: "d1", text: "drum", isDistractor: true },
        { id: "d2", text: "garland", isDistractor: true }
      ],
      sentences: [
        { id: "b1", pre: "An archer held", ans: "a bow and an arrow", clue: "bow", post: "in his hands.", speakText: "An archer held a bow and an arrow in his hands." },
        { id: "b2", pre: "I saw a large", ans: "crowd", clue: "crowd", post: "of people on the street.", speakText: "I saw a large crowd of people on the street." },
        { id: "b3", pre: "I saw an old man. He held a", ans: "walking stick", clue: "stick", post: "in his hands.", speakText: "I saw an old man. He held a walking stick in his hands." },
        { id: "b4", pre: "A man was selling", ans: "oil", clue: "oil", post: "in a shop.", speakText: "A man was selling oil in a shop." },
        { id: "b5", pre: "He poured it into the", ans: "gourd", clue: "gourd", post: ". The gourd is pear shaped and strong.", speakText: "He poured it into the gourd. The gourd is pear shaped and strong." }
      ],
      fullReadText: "An archer held a bow and an arrow in his hands. I saw a large crowd of people on the street. I saw an old man. He held a walking stick in his hands. A man was selling oil in a shop. He poured it into the gourd."
    },
    {
      title: "This is the travel diary of Priya’s visit to a car festival. (Trial 3)",
      wordBank: [
        { id: "w1", text: "oil", isDistractor: false },
        { id: "w2", text: "walking stick", isDistractor: false },
        { id: "w3", text: "a bow and an arrow", isDistractor: false },
        { id: "w4", text: "gourd", isDistractor: false },
        { id: "w5", text: "crowd", isDistractor: false },
        { id: "d1", text: "temple", isDistractor: true },
        { id: "d2", text: "wheel", isDistractor: true }
      ],
      sentences: [
        { id: "b1", pre: "He poured it into the", ans: "gourd", clue: "gourd", post: ". The gourd is pear shaped and strong.", speakText: "He poured it into the gourd. The gourd is pear shaped and strong." },
        { id: "b2", pre: "I saw an old man. He held a", ans: "walking stick", clue: "stick", post: "in his hands.", speakText: "I saw an old man. He held a walking stick in his hands." },
        { id: "b3", pre: "I saw a large", ans: "crowd", clue: "crowd", post: "of people on the street.", speakText: "I saw a large crowd of people on the street." },
        { id: "b4", pre: "An archer held", ans: "a bow and an arrow", clue: "bow", post: "in his hands.", speakText: "An archer held a bow and an arrow in his hands." },
        { id: "b5", pre: "A man was selling", ans: "oil", clue: "oil", post: "in a shop.", speakText: "A man was selling oil in a shop." }
      ],
      fullReadText: "He poured it into the gourd. I saw an old man. He held a walking stick in his hands. I saw a large crowd of people on the street. An archer held a bow and an arrow in his hands. A man was selling oil in a shop."
    }
  ]
};
```[cite: 3]

---

### Step 2: Include `levels-data.js` in `T2_NovW3_E529.html`
1. Place `<script src="levels-data.js"></script>` inside `<head>` right before `</head>`.
2. Right after `LEVEL1_SETS` is defined inside your main `<script>`, add:
   ```javascript
   const extData = window.E529_LEVEL_DATA || {};
   if (Array.isArray(extData.level1Sets) && extData.level1Sets.length) {
     LEVEL1_SETS.splice(0, LEVEL1_SETS.length, ...extData.level1Sets);
   }

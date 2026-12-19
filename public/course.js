// Mission order, assessment keys and examples from the original IT377 game.
export const original = [
  {
    "name": "Future Thinking",
    "short": "Future Thinking",
    "icon": "compass",
    "goal": "Use ideas about the future to make a better choice today.",
    "notes": [
      "Foresight compares several futures to help us choose what to do today.",
      "A ten-year view gives change time to grow. A study can show a link without proving its cause.",
      "A future artifact makes an imagined world feel real. Think of the lab-grown meat menu or the smart kitchen.",
      "The Futures Cone shows more outcomes further ahead. Systems thinking connects parts. Future shock is confusion from fast change."
    ],
    "ref": "PPU Lecture 1 and IT377 study guides",
    "questions": [
      {
        "type": "choice",
        "title": "Open the future map",
        "prompt": "A university is planning for the next ten years. What should it do first?",
        "visual": {
          "icons": [
            "university",
            "compass"
          ],
          "labels": [
            "Today",
            "Different futures"
          ],
          "kind": "branch"
        },
        "items": [
          "Pick the one future it thinks will happen.",
          "Explore several futures before choosing what to do.",
          "Assume that university life will stay the same."
        ],
        "answer": 1,
        "why": "Foresight explores a range of possible futures so we can prepare and make better choices today."
      },
      {
        "type": "tf",
        "title": "Check the evidence",
        "prompt": "A study found higher profits in firms that were ready for change. Does this prove that foresight alone caused the higher profits?",
        "visual": {
          "icons": [
            "chart",
            "receipt"
          ],
          "labels": [
            "Study result",
            "Cause?"
          ],
          "kind": "flow"
        },
        "items": [
          "True",
          "False"
        ],
        "answer": 1,
        "why": "The study shows a link. It does not prove that foresight alone caused higher profits. The lecture also shows how a confident expert prediction can fail."
      },
      {
        "type": "choice",
        "title": "Open the 2040 receipt",
        "prompt": "A team makes a sample receipt from a fridge that shops for a family in 2040. What is it?",
        "visual": {
          "icons": [
            "fridge",
            "receipt"
          ],
          "labels": [
            "Smart fridge",
            "Sample receipt"
          ],
          "kind": "flow"
        },
        "items": [
          "A signal from today",
          "A measured trend",
          "An artifact from the future"
        ],
        "answer": 2,
        "why": "The team made an object from an imagined future. People can use it to discuss what life there might be like."
      },
      {
        "type": "match",
        "title": "Read the clues",
        "prompt": "Match each idea to what it describes.",
        "visual": {
          "icons": [
            "clock",
            "university"
          ],
          "labels": [
            "Fast change",
            "Campus life"
          ],
          "kind": "pair"
        },
        "items": [
          [
            "Future shock",
            "Feeling lost when many things change quickly"
          ],
          [
            "Systems thinking",
            "Looking at how study, testing and privacy affect each other"
          ],
          [
            "Futures Cone",
            "A wider range of outcomes as we look further ahead"
          ]
        ],
        "answer": null,
        "why": "Fast change can confuse us. Systems thinking connects parts, and the cone shows how the range of futures grows."
      }
    ],
    "examples": [
      [
        "Tesla's wireless vision",
        "phone",
        "The lecture uses Tesla's 1909 idea of personal wireless messages to show how a small clue can lead to a much bigger future."
      ],
      [
        "Metcalfe's Internet prediction",
        "globe",
        "A confident expert forecast said the Internet would collapse in 1996. It did not. Explore several futures to reduce the risk of being surprised."
      ],
      [
        "Why a ten-year horizon?",
        "clock",
        "The lecture compares long changes such as Facebook's growth, Bitcoin's rise, and building a career. Ten years gives change time to grow."
      ],
      [
        "Foresight and firm results",
        "chart",
        "The lecture reports higher profits and faster market-value growth for firms it calls vigilant. The study shows a link, not cause and effect."
      ],
      [
        "Microbiome food game",
        "tag",
        "An imagined game uses a gut sensor and food choices to help people explore more varied gut microbes."
      ],
      [
        "Churchill's Carnery",
        "printer",
        "A future menu serves cultured meat. It lets people discuss growing meat without raising whole animals for it."
      ],
      [
        "Clever Kitchen Agents",
        "fridge",
        "An imagined kitchen compares prices and buys food. Farms, shops and devices can share data."
      ],
      [
        "Fridge receipt from 2040",
        "receipt",
        "A fictional receipt helps a class imagine who controls the family's food choices."
      ],
      [
        "New practice · Library planning",
        "book",
        "Imagine a library with several possible ways to lend books in ten years. Ask which choice today could help in more than one world."
      ]
    ],
    "lesson": {
      "chapter": "Chapter 1",
      "featured": [
        0,
        1,
        2
      ],
      "title": "One decision, several futures",
      "setup": "The university wants to plan for AI in ten years. In one future, AI tutors are common. In another, privacy rules limit them.",
      "reveal": "Foresight compares those worlds so the university can make a better decision today.",
      "visual": {
        "icons": [
          "university",
          "branch"
        ],
        "labels": [
          "Campus today",
          "Several futures"
        ],
        "kind": "branch"
      },
      "recap": "Explore several possible futures to make a better choice today.",
      "bridge": "Start by looking for real signs that something is changing."
    }
  },
  {
    "name": "Signals",
    "short": "Signals",
    "icon": "search",
    "goal": "Spot real clues and tell them apart from patterns and trends.",
    "notes": [
      "The course goes from signals to drivers, then forecasts, then scenarios.",
      "A signal is a real clue we can check now. A pattern repeats. A trend moves in one direction over time.",
      "Ask what changed, why it changed, what it could become, and if we want that future.",
      "Follow a clue to its original source and save dated examples."
    ],
    "ref": "PPU Lecture 2 and the 24-task game review",
    "questions": [
      {
        "type": "order",
        "title": "Build the route",
        "prompt": "Put the course's four steps in order, from what we see today to a full picture of a possible world.",
        "visual": {
          "icons": [
            "search",
            "arrow"
          ],
          "labels": [
            "What we see",
            "A possible world"
          ],
          "kind": "flow"
        },
        "items": [
          "Collect signals",
          "Find the drivers",
          "Build forecasts",
          "Write scenarios"
        ],
        "answer": null,
        "why": "A signal is an early clue. A driver explains the change. A forecast asks how it might grow. A scenario shows life in one possible world."
      },
      {
        "type": "choice",
        "title": "Scan the fashion show",
        "prompt": "A designer sells a digital jacket for an avatar today. What is this sale?",
        "visual": {
          "icons": [
            "jacket",
            "receipt"
          ],
          "labels": [
            "Digital jacket",
            "Sale record"
          ],
          "kind": "flow"
        },
        "items": [
          "Pattern",
          "Trend",
          "Signal",
          "Driver"
        ],
        "answer": 2,
        "why": "The sale is one real event we can check. One event can be a signal."
      },
      {
        "type": "match",
        "title": "Sort the archive",
        "prompt": "Match each clue from digital fashion to its term.",
        "visual": {
          "icons": [
            "jacket",
            "chart"
          ],
          "labels": [
            "Digital fashion",
            "Sales over time"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Pattern",
            "Different shows sell clothes for avatars"
          ],
          [
            "Trend",
            "Spending on digital clothes rises year after year"
          ],
          [
            "Driver",
            "People care more about their digital identity"
          ]
        ],
        "answer": null,
        "why": "A pattern repeats. A trend has a direction over time. A driver explains why the change is happening."
      },
      {
        "type": "drop",
        "title": "File the field notes",
        "prompt": "Place each lecture example in the right folder.",
        "visual": {
          "icons": [
            "cow",
            "receipt",
            "city"
          ],
          "labels": [
            "Farm trial",
            "Bot rule",
            "Floating city"
          ],
          "kind": "pair"
        },
        "items": [
          [
            "Technology trial",
            "Cows use 5G collars in a test of robot milking"
          ],
          [
            "Law",
            "California asks some bots to tell users they are bots"
          ],
          [
            "Design concept",
            "The Oceanix floating-city design is shown"
          ]
        ],
        "answer": null,
        "why": "The farm trial, the law and the public design reveal are real events. A proposed city can be a signal when the design is shown."
      },
      {
        "type": "order",
        "title": "Ask better questions",
        "prompt": "Put the four questions for a signal in the order used in class.",
        "visual": {
          "icons": [
            "search",
            "compass"
          ],
          "labels": [
            "Present clue",
            "Future choice"
          ],
          "kind": "flow"
        },
        "items": [
          "What change does it show?",
          "What is driving the change?",
          "What could happen in ten years if it grows?",
          "Is this a future we want?"
        ],
        "answer": null,
        "why": "First describe the shift. Then find its cause, imagine what it could become, and discuss the benefits and risks."
      },
      {
        "type": "choice",
        "title": "Trace the story",
        "prompt": "An article describes a real virtual fashion show. What should you save as the signal?",
        "visual": {
          "icons": [
            "receipt",
            "search"
          ],
          "labels": [
            "Article",
            "Source check"
          ],
          "kind": "flow"
        },
        "items": [
          "The event the article reports",
          "The name of the article's broad topic",
          "A guess about fashion in 2040"
        ],
        "answer": 0,
        "why": "The reported event is the clue. The article helps you find it. The lecture also uses a Mars Base visit site and a working-memory study as real clues."
      }
    ],
    "examples": [
      [
        "Mars Base 1",
        "rocket",
        "A real site lets visitors try parts of life on Mars. The site is the signal, even though life on Mars is still imagined."
      ],
      [
        "Cows with 5G collars",
        "cow",
        "A farm trial linked cows' smart collars to robot milking. It raises questions about animal care and who controls the data."
      ],
      [
        "Brain stimulation study",
        "brain",
        "The lecture describes a study of working memory in older adults. The study is the signal. The class asks about treatment, access and fair use."
      ],
      [
        "California bot disclosure",
        "receipt",
        "The law described in the lecture requires some bots to say that they are automated. A law can be a signal."
      ],
      [
        "Oceanix floating city",
        "city",
        "The public reveal of the design is a signal. The design is not proof that the full city will be built."
      ],
      [
        "Virtual Fashion Week",
        "jacket",
        "Avatars can wear digital outfits. The shift may widen access, but it also raises questions about access to technology and dependence on platforms."
      ],
      [
        "Grow one signal",
        "chart",
        "One digital sale is a signal. Similar sales across shows form a pattern. Rising spending across years is a trend."
      ],
      [
        "Find and track signals",
        "search",
        "Use a broad search to start. Follow a detail to its source, use date filters or an RSS feed, and save examples to compare."
      ],
      [
        "New practice · A campus pilot",
        "university",
        "Imagine one campus lending digital textbooks for the first time. In this practice case, that specific launch is the signal."
      ]
    ],
    "lesson": {
      "chapter": "Chapter 2",
      "featured": [
        1,
        2,
        4
      ],
      "title": "Look at the sale first",
      "setup": "At Virtual Fashion Week, a designer sells clothing for an avatar. You can point to a specific sale.",
      "reveal": "One sale is a signal. Similar sales across shows form a pattern. Sales growing year after year show a trend.",
      "visual": {
        "icons": [
          "jacket",
          "receipt",
          "chart"
        ],
        "labels": [
          "Digital jacket",
          "Sale record",
          "Sales over time"
        ],
        "kind": "flow"
      },
      "recap": "A signal is one clue. A pattern repeats. A trend moves in one direction over time.",
      "bridge": "Use those clues to find the force behind the change."
    }
  },
  {
    "name": "Drivers of Change",
    "short": "Drivers",
    "icon": "shoe",
    "goal": "Connect several clues and name the force changing them.",
    "notes": [
      "A driver is a force already changing the world. Use a short “from X to Y” sentence.",
      "A global driver has a wide effect. A local or field-specific driver affects a certain group or place.",
      "The Internet of Things (IoT) links physical objects so they can share data. Haptics sends feedback through touch.",
      "Smart clothes can receive data, take an action, or change what a person feels or does."
    ],
    "ref": "PPU Lecture 3 and the 24-task game review",
    "questions": [
      {
        "type": "match",
        "title": "Find the scale",
        "prompt": "Match each example to the best description.",
        "visual": {
          "icons": [
            "globe",
            "chip"
          ],
          "labels": [
            "Wide change",
            "Local change"
          ],
          "kind": "pair"
        },
        "items": [
          [
            "Global driver",
            "A shift from cash to digital payments"
          ],
          [
            "Context-specific driver",
            "A change in migration in one region"
          ],
          [
            "Algorithmic decisions",
            "Job screens, loan scores and viewing suggestions"
          ]
        ],
        "answer": null,
        "why": "Drivers can affect the whole world or one setting. The last set of clues points to a shift from human decisions to more decisions made by algorithms."
      },
      {
        "type": "tf",
        "title": "Feel the match",
        "prompt": "A connected shirt shakes when the team scores. Is the shake an example of haptics?",
        "visual": {
          "icons": [
            "ball",
            "phone",
            "jacket"
          ],
          "labels": [
            "Goal",
            "Match data",
            "Shirt shakes"
          ],
          "kind": "flow"
        },
        "items": [
          "True",
          "False"
        ],
        "answer": 0,
        "why": "The phone sends match data to the shirt. The shirt sends information to the fan through touch."
      },
      {
        "type": "choice",
        "title": "Connect the wearables",
        "prompt": "A shoe tells you where to turn. A sports top helps you change your breathing. What shift do both show?",
        "visual": {
          "icons": [
            "shoe",
            "jacket"
          ],
          "labels": [
            "Turn cue",
            "Breathing cue"
          ],
          "kind": "pair"
        },
        "items": [
          "From clothes we wear to clothes that guide what we do",
          "From smart clothing back to basic clothing",
          "From digital shops to physical runways"
        ],
        "answer": 0,
        "why": "Both items give a cue that changes what a person does. The connected wardrobe and the dress that reacts to stress also show clothes taking a more active role."
      },
      {
        "type": "order",
        "title": "Find the force",
        "prompt": "How do we find a driver from several clues? Put the steps in order.",
        "visual": {
          "icons": [
            "search",
            "compass"
          ],
          "labels": [
            "Field notes",
            "Direction of change"
          ],
          "kind": "flow"
        },
        "items": [
          "Collect real signals",
          "Look for what repeats",
          "Write the shift from X to Y"
        ],
        "answer": null,
        "why": "Start with several real examples. A clear driver explains what they share and which way things are moving."
      }
    ],
    "examples": [
      [
        "Global drivers",
        "globe",
        "The lecture gives examples of climate change, lower fertility, digital payments and the move from words to visual messages."
      ],
      [
        "Context-specific drivers",
        "people",
        "Changes in migration, local tool use, or refugee mental health can matter more in one place or community than another."
      ],
      [
        "From people to algorithms",
        "chip",
        "Job screening, bank loan scores, viewing suggestions and police prediction tools are examples. Discuss trust, power and responsibility."
      ],
      [
        "Lechal navigation shoes",
        "shoe",
        "A phone sends directions. The left or right shoe shakes to tell the wearer where to turn."
      ],
      [
        "Football Fan Shirt",
        "ball",
        "The phone passes match data to the shirt. Touch feedback lets the fan feel an event such as a goal."
      ],
      [
        "Vitali sports top",
        "jacket",
        "The top follows signs of stress and can buzz. The app can guide a breathing exercise."
      ],
      [
        "Internet of Clothes",
        "jacket",
        "A research idea uses tags to track how often clothes are worn. A forgotten item could send a message or suggest donating it."
      ],
      [
        "Chromat dress",
        "jacket",
        "The design reacts to signs of stress and changes shape. It makes the body's state visible."
      ],
      [
        "Connected objects and phones",
        "phone",
        "Objects can share data through a network. The lecture pairs this with the example of locking or clearing a lost phone remotely."
      ],
      [
        "New practice · Connected school items",
        "tag",
        "Imagine school bags and lab kits that can report their location. Try describing the shift from passive objects to objects that share data."
      ]
    ],
    "lesson": {
      "chapter": "Chapter 3",
      "featured": [
        0,
        1,
        2
      ],
      "title": "Two items, one change",
      "setup": "A shoe buzzes to tell you where to turn. A sports top reminds you to slow your breathing.",
      "reveal": "Both clues show a driver: we are moving from clothes we simply wear to clothes that guide what we do.",
      "visual": {
        "icons": [
          "shoe",
          "jacket"
        ],
        "labels": [
          "Turn cue",
          "Breathing cue"
        ],
        "kind": "pair"
      },
      "recap": "A driver explains why several signals are moving in the same direction.",
      "bridge": "Once you see the force, ask what could happen if it keeps growing."
    }
  },
  {
    "name": "Forecasting and Food",
    "short": "Forecasting",
    "icon": "chart",
    "goal": "Choose a forecast method, then test a future meal.",
    "notes": [
      "A forecast says what could happen under clear assumptions. A structural break can make old data less useful.",
      "The four methods use past data, expert views, system models, or several possible worlds.",
      "Combinatorial forecasting combines signals that affect one another. A clear forecast gives a date, a daily-life outcome and a barrier.",
      "Possible asks if there is a real path. Plausible asks if evidence supports it. Provocative asks what it makes us rethink."
    ],
    "ref": "PPU Lecture 4 and the 24-task game review",
    "questions": [
      {
        "type": "choice",
        "title": "Fix the air travel forecast",
        "prompt": "Before COVID-19, air travel and the economy often grew together. Then air travel fell much more than the old link suggested. What happened?",
        "visual": {
          "icons": [
            "plane",
            "chart"
          ],
          "labels": [
            "Air travel",
            "Past and shock"
          ],
          "kind": "break"
        },
        "items": [
          "A feedback loop",
          "A structural break",
          "A Delphi round"
        ],
        "answer": 1,
        "why": "The old link stopped holding. A trend line that uses that link can give a poor forecast after the break."
      },
      {
        "type": "order",
        "title": "Run a Delphi round",
        "prompt": "Experts work without sharing their names. Put the rest of the steps in order.",
        "visual": {
          "icons": [
            "people",
            "receipt",
            "people"
          ],
          "labels": [
            "Expert panel",
            "Group report",
            "New round"
          ],
          "kind": "flow"
        },
        "items": [
          "Collect private expert answers",
          "Send a statistical summary to the experts",
          "Ask experts to revise in the next round"
        ],
        "answer": null,
        "why": "Delphi uses several rounds, anonymous answers and controlled feedback. Experts can still share the same bias."
      },
      {
        "type": "choice",
        "title": "Audit a model",
        "prompt": "A bank model assumes house prices in different places can fall independently. They fall together. Why can the model mislead?",
        "visual": {
          "icons": [
            "city",
            "chart"
          ],
          "labels": [
            "Housing prices",
            "Risk model"
          ],
          "kind": "flow"
        },
        "items": [
          "A model works well even when its assumptions fail.",
          "The model depended on an assumption that failed.",
          "The problem is that models use too few interviews."
        ],
        "answer": 1,
        "why": "Correct maths cannot fix a wrong assumption. The lecture uses the housing crisis as an example."
      },
      {
        "type": "match",
        "title": "Pick a tool for transport",
        "prompt": "Match each transport task to its best method or idea.",
        "visual": {
          "icons": [
            "bus",
            "chart"
          ],
          "labels": [
            "Bus service",
            "Planning desk"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Trend extrapolation",
            "Extend the past ridership trend to next year"
          ],
          [
            "System modelling",
            "Model the links between riders, income and buses"
          ],
          [
            "Feedback loop",
            "More riders fund more buses, which bring more riders"
          ],
          [
            "Scenario planning",
            "Test the same bus plan under different energy prices"
          ]
        ],
        "answer": null,
        "why": "Past data can extend a trend. System models link variables. Feedback returns to the start. Scenarios test a plan in several worlds."
      },
      {
        "type": "order",
        "title": "Build the future kitchen",
        "prompt": "Put the three steps of combinatorial forecasting in order.",
        "visual": {
          "icons": [
            "tag",
            "printer",
            "goggles"
          ],
          "labels": [
            "Carbon label",
            "Food printer",
            "Virtual taste"
          ],
          "kind": "flow"
        },
        "items": [
          "Choose signals in the same area",
          "Ask how they help or limit each other",
          "Describe a possible outcome with a date"
        ],
        "answer": null,
        "why": "A label can guide low-carbon choices. A printer can shape the meal. Virtual reality can change how it tastes to the diner. How a VR experience changes meat choices was still open in the lecture."
      },
      {
        "type": "drop",
        "title": "Test the food forecast",
        "prompt": "Place each question under the right test.",
        "visual": {
          "icons": [
            "printer",
            "goggles"
          ],
          "labels": [
            "Food printer",
            "Virtual taste"
          ],
          "kind": "pair"
        },
        "items": [
          [
            "Possible",
            "Is there a real way to make the printed meal?"
          ],
          [
            "Plausible",
            "Could most restaurants afford a printer within two years?"
          ],
          [
            "Provocative",
            "If a platform can shape taste, who chooses what we eat?"
          ]
        ],
        "answer": null,
        "why": "A working printer makes a path possible. Cost and time affect how plausible wide use is. The taste question challenges our idea of free choice."
      },
      {
        "type": "choice",
        "title": "Send the food forecast",
        "prompt": "Which forecast gives a date, a clear change and a barrier from the course?",
        "visual": {
          "icons": [
            "clock",
            "printer",
            "tag"
          ],
          "labels": [
            "Time",
            "Printed meal",
            "Carbon label"
          ],
          "kind": "flow"
        },
        "items": [
          "All restaurants will have food printers soon.",
          "By 2040, some restaurants may use carbon labels for printed meals. High costs may slow this down.",
          "Printed food is the only future."
        ],
        "answer": 1,
        "why": "The date sets a time frame. The labels and printable meals show a real change. Cost explains what could slow it."
      }
    ],
    "examples": [
      [
        "COVID-19 and air travel",
        "plane",
        "The old link between the economy and air travel broke. Travel fell far more than the earlier trend suggested."
      ],
      [
        "Early robot forecasts",
        "robot",
        "Experts expected more household robots. Cost, difficult home settings and slow progress showed why a forecast can be possible but not plausible in time."
      ],
      [
        "Halley's comet and climate models",
        "chart",
        "The lecture contrasts precise predictions for a comet with models of more complex climate and economic systems."
      ],
      [
        "The housing crisis",
        "city",
        "Bank models assumed local price falls were separate. Prices fell together, so a key assumption failed."
      ],
      [
        "Bus service feedback",
        "bus",
        "More riders can bring more money, which can fund more buses and attract more riders."
      ],
      [
        "Food printing",
        "printer",
        "A recipe can tell a machine how to build food in a chosen form from edible ingredients."
      ],
      [
        "Blue cheese in VR",
        "goggles",
        "People tasted the same cheese in different virtual settings. It seemed stronger in the cow barn than in the other settings."
      ],
      [
        "VR cow experience",
        "cow",
        "The study asked if seeing life as a cow in VR could change food choices. Treat the effect on meat use as an open question in the lecture."
      ],
      [
        "Carbon labels",
        "tag",
        "A carbon label shows a food's carbon impact. It may help a diner compare options."
      ],
      [
        "The future meal",
        "receipt",
        "By the early 2040s, the lecture imagines a meal using printed food, a virtual taste setting and carbon data. Cost and food habits could slow adoption."
      ],
      [
        "New practice · Try a slow rollout",
        "printer",
        "Suppose only some restaurants can pay for food printers. Ask what evidence would support wider use by the proposed date."
      ]
    ],
    "lesson": {
      "chapter": "Chapter 4",
      "featured": [
        0,
        3,
        5
      ],
      "title": "Build one possible meal",
      "setup": "A label shows the carbon impact of food. A printer can shape ingredients into a meal. A virtual setting can change how the meal tastes.",
      "reveal": "Together, the tools could help a restaurant offer a lower-carbon meal. Check if the tools exist, if a restaurant can afford them, and what the idea makes you question.",
      "visual": {
        "icons": [
          "tag",
          "printer",
          "goggles"
        ],
        "labels": [
          "Carbon label",
          "Printed meal",
          "Virtual taste"
        ],
        "kind": "flow"
      },
      "recap": "Pick a method that fits the evidence. Check the assumptions before trusting the forecast.",
      "bridge": "Turn your forecast into a world where people live and make choices."
    }
  },
  {
    "name": "Scenario Lab",
    "short": "Scenarios",
    "icon": "branch",
    "goal": "Build different worlds and see which choices can work in them.",
    "notes": [
      "A scenario shows how people live in one possible world. It describes how they got there.",
      "Make it believable, consistent, different, useful for a decision, and able to challenge an assumption.",
      "Trend scenarios follow a baseline. Alternatives explore key unknowns. Normative scenarios work back from a goal. Wild cards test a shock.",
      "Try the same decision in several worlds and see where it works."
    ],
    "ref": "5_Scenarios.pdf and the IT377 study guides",
    "questions": [
      {
        "type": "choice",
        "title": "Make two worlds distinct",
        "prompt": "One AI scenario has 45% use. Another has 48%. Which change makes them more distinct?",
        "visual": {
          "icons": [
            "university",
            "branch"
          ],
          "labels": [
            "Campus AI",
            "Two worlds"
          ],
          "kind": "flow"
        },
        "items": [
          "Round both numbers.",
          "Change the names of the two worlds only.",
          "In one, teachers check each reply. In the other, students use AI on their own."
        ],
        "answer": 2,
        "why": "A different rule changes what people do each day. A small number change can leave the world much the same."
      },
      {
        "type": "match",
        "title": "Choose the scenario file",
        "prompt": "Match each case to its scenario type.",
        "visual": {
          "icons": [
            "cloud",
            "city",
            "bolt"
          ],
          "labels": [
            "Cloud shift",
            "City goal",
            "Sudden shock"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Trend",
            "Cloud use keeps growing along its current path"
          ],
          [
            "Alternative",
            "Explore high or low AI use with strict or light rules"
          ],
          [
            "Normative",
            "Start with the goal of a zero-emissions city"
          ],
          [
            "Wild card",
            "A key service stops without warning"
          ]
        ],
        "answer": null,
        "why": "A trend gives a baseline, alternatives explore uncertainty, a normative scenario works toward a goal, and a wild card tests how well a team handles a rare shock."
      },
      {
        "type": "order",
        "title": "Work back from 2040",
        "prompt": "Use backcasting. Put the years in the order in which you plan them.",
        "visual": {
          "icons": [
            "city",
            "clock"
          ],
          "labels": [
            "Zero-emissions goal",
            "Planning timeline"
          ],
          "kind": "flow"
        },
        "items": [
          "Set the 2040 goal",
          "Ask what must be true in 2035",
          "Ask what must be true in 2030",
          "Decide what to start today"
        ],
        "answer": null,
        "why": "Backcasting is the method of planning back from a desired outcome. The normative scenario describes that desired future and its path."
      },
      {
        "type": "tf",
        "title": "Test the plan",
        "prompt": "A plan works in only one possible future. Is it safe to assume it will work in the others?",
        "visual": {
          "icons": [
            "branch",
            "shield"
          ],
          "labels": [
            "Several worlds",
            "One plan"
          ],
          "kind": "flow"
        },
        "items": [
          "True",
          "False"
        ],
        "answer": 1,
        "why": "Scenarios reveal where a plan can fail. Test each option across worlds. Teams also use this to plan flexible products, prepare for shocks and build shared goals."
      }
    ],
    "examples": [
      [
        "Shell and oil prices",
        "bolt",
        "The scenario reading uses Shell's work before the 1973 oil shock to show how exploring a shock can help a team prepare."
      ],
      [
        "Bias in future plans",
        "people",
        "We may assume the future is like today, look for support for our own view, or follow what the group thinks. Comparing worlds helps."
      ],
      [
        "Cloud migration baseline",
        "cloud",
        "If firms keep moving to the cloud, use that path as a trend scenario and compare other worlds with it."
      ],
      [
        "Zero emissions in 2040",
        "city",
        "Start at the city's goal. Work back through 2035 and 2030 to what has to start today."
      ],
      [
        "Major supplier fails",
        "bolt",
        "A rare shock with high impact is a wild card. Use it to ask how the team can keep working."
      ],
      [
        "From a number to a story",
        "university",
        "A forecast may give a rate of tutor use. A scenario describes a student using the tutor on a normal day and the rules that shape it."
      ],
      [
        "Flexible cloud product",
        "cloud",
        "A plan that can shift to a second provider may do better in more than one scenario."
      ],
      [
        "Cheap energy with strict limits",
        "factory",
        "A consistent scenario explains how low cost and strict carbon limits can exist in the same world."
      ],
      [
        "New practice · Different class rules",
        "book",
        "Imagine two classes with equal AI use. One checks every reply with a teacher, and one lets students use AI on their own. The rules make the worlds distinct."
      ]
    ],
    "lesson": {
      "chapter": "Chapter 5 · Part 1",
      "featured": [
        0,
        1,
        2
      ],
      "title": "Put a student in the story",
      "setup": "Two campuses use AI tutors. In one, a teacher checks each reply. In the other, students use the tool on their own.",
      "reveal": "The rule changes a normal day for both the teacher and the student. That is what makes the two scenarios distinct.",
      "visual": {
        "icons": [
          "university",
          "branch"
        ],
        "labels": [
          "Campus AI",
          "Two sets of rules"
        ],
        "kind": "flow"
      },
      "recap": "A scenario describes daily life in one possible world. Backcasting works from a goal back to today.",
      "bridge": "Use several worlds to test what the university should do."
    }
  },
  {
    "name": "University Council",
    "short": "Planning",
    "icon": "university",
    "goal": "Map key uncertainties and choose actions that work across worlds.",
    "notes": [
      "Three Horizons: improve the current work, test an expansion, then explore a new business.",
      "In the Futures Cone, probable means likely. Preferable means wanted. Projected means current trends continue.",
      "PESTLE sorts outside forces. Pick two important and independent unknowns to build four worlds.",
      "Write a short card for each world. Then pick an action that helps in every world and a sign to watch."
    ],
    "ref": "5_Scenarios.pdf, IT377 guides and the 24-task game review",
    "questions": [
      {
        "type": "match",
        "title": "Set the three horizons",
        "prompt": "Match each software plan to the right horizon.",
        "visual": {
          "icons": [
            "chip",
            "cloud",
            "bolt"
          ],
          "labels": [
            "Current product",
            "Cloud trial",
            "New service"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Horizon 1 · 1–3 years",
            "Improve the current product and support customers"
          ],
          [
            "Horizon 2 · 2–5 years",
            "Try a cloud version with some customers"
          ],
          [
            "Horizon 3 · 5–12 years",
            "Study a new AI service that could replace the old product"
          ]
        ],
        "answer": null,
        "why": "The firm can work on horizons at the same time. H1 protects the core. H2 tries an expansion. H3 explores new options."
      },
      {
        "type": "match",
        "title": "Read the Futures Cone",
        "prompt": "Match each label with the meaning used in the scenario lecture.",
        "visual": {
          "icons": [
            "compass",
            "branch"
          ],
          "labels": [
            "Now",
            "Wider futures"
          ],
          "kind": "cone"
        },
        "items": [
          [
            "Potential",
            "Everything beyond the present"
          ],
          [
            "Preposterous",
            "Seems impossible with what we know today"
          ],
          [
            "Possible",
            "May need new knowledge or ability"
          ],
          [
            "Plausible",
            "Makes sense given what we know"
          ],
          [
            "Probable",
            "Most likely to happen"
          ],
          [
            "Projected",
            "The way things go if current trends continue"
          ],
          [
            "Preferable",
            "What we want to happen"
          ]
        ],
        "answer": null,
        "why": "The cone gets wider over time. A future can be preferable without being probable. Students can want a free AI tutor, but funding and rules affect how likely it is."
      },
      {
        "type": "drop",
        "title": "Sort the outside forces",
        "prompt": "Place each outside change under its PESTLE heading.",
        "visual": {
          "icons": [
            "university",
            "factory"
          ],
          "labels": [
            "Campus",
            "Outside forces"
          ],
          "kind": "pair"
        },
        "items": [
          [
            "Political",
            "Government priorities for digital services"
          ],
          [
            "Economic",
            "The cost of getting funds"
          ],
          [
            "Social",
            "Students' trust in sharing data"
          ],
          [
            "Technological",
            "How fast AI tools improve"
          ],
          [
            "Legal",
            "A law on how long to keep student records"
          ],
          [
            "Environmental",
            "Energy use and emissions at a data centre"
          ]
        ],
        "answer": null,
        "why": "PESTLE covers outside factors. A team's own strengths or weaknesses are a better fit for SWOT."
      },
      {
        "type": "choice",
        "title": "Set two axes",
        "prompt": "Which two factors make a useful 2×2 for campus AI?",
        "visual": {
          "icons": [
            "university",
            "grid"
          ],
          "labels": [
            "Campus AI",
            "Four spaces"
          ],
          "kind": "flow"
        },
        "items": [
          "Student trust and student trust in AI",
          "Number already enrolled and the size of today's library",
          "Level of AI use and strength of privacy rules"
        ],
        "answer": 2,
        "why": "These factors can both have a large impact, and their futures are uncertain. Pick axes that can vary independently. The number already enrolled is known."
      },
      {
        "type": "choice",
        "title": "Enter the right world",
        "prompt": "In 2036, many students use AI tutors, but the university limits what data they collect. Which world is this?",
        "visual": {
          "icons": [
            "university",
            "shield"
          ],
          "labels": [
            "AI tutoring",
            "Student data"
          ],
          "kind": "flow"
        },
        "items": [
          "High use + strong privacy rules",
          "Low use + strong privacy rules",
          "High use + weak privacy rules"
        ],
        "answer": 0,
        "why": "Many students using the tool means high use. Limits on data collection mean strong privacy rules."
      },
      {
        "type": "choice",
        "title": "Fill a scenario card",
        "prompt": "Which card helps a team decide what to do now?",
        "visual": {
          "icons": [
            "receipt",
            "branch"
          ],
          "labels": [
            "Scenario file",
            "Key decisions"
          ],
          "kind": "flow"
        },
        "items": [
          "A name and a probability only",
          "A named world, how it came about, its effects and what to do or watch",
          "A list of unrelated guesses"
        ],
        "answer": 1,
        "why": "Use the same template across worlds: name and type, daily life, drivers, effects on the team and its project, likelihood, and key actions."
      },
      {
        "type": "match",
        "title": "Prepare for every world",
        "prompt": "Match each council note to what it does.",
        "visual": {
          "icons": [
            "receipt",
            "shield"
          ],
          "labels": [
            "Renewal report",
            "Staff training"
          ],
          "kind": "pair"
        },
        "items": [
          [
            "Signpost",
            "Watch the share of classes that renew their AI subscription"
          ],
          [
            "No-regret move",
            "Train staff to protect student data"
          ],
          [
            "Predetermined element",
            "Keep a known, high-impact factor in all four worlds"
          ]
        ],
        "answer": null,
        "why": "Watch the signpost to see which world is forming. Take the no-regret action now. Carry known high-impact facts across the worlds."
      }
    ],
    "examples": [
      [
        "Three horizons at a software firm",
        "cloud",
        "Improve the on-site product in H1, try a cloud version in H2, and explore a new AI-based business in H3."
      ],
      [
        "External forces around a campus",
        "university",
        "The PESTLE examples include policy, funding cost, student trust, tool progress, data laws and data-centre emissions."
      ],
      [
        "Inside and outside the organisation",
        "grid",
        "The scenario reading shows a series of layers: the organisation, its market, its industry and the wider world. PESTLE looks outside the organisation."
      ],
      [
        "Four university AI worlds",
        "grid",
        "Combine wide or limited use with strong or weak privacy. This gives approved wide use, wide use with more data kept, small approved tests, or tools with uneven rules."
      ],
      [
        "Known and uncertain factors",
        "chart",
        "An ageing population is a lecture example of a high-impact, fairly certain change. Future AI privacy rules can remain uncertain."
      ],
      [
        "Watch for a signpost",
        "receipt",
        "The course uses class renewals and a draft student-data policy as signs to watch."
      ],
      [
        "Train staff in any world",
        "shield",
        "Staff can learn to test AI tools and protect student data. This can help in every scenario."
      ],
      [
        "New practice · Compare two axes",
        "branch",
        "Try student trust and student trust in AI as separate axes. They may overlap too much. Find a second factor that can change on its own."
      ]
    ],
    "lesson": {
      "chapter": "Chapter 5 · Part 2",
      "featured": [
        0,
        3,
        6
      ],
      "title": "Build four campus worlds",
      "setup": "AI use can be high or low. Privacy rules can be strong or weak. Each factor can change on its own.",
      "reveal": "Combine the two factors to get four worlds. Train staff to protect data in all four. Watch for student-data rules to see which world is taking shape.",
      "visual": {
        "icons": [
          "university",
          "grid"
        ],
        "labels": [
          "Campus AI",
          "Four combinations"
        ],
        "kind": "flow"
      },
      "recap": "Use horizons to plan over time. Use a 2×2 grid to test uncertainties, then choose actions that help across worlds.",
      "bridge": "Next, look at how an AI system observes, decides and acts."
    }
  },
  {
    "name": "Agents and Neural Networks",
    "short": "AI Agents",
    "icon": "robot",
    "goal": "Trace an agent's actions and work out a network's output.",
    "notes": [
      "An agent observes, decides and acts. A sensor reads the world. An actuator can change it.",
      "Agent types include simple reflex, model-based, goal-based, utility-based and learning agents.",
      "A neural network passes inputs through weighted connections to an output. Loss measures error. Backpropagation helps update weights.",
      "A perceptron adds weighted inputs and a bias. A threshold gives 0 or 1. One straight boundary cannot separate XOR."
    ],
    "ref": "IT377 Midterm Study Guide and Comprehensive Review, AI sections and the supplied Perceptron slide",
    "questions": [
      {
        "type": "order",
        "title": "Book a study session",
        "prompt": "Put the calendar agent's actions in order.",
        "visual": {
          "icons": [
            "robot",
            "clock"
          ],
          "labels": [
            "Calendar agent",
            "Study session"
          ],
          "kind": "flow"
        },
        "items": [
          "Read the free time slots",
          "Choose a slot that fits",
          "Add the session to the calendar if allowed"
        ],
        "answer": null,
        "why": "An agent observes, decides and then acts. A camera may be a sensor on a robot, while a motor acts on the robot's choice."
      },
      {
        "type": "match",
        "title": "Pick a robot vacuum",
        "prompt": "Match each agent type to the action that fits.",
        "visual": {
          "icons": [
            "robot",
            "grid"
          ],
          "labels": [
            "Robot vacuum",
            "Rooms"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Simple reflex",
            "Turn when a sensor sees a wall"
          ],
          [
            "Model-based",
            "Keep a map of the rooms"
          ],
          [
            "Goal-based",
            "Plan a path to clean all rooms"
          ],
          [
            "Utility-based",
            "Balance battery use and floor area cleaned"
          ],
          [
            "Learning agent",
            "Improve choices after feedback"
          ]
        ],
        "answer": null,
        "why": "Reflex uses a rule. A model keeps state. A goal guides the plan. Utility compares results. Learning improves from experience."
      },
      {
        "type": "choice",
        "title": "Check the training loop",
        "prompt": "A network makes an error. Which step measures the error, and which step finds how weights affect it?",
        "visual": {
          "icons": [
            "chip",
            "chart"
          ],
          "labels": [
            "Neural network",
            "Training"
          ],
          "kind": "flow"
        },
        "items": [
          "Loss measures it. Backpropagation finds how weights affect it.",
          "The output hides it. A sensor fixes it.",
          "The bias measures it. The input fixes all weights."
        ],
        "answer": 0,
        "why": "Loss measures the error. Backpropagation finds the gradient, which helps the training method update the weights. Nonlinear activations help a network learn more complex rules."
      },
      {
        "type": "order",
        "title": "Build an artificial neuron",
        "prompt": "The slide shows a small model inspired by the brain. Put the steps of a perceptron in order.",
        "visual": {
          "icons": [
            "cat",
            "brain",
            "chip"
          ],
          "labels": [
            "See a cat",
            "Brain example",
            "Artificial neuron"
          ],
          "kind": "flow"
        },
        "items": [
          "Give each input a weight",
          "Add the weighted inputs and the bias",
          "Apply the threshold to return 0 or 1"
        ],
        "answer": null,
        "why": "The original perceptron uses binary inputs and gives one binary output. The weights set how much each input matters. The threshold turns the total into a choice."
      },
      {
        "type": "choice",
        "title": "Run a perceptron",
        "prompt": "Inputs are (1, 1), weights are (2, −1), and bias is −0.5. Output is 1 when z ≥ 0. What does it return?",
        "visual": {
          "icons": [
            "chip",
            "grid"
          ],
          "labels": [
            "Weighted inputs",
            "Output gate"
          ],
          "kind": "flow"
        },
        "items": [
          "z = −0.5, output 0",
          "z = 0.5, output 1",
          "z = 1, output 0"
        ],
        "answer": 1,
        "why": "Multiply each input by its weight, add the two results, and add the bias: 2 − 1 − 0.5 = 0.5. That meets the rule for output 1."
      },
      {
        "type": "tf",
        "title": "Draw the XOR boundary",
        "prompt": "Can one straight line separate the two XOR classes?",
        "visual": {
          "icons": [
            "grid",
            "chip"
          ],
          "labels": [
            "Four XOR inputs",
            "One boundary"
          ],
          "kind": "xor"
        },
        "items": [
          "True",
          "False"
        ],
        "answer": 1,
        "why": "The two 1s are in opposite corners. No straight line can split them from both 0s. One perceptron can model AND or OR, while a network with more layers can model XOR."
      }
    ],
    "examples": [
      [
        "Study calendar agent",
        "clock",
        "The agent reads free slots, picks a good slot and adds the study session if it has permission."
      ],
      [
        "Five robot vacuum agents",
        "robot",
        "A vacuum can turn by rule, keep a map, plan for a goal, balance costs and benefits, or learn from what happened."
      ],
      [
        "Sensor and actuator",
        "robot",
        "A camera can sense the world. A motor moves the robot. A model may help choose what it should do."
      ],
      [
        "From brain to perceptron",
        "brain",
        "The slide compares a brain seeing a cat with a training model. Frank Rosenblatt's idea takes inputs, gives them weights and makes a binary choice."
      ],
      [
        "Inputs to a neural network",
        "chip",
        "Data moves from input through weighted links, often across hidden layers, to the output. Training uses error to improve the weights."
      ],
      [
        "Perceptron AND example",
        "grid",
        "With weights (1, 1), bias −1.5 and a rule of z ≥ 0, (1, 1) gives 1 and the other inputs give 0."
      ],
      [
        "Why XOR needs more",
        "grid",
        "XOR has equal outputs at opposite corners. A single line cannot split the groups. More layers can model it."
      ],
      [
        "New practice · Second input",
        "sliders",
        "Use the practice weights (2, −1) and bias −0.5. For input (0, 1), z is −1.5, so the output is 0 under the stated rule."
      ]
    ],
    "lesson": {
      "chapter": "Chapter 6 · Part 1",
      "featured": [
        0,
        3,
        4
      ],
      "title": "A robot makes one decision",
      "setup": "A robot vacuum sees a wall. Its sensor reports the wall, and the robot turns.",
      "reveal": "The sensor observes. A rule helps the robot decide. The motor acts. A perceptron also takes inputs and makes a simple 0-or-1 choice.",
      "visual": {
        "icons": [
          "robot",
          "chip"
        ],
        "labels": [
          "Sensor and motor",
          "Simple choice"
        ],
        "kind": "flow"
      },
      "recap": "Agents observe, decide and act. A perceptron weighs inputs and uses a threshold to give 0 or 1.",
      "bridge": "Next, see how a transformer uses context to choose the next token."
    }
  },
  {
    "name": "Transformer Workshop",
    "short": "Language AI",
    "icon": "chip",
    "goal": "Follow how a language model builds and checks a reply.",
    "notes": [
      "Generative AI creates new content. A large language model learns patterns from text and writes by predicting the next token, then repeating.",
      "Tokenisation splits text. Embeddings turn tokens into lists of numbers. Position tells the model where tokens are.",
      "Self-attention links each token with useful context. Query asks, key helps find a match, and value carries the information.",
      "A fluent reply can invent facts. Grounding checks evidence. RLHF uses human feedback to guide behaviour."
    ],
    "ref": "IT377 study guides, two-sided review and the 24-task game review, plus the Financial Times transformer explainer",
    "questions": [
      {
        "type": "order",
        "title": "Prepare a sentence",
        "prompt": "Put the text steps in order for a transformer.",
        "visual": {
          "icons": [
            "receipt",
            "chip"
          ],
          "labels": [
            "Input sentence",
            "Language model"
          ],
          "kind": "flow"
        },
        "items": [
          "Split the text into tokens",
          "Represent tokens with embeddings and add position information",
          "Use attention to link tokens to their context"
        ],
        "answer": null,
        "why": "A token can be a word or part of one. An embedding is a list of learned numbers. Position and nearby words help the model tell a river bank from a bank loan."
      },
      {
        "type": "choice",
        "title": "Find the second meaning",
        "prompt": "In the Financial Times example, one sentence is about interest rates. Another is about interest in a topic. What helps the model tell them apart?",
        "visual": {
          "icons": [
            "people",
            "chart"
          ],
          "labels": [
            "Interest in a topic",
            "Interest rates"
          ],
          "kind": "pair"
        },
        "items": [
          "The words around each use of interest",
          "The number of times the two sentences are read",
          "The letter i at the start"
        ],
        "answer": 0,
        "why": "Self-attention uses words around a token to help find its meaning. Rates point to money. Hearing about a topic can point to curiosity."
      },
      {
        "type": "match",
        "title": "Route the attention clues",
        "prompt": "Match each part of attention to its role.",
        "visual": {
          "icons": [
            "search",
            "tag",
            "receipt"
          ],
          "labels": [
            "Query",
            "Key",
            "Value"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Query",
            "The information a token is looking for"
          ],
          [
            "Key",
            "Helps score how well a token matches the query"
          ],
          [
            "Value",
            "The information we combine using the attention weights"
          ]
        ],
        "answer": null,
        "why": "Compare a query with the keys. Use the scores to make weights, then combine the values."
      },
      {
        "type": "order",
        "title": "Run attention",
        "prompt": "Put the four attention steps in order.",
        "visual": {
          "icons": [
            "chip",
            "chart"
          ],
          "labels": [
            "Attention scores",
            "Weighted information"
          ],
          "kind": "flow"
        },
        "items": [
          "Compare the query with the keys",
          "Scale the scores",
          "Use softmax to get weights that sum to 1",
          "Add the values after multiplying by their weights"
        ],
        "answer": null,
        "why": "The scores are scaled by the square root of the key size. Softmax makes weights. The weighted values give the result."
      },
      {
        "type": "choice",
        "title": "Combine two values",
        "prompt": "The attention weights are 0.75 and 0.25. The matching values are 8 and 4. What is the result?",
        "visual": {
          "icons": [
            "sliders",
            "chip"
          ],
          "labels": [
            "Weights and values",
            "Combined result"
          ],
          "kind": "flow"
        },
        "items": [
          "6",
          "7",
          "12"
        ],
        "answer": 1,
        "why": "Multiply each value by its weight, then add: 0.75 × 8 + 0.25 × 4 = 7."
      },
      {
        "type": "drop",
        "title": "Choose the attention mode",
        "prompt": "Place each use under the right attention mode.",
        "visual": {
          "icons": [
            "receipt",
            "branch"
          ],
          "labels": [
            "Token positions",
            "Attention links"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Self-attention",
            "Queries, keys and values come from the same sequence"
          ],
          [
            "Cross-attention",
            "Queries come from one sequence. Keys and values come from another"
          ],
          [
            "Causal self-attention",
            "A token can use earlier tokens but cannot look at later ones"
          ]
        ],
        "answer": null,
        "why": "Attention controls which positions can share information. Multi-head attention can learn several kinds of links in parallel. Feed-forward layers process each position."
      },
      {
        "type": "match",
        "title": "Choose the search rule",
        "prompt": "Match each text system with the way it picks tokens.",
        "visual": {
          "icons": [
            "chip",
            "branch"
          ],
          "labels": [
            "Next token scores",
            "Candidate paths"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Greedy search",
            "Take the top choice at each step"
          ],
          [
            "Beam search",
            "Keep several paths and compare how they grow"
          ],
          [
            "Next-token prediction",
            "Estimate chances for the next token, add one, then repeat"
          ]
        ],
        "answer": null,
        "why": "Greedy keeps one path. Beam keeps several candidates. Both use the model's next-token scores. In the FT example, the paths describe the Financial Times in different ways, so the whole phrase matters."
      },
      {
        "type": "tf",
        "title": "Check the fluent reply",
        "prompt": "A model names a study and its authors, but the study does not exist. Can a fluent reply contain a hallucination?",
        "visual": {
          "icons": [
            "receipt",
            "search"
          ],
          "labels": [
            "Study citation",
            "Source check"
          ],
          "kind": "flow"
        },
        "items": [
          "True",
          "False"
        ],
        "answer": 0,
        "why": "A made-up reference is a hallucination. Smooth language does not prove that a source is real."
      },
      {
        "type": "choice",
        "title": "Ground the answer",
        "prompt": "Which action grounds a claim that cites a study?",
        "visual": {
          "icons": [
            "search",
            "receipt"
          ],
          "labels": [
            "Claim",
            "Original study"
          ],
          "kind": "flow"
        },
        "items": [
          "Check the original study, its title and authors, and whether the passage backs the claim.",
          "Ask the model to use more confident wording.",
          "Use human preferences to change the model's usual behaviour."
        ],
        "answer": 0,
        "why": "Grounding checks that the source exists and backs the claim. RLHF uses human feedback to improve the model's behaviour."
      }
    ],
    "examples": [
      [
        "Generative AI in use",
        "chip",
        "The FT reading uses cases such as chat, keyboard suggestions, voice recognition, code, images and music to show how models learn patterns."
      ],
      [
        "Word parts and positions",
        "receipt",
        "A model splits a prompt into tokens. Some tokens are words and some are pieces of words. The model also keeps track of where they are."
      ],
      [
        "Embeddings as features",
        "city",
        "The FT uses features of a house to explain a list of numbers. It then plots word groups such as transport to show which words can be close."
      ],
      [
        "Two meanings of interest",
        "book",
        "Interest in a topic and interest on money have different meanings. The words around each help the model form a different picture."
      ],
      [
        "Dog, bone and the word “it”",
        "book",
        "The FT changes the final word from hungry to delicious. Hungry points to the dog, while delicious points to the bone. Context changes what “it” means."
      ],
      [
        "River bank and bank loan",
        "receipt",
        "Context helps separate the bank of a river from a bank that lends money."
      ],
      [
        "Trophy and suitcase",
        "book",
        "In the study guide, words about size and fit help link “it” to the trophy. Nearby words help resolve the meaning."
      ],
      [
        "Query, key and value",
        "search",
        "A query looks for a kind of information. Keys help match it. Values carry the content that gets combined."
      ],
      [
        "A weighted attention result",
        "chart",
        "The guide gives values 8 and 4 with weights 0.75 and 0.25. Multiply and add to get 7."
      ],
      [
        "Greedy and beam search",
        "branch",
        "Greedy takes the most likely next token at each step. Beam search can compare several possible paths over more than one step."
      ],
      [
        "Complete a sentence about the FT",
        "branch",
        "The reading compares paths that describe the Financial Times: one goes toward podcasts and economics, while another describes a newspaper and its start date. Beam search compares full paths."
      ],
      [
        "Fluent but made-up sources",
        "receipt",
        "The FT gives examples of missing news links, invented research references, wrong authors and errors in biographies."
      ],
      [
        "Grounded checks and human feedback",
        "shield",
        "Grounding links an answer to evidence that can be checked. RLHF uses human feedback to guide the model's behaviour."
      ],
      [
        "New practice · Check a book citation",
        "book",
        "Imagine a model gives a book title and a quote. Look up the book, check the author and see whether the quote supports the claim."
      ]
    ],
    "lesson": {
      "chapter": "Chapter 6 · Part 2",
      "featured": [
        0,
        6,
        8
      ],
      "title": "One word, two meanings",
      "setup": "Think about “river bank” and “bank loan.” The word bank stays the same, but its meaning changes.",
      "reveal": "Self-attention links a token with useful context. River points to land by water, while loan points to money.",
      "visual": {
        "icons": [
          "receipt",
          "book"
        ],
        "labels": [
          "River bank",
          "Bank loan"
        ],
        "kind": "pair"
      },
      "recap": "A transformer uses context to build text one token at a time. Grounding checks whether its claims are backed by evidence.",
      "bridge": "Use Review to try any challenge you missed."
    }
  }
];
export const translations = {
  "ar": [
    {
      "name": "التفكير بالمستقبل",
      "short": "التفكير بالمستقبل",
      "goal": "استخدم أفكار المستقبل حتى تختار أحسن اليوم.",
      "notes": [
        "الاستشراف بقارن عدّة مستقبلات حتى يساعدنا نقرّر شو نعمل اليوم.",
        "عشر سنوات بتعطي وقت للتغيّر. الدراسة ممكن تبيّن علاقة بدون إثبات السبب.",
        "قطعة من المستقبل بتخلّي العالم المتخيّل ملموسًا. فكّر بقائمة مطعم اللحم المزروع أو المطبخ الذكي.",
        "مخروط المستقبلات بيورجي نتائج أكثر كل ما نظرنا أبعد. التفكير النظمي بيربط الأجزاء. صدمة المستقبل هي ارتباك من سرعة التغيّر."
      ],
      "ref": "محاضرة PPU الأولى وأدلّة مراجعة IT377",
      "lesson": {
        "chapter": "الفصل ١",
        "title": "قرار واحد وعدّة مستقبلات",
        "setup": "الجامعة بتخطّط للذكاء الاصطناعي بعد عشر سنوات. بعالم في مدرّسين أذكياء بكثرة، وبعالم ثاني قواعد الخصوصية بتحدّ استخدامها.",
        "reveal": "الاستشراف بقارن العالمين حتى تختار الجامعة قرارًا أفضل اليوم.",
        "recap": "استكشف مستقبلات مختلفة لتختار أحسن اليوم.",
        "bridge": "ابدأ بالبحث عن علامات حقيقية للتغيّر."
      },
      "examples": [
        [
          "رؤية تسلا للاتصال اللاسلكي",
          "phone",
          "فكرة الرسائل اللاسلكية الشخصية سنة ١٩٠٩ بتوضّح كيف دليل صغير ممكن يقود لمستقبل أوسع."
        ],
        [
          "توقّع ميتكالف عن الإنترنت",
          "globe",
          "خبير توقّع انهيار الإنترنت سنة ١٩٩٦. ما صار، فاستكشاف بدائل بقلّل المفاجآت."
        ],
        [
          "ليش عشر سنوات؟",
          "clock",
          "المحاضرة بتقارن نمو فيسبوك وبيتكوين وبناء مسيرة مهنية. عشر سنوات بتعطي مجال للتغيّر."
        ],
        [
          "الاستشراف وأداء الشركات",
          "chart",
          "الشركات المستعدّة سجّلت أرباحًا ونمو قيمة سوقية أعلى. هي علاقة رصدتها الدراسة، والسبب مش محسوم."
        ],
        [
          "لعبة أكل وميكروبات",
          "tag",
          "لعبة متخيّلة تستخدم مستشعرًا بالأمعاء وخيارات الطعام لاستكشاف تنوّع الميكروبات."
        ],
        [
          "مطعم تشيرشل",
          "printer",
          "قائمة مستقبلية فيها لحم مزروع، لتفتح نقاش تربية الحيوانات وإنتاج اللحم."
        ],
        [
          "وكلاء المطبخ الذكي",
          "fridge",
          "مطبخ متخيّل بقارن الأسعار وبيشتري. المزارع والمتاجر والأجهزة بتشارك البيانات."
        ],
        [
          "إيصال ثلّاجة سنة ٢٠٤٠",
          "receipt",
          "إيصال متخيّل بخلّي الصف يناقش مين بيتحكّم بخيارات أكل العيلة."
        ],
        [
          "تطبيق جديد · تخطيط المكتبة",
          "book",
          "تخيّل عدّة طرق لإعارة الكتب بعد عشر سنين. أي قرار اليوم بيفيد بأكثر من عالم؟"
        ]
      ],
      "questions": [
        {
          "title": "افتح خريطة المستقبل",
          "prompt": "جامعة تخطّط للعشر سنوات الجايّة. شو أول خطوة؟",
          "why": "الاستشراف بيستكشف مستقبلات مختلفة حتى نستعد ونقرّر شو بدنا نغيّر اليوم.",
          "items": [
            "اختار مستقبلًا واحدًا بعتقد إنه رح يصير.",
            "استكشف عدّة مستقبلات قبل ما تقرّر.",
            "افترض إن الحياة الجامعية رح تظل زي ما هي."
          ],
          "labels": [
            "اليوم",
            "مستقبلات مختلفة"
          ]
        },
        {
          "title": "افحص الدليل",
          "prompt": "دراسة لقت أرباحًا أعلى عند شركات كانت مستعدّة للتغيير. هل هالشي بثبت إن الاستشراف وحده سبّب زيادة الأرباح؟",
          "why": "الدراسة بتبيّن علاقة، وسبب الربح ممكن يكون أكثر من عامل. حتى توقّع الخبير الواثق ممكن يطلع غلط.",
          "items": [
            "صح",
            "خطأ"
          ],
          "labels": [
            "نتيجة الدراسة",
            "السبب؟"
          ]
        },
        {
          "title": "افتح إيصال سنة ٢٠٤٠",
          "prompt": "فريق صمّم إيصالًا متخيّلًا لثلّاجة بتشتري أكل العيلة سنة ٢٠٤٠. شو هذا؟",
          "why": "الإيصال غرض متخيّل من عالم مستقبلي. بنستخدمه لنناقش كيف ممكن تكون الحياة هناك.",
          "items": [
            "إشارة من اليوم",
            "اتجاه مقاس",
            "قطعة من المستقبل"
          ],
          "labels": [
            "ثلّاجة ذكية",
            "إيصال نموذجي"
          ]
        },
        {
          "title": "اقرأ الأدلّة",
          "prompt": "طابق كل فكرة مع وصفها.",
          "why": "التغيّر السريع ممكن يربكنا. التفكير النظمي بيربط الأجزاء، والمخروط بيبيّن اتّساع نطاق المستقبلات.",
          "items": [
            [
              "صدمة المستقبل",
              "ارتباك لما تتغيّر أشياء كثيرة بسرعة"
            ],
            [
              "التفكير النظمي",
              "دراسة كيف بتأثّر الدراسة والامتحانات والخصوصية ببعض"
            ],
            [
              "مخروط المستقبلات",
              "مجال النتائج بيتوسّع كل ما نظرنا أبعد بالزمن"
            ]
          ],
          "labels": [
            "تغيّر سريع",
            "الحياة الجامعية"
          ]
        }
      ]
    },
    {
      "name": "الإشارات",
      "short": "الإشارات",
      "goal": "لاحظ الأدلّة الحقيقية وميّزها عن الأنماط والاتجاهات.",
      "notes": [
        "نمشي من الإشارات للمحرّكات، وبعدها للتوقّعات والسيناريوهات.",
        "الإشارة دليل حقيقي يمكن فحصه اليوم. النمط بيتكرّر والاتجاه إله مسار عبر الزمن.",
        "اسأل شو تغيّر، وليش، وشو ممكن يصير، وهل بدنا هالمستقبل.",
        "اتبع الدليل للمصدر الأصلي واحفظ أمثلة بتاريخها."
      ],
      "ref": "محاضرة PPU الثانية ومراجعة المهام الـ٢٤",
      "lesson": {
        "chapter": "الفصل ٢",
        "title": "ابدأ بعملية البيع",
        "setup": "في أسبوع أزياء افتراضي، مصمّمة باعت لبسًا لأفاتار. بتقدر تشير لعملية بيع محدّدة.",
        "reveal": "بيع واحد إشارة. مبيعات مشابهة بين المعارض نمط. ارتفاع المبيعات عبر السنين اتجاه.",
        "recap": "الإشارة دليل واحد. النمط بيتكرّر. الاتجاه بيستمرّ عبر الزمن.",
        "bridge": "استخدم الأدلّة حتى تلاقي القوة اللي بتدفع التغيّر."
      },
      "examples": [
        [
          "قاعدة المريخ ١",
          "rocket",
          "موقع حقيقي بخلّي الزوّار يجرّبوا جوانب من الحياة على المريخ. الموقع نفسه هو الإشارة."
        ],
        [
          "أبقار بأطواق 5G",
          "cow",
          "تجربة ربطت أطواق الأبقار بالحلب الآلي. بتفتح نقاشًا عن رعاية الحيوانات والتحكّم بالبيانات."
        ],
        [
          "دراسة تنبيه الدماغ",
          "brain",
          "المحاضرة تعرض دراسة للذاكرة العاملة عند كبار السن، وتناقش العلاج وتكافؤ الوصول."
        ],
        [
          "كشف البوتات بكاليفورنيا",
          "receipt",
          "القانون المذكور بالمحاضرة بيطلب من بعض البوتات تعلن إنها آلية. القانون ممكن يكون إشارة."
        ],
        [
          "مدينة Oceanix العائمة",
          "city",
          "عرض التصميم للناس هو الإشارة. العرض ما بيضمن بناء المدينة."
        ],
        [
          "أسبوع الأزياء الافتراضي",
          "jacket",
          "الأفاتارات بتلبس أزياء رقمية. الوصول ممكن يتوسّع، وبتظهر أسئلة عن الفجوة التقنية والاعتماد على المنصّات."
        ],
        [
          "كبّر الإشارة",
          "chart",
          "بيع واحد إشارة. مبيعات مشابهة نمط. زيادة الإنفاق عبر السنوات اتجاه."
        ],
        [
          "ابحث عن الإشارات وتابعها",
          "search",
          "ابدأ ببحث واسع، واتبع التفصيل للمصدر، واستخدم فلتر التاريخ أو RSS واحفظ الأمثلة."
        ],
        [
          "تطبيق جديد · تجربة بالجامعة",
          "university",
          "تخيّل جامعة بدأت تعير كتبًا رقمية لأول مرة. الإطلاق المحدّد هو الإشارة."
        ]
      ],
      "questions": [
        {
          "title": "رتّب خطوات المساق",
          "prompt": "رتّب الخطوات الأربع من ملاحظة اليوم لوصف عالم ممكن.",
          "why": "الإشارة دليل مبكر. المحرّك بيفسّر التغيّر. التوقّع بيسأل كيف ممكن يكبر، والسيناريو بيوصف الحياة بعالم ممكن.",
          "items": [
            "اجمع الإشارات",
            "حدّد القوى المحرّكة",
            "ابنِ توقّعات",
            "اكتب سيناريوهات"
          ],
          "labels": [
            "ما نلاحظه",
            "عالم ممكن"
          ]
        },
        {
          "title": "افحص معرض الأزياء",
          "prompt": "مصمّمة باعت اليوم جاكيت رقمي لأفاتار. شو نوع هالواقعة؟",
          "why": "عملية البيع حدث واحد حقيقي بنقدر نتحقّق منه. حدث واحد بكفّي ليكون إشارة.",
          "items": [
            "نمط",
            "اتجاه",
            "إشارة",
            "قوة محرّكة"
          ],
          "labels": [
            "جاكيت رقمي",
            "سجلّ البيع"
          ]
        },
        {
          "title": "رتّب أرشيف الأزياء",
          "prompt": "طابق كل دليل من الأزياء الرقمية مع مصطلحه.",
          "why": "النمط بيتكرّر. الاتجاه إله مسار عبر الزمن. والقوة المحرّكة بتفسّر ليش التغيّر عم يصير.",
          "items": [
            [
              "نمط",
              "معارض مختلفة بتبيع ملابس للأفاتارات"
            ],
            [
              "اتجاه",
              "الإنفاق على الملابس الرقمية بزيد سنة بعد سنة"
            ],
            [
              "قوة محرّكة",
              "الناس صاروا يهتمّوا أكثر بهويّتهم الرقمية"
            ]
          ],
          "labels": [
            "أزياء رقمية",
            "المبيعات عبر الزمن"
          ]
        },
        {
          "title": "صنّف الملاحظات الميدانية",
          "prompt": "حطّ كل مثال من المحاضرة بالمجلّد الصحيح.",
          "why": "التجربة والقانون وعرض التصميم أحداث حقيقية. عرض مدينة مقترحة ممكن يكون إشارة حتى قبل بنائها.",
          "items": [
            [
              "تجربة تقنية",
              "مزرعة بتجرّب أطواق 5G للأبقار مع الحلب الآلي"
            ],
            [
              "قانون",
              "كاليفورنيا بتطلب من بعض البوتات تكشف إنها آلية"
            ],
            [
              "تصوّر تصميمي",
              "عرض تصميم مدينة Oceanix العائمة"
            ]
          ],
          "labels": [
            "تجربة المزرعة",
            "قانون البوتات",
            "مدينة عائمة"
          ]
        },
        {
          "title": "اسأل أسئلة أوضح",
          "prompt": "رتّب أسئلة تحليل الإشارة زي ما أخذناها بالمحاضرة.",
          "why": "وصف التحوّل أولًا، وبعدها السبب والنتيجة المحتملة، وبعدين ناقش الفوائد والمخاطر.",
          "items": [
            "شو التغيّر اللي بتبيّنه؟",
            "شو القوة اللي بتدفع التغيّر؟",
            "شو ممكن يصير بعد عشر سنين إذا كبرت الإشارة؟",
            "هل بدنا هالمستقبل؟"
          ],
          "labels": [
            "دليل اليوم",
            "خيار للمستقبل"
          ]
        },
        {
          "title": "تتبّع الخبر",
          "prompt": "مقال بحكي عن معرض أزياء افتراضي حقيقي. شو لازم تحفظ كإشارة؟",
          "why": "المقال بيساعدك تلاقي الحدث، والحدث نفسه هو الدليل. المحاضرة استخدمت كمان موقع Mars Base ودراسة عن الذاكرة العاملة.",
          "items": [
            "الحدث اللي وصفه المقال",
            "الموضوع العام للمقال",
            "تخمين عن أزياء سنة ٢٠٤٠"
          ],
          "labels": [
            "مقال",
            "فحص المصدر"
          ]
        }
      ]
    },
    {
      "name": "القوى المحرّكة للتغيير",
      "short": "القوى المحرّكة",
      "goal": "اربط عدّة أدلّة وسمّي القوة اللي عم تغيّرها.",
      "notes": [
        "المحرّك قوة شغّالة بالفعل. عبّر عنها بجملة «من … إلى …».",
        "المحرّك العالمي أثره واسع. المحلي أو الخاص بمجال بيأثّر بفئة أو مكان محدّد.",
        "إنترنت الأشياء بيربط الأغراض لتشارك البيانات. وتقنية اللمس بتنقل الإشارة عبر الإحساس.",
        "الملابس الذكية ممكن تستقبل بيانات أو تعمل إجراء أو تغيّر إحساس وسلوك الشخص."
      ],
      "ref": "محاضرة PPU الثالثة ومراجعة المهام الـ٢٤",
      "lesson": {
        "chapter": "الفصل ٣",
        "title": "قطعتان وتحوّل واحد",
        "setup": "حذاء بيهتزّ حتى يدلّك وين تلفّ. وقطعة رياضية بتذكّرك تخفّف سرعة التنفّس.",
        "reveal": "الإشارتان بيوضّحوا التحوّل من ملابس بنلبسها لملابس بتوجّه سلوكنا.",
        "recap": "المحرّك بيفسّر ليش عدّة إشارات بتتحرّك بنفس الاتجاه.",
        "bridge": "لما تعرف القوة، اسأل شو ممكن يصير إذا ظلّت تكبر."
      },
      "examples": [
        [
          "محرّكات عالمية",
          "globe",
          "من الأمثلة تغيّر المناخ، انخفاض الخصوبة، الدفع الرقمي، والانتقال من الكلمات للصور."
        ],
        [
          "محرّكات حسب السياق",
          "people",
          "الهجرة أو تبنّي التقنية أو الصحة النفسية للاجئين ممكن تأثّر أكثر بمجتمع محدّد."
        ],
        [
          "من الناس للخوارزميات",
          "chip",
          "فرز طلبات التوظيف والقروض وتوصيات المشاهدة وتوقّع الشرطة أمثلة تفتح أسئلة الثقة والمسؤولية."
        ],
        [
          "حذاء Lechal للملاحة",
          "shoe",
          "الهاتف ببعت الاتجاه. اهتزاز الحذاء اليمين أو الشمال بدلّ الشخص وين يلفّ."
        ],
        [
          "قميص مشجّع كرة القدم",
          "ball",
          "بيانات المباراة بتوصل من الهاتف للقميص، والاهتزاز بخلّي المشجّع يحسّ بحدث مثل الهدف."
        ],
        [
          "قطعة Vitali الرياضية",
          "jacket",
          "بتتابع مؤشّرات التوتّر وممكن تهتزّ، والتطبيق بيوجّه تمرين التنفّس."
        ],
        [
          "إنترنت الملابس",
          "jacket",
          "فكرة بحثية تتبّع مرات ارتداء الملابس. قطعة منسيّة ممكن تبعت رسالة أو تقترح التبرّع."
        ],
        [
          "فستان Chromat",
          "jacket",
          "التصميم بيستجيب لمؤشّرات التوتّر وبيغيّر شكله حتى تبين حالة الجسم."
        ],
        [
          "أشياء وهواتف متصلة",
          "phone",
          "الأشياء بتشارك بيانات عبر شبكة. من الأمثلة قفل الهاتف الضايع أو مسح بياناته عن بُعد."
        ],
        [
          "تطبيق جديد · أدوات دراسة متصلة",
          "tag",
          "تخيّل شنط وأدوات مختبر بتخبرك بموقعها. صف التحوّل من أغراض صامتة لأغراض بتشارك بيانات."
        ]
      ],
      "questions": [
        {
          "title": "حدّد نطاق التغيّر",
          "prompt": "طابق المثال مع الوصف الأنسب.",
          "why": "تأثير المحرّكات ممكن يكون عالمي أو محلي. آخر مجموعة إشارات بتدلّ على دور أكبر للخوارزميات بالقرار.",
          "items": [
            [
              "قوة محرّكة عالمية",
              "التحوّل من النقد للدفع الرقمي"
            ],
            [
              "قوة محرّكة خاصة بسياق",
              "تغيّر حركة الهجرة بمنطقة معيّنة"
            ],
            [
              "قرارات خوارزمية",
              "فرز الوظائف، وتقييم القروض، واقتراح شو نشاهد"
            ]
          ],
          "labels": [
            "تغيّر واسع",
            "تغيّر محلي"
          ]
        },
        {
          "title": "حسّ بالمباراة",
          "prompt": "قميص متصل بيهتزّ لما الفريق يسجّل. هل الاهتزاز مثال على تقنية اللمس (Haptics)؟",
          "why": "الهاتف بيوصل بيانات المباراة للقميص، والاهتزاز بينقل المعلومة للمشجّع باللمس.",
          "items": [
            "صح",
            "خطأ"
          ],
          "labels": [
            "هدف المباراة",
            "بيانات المباراة",
            "اهتزاز القميص"
          ]
        },
        {
          "title": "اربط الملابس الذكية",
          "prompt": "حذاء بدلّك وين تلفّ، وقطعة رياضية بتساعدك تغيّر التنفّس. شو التحوّل المشترك؟",
          "why": "القطعتين بعطوا تنبيه ممكن يغيّر سلوك الشخص. خزانة الملابس المتصلة والفستان اللي بستجيب للتوتّر أمثلة ثانية.",
          "items": [
            "من ملابس بنلبسها لملابس بتوجّه سلوكنا",
            "من ملابس ذكية لملابس عاديّة",
            "من محلات رقمية لمنصّات عرض فعلية"
          ],
          "labels": [
            "إشارة انعطاف",
            "تنبيه تنفّس"
          ]
        },
        {
          "title": "اعثر على القوة المحرّكة",
          "prompt": "رتّب خطوات استخراج محرّك من عدّة إشارات.",
          "why": "ابدأ بعدّة أمثلة حقيقية. المحرّك بيوضّح شو المشترك وشو اتجاه التغيّر.",
          "items": [
            "اجمع إشارات حقيقية",
            "شوف شو بيتكرّر بينها",
            "اكتب التحوّل من حالة لحالة"
          ],
          "labels": [
            "ملاحظات ميدانية",
            "اتجاه التغيّر"
          ]
        }
      ]
    },
    {
      "name": "التوقّع وطعام المستقبل",
      "short": "التوقّع",
      "goal": "اختار طريقة توقّع وبعدين اختبر وجبة مستقبلية.",
      "notes": [
        "التوقّع بيوصف نتيجة ممكنة تحت افتراضات واضحة. الانقطاع البنيوي ممكن يضعف قيمة البيانات القديمة.",
        "أربع طرق بتستخدم بيانات الماضي أو رأي الخبراء أو نماذج الأنظمة أو عدّة عوالم ممكنة.",
        "التنبّؤ بالدمج بيربط إشارات بتأثّر ببعض. التوقّع الواضح يعطي تاريخًا ونتيجةً وعائقًا.",
        "ممكن يعني في طريق عملي. معقول يعني الأدلة بتدعمه. مثير للتفكير يعني بخلّيك تراجع افتراضًا."
      ],
      "ref": "محاضرة PPU الرابعة ومراجعة المهام الـ٢٤",
      "lesson": {
        "chapter": "الفصل ٤",
        "title": "صمّم وجبة ممكنة",
        "setup": "الملصق بيبيّن أثر الكربون. الطابعة بتشكّل المكوّنات. البيئة الافتراضية ممكن تغيّر كيف بتحسّ بطعمها.",
        "reveal": "مع بعض، الأدوات ممكن تسمح بوجبة أقل كربونًا. افحص وجودها وتكلفتها والسؤال اللي بتخلّيك تطرحه.",
        "recap": "اختار الطريقة المناسبة للدليل وافحص افتراضاتها قبل ما تثق بالتوقّع.",
        "bridge": "حوّل التوقّع لعالم فيه ناس عايشة وبتتّخذ قرارات."
      },
      "examples": [
        [
          "كورونا والسفر الجوي",
          "plane",
          "العلاقة القديمة بين الاقتصاد والسفر الجوي انكسرت، والسفر هبط أكثر من توقّع الاتجاه السابق."
        ],
        [
          "توقّعات الروبوتات المبكرة",
          "robot",
          "خبراء توقّعوا روبوتات منزلية أكثر. التكلفة وصعوبة البيت وبطء التطوير أثّروا بالمدة."
        ],
        [
          "مذنّب هالي ونماذج المناخ",
          "chart",
          "المحاضرة بتقارن التوقّع الدقيق لحركة المذنّب مع تعقيد نماذج المناخ والاقتصاد."
        ],
        [
          "أزمة الإسكان",
          "city",
          "نماذج البنوك افترضت استقلال هبوط الأسعار بين المناطق. الهبوط حصل سوا وفشل الافتراض."
        ],
        [
          "حلقة خدمة الباصات",
          "bus",
          "ركّاب أكثر يعني دخلًا أكبر، فباصات أكثر، فركّاب جدد."
        ],
        [
          "طباعة الطعام",
          "printer",
          "وصفة رقمية بتخبر الطابعة كيف تشكّل الطعام من مكوّنات صالحة للأكل."
        ],
        [
          "جبنة زرقاء بالواقع الافتراضي",
          "goggles",
          "الناس تذوّقوا نفس الجبنة بغرف افتراضية مختلفة. طعمها بدا أقوى بالحظيرة."
        ],
        [
          "تجربة البقرة بالواقع الافتراضي",
          "cow",
          "التجربة سألت إذا رؤية حياة بقرة ممكن تغيّر خيارات الأكل. أثرها على أكل اللحوم غير محسوم."
        ],
        [
          "ملصقات الكربون",
          "tag",
          "الملصق يوضّح الأثر الكربوني وبساعد بمقارنة الخيارات."
        ],
        [
          "وجبة المستقبل",
          "receipt",
          "المحاضرة بتتخيّل بالأربعينات وجبة مطبوعة مع طعم افتراضي وبيانات كربون. التكلفة والعادات ممكن تبطّئ التبنّي."
        ],
        [
          "تطبيق جديد · انتشار بطيء",
          "printer",
          "إذا فقط بعض المطاعم بتقدر تشتري طابعات، شو الدليل اللي بدعم انتشار أوسع بالتاريخ المقترح؟"
        ]
      ],
      "questions": [
        {
          "title": "أصلح توقّع السفر",
          "prompt": "قبل كورونا السفر الجوي والاقتصاد كانوا يكبروا مع بعض. بعدها السفر هبط أكثر بكثير من المتوقع. شو صار؟",
          "why": "العلاقة القديمة انكسرت. مدّ الخطّ القديم بعد الانقطاع ممكن يعطي توقّع غلط.",
          "items": [
            "حلقة تغذية راجعة",
            "انقطاع بنيوي",
            "جولة دلفي"
          ],
          "labels": [
            "السفر الجوي",
            "الماضي والصدمة"
          ]
        },
        {
          "title": "اعمل جولة دلفي",
          "prompt": "الخبراء بجاوبوا بدون كشف أسمائهم. رتّب باقي الخطوات.",
          "why": "دلفي فيها جولات مجهولة وتغذية راجعة منظَّمة. الخبراء ممكن يضلّ عندهم تحيّز مشترك.",
          "items": [
            "اجمع إجابات الخبراء بشكل خاص",
            "ابعث ملخّص إحصائي للخبراء",
            "خلّيهم يراجعوا تقديراتهم بالجولة الجايّة"
          ],
          "labels": [
            "مجموعة خبراء",
            "ملخّص المجموعة",
            "جولة جديدة"
          ]
        },
        {
          "title": "دقّق افتراضات النموذج",
          "prompt": "نموذج بنك بيفترض إن أسعار البيوت بمناطق مختلفة بتنزل بشكل مستقل. لكنها نزلت مع بعض. ليش ممكن يضلّلنا النموذج؟",
          "why": "الحساب الصح ما بصلّح افتراض غلط. أزمة الإسكان مثال المحاضرة.",
          "items": [
            "النموذج بيشتغل منيح حتى لو افتراضاته ما زبطت.",
            "النموذج اعتمد على افتراض طلع غلط.",
            "المشكلة إن النموذج استخدم مقابلات قليلة."
          ],
          "labels": [
            "أسعار البيوت",
            "نموذج المخاطر"
          ]
        },
        {
          "title": "اختار أداة لفريق النقل",
          "prompt": "طابق كل مهمّة نقل مع طريقتها أو فكرتها.",
          "why": "مدّ الاتجاه بيستخدم الماضي. النموذج بيربط المتغيّرات. الحلقة بترجع للبداية والسيناريوهات بتختبر القرار بعوالم مختلفة.",
          "items": [
            [
              "مدّ الاتجاه",
              "مدّ اتجاه أعداد الركّاب للسنة الجايّة"
            ],
            [
              "نمذجة النظام",
              "مثّل العلاقات بين الركّاب والدخل والباصات"
            ],
            [
              "حلقة تغذية راجعة",
              "ركّاب أكثر بموّلوا باصات أكثر، والباصات بتجذب ركّاب أكثر"
            ],
            [
              "تخطيط السيناريوهات",
              "اختبر خطة الباصات نفسها مع أسعار طاقة مختلفة"
            ]
          ],
          "labels": [
            "خدمة الباصات",
            "مكتب التخطيط"
          ]
        },
        {
          "title": "ابنِ مطبخ المستقبل",
          "prompt": "رتّب الخطوات الثلاث للتنبّؤ بدمج الإشارات.",
          "why": "ملصق الكربون بيساعد باختيار المكوّنات، والطابعة بتشكّل الأكل، والواقع الافتراضي ممكن يغيّر طعمه. أثر التجربة على أكل اللحوم ظل سؤالًا مفتوحًا بالمحاضرة.",
          "items": [
            "اختار إشارات بنفس المجال",
            "اسأل كيف بتدعم أو بتحدّ بعضها",
            "اوصف نتيجة محتملة وحدّد وقتها"
          ],
          "labels": [
            "ملصق الكربون",
            "طابعة طعام",
            "طعم افتراضي"
          ]
        },
        {
          "title": "اختبر توقّع الأكل",
          "prompt": "حطّ كل سؤال تحت المعيار المناسب.",
          "why": "وجود طابعة بيدعم الإمكان. التكلفة والوقت بيأثروا بمعقولية الانتشار. سؤال الطعم بيخلّينا نراجع فكرة حرّية الاختيار.",
          "items": [
            [
              "ممكن",
              "هل في طريقة حقيقية نطبع فيها الوجبة؟"
            ],
            [
              "معقول بالأدلّة",
              "هل معظم المطاعم بتقدر تدفع ثمن طابعة خلال سنتين؟"
            ],
            [
              "مثير للتفكير",
              "إذا المنصّة بتشكّل الطعم، مين بيختار شو ناكل؟"
            ]
          ],
          "labels": [
            "طابعة طعام",
            "طعم افتراضي"
          ]
        },
        {
          "title": "أرسل توقّع المطعم",
          "prompt": "أي توقّع فيه تاريخ وتغيّر واضح وعائق من المادة؟",
          "why": "التاريخ بيعطي إطار زمني. ملصقات الكربون والوجبات المطبوعة بتوضّح التغيّر، وارتفاع التكلفة هو العائق.",
          "items": [
            "قرّيبًا كل المطاعم رح تجيب طابعات أكل.",
            "بحلول ٢٠٤٠ ممكن بعض المطاعم تستخدم ملصقات الكربون للوجبات المطبوعة. التكلفة ممكن تبطّئ التبنّي.",
            "الأكل المطبوع هو المستقبل الوحيد."
          ],
          "labels": [
            "الوقت",
            "وجبة مطبوعة",
            "ملصق الكربون"
          ]
        }
      ]
    },
    {
      "name": "مختبر السيناريوهات",
      "short": "السيناريوهات",
      "goal": "ابنِ عوالم مختلفة وشوف القرارات اللي ممكن تنجح فيها.",
      "notes": [
        "السيناريو بيوصف حياة الناس بعالم ممكن وكيف وصلوا إله.",
        "خليه معقولًا ومتّسقًا ومختلفًا ومفيدًا للقرار ويتحدّى افتراضًا.",
        "الاتجاهي بيتبع خط أساس. البديل بيستكشف المجهول. المعياري بيرجع من هدف. المفاجأة بتختبر صدمة.",
        "جرّب نفس القرار بعدّة عوالم وشوف وين بيشتغل."
      ],
      "ref": "ملف 5_Scenarios.pdf وأدلّة مراجعة IT377",
      "lesson": {
        "chapter": "الفصل ٥ · الجزء ١",
        "title": "حطّ طالبًا جوّا القصّة",
        "setup": "جامعتان تستخدمان مدرّسين أذكياء. بالأولى المدرّس بفحص كل جواب، وبالثانية الطلاب بستخدموا الأداة بشكل مستقل.",
        "reveal": "القاعدة بتغيّر اليوم العادي للمدرّس والطالب. هذا الفرق الحقيقي بين السيناريوهين.",
        "recap": "السيناريو حياة يومية بعالم ممكن، والتخطيط العكسي بيرجع من الهدف لليوم.",
        "bridge": "استخدم عدّة عوالم حتى تختبر شو لازم تعمل الجامعة."
      },
      "examples": [
        [
          "شل وأسعار النفط",
          "bolt",
          "تحضير شل قبل صدمة النفط سنة ١٩٧٣ بيوضّح كيف اختبار الصدمة بيساعد الفريق يستعد."
        ],
        [
          "التحيّز بخطط المستقبل",
          "people",
          "ممكن نتمسّك بالحاضر، أو نبحث بس عن أدلّة بتدعم رأينا، أو نتبع المجموعة. مقارنة العوالم بتساعد."
        ],
        [
          "انتقال السحابة كخط أساس",
          "cloud",
          "إذا استمرار انتقال الشركات للسحابة هو الاتجاه، استخدمه كأساس لمقارنة عوالم مختلفة."
        ],
        [
          "صفر انبعاثات سنة ٢٠٤٠",
          "city",
          "ابدأ بهدف المدينة وارجع عبر ٢٠٣٥ و٢٠٣٠ لخطوة اليوم."
        ],
        [
          "تعطّل مزوّد أساسي",
          "bolt",
          "صدمة نادرة عالية الأثر هي سيناريو مفاجئ يساعد باختبار استمرار العمل."
        ],
        [
          "من رقم لقصّة",
          "university",
          "التوقّع ممكن يعطي نسبة استعمال المدرّس الذكي. السيناريو بيوصف يوم الطالب والقواعد اللي بتشكّله."
        ],
        [
          "خدمة سحابية مرنة",
          "cloud",
          "خطة بتسمح بتبديل المزوّد ممكن تشتغل بأكثر من مستقبل."
        ],
        [
          "طاقة رخيصة مع قيود صارمة",
          "factory",
          "السيناريو المتّسق بيفسّر كيف السعر المنخفض وقواعد الكربون الصارمة ممكن يتواجدوا سوا."
        ],
        [
          "تطبيق جديد · قواعد صف مختلفة",
          "book",
          "تخيّل صفّين استخدام الذكاء الاصطناعي عندهم متساوي. بمكان المدرّس بمراجع كل ردّ وبالثاني الطالب مستقل. القواعد بتميّز العالمين."
        ]
      ],
      "questions": [
        {
          "title": "خلّي العالمين مختلفين",
          "prompt": "استخدام الذكاء الاصطناعي بسيناريو ٤٥٪ وبالثاني ٤٨٪. شو التغيير اللي بخليهم مختلفين فعلًا؟",
          "why": "القاعدة المختلفة بتغيّر يوم الناس. فرق رقم صغير ممكن يخلّي طريقة الحياة نفسها.",
          "items": [
            "قرّب الرقمين.",
            "غيّر أسماء العالمين فقط.",
            "في واحد المدرّس بيفحص كل جواب. في الثاني الطلاب بستخدموا الأداة لحالهم."
          ],
          "labels": [
            "ذكاء اصطناعي بالجامعة",
            "عالمان"
          ]
        },
        {
          "title": "اختار ملف السيناريو",
          "prompt": "طابق كل حالة مع نوع السيناريو.",
          "why": "الاتجاهي خط أساس، والبديل بيستكشف المجهول، والمعياري بيبدأ من هدف، والمفاجأة بتختبر الصمود.",
          "items": [
            [
              "اتجاهي",
              "استخدام السحابة بيزيد على نفس المسار"
            ],
            [
              "بديل",
              "نفحص تبنّيًا مرتفعًا أو منخفضًا وتنظيمًا صارمًا أو مرنًا"
            ],
            [
              "معياري",
              "نبدأ بهدف مدينة بلا انبعاثات"
            ],
            [
              "مفاجأة كبيرة",
              "خدمة أساسية بتتوقّف بدون إنذار"
            ]
          ],
          "labels": [
            "الانتقال للسحابة",
            "هدف المدينة",
            "صدمة مفاجئة"
          ]
        },
        {
          "title": "ارجع من ٢٠٤٠",
          "prompt": "استخدم التخطيط العكسي. رتّب السنوات حسب ترتيب التفكير فيها.",
          "why": "التخطيط العكسي (Backcasting) بيرجع من النتيجة المرغوبة لخطوات اليوم. السيناريو المعياري بيوصف الهدف والطريق إله.",
          "items": [
            "حدّد هدف ٢٠٤٠",
            "اسأل شو لازم يتحقّق سنة ٢٠٣٥",
            "اسأل شو لازم يتحقّق سنة ٢٠٣٠",
            "قرّر شو لازم تبدأ اليوم"
          ],
          "labels": [
            "هدف صفر انبعاثات",
            "تسلسل التخطيط"
          ]
        },
        {
          "title": "اختبر الخطّة",
          "prompt": "خطة بتشتغل بمستقبل واحد بس. هل آمن نفترض إنها رح تشتغل بالباقي؟",
          "why": "السيناريوهات بتبيّن وين ممكن تفشل الخطة. اختبرها بعدّة عوالم حتى تستعد للصدمات وتعمل حلول مرنة.",
          "items": [
            "صح",
            "خطأ"
          ],
          "labels": [
            "عوالم عدّة",
            "خطّة واحدة"
          ]
        }
      ]
    },
    {
      "name": "مجلس الجامعة",
      "short": "التخطيط",
      "goal": "حدّد عوامل غير محسومة واختار إجراءات تنفع بمختلف العوالم.",
      "notes": [
        "الآفاق الثلاثة: حسّن الموجود، جرّب توسّعًا، وبعدين استكشف عملًا جديدًا.",
        "بمخروط المستقبلات، المرجّح هو الأقرب، والمرغوب هو اللي بدنا إياه، والممتدّ بيتبع الاتجاه الحالي.",
        "PESTLE بصنّف العوامل الخارجية. اختار عاملين مهمّين ومستقلّين لتكوين أربعة عوالم.",
        "اكتب بطاقة لكل عالم. اختار إجراءً مفيدًا بكل عالم ومؤشّرًا تراقبه."
      ],
      "ref": "ملف 5_Scenarios.pdf وأدلّة IT377 ومراجعة المهام الـ٢٤",
      "lesson": {
        "chapter": "الفصل ٥ · الجزء ٢",
        "title": "ابنِ أربعة عوالم للجامعة",
        "setup": "تبنّي الذكاء الاصطناعي ممكن يكون مرتفع أو منخفض، وقواعد الخصوصية ممكن تكون صارمة أو مرنة. العاملان مستقلّان.",
        "reveal": "ادمج العاملين لأربعة عوالم. درّب الموظفين على حماية البيانات بكل الحالات. راقب قواعد الطلاب لتعرف أي عالم عم يتشكّل.",
        "recap": "خطّط بالآفاق عبر الزمن. اختبر المجهول بشبكة ٢ × ٢ واختار إجراءات تنفع بعدّة عوالم.",
        "bridge": "هلق شوف كيف نظام الذكاء الاصطناعي بيلاحظ وبيقرّر وبيتصرف."
      },
      "examples": [
        [
          "آفاق شركة برمجيات",
          "cloud",
          "حسّن المنتج الحالي بالأفق الأول، وجرّب خدمة سحابية بالثاني، واستكشف عملًا قائمًا على الذكاء الاصطناعي بالثالث."
        ],
        [
          "عوامل خارجية حول الجامعة",
          "university",
          "من أمثلة PESTLE سياسة الحكومة، التمويل، ثقة الطلاب، الأدوات، قوانين البيانات، والانبعاثات."
        ],
        [
          "داخل المؤسسة وخارجها",
          "grid",
          "المؤسسة بقلب طبقات من السوق والصناعة والعالم الأوسع. PESTLE بيفحص الخارج."
        ],
        [
          "أربعة عوالم للذكاء الاصطناعي",
          "grid",
          "ادمج التبنّي الواسع أو المحدود مع الخصوصية الصارمة أو المرنة، لتحصل على أربع حالات."
        ],
        [
          "عوامل معروفة وأخرى غير محسومة",
          "chart",
          "شيخوخة السكان مثال لتغيّر كبير ومتوقّع. قواعد الخصوصية المستقبلية ممكن تظل غير محسومة."
        ],
        [
          "راقب مؤشّرًا",
          "receipt",
          "تجديد اشتراك الصفوف أو نشر مسوّدة سياسة بيانات أمثلة على إشارات نراقبها."
        ],
        [
          "درّب الموظفين بكل عالم",
          "shield",
          "تدريب الموظفين على تقييم الأدوات وحماية البيانات مفيد في كل سيناريو."
        ],
        [
          "تطبيق جديد · قارن محورين",
          "branch",
          "ثقة الطلاب وثقتهم بالذكاء الاصطناعي ممكن يتداخلوا. جرّب محورًا ثانيًا بيتغيّر بشكل مستقل."
        ]
      ],
      "questions": [
        {
          "title": "رتّب الآفاق الثلاثة",
          "prompt": "طابق كل خطّة بالشركة مع الأفق المناسب.",
          "why": "ممكن الشركة تشتغل على الآفاق سوا. الأول بحمي الأساس، الثاني بجرّب التوسّع، والثالث بستكشف خيارات جديدة.",
          "items": [
            [
              "الأفق ١ · ١–٣ سنوات",
              "حسّن المنتج الحالي وادعم عملاءه"
            ],
            [
              "الأفق ٢ · ٢–٥ سنوات",
              "جرّب نسخة سحابية مع بعض العملاء"
            ],
            [
              "الأفق ٣ · ٥–١٢ سنة",
              "ادرس خدمة ذكاء اصطناعي جديدة ممكن تحلّ محل القديمة"
            ]
          ],
          "labels": [
            "المنتج الحالي",
            "تجربة سحابية",
            "خدمة جديدة"
          ]
        },
        {
          "title": "اقرأ مخروط المستقبلات",
          "prompt": "طابق كل مصطلح مع معناه بمحاضرة السيناريوهات.",
          "why": "المخروط بيتوسّع مع الزمن. الطلاب ممكن يفضّلوا مدرسًا مجانيًا، لكن التمويل والقواعد بيأثروا على احتمال حدوثه.",
          "items": [
            [
              "المحتمل عمومًا (Potential)",
              "كل ما بعد الحاضر"
            ],
            [
              "غير المتصوَّر",
              "بيبدو مستحيلًا حسب معرفة اليوم"
            ],
            [
              "ممكن",
              "ممكن يحتاج معرفة أو قدرة جديدة"
            ],
            [
              "معقول",
              "إله أساس حسب اللي منعرفه اليوم"
            ],
            [
              "مرجّح",
              "الأقرب إنه يصير"
            ],
            [
              "امتداد الاتجاه",
              "استمرار الأمور على نفس الاتجاهات"
            ],
            [
              "مرغوب",
              "المستقبل اللي بدنا يصير"
            ]
          ],
          "labels": [
            "الآن",
            "مجال أوسع للمستقبل"
          ]
        },
        {
          "title": "صنّف العوامل الخارجية",
          "prompt": "حطّ كل تغيّر تحت فئة PESTLE المناسبة.",
          "why": "PESTLE للعوامل الخارجية. نقاط القوّة والضعف داخل الفريق بنحلّلها بأداة مثل SWOT.",
          "items": [
            [
              "سياسي",
              "أولويات الحكومة للخدمات الرقمية"
            ],
            [
              "اقتصادي",
              "تكلفة الحصول على التمويل"
            ],
            [
              "اجتماعي",
              "ثقة الطلاب بمشاركة بياناتهم"
            ],
            [
              "تقني",
              "سرعة تحسّن أدوات الذكاء الاصطناعي"
            ],
            [
              "قانوني",
              "قانون بيحدّد مدّة حفظ سجلات الطلاب"
            ],
            [
              "بيئي",
              "الطاقة والانبعاثات بمركز بيانات"
            ]
          ],
          "labels": [
            "الجامعة",
            "عوامل خارجية"
          ]
        },
        {
          "title": "اختار محورين",
          "prompt": "أي عاملين مناسبين لمصفوفة ٢ × ٢ عن الذكاء الاصطناعي بالجامعة؟",
          "why": "المحوران مؤثّران ونتيجتهما غير محسومة، وممكن يتغيّروا باستقلال نسبي. عدد المسجّلين فعليًا معروف.",
          "items": [
            "ثقة الطلاب وثقتهم بالذكاء الاصطناعي",
            "عدد المسجّلين حاليًا وحجم المكتبة اليوم",
            "مستوى التبنّي وقوّة قواعد الخصوصية"
          ],
          "labels": [
            "ذكاء اصطناعي بالجامعة",
            "أربع خانات"
          ]
        },
        {
          "title": "ادخل العالم المناسب",
          "prompt": "سنة ٢٠٣٦ كثير طلاب بستخدموا مدرّسين أذكياء والجامعة بتحدّد شو البيانات اللي بجمعوها. أي عالم هذا؟",
          "why": "كثرة الاستخدام تعني تبنّيًا مرتفعًا، وتحديد البيانات يعني قواعد خصوصية صارمة.",
          "items": [
            "تبنٍّ مرتفع وقواعد خصوصية صارمة",
            "تبنٍّ منخفض وقواعد خصوصية صارمة",
            "تبنٍّ مرتفع وقواعد خصوصية مرنة"
          ],
          "labels": [
            "مدرّس ذكاء اصطناعي",
            "بيانات الطلاب"
          ]
        },
        {
          "title": "عبّي بطاقة السيناريو",
          "prompt": "أي بطاقة بتساعد الفريق يقرّر شو يعمل اليوم؟",
          "why": "استخدم قالبًا واحدًا: الاسم والنوع والحياة اليومية والمحرّكات والآثار والاحتمال والخطوات.",
          "items": [
            "اسم واحتمال بس",
            "اسم العالم وطريق الوصول إله وآثاره وخطوات نعملها أو نراقبها",
            "قائمة تخمينات ما إلها علاقة"
          ],
          "labels": [
            "ملف السيناريو",
            "قرارات أساسية"
          ]
        },
        {
          "title": "استعد لكل العوالم",
          "prompt": "طابق كل ملاحظة من المجلس مع دورها.",
          "why": "راقب المؤشّر لتعرف أي عالم عم يتشكّل. نفّذ الإجراء المفيد اليوم وخذ الحقائق المهمّة بكل السيناريوهات.",
          "items": [
            [
              "مؤشّر مراقبة",
              "راقب نسبة الصفوف اللي جدّدت اشتراك الذكاء الاصطناعي"
            ],
            [
              "إجراء مفيد بكل الحالات",
              "درّب الموظفين على حماية بيانات الطلاب"
            ],
            [
              "عنصر معروف مسبقًا",
              "حافظ على العامل المعروف عالي الأثر بكل العوالم"
            ]
          ],
          "labels": [
            "تقرير التجديد",
            "تدريب الموظفين"
          ]
        }
      ]
    },
    {
      "name": "الوكلاء والشبكات العصبية",
      "short": "وكلاء الذكاء الاصطناعي",
      "goal": "تتبّع تصرّفات الوكيل واحسب ناتج الشبكة.",
      "notes": [
        "الوكيل بيلاحظ وبيقرّر وبيتصرف. المستشعر بقرأ العالم والمشغِّل بغيّره.",
        "الأنواع تشمل ردّ الفعل والنموذج والهدف والمنفعة والتعلّم.",
        "الشبكة العصبية بتمرّر المدخلات عبر روابط موزونة. الخسارة بتقيس الخطأ والانتشار العكسي بيساعد بتحديث الأوزان.",
        "الـPerceptron بجمع المدخلات الموزونة والانحياز. العتبة تعطي ٠ أو ١. خط واحد ما بفصل XOR."
      ],
      "ref": "أدلّة IT377 وشريحة الـPerceptron المرفقة",
      "lesson": {
        "chapter": "الفصل ٦ · الجزء ١",
        "title": "روبوت بيتّخذ قرارًا واحدًا",
        "setup": "مكنسة روبوت بتشوف حيط. المستشعر بيبلّغ عن الحيط، والروبوت بيلفّ.",
        "reveal": "المستشعر بيلاحظ، والقاعدة بتساعد بالقرار، والمحرك بينفّذ الحركة. الـPerceptron كمان بياخد مدخلات وبيختار ٠ أو ١.",
        "recap": "الوكيل بيلاحظ وبيقرّر وبيتصرف. الـPerceptron بيوزن المدخلات وبيستخدم العتبة ليعطي ٠ أو ١.",
        "bridge": "شوف كيف الـTransformer بستخدم السياق حتى يختار الوحدة التالية."
      },
      "examples": [
        [
          "وكيل تقويم الدراسة",
          "clock",
          "بيقرأ الأوقات الفاضية، بختار وقتًا مناسبًا، وبضيف الجلسة إذا إله صلاحية."
        ],
        [
          "خمسة وكلاء للمكنسة",
          "robot",
          "المكنسة ممكن تتصرّف بقاعدة، تحفظ خريطة، تخطّط لهدف، توازن منفعة، أو تتعلّم من التجربة."
        ],
        [
          "المستشعر والمشغِّل",
          "robot",
          "الكاميرا بترصد العالم. المحرّك بينفّذ الحركة، والنموذج ممكن يساعد بالاختيار."
        ],
        [
          "من الدماغ للـPerceptron",
          "brain",
          "الشريحة بتقارن رؤية القط بالنموذج. فكرة روزنبلات بتعطي أوزانًا للمدخلات حتى تنتج قرارًا ثنائيًا."
        ],
        [
          "مدخلات الشبكة العصبية",
          "chip",
          "البيانات بتمرّ عبر روابط موزونة وطبقات مخفية حتى توصل للناتج. التدريب بستخدم الخطأ لتحسين الأوزان."
        ],
        [
          "مثال AND بالـPerceptron",
          "grid",
          "مع وزنَيْ ١ وانحياز −1.5 وعتبة z ≥ 0، المدخل (1, 1) بعطي 1 والباقي 0."
        ],
        [
          "ليش XOR بحتاج أكثر؟",
          "grid",
          "نواتج XOR المتساوية بزاويتين متقابلتين. خط واحد ما بفصلها، وشبكة بعدّة طبقات بتقدر تمثّلها."
        ],
        [
          "تطبيق جديد · مدخل ثاني",
          "sliders",
          "استخدم الأوزان (2, −1) والانحياز −0.5. للمدخل (0, 1) يكون z = −1.5 والناتج 0."
        ]
      ],
      "questions": [
        {
          "title": "احجز جلسة دراسة",
          "prompt": "رتّب تصرّفات وكيل التقويم.",
          "why": "الوكيل بيلاحظ، بعدين بيقرّر وبيتصرف. الكاميرا مثال على مستشعر، والمحرّك بينفّذ الحركة.",
          "items": [
            "يقرأ الأوقات الفاضية",
            "يختار موعدًا مناسبًا",
            "يضيف الجلسة إذا عنده صلاحية"
          ],
          "labels": [
            "وكيل التقويم",
            "جلسة دراسة"
          ]
        },
        {
          "title": "اختار وكيل المكنسة",
          "prompt": "طابق نوع الوكيل مع التصرّف الأنسب.",
          "why": "رد الفعل بيتّبع قاعدة، والنموذج بيحفظ الحالة، والهدف بيوجه الخطة، والمنفعة بتقارن النتائج، والتعلّم بحسّن الأداء بالتجربة.",
          "items": [
            [
              "رد فعل بسيط",
              "يلفّ إذا المستشعر شاف حيط"
            ],
            [
              "مبني على نموذج",
              "بيحتفظ بخريطة الغرف"
            ],
            [
              "مبني على هدف",
              "بيخطّط لمسار ينظّف كل الغرف"
            ],
            [
              "مبني على المنفعة",
              "بيوازن بين طاقة البطارية والمساحة المنظَّفة"
            ],
            [
              "وكيل متعلّم",
              "بيحسّن اختياراته بعد التغذية الراجعة"
            ]
          ],
          "labels": [
            "مكنسة روبوت",
            "الغرف"
          ]
        },
        {
          "title": "افحص دورة التدريب",
          "prompt": "الشبكة غلطت. شو بقيس الخطأ وشو بيحدّد أثر الأوزان عليه؟",
          "why": "الانتشار العكسي بحسب التدرّج حتى تساعد طريقة التدريب بتحديث الأوزان. التنشيط غير الخطي بيساعد الشبكة تتعلّم قواعد أعقد.",
          "items": [
            "الخسارة بتقيس الخطأ والانتشار العكسي بيحسب أثر الأوزان.",
            "المخرج بخبّي الخطأ والمستشعر بصلّحه.",
            "الانحياز بقيس الخطأ والمدخل بصلّح كل الأوزان."
          ],
          "labels": [
            "شبكة عصبية",
            "تدريب"
          ]
        },
        {
          "title": "ابنِ عصبونًا اصطناعيًا",
          "prompt": "الشريحة بتعرض نموذج مستوحى من الدماغ. رتّب خطوات الـPerceptron.",
          "why": "الـPerceptron الأصلي بياخد مدخلات ثنائية وبعطي ناتجًا ثنائيًا. الوزن بيحدّد أثر المدخل، والعتبة بتحوّل المجموع لقرار.",
          "items": [
            "أعطِ كل مدخل وزنًا",
            "اجمع المدخلات الموزونة وأضف الانحياز",
            "طبّق العتبة وارجع ٠ أو ١"
          ],
          "labels": [
            "رؤية قط",
            "مثال الدماغ",
            "عصبون اصطناعي"
          ]
        },
        {
          "title": "شغّل الـPerceptron",
          "prompt": "المدخلات (1, 1)، والأوزان (2, −1)، والانحياز −0.5. الناتج 1 لما z ≥ 0. شو بيرجع؟",
          "why": "اضرب كل مدخل بوزنه واجمعهم مع الانحياز: ‎2 − 1 − 0.5 = 0.5‎. المجموع بيوصل للعتبة فالناتج 1.",
          "items": [
            "z = −0.5، الناتج 0",
            "z = 0.5، الناتج 1",
            "z = 1، الناتج 0"
          ],
          "labels": [
            "المدخلات الموزونة",
            "بوّابة الناتج"
          ]
        },
        {
          "title": "ارسم حدّ XOR",
          "prompt": "هل خط مستقيم واحد بفصل فئتَي XOR؟",
          "why": "النقطتان اللتان نتيجتهما 1 بزاويتين متقابلتين، فما في خط واحد بفصلهما عن الصفرين. Perceptron واحد بقدر يمثّل AND وOR، وشبكة بعدّة طبقات بتمثّل XOR.",
          "items": [
            "صح",
            "خطأ"
          ],
          "labels": [
            "مدخلات XOR الأربعة",
            "حدّ واحد"
          ]
        }
      ]
    },
    {
      "name": "ورشة الـTransformer",
      "short": "الذكاء اللغوي",
      "goal": "تابع كيف النموذج اللغوي ببني جواب وكيف بنفحصه.",
      "notes": [
        "الذكاء التوليدي بعمل محتوى جديد. النموذج اللغوي بتعلّم أنماط النص وبيتوقّع الوحدة التالية مرّة بعد مرّة.",
        "التقطيع بقسّم النص، والتضمين بيمثّل الوحدة بأرقام، والموقع بيدلّ مكانها.",
        "الانتباه الذاتي بيربط الوحدة بالسياق. الاستعلام بيسأل، المفتاح بيساعد بالمطابقة، والقيمة بتحمل المعلومة.",
        "الجواب الطليق ممكن يختلق معلومات. الإسناد بفحص الدليل وRLHF بستخدم التغذية البشرية."
      ],
      "ref": "أدلّة IT377 ومراجعات المساق وشرح Financial Times",
      "lesson": {
        "chapter": "الفصل ٦ · الجزء ٢",
        "title": "كلمة واحدة ومعنيان",
        "setup": "فكّر بـriver bank وbank loan. كلمة bank هي نفسها ومعناها بيتغيّر.",
        "reveal": "الانتباه الذاتي بيربط الوحدة بالسياق. River بتدلّ على ضفّة وloan بتدلّ على المال.",
        "recap": "الـTransformer بستخدم السياق حتى يبني النص وحدة بوحدة. الإسناد بفحص إن الدليل بدعم الادعاء.",
        "bridge": "استعمل زر المراجعة حتى تجرّب أي تحدٍّ غلطت فيه."
      },
      "examples": [
        [
          "استخدامات الذكاء التوليدي",
          "chip",
          "قراءة FT تعرض أمثلة المحادثة والاقتراحات والتعرّف على الصوت والكود والصور والموسيقى."
        ],
        [
          "أجزاء الكلمات ومواقعها",
          "receipt",
          "النموذج بقسّم الطلب لوحدات ممكن تكون كلمة أو جزءًا منها، وبيعرف موقع الوحدة."
        ],
        [
          "التضمين كخصائص",
          "city",
          "قراءة FT بتشبّه أرقام التضمين بخصائص البيت وبتعرض مجموعات كلمات متقاربة مثل المواصلات."
        ],
        [
          "معنيان لكلمة interest",
          "book",
          "الاهتمام بموضوع والفائدة على المال معنيان مختلفان. السياق بيساعد بالتمييز."
        ],
        [
          "الكلب والعظمة وكلمة it",
          "book",
          "قراءة FT بتغيّر الكلمة الأخيرة من «جائع» لـ«لذيذ». الأولى بتشير للكلب والثانية للعظمة."
        ],
        [
          "ضفّة نهر وقرض بنكي",
          "receipt",
          "السياق بيساعد يفرّق بين river bank وbank loan."
        ],
        [
          "الكأس والحقيبة",
          "book",
          "الكلمات عن الحجم وعدم الاتّساع بتساعد تربط it بالكأس."
        ],
        [
          "الاستعلام والمفتاح والقيمة",
          "search",
          "الاستعلام يبحث عن معلومات، والمفتاح بيساعد بالمطابقة، والقيمة تحمل المحتوى اللي بنجمعه."
        ],
        [
          "ناتج انتباه موزون",
          "chart",
          "القيمتان 8 و4 والأوزان 0.75 و0.25. اضرب واجمع لتحصل على 7."
        ],
        [
          "البحث الجشع والبحث بالحزم",
          "branch",
          "الجشع بياخد أعلى وحدة بكل خطوة. البحث بالحزم بقارن عدّة مسارات."
        ],
        [
          "إكمال جملة عن FT",
          "branch",
          "القراءة بتقارن مسارًا عن البودكاست والاقتصاد مع مسار عن جريدة وتاريخ بدايتها. البحث بالحزم بقارن العبارات."
        ],
        [
          "مراجع طليقة لكنها مختلقة",
          "receipt",
          "من أمثلة FT روابط إخبارية غير موجودة ومراجع أبحاث مختلقة ومؤلفون خطأ وأخطاء بالسير."
        ],
        [
          "إسناد الجواب والتغذية البشرية",
          "shield",
          "Grounding بيربط الجواب بدليل قابل للفحص. RLHF بستخدم تفضيلات البشر لتوجيه سلوك النموذج."
        ],
        [
          "تطبيق جديد · تحقّق من مرجع كتاب",
          "book",
          "إذا النموذج قدّم عنوان كتاب واقتباسًا، ابحث عن الكتاب والمؤلف وافحص دعم الاقتباس للادعاء."
        ]
      ],
      "questions": [
        {
          "title": "جهّز الجملة",
          "prompt": "رتّب خطوات النص في الـTransformer.",
          "why": "الوحدة ممكن تكون كلمة أو جزءًا منها. التضمين قائمة أرقام متعلَّمة. الموقع والسياق بيساعدوا نفرّق بين ضفّة النهر والبنك المالي.",
          "items": [
            "قسّم النص إلى وحدات (Tokens)",
            "مثّل الوحدات بمتجهات وأضف معلومات الموقع",
            "استخدم الانتباه لربط الوحدات بالسياق"
          ],
          "labels": [
            "جملة مُدخلة",
            "نموذج لغوي"
          ]
        },
        {
          "title": "اعرف المعنى الثاني",
          "prompt": "في مثال Financial Times، جملة عن فائدة القرض وجملة عن الاهتمام بموضوع. شو بيساعد النموذج يميّز معنى interest؟",
          "why": "الانتباه الذاتي بستخدم السياق. كلمة rates بتشير لسعر الفائدة، وحديث عن موضوع ممكن يدلّ على الفضول.",
          "items": [
            "الكلمات حول كل استعمال لـinterest",
            "عدد مرات قراءة الجملتين",
            "الحرف i بأول الكلمة"
          ],
          "labels": [
            "اهتمام بموضوع",
            "أسعار الفائدة"
          ]
        },
        {
          "title": "طابق أدوار الانتباه",
          "prompt": "طابق كل جزء من الانتباه مع دوره.",
          "why": "قارن الاستعلام بالمفاتيح، وحوّل الدرجات لأوزان، وبعدها اجمع القيم الموزونة.",
          "items": [
            [
              "استعلام (Q)",
              "المعلومة اللي الوحدة بتبحث عنها"
            ],
            [
              "مفتاح (K)",
              "بيساعد بقياس تطابق الوحدة مع الاستعلام"
            ],
            [
              "قيمة (V)",
              "المعلومات اللي بنجمعها باستخدام الأوزان"
            ]
          ],
          "labels": [
            "استعلام",
            "مفتاح",
            "قيمة"
          ]
        },
        {
          "title": "شغّل الانتباه",
          "prompt": "رتّب الخطوات الأربع لحساب الانتباه.",
          "why": "نقسّم الدرجات على الجذر التربيعي لبُعد المفتاح، وSoftmax بيعطي الأوزان. القيم الموزونة بتعطي الناتج.",
          "items": [
            "قارن الاستعلام بالمفاتيح",
            "اضبط مقياس الدرجات",
            "طبّق Softmax حتى مجموع الأوزان يكون ١",
            "اضرب القيم بأوزانها واجمعها"
          ],
          "labels": [
            "درجات الانتباه",
            "معلومات موزونة"
          ]
        },
        {
          "title": "اجمع قيمتين",
          "prompt": "وزنا الانتباه 0.75 و0.25، والقيم المقابلة 8 و4. كم الناتج؟",
          "why": "اضرب كل قيمة بوزنها واجمع: ‎0.75 × 8 + 0.25 × 4 = 7‎.",
          "items": [
            "6",
            "7",
            "12"
          ],
          "labels": [
            "الأوزان والقيم",
            "ناتج الجمع"
          ]
        },
        {
          "title": "اختار نوع الانتباه",
          "prompt": "حطّ كل استعمال تحت نوع الانتباه المناسب.",
          "why": "الانتباه بيضبط مين بتبادل المعلومة. الرؤوس المتعدّدة بتتعلّم روابط مختلفة بالتوازي، وطبقات التغذية الأمامية بتعالج كل موقع.",
          "items": [
            [
              "انتباه ذاتي",
              "الاستعلامات والمفاتيح والقيم من نفس التسلسل"
            ],
            [
              "انتباه متقاطع",
              "الاستعلامات من تسلسل والمفاتيح والقيم من تسلسل ثاني"
            ],
            [
              "انتباه ذاتي سببي",
              "الوحدة بتشوف اللي قبلها وبتنمنع من رؤية اللي بعدها"
            ]
          ],
          "labels": [
            "مواقع الوحدات",
            "روابط الانتباه"
          ]
        },
        {
          "title": "اختار طريقة البحث",
          "prompt": "طابق كل نظام مع طريقة اختيار الوحدات.",
          "why": "البحث الجشع بيحتفظ بمسار واحد والبحث بالحزم بعدّة مسارات. بمثال FT، وصف الصحيفة بيتغيّر حسب المسار، فالجملة كلّها بتهمّ.",
          "items": [
            [
              "بحث جشع (Greedy)",
              "اختار الأعلى احتمالًا بكل خطوة"
            ],
            [
              "بحث بالحزم (Beam)",
              "احتفظ بعدّة مسارات وقارن كيف بتتطوّر"
            ],
            [
              "توقّع الوحدة التالية",
              "قدّر احتمالات الوحدة التالية، أضف وحدة وكرّر"
            ]
          ],
          "labels": [
            "درجات الوحدة التالية",
            "مسارات مرشّحة"
          ]
        },
        {
          "title": "افحص الجواب الطليق",
          "prompt": "النموذج ذكر دراسة ومؤلّفيها، لكن الدراسة مختلقة. هل ممكن جواب طليق يحتوي هلوسة؟",
          "why": "المرجع المختلق هلوسة. طلاقة الكلام ما بتثبت وجود المصدر.",
          "items": [
            "صح",
            "خطأ"
          ],
          "labels": [
            "مرجع دراسة",
            "فحص المصدر"
          ]
        },
        {
          "title": "اسند الجواب لدليل",
          "prompt": "أي تصرّف بيربط ادّعاء فيه دراسة بدليل يمكن فحصه؟",
          "why": "الإسناد (Grounding) بيتأكّد من وجود المصدر وإنه بدعم الادعاء. RLHF بتحسّن سلوك النموذج بالتغذية الراجعة البشرية.",
          "items": [
            "افحص الدراسة الأصلية والعنوان والمؤلفين واقرأ المقطع للتأكّد إنه بدعم الادّعاء.",
            "اطلب من النموذج يصيغها بثقة أكبر.",
            "استخدم تفضيلات البشر لتعديل سلوك النموذج المعتاد."
          ],
          "labels": [
            "ادّعاء",
            "الدراسة الأصلية"
          ]
        }
      ]
    }
  ],
  "uk": [
    {
      "name": "Мислення про майбутнє",
      "short": "Мислення про майбутнє",
      "goal": "Використай варіанти майбутнього, щоб зробити кращий вибір сьогодні.",
      "notes": [
        "Форсайт порівнює кілька варіантів майбутнього, щоб вирішити, що робити сьогодні.",
        "Десять років дають час для змін. Дослідження може показати зв’язок, не довівши причину.",
        "Артефакт робить уявний світ відчутним. Пригадай меню з культивованим м’ясом або розумну кухню.",
        "Конус показує більше результатів далі в часі. Системне мислення пов’язує частини. Шок майбутнього — розгубленість від швидких змін."
      ],
      "ref": "Лекція PPU 1 і матеріали IT377",
      "lesson": {
        "chapter": "Розділ 1",
        "title": "Одне рішення, кілька світів",
        "setup": "Університет планує використання ШІ через десять років. В одному світі ШІ-наставники поширені, в іншому їх стримують правила приватності.",
        "reveal": "Форсайт порівнює ці світи, щоб університет зробив кращий вибір сьогодні.",
        "recap": "Розглянь різні варіанти майбутнього, щоб зробити кращий вибір сьогодні.",
        "bridge": "Почни з пошуку реальних ознак змін."
      },
      "examples": [
        [
          "Бездротове бачення Тесли",
          "phone",
          "Ідея особистих бездротових повідомлень 1909 року показує, як мала підказка веде до великого майбутнього."
        ],
        [
          "Прогноз Меткалфа про інтернет",
          "globe",
          "Експерт прогнозував крах інтернету у 1996 році. Цього не сталося. Варіанти майбутнього допомагають уникнути сюрпризів."
        ],
        [
          "Чому десять років?",
          "clock",
          "Лекція порівнює зростання Facebook, Bitcoin і побудову кар’єри. Десять років дають час для змін."
        ],
        [
          "Форсайт і результати компаній",
          "chart",
          "Підготовлені компанії мали вищі прибутки й швидше зростання ринкової вартості. Дослідження показало зв’язок, а причину не встановило."
        ],
        [
          "Гра про їжу й мікробіом",
          "tag",
          "Уявна гра використовує кишковий датчик і вибір їжі для дослідження різноманітності мікробів."
        ],
        [
          "Ресторан Черчилля",
          "printer",
          "Меню майбутнього з культивованим м’ясом відкриває розмову про тваринництво й виробництво м’яса."
        ],
        [
          "Агенти розумної кухні",
          "fridge",
          "Уявна кухня порівнює ціни й купує продукти. Ферми, магазини та пристрої обмінюються даними."
        ],
        [
          "Чек холодильника з 2040 року",
          "receipt",
          "Вигаданий чек дає класу змогу обговорити, хто вирішує, що їсть родина."
        ],
        [
          "Нова вправа · планування бібліотеки",
          "book",
          "Уяви кілька способів позичати книги через десять років. Яке сьогоднішнє рішення допоможе в кількох світах?"
        ]
      ],
      "questions": [
        {
          "title": "Відкрий карту майбутнього",
          "prompt": "Університет планує наступні десять років. Який перший крок?",
          "why": "Форсайт досліджує кілька варіантів майбутнього, щоб підготуватися й краще вирішити, що робити сьогодні.",
          "items": [
            "Обрати одне майбутнє, яке здається найімовірнішим.",
            "Розглянути кілька варіантів майбутнього перед рішенням.",
            "Припустити, що життя в університеті не зміниться."
          ],
          "labels": [
            "Сьогодні",
            "Різні майбутні світи"
          ]
        },
        {
          "title": "Перевір докази",
          "prompt": "Дослідження виявило вищі прибутки в компаній, готових до змін. Чи доводить це, що прибутки зросли лише завдяки форсайту?",
          "why": "Дослідження показує зв’язок. Причин прибутку може бути кілька. Помилитися може навіть упевнений експерт.",
          "items": [
            "Правда",
            "Неправда"
          ],
          "labels": [
            "Результат дослідження",
            "Причина?"
          ]
        },
        {
          "title": "Відкрий чек із 2040 року",
          "prompt": "Команда створила зразок чека від холодильника, який у 2040 році купує їжу для родини. Що це?",
          "why": "Чек — предмет із уявного світу. Він допомагає обговорити, яким могло б бути життя в ньому.",
          "items": [
            "Сигнал із сьогодення",
            "Виміряний тренд",
            "Артефакт із майбутнього"
          ],
          "labels": [
            "Розумний холодильник",
            "Зразок чека"
          ]
        },
        {
          "title": "Прочитай підказки",
          "prompt": "Поєднай кожну ідею з її описом.",
          "why": "Швидкі зміни можуть збити з пантелику. Системне мислення пов’язує частини, а конус показує, як розширюється діапазон майбутніх варіантів.",
          "items": [
            [
              "Шок майбутнього",
              "Розгубленість через багато швидких змін"
            ],
            [
              "Системне мислення",
              "Аналіз того, як навчання, оцінювання й приватність впливають одне на одне"
            ],
            [
              "Конус майбутнього",
              "Що далі в майбутнє, то ширший діапазон результатів"
            ]
          ],
          "labels": [
            "Швидкі зміни",
            "Життя в університеті"
          ]
        }
      ]
    },
    {
      "name": "Сигнали",
      "short": "Сигнали",
      "goal": "Знаходь реальні підказки й відрізняй їх від закономірностей і трендів.",
      "notes": [
        "Рухайся від сигналів до рушіїв, прогнозів і сценаріїв.",
        "Сигнал — реальна підказка, яку можна перевірити зараз. Закономірність повторюється, а тренд має напрям у часі.",
        "Запитай, що змінилось, чому, що може статися та чи хочемо такого майбутнього.",
        "Простеж підказку до першоджерела й збережи датовані приклади."
      ],
      "ref": "Лекція PPU 2 та огляд 24 завдань",
      "lesson": {
        "chapter": "Розділ 2",
        "title": "Почни з продажу",
        "setup": "На віртуальному тижні моди дизайнерка продала одяг для аватара. Можна вказати на конкретний продаж.",
        "reveal": "Один продаж — сигнал. Схожі продажі на показах — закономірність. Зростання продажів роками — тренд.",
        "recap": "Сигнал — одна підказка. Закономірність повторюється. Тренд рухається в певному напрямі з часом.",
        "bridge": "За підказками знайди силу, що рухає зміни."
      },
      "examples": [
        [
          "База Mars Base 1",
          "rocket",
          "Реальне місце дає відвідувачам спробувати деякі аспекти життя на Марсі. Сигнал — сам цей об’єкт."
        ],
        [
          "Корови з нашийниками 5G",
          "cow",
          "Випробування поєднало нашийники корів з автоматичним доїнням. Воно порушує питання догляду за тваринами й контролю даних."
        ],
        [
          "Дослідження стимуляції мозку",
          "brain",
          "Лекція описує дослідження робочої пам’яті літніх людей і ставить питання про лікування та рівний доступ."
        ],
        [
          "Розкриття ботів у Каліфорнії",
          "receipt",
          "Закон із лекції вимагає від деяких ботів повідомляти про автоматизацію. Закон може бути сигналом."
        ],
        [
          "Плавуче місто Oceanix",
          "city",
          "Публічний показ проєкту — сигнал. Він не гарантує будівництва міста."
        ],
        [
          "Віртуальний тиждень моди",
          "jacket",
          "Аватари носять цифровий одяг. Доступ може розширитися, але постають питання цифрової нерівності й залежності від платформ."
        ],
        [
          "Розвинь один сигнал",
          "chart",
          "Один продаж — сигнал. Схожі продажі — закономірність. Зростання витрат роками — тренд."
        ],
        [
          "Знаходь і відстежуй сигнали",
          "search",
          "Почни з широкого пошуку, простеж деталь до джерела, скористайся датами або RSS та збережи приклади."
        ],
        [
          "Нова вправа · пілот в університеті",
          "university",
          "Уяви університет, який уперше позичає цифрові підручники. Сигнал — конкретний запуск."
        ]
      ],
      "questions": [
        {
          "title": "Побудуй маршрут курсу",
          "prompt": "Розташуй чотири кроки від спостереження сьогодні до опису можливого світу.",
          "why": "Сигнал — рання підказка. Рушій пояснює зміну. Прогноз показує, як вона може розвинутися, а сценарій описує життя в можливому світі.",
          "items": [
            "Збери сигнали",
            "Знай рушійні сили",
            "Склади прогнози",
            "Напиши сценарії"
          ],
          "labels": [
            "Що бачимо",
            "Можливий світ"
          ]
        },
        {
          "title": "Досліди показ мод",
          "prompt": "Дизайнерка сьогодні продала цифрову куртку для аватара. Що це за подія?",
          "why": "Продаж — одна реальна подія, яку можна перевірити. Однієї події достатньо для сигналу.",
          "items": [
            "Закономірність",
            "Тренд",
            "Сигнал",
            "Рушійна сила"
          ],
          "labels": [
            "Цифрова куртка",
            "Запис продажу"
          ]
        },
        {
          "title": "Упорядкуй архів моди",
          "prompt": "Поєднай кожну підказку з цифрової моди з її терміном.",
          "why": "Закономірність повторюється. Тренд має напрям у часі. Рушійна сила пояснює, чому йдуть зміни.",
          "items": [
            [
              "Закономірність",
              "Різні покази продають одяг для аватарів"
            ],
            [
              "Тренд",
              "Витрати на цифровий одяг зростають щороку"
            ],
            [
              "Рушійна сила",
              "Люди більше цінують свою цифрову ідентичність"
            ]
          ],
          "labels": [
            "Цифрова мода",
            "Продажі з часом"
          ]
        },
        {
          "title": "Розклади польові нотатки",
          "prompt": "Поклади кожен приклад із лекції в потрібну папку.",
          "why": "Випробування, закон і публічний показ — реальні події. Показ проєкту міста може бути сигналом ще до його будівництва.",
          "items": [
            [
              "Технологічне випробування",
              "Ферма випробовує нашийники 5G для автоматичного доїння"
            ],
            [
              "Закон",
              "Каліфорнія вимагає від деяких ботів повідомляти, що вони автоматизовані"
            ],
            [
              "Дизайн-концепція",
              "Публічний показ проєкту плавучого міста Oceanix"
            ]
          ],
          "labels": [
            "Фермерське випробування",
            "Правило для ботів",
            "Плавуче місто"
          ]
        },
        {
          "title": "Постав кращі запитання",
          "prompt": "Розташуй запитання про сигнал у порядку з лекції.",
          "why": "Спершу опиши зміну, потім її причину й можливий результат. Після цього обговори переваги й ризики.",
          "items": [
            "Яку зміну він показує?",
            "Що рухає цю зміну?",
            "Що може статися через десять років, якщо сигнал посилиться?",
            "Чи хочемо ми такого майбутнього?"
          ],
          "labels": [
            "Сьогоднішня підказка",
            "Майбутній вибір"
          ]
        },
        {
          "title": "Знайди джерело новини",
          "prompt": "Стаття описує реальний віртуальний показ мод. Що варто зберегти як сигнал?",
          "why": "Стаття приводить до події. Сигнал — сама подія. На лекції також були приклади Mars Base та дослідження робочої пам’яті.",
          "items": [
            "Подію, про яку розповідає стаття",
            "Загальну тему статті",
            "Припущення про моду у 2040 році"
          ],
          "labels": [
            "Стаття",
            "Перевірка джерела"
          ]
        }
      ]
    },
    {
      "name": "Рушійні сили змін",
      "short": "Рушійні сили",
      "goal": "Поєднай кілька підказок і назви силу, що стоїть за змінами.",
      "notes": [
        "Рушій — сила, яка вже діє. Опиши її короткою фразою «від … до …».",
        "Глобальний рушій має широкий вплив. Місцевий чи галузевий стосується певної групи або місця.",
        "Інтернет речей з’єднує предмети для обміну даними. Тактильний зв’язок передає сигнал дотиком.",
        "Розумний одяг може отримувати дані, діяти або змінювати відчуття й поведінку людини."
      ],
      "ref": "Лекція PPU 3 та огляд 24 завдань",
      "lesson": {
        "chapter": "Розділ 3",
        "title": "Дві речі, одна зміна",
        "setup": "Взуття вібрує перед поворотом. Спортивний топ нагадує сповільнити дихання.",
        "reveal": "Обидва сигнали показують перехід від одягу, який носимо, до одягу, що спрямовує дії.",
        "recap": "Рушій пояснює, чому кілька сигналів ідуть в одному напрямі.",
        "bridge": "Коли знаєш силу, запитай, що станеться, якщо вона посилиться."
      },
      "examples": [
        [
          "Глобальні рушії",
          "globe",
          "Приклади: зміна клімату, нижча народжуваність, цифрові платежі та перехід від слів до зображень."
        ],
        [
          "Рушії певного середовища",
          "people",
          "Міграція, використання технологій або психічне здоров’я біженців можуть бути важливішими для окремої спільноти."
        ],
        [
          "Від людей до алгоритмів",
          "chip",
          "Відбір кандидатів, оцінка кредитів, рекомендації та прогнозування для поліції порушують питання довіри й відповідальності."
        ],
        [
          "Навігаційне взуття Lechal",
          "shoe",
          "Телефон надсилає напрямок. Вібрація правого або лівого черевика підказує поворот."
        ],
        [
          "Футболка вболівальника",
          "ball",
          "Телефон передає дані матчу футболці. Вібрація дає вболівальнику відчути подію, наприклад гол."
        ],
        [
          "Спортивний топ Vitali",
          "jacket",
          "Топ відстежує ознаки стресу й може вібрувати. Застосунок веде дихальну вправу."
        ],
        [
          "Інтернет одягу",
          "jacket",
          "Дослідницька ідея відстежує, як часто носять одяг. Забута річ може надіслати повідомлення чи запропонувати пожертву."
        ],
        [
          "Сукня Chromat",
          "jacket",
          "Дизайн реагує на ознаки стресу та змінює форму, роблячи стан тіла видимим."
        ],
        [
          "Під’єднані речі й телефони",
          "phone",
          "Речі обмінюються даними мережею. Приклад — віддалене блокування чи стирання загубленого телефона."
        ],
        [
          "Нова вправа · під’єднані навчальні речі",
          "tag",
          "Уяви сумки й лабораторні набори, які повідомляють місце. Опиши перехід від пасивних речей до обміну даними."
        ]
      ],
      "questions": [
        {
          "title": "Визнач масштаб змін",
          "prompt": "Поєднай кожен приклад із найкращим описом.",
          "why": "Рушії можуть впливати на весь світ або на окреме середовище. Останні сигнали показують більшу роль алгоритмів у рішеннях.",
          "items": [
            [
              "Глобальна рушійна сила",
              "Перехід від готівки до цифрових платежів"
            ],
            [
              "Рушійна сила певного середовища",
              "Зміни міграції в одному регіоні"
            ],
            [
              "Алгоритмічні рішення",
              "Відбір кандидатів, оцінка кредитів і рекомендації перегляду"
            ]
          ],
          "labels": [
            "Широка зміна",
            "Місцева зміна"
          ]
        },
        {
          "title": "Відчуй матч",
          "prompt": "Під’єднана футболка вібрує, коли команда забиває. Чи це приклад тактильного зворотного зв’язку (haptics)?",
          "why": "Телефон передає дані матчу футболці, а вібрація передає інформацію вболівальнику через дотик.",
          "items": [
            "Правда",
            "Неправда"
          ],
          "labels": [
            "Гол",
            "Дані матчу",
            "Футболка вібрує"
          ]
        },
        {
          "title": "Поєднай приклади розумного одягу",
          "prompt": "Взуття підказує, куди повернути, а спортивний топ допомагає змінити дихання. Яку спільну зміну вони показують?",
          "why": "Обидві речі подають сигнал, який може змінити поведінку. Під’єднана шафа й сукня, що реагує на стрес, теж показують активнішу роль одягу.",
          "items": [
            "Від одягу, який носимо, до одягу, що спрямовує наші дії",
            "Від розумного одягу до звичайного",
            "Від цифрових магазинів до фізичних подіумів"
          ],
          "labels": [
            "Підказка повороту",
            "Підказка дихання"
          ]
        },
        {
          "title": "Знайди рушійну силу",
          "prompt": "Розташуй кроки пошуку рушія за кількома сигналами.",
          "why": "Почни з кількох реальних прикладів. Рушій пояснює, що їх об’єднує та куди йдуть зміни.",
          "items": [
            "Збери реальні сигнали",
            "Знайди, що повторюється",
            "Опиши перехід від одного стану до іншого"
          ],
          "labels": [
            "Польові нотатки",
            "Напрям зміни"
          ]
        }
      ]
    },
    {
      "name": "Прогнозування й їжа",
      "short": "Прогнозування",
      "goal": "Обери метод прогнозу, а потім перевір страву майбутнього.",
      "notes": [
        "Прогноз описує можливий результат за явних припущень. Структурний злам може зробити старі дані менш корисними.",
        "Чотири методи використовують минулі дані, думки експертів, моделі систем або кілька можливих світів.",
        "Комбінаторний прогноз поєднує сигнали, що впливають один на одного. Чіткий прогноз має дату, результат і перешкоду.",
        "Можливий має реальний шлях. Правдоподібний має докази. Провокативний змушує переглянути припущення."
      ],
      "ref": "Лекція PPU 4 та огляд 24 завдань",
      "lesson": {
        "chapter": "Розділ 4",
        "title": "Створи можливу страву",
        "setup": "Етикетка показує вуглецевий вплив. Принтер формує складники. Віртуальне середовище може змінити сприйняття смаку.",
        "reveal": "Разом інструменти можуть дати страву з меншими викидами. Перевір їх наявність, вартість і те, які питання це порушує.",
        "recap": "Обери метод під наявні дані й перевір припущення, перш ніж довіряти прогнозу.",
        "bridge": "Перетвори прогноз на світ, де люди живуть і приймають рішення."
      },
      "examples": [
        [
          "COVID-19 й авіаподорожі",
          "plane",
          "Старий зв’язок економіки з авіаподорожами зламався: подорожей стало значно менше, ніж прогнозував тренд."
        ],
        [
          "Ранні прогнози про роботів",
          "robot",
          "Експерти очікували більше домашніх роботів. Вартість, складні умови вдома та повільний розвиток вплинули на строки."
        ],
        [
          "Комета Галлея та кліматичні моделі",
          "chart",
          "Лекція порівнює точний прогноз руху комети зі складними кліматичними й економічними моделями."
        ],
        [
          "Житлова криза",
          "city",
          "Банківські моделі припускали незалежне падіння цін у регіонах. Ціни впали разом, і припущення не справдилося."
        ],
        [
          "Петля автобусного сервісу",
          "bus",
          "Більше пасажирів дають більше виручки, більше автобусів і нових пасажирів."
        ],
        [
          "Друк їжі",
          "printer",
          "Цифровий рецепт підказує принтеру, як формувати їжу з їстівних складників."
        ],
        [
          "Блакитний сир у VR",
          "goggles",
          "Люди куштували той самий сир у різних віртуальних місцях. У корівнику смак здавався сильнішим."
        ],
        [
          "Досвід корови у VR",
          "cow",
          "Дослід перевіряв, чи досвід життя корови змінює вибір їжі. Вплив на споживання м’яса лишився відкритим."
        ],
        [
          "Вуглецеві етикетки",
          "tag",
          "Етикетка показує вуглецевий вплив і допомагає порівнювати варіанти."
        ],
        [
          "Страва майбутнього",
          "receipt",
          "Лекція уявляє друковану страву 2040-х із VR-смаком і вуглецевими даними. Ціна та звички можуть сповільнити впровадження."
        ],
        [
          "Нова вправа · повільне поширення",
          "printer",
          "Якщо принтери доступні лише деяким ресторанам, які докази підтримають ширше впровадження до заданої дати؟"
        ]
      ],
      "questions": [
        {
          "title": "Переглянь прогноз авіаподорожей",
          "prompt": "До COVID-19 авіаподорожі та економіка часто зростали разом. Потім кількість подорожей упала значно більше, ніж очікували. Що сталося?",
          "why": "Старий зв’язок перестав працювати. Продовження старої лінії після зламу може дати хибний прогноз.",
          "items": [
            "Петля зворотного зв’язку",
            "Структурний злам",
            "Раунд Дельфі"
          ],
          "labels": [
            "Авіаподорожі",
            "Минуле й шок"
          ]
        },
        {
          "title": "Проведи раунд Дельфі",
          "prompt": "Експерти відповідають анонімно. Розташуй решту кроків.",
          "why": "Метод Дельфі має анонімні раунди й контрольований зворотний зв’язок. Експерти все одно можуть мати спільне упередження.",
          "items": [
            "Збери анонімні відповіді експертів",
            "Надішли експертам статистичний підсумок",
            "Запропонуй переглянути оцінки в наступному раунді"
          ],
          "labels": [
            "Група експертів",
            "Звіт групи",
            "Новий раунд"
          ]
        },
        {
          "title": "Перевір припущення моделі",
          "prompt": "Модель банку припускає, що житло в різних місцях дешевшає незалежно. Ціни впали разом. Чому модель може ввести в оману?",
          "why": "Правильні розрахунки не виправляють хибне припущення. Приклад із лекції — житлова криза.",
          "items": [
            "Модель добре працює, навіть коли її припущення хибні.",
            "Модель спиралася на припущення, яке не справдилося.",
            "Проблема в замалій кількості інтерв’ю."
          ],
          "labels": [
            "Ціни на житло",
            "Модель ризику"
          ]
        },
        {
          "title": "Обери метод для транспорту",
          "prompt": "Поєднай кожне транспортне завдання з методом або ідеєю.",
          "why": "Екстраполяція використовує минуле. Модель пов’язує змінні. Петля повертає вплив до початку. Сценарії перевіряють план у різних світах.",
          "items": [
            [
              "Екстраполяція тренду",
              "Продовжити тренд кількості пасажирів на наступний рік"
            ],
            [
              "Моделювання системи",
              "Змоделювати зв’язки між пасажирами, виручкою й автобусами"
            ],
            [
              "Петля зворотного зв’язку",
              "Більше пасажирів фінансують більше автобусів, а ті приваблюють людей"
            ],
            [
              "Сценарне планування",
              "Перевірити той самий план за різних цін на енергію"
            ]
          ],
          "labels": [
            "Автобусний сервіс",
            "Відділ планування"
          ]
        },
        {
          "title": "Побудуй кухню майбутнього",
          "prompt": "Розташуй три кроки комбінаторного прогнозування.",
          "why": "Вуглецева етикетка допомагає вибрати складники, принтер формує страву, а VR може змінити сприйняття смаку. Вплив на споживання м’яса в лекції лишився відкритим.",
          "items": [
            "Вибери сигнали в одній сфері",
            "З’ясуй, як вони допомагають або заважають одна одній",
            "Опиши можливий результат і вкажи дату"
          ],
          "labels": [
            "Вуглецева етикетка",
            "Харчовий принтер",
            "Віртуальний смак"
          ]
        },
        {
          "title": "Перевір прогноз про їжу",
          "prompt": "Помісти кожне запитання під потрібний критерій.",
          "why": "Принтер показує можливий шлях. Ціна й час впливають на правдоподібність поширення. Запитання про смак змушує переглянути уявлення про вільний вибір.",
          "items": [
            [
              "Можливий",
              "Чи реально надрукувати страву?"
            ],
            [
              "Правдоподібний",
              "Чи може більшість ресторанів купити принтер за два роки?"
            ],
            [
              "Провокативний",
              "Якщо платформа формує смак, хто вирішує, що ми їмо?"
            ]
          ],
          "labels": [
            "Харчовий принтер",
            "Віртуальний смак"
          ]
        },
        {
          "title": "Надішли прогноз про ресторан",
          "prompt": "Який прогноз має дату, конкретну зміну й перешкоду з курсу?",
          "why": "Дата задає термін. Етикетки й друковані страви показують зміну, а висока вартість — перешкода.",
          "items": [
            "Скоро в усіх ресторанах будуть харчові принтери.",
            "До 2040 року деякі ресторани можуть використовувати вуглецеві етикетки для друкованих страв. Ціна може сповільнити впровадження.",
            "Друкована їжа — єдине майбутнє."
          ],
          "labels": [
            "Час",
            "Друкована страва",
            "Вуглецева етикетка"
          ]
        }
      ]
    },
    {
      "name": "Лабораторія сценаріїв",
      "short": "Сценарії",
      "goal": "Побудуй різні світи й перевір, які рішення в них працюють.",
      "notes": [
        "Сценарій описує життя людей в одному можливому світі та шлях до нього.",
        "Зроби його правдоподібним, узгодженим, відмінним, корисним для рішення та здатним поставити припущення під сумнів.",
        "Трендовий іде за базовим напрямом. Альтернативний вивчає невідоме. Нормативний іде назад від мети. Дика карта перевіряє шок.",
        "Спробуй однакове рішення в кількох світах і подивись, де воно працює."
      ],
      "ref": "5_Scenarios.pdf і матеріали IT377",
      "lesson": {
        "chapter": "Розділ 5 · Частина 1",
        "title": "Помісти студента в історію",
        "setup": "Два університети використовують ШІ-наставників. В одному викладач перевіряє кожну відповідь, в іншому студенти працюють самостійно.",
        "reveal": "Правило змінює звичний день викладача й студента. Саме це розрізняє сценарії.",
        "recap": "Сценарій — повсякденне життя в можливому світі. Зворотне планування йде від мети до сьогодення.",
        "bridge": "Використай кілька світів, щоб перевірити рішення університету."
      },
      "examples": [
        [
          "Shell і ціни на нафту",
          "bolt",
          "Робота Shell до нафтового шоку 1973 року показує, як сценарій потрясіння допомагає підготуватися."
        ],
        [
          "Упередження у планах",
          "people",
          "Можемо триматися сьогодення, шукати лише підтвердження своєї думки або йти за групою. Порівняння світів допомагає."
        ],
        [
          "Міграція в хмару як база",
          "cloud",
          "Якщо перехід компаній у хмару триває, зроби його базою для порівняння світів."
        ],
        [
          "Нульові викиди у 2040 році",
          "city",
          "Почни з мети міста й повернися через 2035 і 2030 роки до дій сьогодні."
        ],
        [
          "Збій ключового постачальника",
          "bolt",
          "Рідкісний сильний шок — дика карта, яка перевіряє, як продовжити роботу."
        ],
        [
          "Від числа до історії",
          "university",
          "Прогноз може дати частку користувачів наставника. Сценарій описує день студента та правила, що його формують."
        ],
        [
          "Гнучкий хмарний продукт",
          "cloud",
          "План із можливістю змінити постачальника може працювати в кількох майбутніх світах."
        ],
        [
          "Дешева енергія зі строгими обмеженнями",
          "factory",
          "Узгоджений сценарій пояснює, як низькі ціни співіснують із суворими вимогами до викидів."
        ],
        [
          "Нова вправа · різні правила груп",
          "book",
          "Уяви дві групи з однаковим використанням ШІ. В одній викладач перевіряє кожну відповідь, в іншій студент самостійний. Правила розрізняють світи."
        ]
      ],
      "questions": [
        {
          "title": "Зроби світи різними",
          "prompt": "В одному сценарії ШІ використовують 45%, а в іншому — 48%. Яка зміна справді розрізнить ці світи?",
          "why": "Інше правило змінює повсякденне життя. Невелика різниця у відсотках може лишити його таким самим.",
          "items": [
            "Округлити обидва числа.",
            "Змінити тільки назви світів.",
            "В одному світі викладач перевіряє кожну відповідь, в іншому студенти користуються ШІ самостійно."
          ],
          "labels": [
            "ШІ в університеті",
            "Два світи"
          ]
        },
        {
          "title": "Обери тип сценарію",
          "prompt": "Поєднай кожну ситуацію з типом сценарію.",
          "why": "Трендовий сценарій дає базу, альтернативний досліджує невідоме, нормативний починається з мети, а дика карта перевіряє стійкість.",
          "items": [
            [
              "Трендовий",
              "Використання хмари далі зростає так само"
            ],
            [
              "Альтернативний",
              "Дослідити високе чи низьке використання зі строгими чи м’якими правилами"
            ],
            [
              "Нормативний",
              "Почати з мети міста з нульовими викидами"
            ],
            [
              "Дика карта",
              "Важлива послуга раптово припиняється"
            ]
          ],
          "labels": [
            "Перехід у хмару",
            "Мета міста",
            "Раптовий шок"
          ]
        },
        {
          "title": "Сплануй назад від 2040 року",
          "prompt": "Використай зворотне планування. Розташуй роки в порядку, у якому їх треба розглянути.",
          "why": "Зворотне планування (backcasting) веде від бажаного результату до сьогоднішніх дій. Нормативний сценарій описує мету та шлях до неї.",
          "items": [
            "Визнач мету на 2040 рік",
            "З’ясуй, що має статися у 2035 році",
            "З’ясуй, що має статися у 2030 році",
            "Виріши, що треба почати сьогодні"
          ],
          "labels": [
            "Мета нульових викидів",
            "Часова шкала"
          ]
        },
        {
          "title": "Перевір план",
          "prompt": "План працює лише в одному варіанті майбутнього. Чи безпечно припустити, що він спрацює і в інших?",
          "why": "Сценарії показують, де план може дати збій. Перевір його в кількох світах, щоб підготуватися до потрясінь і створювати гнучкі рішення.",
          "items": [
            "Правда",
            "Неправда"
          ],
          "labels": [
            "Кілька світів",
            "Один план"
          ]
        }
      ]
    },
    {
      "name": "Рада університету",
      "short": "Планування",
      "goal": "Визнач невідомі чинники й обери дії, які працюють у різних світах.",
      "notes": [
        "Три горизонти: поліпшуй наявне, випробуй розширення і досліджуй новий бізнес.",
        "У конусі імовірний — найбільш імовірний, бажаний — той, якого хочемо, а проєкційний продовжує тренд.",
        "PESTLE сортує зовнішні чинники. Обери дві важливі й незалежні невизначеності для чотирьох світів.",
        "Напиши картку для кожного світу. Обери корисну дію для всіх і індикатор для відстеження."
      ],
      "ref": "5_Scenarios.pdf, матеріали IT377 та огляд 24 завдань",
      "lesson": {
        "chapter": "Розділ 5 · Частина 2",
        "title": "Побудуй чотири світи університету",
        "setup": "Використання ШІ може бути високим чи низьким, а правила приватності — строгими чи м’якими. Чинники незалежні.",
        "reveal": "Поєднай чинники в чотири світи. Навчай працівників захищати дані в усіх. Стеж за правилами даних, щоб побачити, який світ формується.",
        "recap": "Плануй у часі за горизонтами. Перевір невідоме матрицею 2 × 2 та обери дії для кількох світів.",
        "bridge": "Далі подивись, як система ШІ спостерігає, вирішує та діє."
      },
      "examples": [
        [
          "Горизонти компанії ПЗ",
          "cloud",
          "Поліпшуй поточний продукт у першому, тестуй хмару в другому й досліджуй бізнес на основі ШІ в третьому."
        ],
        [
          "Зовнішні чинники університету",
          "university",
          "Приклади PESTLE: державна політика, фінансування, довіра студентів, інструменти, закони про дані та викиди."
        ],
        [
          "Всередині й поза організацією",
          "grid",
          "Організація оточена ринком, галуззю та ширшим світом. PESTLE розглядає зовнішні чинники."
        ],
        [
          "Чотири світи ШІ в університеті",
          "grid",
          "Поєднай широке чи обмежене використання зі строгими чи м’якими правилами приватності, щоб отримати чотири світи."
        ],
        [
          "Відомі й невизначені чинники",
          "chart",
          "Старіння населення — приклад вагомої і досить певної зміни. Майбутні правила приватності можуть лишатися невідомими."
        ],
        [
          "Відстежуй індикатор",
          "receipt",
          "Поновлення підписок груп або проєкт політики даних — приклади індикаторів для відстеження."
        ],
        [
          "Навчи працівників у кожному світі",
          "shield",
          "Навчання оцінювати інструменти й захищати дані корисне в кожному сценарії."
        ],
        [
          "Нова вправа · порівняй дві осі",
          "branch",
          "Довіра студентів і довіра до ШІ можуть сильно збігатися. Спробуй другу вісь, яка змінюється незалежно."
        ]
      ],
      "questions": [
        {
          "title": "Розподіли три горизонти",
          "prompt": "Поєднай кожен план компанії з правильним горизонтом.",
          "why": "Компанія може працювати над горизонтами одночасно. Перший захищає основу, другий тестує розширення, третій шукає нові можливості.",
          "items": [
            [
              "Горизонт 1 · 1–3 роки",
              "Поліпшити поточний продукт і підтримати клієнтів"
            ],
            [
              "Горизонт 2 · 2–5 років",
              "Випробувати хмарну версію з кількома клієнтами"
            ],
            [
              "Горизонт 3 · 5–12 років",
              "Дослідити нову послугу ШІ, яка може замінити стару"
            ]
          ],
          "labels": [
            "Поточний продукт",
            "Хмарне випробування",
            "Нова послуга"
          ]
        },
        {
          "title": "Прочитай конус майбутнього",
          "prompt": "Поєднай термін із його значенням у лекції про сценарії.",
          "why": "Конус розширюється з часом. Студенти можуть хотіти безкоштовного наставника, але його ймовірність залежить від фінансування й правил.",
          "items": [
            [
              "Потенційний",
              "Усе, що лежить за межами сьогодення"
            ],
            [
              "Неймовірний",
              "Здається неможливим за теперішніх знань"
            ],
            [
              "Можливий",
              "Може потребувати нових знань або можливостей"
            ],
            [
              "Правдоподібний",
              "Має підстави за наявних знань"
            ],
            [
              "Імовірний",
              "Найімовірніше станеться"
            ],
            [
              "Проєкційний",
              "Продовження нинішніх тенденцій"
            ],
            [
              "Бажаний",
              "Майбутнє, якого ми хочемо"
            ]
          ],
          "labels": [
            "Зараз",
            "Ширший діапазон майбутнього"
          ]
        },
        {
          "title": "Розподіли зовнішні чинники",
          "prompt": "Помісти кожну зміну до відповідної категорії PESTLE.",
          "why": "PESTLE охоплює зовнішні чинники. Для внутрішніх сильних і слабких сторін доречний, наприклад, SWOT.",
          "items": [
            [
              "Політичний",
              "Пріоритети уряду щодо цифрових послуг"
            ],
            [
              "Економічний",
              "Вартість залучення фінансування"
            ],
            [
              "Соціальний",
              "Довіра студентів до обміну даними"
            ],
            [
              "Технологічний",
              "Швидкість розвитку інструментів ШІ"
            ],
            [
              "Правовий",
              "Закон про тривалість зберігання студентських записів"
            ],
            [
              "Екологічний",
              "Енергія та викиди центру обробки даних"
            ]
          ],
          "labels": [
            "Університет",
            "Зовнішні чинники"
          ]
        },
        {
          "title": "Обери дві осі",
          "prompt": "Які два чинники підходять для матриці 2 × 2 про ШІ в університеті?",
          "why": "Обидва чинники мають великий вплив і невідомий результат, а змінюватися можуть відносно незалежно. Поточна кількість студентів відома.",
          "items": [
            "Довіра студентів і довіра студентів до ШІ",
            "Кількість нині записаних студентів і розмір бібліотеки",
            "Рівень використання та суворість правил приватності"
          ],
          "labels": [
            "ШІ в університеті",
            "Чотири комірки"
          ]
        },
        {
          "title": "Увійди до потрібного світу",
          "prompt": "У 2036 році багато студентів користуються ШІ-наставниками, а університет обмежує збір даних. Який це світ?",
          "why": "Багато користувачів означає високий рівень використання. Обмеження даних означає суворі правила приватності.",
          "items": [
            "Високе використання + сувора приватність",
            "Низьке використання + сувора приватність",
            "Високе використання + м’яка приватність"
          ],
          "labels": [
            "ШІ-наставництво",
            "Дані студентів"
          ]
        },
        {
          "title": "Заповни картку сценарію",
          "prompt": "Яка картка допоможе команді вирішити, що робити сьогодні?",
          "why": "Використовуй спільний шаблон: назва, тип, повсякденне життя, рушії, наслідки, імовірність і дії.",
          "items": [
            "Лише назва й імовірність",
            "Назва світу, шлях до нього, наслідки й те, що робити або відстежувати",
            "Список непов’язаних припущень"
          ],
          "labels": [
            "Файл сценарію",
            "Ключові рішення"
          ]
        },
        {
          "title": "Підготуйся до кожного світу",
          "prompt": "Поєднай нотатки ради з їхньою роллю.",
          "why": "Стеж за індикатором, щоб побачити, який світ формується. Виконай корисний крок зараз і врахуй вагомі відомі факти в усіх сценаріях.",
          "items": [
            [
              "Індикатор",
              "Відстежувати частку груп, що поновили підписку на ШІ"
            ],
            [
              "Безпрограшний крок",
              "Навчити працівників захищати дані студентів"
            ],
            [
              "Наперед визначений чинник",
              "Врахувати відомий вагомий чинник у всіх світах"
            ]
          ],
          "labels": [
            "Звіт про поновлення",
            "Навчання працівників"
          ]
        }
      ]
    },
    {
      "name": "Агенти й нейронні мережі",
      "short": "Агенти ШІ",
      "goal": "Простеж дії агента й обчисли вихід мережі.",
      "notes": [
        "Агент спостерігає, вирішує й діє. Сенсор зчитує світ, а виконавчий механізм його змінює.",
        "Типи агентів: рефлекторний, на основі моделі, цілі, корисності та навчання.",
        "Нейромережа передає входи через зважені зв’язки. Втрати вимірюють помилку, зворотне поширення допомагає оновити ваги.",
        "Перцептрон додає зважені входи та зміщення. Поріг дає 0 або 1. Однією прямою XOR не розділити."
      ],
      "ref": "Матеріали IT377 і наданий слайд про перцептрон",
      "lesson": {
        "chapter": "Розділ 6 · Частина 1",
        "title": "Робот приймає одне рішення",
        "setup": "Робот-пилосос бачить стіну. Датчик повідомляє про неї, і робот повертає.",
        "reveal": "Сенсор спостерігає, правило допомагає вирішити, мотор діє. Перцептрон також отримує входи й вибирає 0 або 1.",
        "recap": "Агент спостерігає, вирішує й діє. Перцептрон зважує входи й через поріг дає 0 або 1.",
        "bridge": "Подивись, як трансформер використовує контекст для вибору наступного токена."
      },
      "examples": [
        [
          "Агент навчального календаря",
          "clock",
          "Зчитує вільні проміжки, вибирає час і додає зустріч, якщо має дозвіл."
        ],
        [
          "П’ять агентів робота-пилососа",
          "robot",
          "Робот може діяти за правилом, зберігати карту, планувати за ціллю, зважувати користь або вчитися з досвіду."
        ],
        [
          "Сенсор і виконавчий механізм",
          "robot",
          "Камера спостерігає за світом. Мотор виконує рух, а модель може допомогти вибрати дію."
        ],
        [
          "Від мозку до перцептрона",
          "brain",
          "Слайд порівнює, як мозок бачить кота, з моделлю. Ідея Розенблатта зважує входи й видає двійкове рішення."
        ],
        [
          "Входи нейронної мережі",
          "chip",
          "Дані проходять через зважені зв’язки та приховані шари до виходу. Навчання використовує помилку для поліпшення ваг."
        ],
        [
          "Приклад AND для перцептрона",
          "grid",
          "За ваг 1 і 1, зміщення −1.5 та порога z ≥ 0 пара (1, 1) дає 1, решта — 0."
        ],
        [
          "Чому XOR потребує більшого؟",
          "grid",
          "Однакові виходи XOR у протилежних кутах. Одна пряма їх не розділяє. Багатошарова мережа моделює XOR."
        ],
        [
          "Нова вправа · другий вхід",
          "sliders",
          "Використай ваги (2, −1) і зміщення −0.5. Для (0, 1) сума z = −1.5, вихід 0."
        ]
      ],
      "questions": [
        {
          "title": "Заплануй навчальну зустріч",
          "prompt": "Розташуй дії агента календаря.",
          "why": "Агент спостерігає, вирішує та діє. Камера може бути сенсором, а мотор виконує дію.",
          "items": [
            "Зчитує вільні проміжки",
            "Обирає зручний час",
            "Додає зустріч, якщо має дозвіл"
          ],
          "labels": [
            "Агент календаря",
            "Навчальна зустріч"
          ]
        },
        {
          "title": "Обери агента робота-пилососа",
          "prompt": "Поєднай тип агента з відповідною дією.",
          "why": "Рефлекс діє за правилом, модель зберігає стан, ціль спрямовує план, корисність порівнює результати, а навчання враховує досвід.",
          "items": [
            [
              "Простий рефлекторний",
              "Повертає, коли датчик бачить стіну"
            ],
            [
              "На основі моделі",
              "Зберігає карту кімнат"
            ],
            [
              "На основі цілі",
              "Планує маршрут для прибирання всіх кімнат"
            ],
            [
              "На основі корисності",
              "Зіставляє заряд батареї з площею прибирання"
            ],
            [
              "Агент, що навчається",
              "Поліпшує вибір після зворотного зв’язку"
            ]
          ],
          "labels": [
            "Робот-пилосос",
            "Кімнати"
          ]
        },
        {
          "title": "Перевір цикл навчання",
          "prompt": "Мережа помилилася. Що вимірює помилку, а що показує вплив ваг?",
          "why": "Зворотне поширення обчислює градієнт для оновлення ваг. Нелінійна активація допомагає мережі вивчати складніші правила.",
          "items": [
            "Функція втрат вимірює помилку, а зворотне поширення визначає вплив ваг.",
            "Вихід приховує помилку, а сенсор виправляє її.",
            "Зміщення вимірює помилку, а вхід виправляє всі ваги."
          ],
          "labels": [
            "Нейронна мережа",
            "Навчання"
          ]
        },
        {
          "title": "Побудуй штучний нейрон",
          "prompt": "На слайді модель, натхненна мозком. Упорядкуй кроки перцептрона.",
          "why": "Початковий перцептрон має двійкові входи й вихід. Вага визначає внесок входу, а поріг перетворює суму на рішення.",
          "items": [
            "Признач вагу кожному входу",
            "Додай зважені входи та зміщення",
            "Застосуй поріг і поверни 0 або 1"
          ],
          "labels": [
            "Побачити кота",
            "Приклад мозку",
            "Штучний нейрон"
          ]
        },
        {
          "title": "Запусти перцептрон",
          "prompt": "Входи (1, 1), ваги (2, −1), зміщення −0.5. Вихід дорівнює 1, якщо z ≥ 0. Який результат?",
          "why": "Помнож входи на ваги й додай зміщення: 2 − 1 − 0.5 = 0.5. Сума досягає порога, тому вихід 1.",
          "items": [
            "z = −0.5, вихід 0",
            "z = 0.5, вихід 1",
            "z = 1, вихід 0"
          ],
          "labels": [
            "Зважені входи",
            "Вихідний поріг"
          ]
        },
        {
          "title": "Намалюй межу XOR",
          "prompt": "Чи може одна пряма розділити два класи XOR?",
          "why": "Дві одиниці в протилежних кутах, і пряма не може відділити їх від обох нулів. Один перцептрон моделює AND або OR, а багатошарова мережа може моделювати XOR.",
          "items": [
            "Правда",
            "Неправда"
          ],
          "labels": [
            "Чотири входи XOR",
            "Одна межа"
          ]
        }
      ]
    },
    {
      "name": "Майстерня трансформера",
      "short": "Мовний ШІ",
      "goal": "Простеж, як мовна модель створює відповідь, і як її перевірити.",
      "notes": [
        "Генеративний ШІ створює новий вміст. Мовна модель вчить закономірності тексту й повторно прогнозує наступний токен.",
        "Токенізація ділить текст, векторне подання кодує токен числами, а позиція вказує його місце.",
        "Самоувага пов’язує токен із контекстом. Запит шукає, ключ допомагає зіставити, значення несе інформацію.",
        "Плавна відповідь може вигадати факти. Обґрунтування перевіряє докази, а RLHF використовує людський зворотний зв’язок."
      ],
      "ref": "Матеріали й огляди IT377 та пояснення Financial Times",
      "lesson": {
        "chapter": "Розділ 6 · Частина 2",
        "title": "Одне слово, два значення",
        "setup": "Пригадай river bank і bank loan. Слово bank те саме, але значення змінюється.",
        "reveal": "Самоувага пов’язує токен із контекстом. River вказує на берег, а loan — на гроші.",
        "recap": "Трансформер використовує контекст для побудови тексту токен за токеном. Обґрунтування перевіряє, чи докази підтримують твердження.",
        "bridge": "Скористайся повторенням, щоб пройти завдання, у яких помилився."
      },
      "examples": [
        [
          "Застосування генеративного ШІ",
          "chip",
          "Читання FT наводить приклади чатів, підказок, розпізнавання мовлення, коду, зображень і музики."
        ],
        [
          "Частини слів і позиції",
          "receipt",
          "Модель ділить запит на токени: слова або частини слів. Вона враховує їхні позиції."
        ],
        [
          "Векторні подання як ознаки",
          "city",
          "FT порівнює числа вектора з ознаками будинку й показує близькі групи слів, наприклад транспорт."
        ],
        [
          "Два значення interest",
          "book",
          "Зацікавленість темою й відсоток за гроші мають різні значення. Контекст допомагає їх розрізнити."
        ],
        [
          "Пес, кістка та слово it",
          "book",
          "FT змінює останнє слово з «голодний» на «смачний». Перше вказує на пса, друге — на кістку."
        ],
        [
          "Берег річки й банківська позика",
          "receipt",
          "Контекст розрізняє river bank — берег річки, і bank loan — банківську позику."
        ],
        [
          "Кубок і валіза",
          "book",
          "Слова про розмір і те, що предмет не вмістився, допомагають пов’язати it із кубком."
        ],
        [
          "Запит, ключ і значення",
          "search",
          "Запит шукає інформацію, ключ допомагає зіставити, а значення несе вміст для об’єднання."
        ],
        [
          "Зважений результат уваги",
          "chart",
          "Значення 8 і 4 мають ваги 0.75 та 0.25. Помнож і додай, щоб отримати 7."
        ],
        [
          "Жадібний і променевий пошук",
          "branch",
          "Жадібний пошук бере найкращий токен кожного кроку. Променевий порівнює кілька шляхів."
        ],
        [
          "Продовж речення про FT",
          "branch",
          "Читання порівнює шлях про подкасти й економіку зі шляхом про газету та дату початку. Променевий пошук порівнює фрази."
        ],
        [
          "Плавний текст із вигаданими джерелами",
          "receipt",
          "Приклади FT: неіснуючі новини, вигадані дослідження, помилкові автори й неточні біографії."
        ],
        [
          "Докази та людський зворотний зв’язок",
          "shield",
          "Grounding прив’язує відповідь до доказів. RLHF використовує людський зворотний зв’язок, щоб спрямувати поведінку моделі."
        ],
        [
          "Нова вправа · перевір посилання на книгу",
          "book",
          "Якщо модель дає назву книги й цитату, знайди книгу, звір автора й перевір підтримку твердження."
        ]
      ],
      "questions": [
        {
          "title": "Підготуй речення",
          "prompt": "Розташуй кроки роботи з текстом у трансформері.",
          "why": "Токен може бути словом або його частиною. Векторне подання — вивчений список чисел. Позиція та контекст розрізняють берег річки й фінансовий банк.",
          "items": [
            "Поділи текст на токени",
            "Подай токени векторами й додай позиції",
            "Застосуй увагу, щоб пов’язати токени з контекстом"
          ],
          "labels": [
            "Вхідне речення",
            "Мовна модель"
          ]
        },
        {
          "title": "Знайди друге значення",
          "prompt": "У прикладі Financial Times слово interest означає відсоток за кредитом або інтерес до теми. Що допомагає моделі розрізнити значення?",
          "why": "Самоувага використовує контекст. Rates указує на відсоткову ставку, а розмова про тему — на зацікавленість.",
          "items": [
            "Слова навколо кожного вживання interest",
            "Кількість читань обох речень",
            "Літера i на початку"
          ],
          "labels": [
            "Інтерес до теми",
            "Відсоткові ставки"
          ]
        },
        {
          "title": "Поєднай ролі уваги",
          "prompt": "Поєднай кожну частину механізму уваги з її роллю.",
          "why": "Порівняй запит із ключами, перетвори оцінки на ваги, а потім поєднай зважені значення.",
          "items": [
            [
              "Запит (Q)",
              "Інформація, яку шукає токен"
            ],
            [
              "Ключ (K)",
              "Допомагає оцінити відповідність токена запиту"
            ],
            [
              "Значення (V)",
              "Інформація, яку об’єднуємо за вагами"
            ]
          ],
          "labels": [
            "Запит",
            "Ключ",
            "Значення"
          ]
        },
        {
          "title": "Запусти механізм уваги",
          "prompt": "Розташуй чотири кроки обчислення уваги.",
          "why": "Оцінки ділять на квадратний корінь із розмірності ключа. Softmax формує ваги. Зважені значення дають результат.",
          "items": [
            "Порівняй запит із ключами",
            "Масштабуй оцінки",
            "Застосуй softmax, щоб сума ваг дорівнювала 1",
            "Помнож значення на ваги й додай"
          ],
          "labels": [
            "Оцінки уваги",
            "Зважена інформація"
          ]
        },
        {
          "title": "Об’єднай два значення",
          "prompt": "Ваги уваги — 0.75 і 0.25. Відповідні значення — 8 і 4. Який результат?",
          "why": "Помнож кожне значення на його вагу й додай: 0.75 × 8 + 0.25 × 4 = 7.",
          "items": [
            "6",
            "7",
            "12"
          ],
          "labels": [
            "Ваги та значення",
            "Об’єднаний результат"
          ]
        },
        {
          "title": "Обери вид уваги",
          "prompt": "Помісти кожен приклад під відповідний вид уваги.",
          "why": "Увага визначає, які позиції обмінюються інформацією. Кілька голів паралельно вчать різні зв’язки. Шари прямого поширення обробляють кожну позицію.",
          "items": [
            [
              "Самоувага",
              "Запити, ключі та значення з однієї послідовності"
            ],
            [
              "Перехресна увага",
              "Запити з однієї послідовності, ключі та значення — з іншої"
            ],
            [
              "Каузальна самоувага",
              "Токен бачить попередні токени, але не наступні"
            ]
          ],
          "labels": [
            "Позиції токенів",
            "Зв’язки уваги"
          ]
        },
        {
          "title": "Обери метод пошуку",
          "prompt": "Поєднай кожен метод зі способом вибору токенів.",
          "why": "Жадібний пошук тримає один шлях, променевий — кілька. У прикладі FT опис газети залежить від шляху, тому важлива ціла фраза.",
          "items": [
            [
              "Жадібний пошук",
              "Вибирає найімовірніший токен на кожному кроці"
            ],
            [
              "Променевий пошук",
              "Зберігає кілька шляхів і порівнює їхній розвиток"
            ],
            [
              "Прогноз наступного токена",
              "Оцінює ймовірності, додає токен і повторює"
            ]
          ],
          "labels": [
            "Оцінки наступного токена",
            "Можливі шляхи"
          ]
        },
        {
          "title": "Перевір плавну відповідь",
          "prompt": "Модель назвала дослідження та авторів, але дослідження вигадане. Чи може плавна відповідь містити галюцинацію?",
          "why": "Вигадане посилання — галюцинація. Плавний текст не доводить існування джерела.",
          "items": [
            "Правда",
            "Неправда"
          ],
          "labels": [
            "Посилання на дослідження",
            "Перевірка джерела"
          ]
        },
        {
          "title": "Підкріпи відповідь доказом",
          "prompt": "Яка дія прив’язує твердження про дослідження до доказу, який можна перевірити?",
          "why": "Обґрунтування (grounding) перевіряє, що джерело існує й підтримує твердження. RLHF спрямовує поведінку моделі за людським зворотним зв’язком.",
          "items": [
            "Знайди оригінал дослідження, перевір назву й авторів та прочитай уривок, щоб звірити з твердженням.",
            "Попроси модель писати впевненіше.",
            "Скористайся людськими вподобаннями для зміни звичної поведінки моделі."
          ],
          "labels": [
            "Твердження",
            "Оригінальне дослідження"
          ]
        }
      ]
    }
  ]
};

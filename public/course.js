// Keep question indices stable for saved games. Source keys are documented in sources.js.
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
      "The Futures Cone shows more outcomes further ahead. Systems thinking connects parts. Future shock is confusion from fast change.",
      "The study tracked profitability and market capitalisation growth separately over seven years."
    ],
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
        "why": "Foresight explores a range of possible futures so we can prepare and make better choices today.",
        "source": "*1.3"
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
        "why": "The study shows a link. It does not prove that foresight alone caused higher profits. The lecture also shows how a confident expert prediction can fail.",
        "source": "1.4 1.2"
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
        "why": "The team made an object from an imagined future. People can use it to discuss what life there might be like.",
        "source": "*1.5-6"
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
        "why": "Fast change can confuse us. Systems thinking connects parts, and the cone shows how the range of futures grows.",
        "source": "1.7 2.1-2"
      },
      {
        "type": "match",
        "title": "Read the study",
        "prompt": "Match each result to what the figure actually measures in the lecture.",
        "visual": {
          "icons": [
            "chart",
            "clock"
          ],
          "labels": [
            "2008",
            "2015"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "33% higher",
            "Profitability compared with average firms"
          ],
          [
            "200% higher",
            "Growth in market capitalisation compared with average firms"
          ],
          [
            "Seven years",
            "Time between the 2008 and 2015 measurements"
          ]
        ],
        "answer": null,
        "why": "The researchers compared preparedness with later performance. A growth rate and a company’s total value measure different things.",
        "source": "1.4",
        "caseStudy": true
      },
      {
        "type": "choice",
        "title": "Choose a time horizon",
        "prompt": "Two departments disagree about next year’s budget. Why might IFTF ask them to imagine the campus in ten years?",
        "visual": {
          "icons": [
            "university",
            "clock"
          ],
          "labels": [
            "Budget today",
            "Campus in ten years"
          ],
          "kind": "flow"
        },
        "items": [
          "Longer forecasts always have smaller errors.",
          "A decade is the only valid planning period.",
          "A longer view can ease today’s disputes and make room for major changes."
        ],
        "answer": 2,
        "why": "A decade gives changes time to grow. It can help the team agree on a desirable direction while there is still time to act.",
        "source": "*1.3-4",
        "caseStudy": true
      },
      {
        "type": "drop",
        "title": "Open the food museum",
        "prompt": "Place the idea behind each imagined object next to its exhibit.",
        "visual": {
          "icons": [
            "fridge",
            "receipt"
          ],
          "labels": [
            "Kitchen",
            "Exhibits"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Microbiome game",
            "A sensor and food choices help collect varied microbes"
          ],
          [
            "Churchill’s Carnery",
            "Grow a cut of meat without raising a whole animal"
          ],
          [
            "Clever Kitchen Agents",
            "Appliances compare offers and place orders"
          ]
        ],
        "answer": null,
        "why": "Each exhibit turns a present development into something visitors can question. Who controls the sensor data or the order?",
        "source": "1.5-6",
        "caseStudy": true
      }
    ],
    "examples": [
      [
        "Tesla's wireless vision",
        "phone",
        "The lecture attributes a vision of personal wireless messages to Tesla in 1909. Check the original before quoting the date or wording."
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
        "In the lecture sample, vigilant firms had about 33% higher profitability and 200% higher growth in market capitalisation than average firms. This is an association."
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
      ],
      [
        "Who counts as vigilant?",
        "clock",
        "A firm compares how much foresight its environment requires with how mature its practices are. A good fit is the focus of the study."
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
    },
    "exampleSources": [
      "1.1-2",
      "1.2",
      "1.4",
      "1.4",
      "1.5",
      "1.5",
      "1.6",
      "*1.5-6",
      "*1.3-4",
      "1.4"
    ],
    "reading": "1.1-7 2.1-2"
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
      "Follow a clue to its original source and save dated examples.",
      "A fair judgement names both the benefit and who could be left out."
    ],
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
        "why": "A signal is an early clue. A driver explains the change. A forecast asks how it might grow. A scenario shows life in one possible world.",
        "source": "2.2"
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
        "why": "The sale is one real event we can check. One event can be a signal.",
        "source": "2.6-7"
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
        "why": "A pattern repeats. A trend has a direction over time. A driver explains why the change is happening.",
        "source": "*2.2-3 2.7"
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
        "why": "The farm trial, the law and the public design reveal are real events. A proposed city can be a signal when the design is shown.",
        "source": "2.4-6"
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
        "why": "First describe the shift. Then find its cause, imagine what it could become, and discuss the benefits and risks.",
        "source": "2.6"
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
        "why": "The reported event is the clue. The article helps you find it. The lecture also uses a Mars Base visit site and a working-memory study as real clues.",
        "source": "2.3-6"
      },
      {
        "type": "choice",
        "title": "A floating city headline",
        "prompt": "A headline says a floating city will house thousands. What can a signal scanner verify from the Oceanix example?",
        "visual": {
          "icons": [
            "city",
            "search"
          ],
          "labels": [
            "Oceanix",
            "Evidence"
          ],
          "kind": "flow"
        },
        "items": [
          "Thousands already live there.",
          "A design was presented at a UN discussion.",
          "Every coastal city will adopt the design."
        ],
        "answer": 1,
        "why": "The public presentation happened. Capacity and survival in storms are claims about the proposed design that need separate evidence.",
        "source": "2.4-6",
        "caseStudy": true
      },
      {
        "type": "order",
        "title": "Build a signal log",
        "prompt": "You have no topic leads yet. Follow the trail from a broad search to a record you can revisit.",
        "visual": {
          "icons": [
            "search",
            "book"
          ],
          "labels": [
            "Search",
            "Log"
          ],
          "kind": "flow"
        },
        "items": [
          "Search for the future of clothing",
          "Follow a specific jacket mentioned in the results",
          "Check its launch date against the original announcement",
          "Save the event, date and source for later comparison"
        ],
        "answer": null,
        "why": "Following a small detail to a more specific source is the rabbit-hole method. Dates and repeat scans help detect patterns.",
        "source": "*2.7",
        "caseStudy": true
      },
      {
        "type": "choice",
        "title": "Debate the virtual runway",
        "prompt": "Which comment answers “Do we want this future?” with a benefit, a risk and a reasoned position?",
        "visual": {
          "icons": [
            "jacket",
            "people"
          ],
          "labels": [
            "Digital show",
            "Access"
          ],
          "kind": "flow"
        },
        "items": [
          "Open the show globally, with a low-data option so slow connections do not exclude students.",
          "Avatar sales may double in ten years if more brands join.",
          "Digital identity and gaming culture drive demand for outfits."
        ],
        "answer": 0,
        "why": "The last question asks for a judgement. Defend either position by weighing who gains access and who could be left out.",
        "source": "*2.6-7",
        "caseStudy": true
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
      ],
      [
        "Rabbit-hole search",
        "search",
        "Follow a small detail to a launch or trial, check dates and save it. Set an RSS feed to catch later developments."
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
    },
    "exampleSources": [
      "2.4",
      "2.4-5",
      "2.5",
      "2.5",
      "2.5-6",
      "2.6-7",
      "*2.2 2.6-7",
      "2.7",
      "*2.3",
      "2.7"
    ],
    "reading": "2.1-7"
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
      "Smart clothes can receive data, take an action, or change what a person feels or does.",
      "Ask who controls the rules and data, who can challenge an error and who bears responsibility."
    ],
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
        "why": "Drivers can affect the whole world or one setting. The last set of clues points to a shift from human decisions to more decisions made by algorithms.",
        "source": "3.2"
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
        "why": "The phone sends match data to the shirt. The shirt sends information to the fan through touch.",
        "source": "3.3"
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
        "why": "Both items give a cue that changes what a person does. The connected wardrobe and the dress that reacts to stress also show clothes taking a more active role.",
        "source": "3.3-4"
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
        "why": "Start with several real examples. A clear driver explains what they share and which way things are moving.",
        "source": "3.5"
      },
      {
        "type": "order",
        "title": "Trace the changing wardrobe",
        "prompt": "Put the lecture’s three shifts in order of increasing influence on the wearer.",
        "visual": {
          "icons": [
            "shoe",
            "jacket"
          ],
          "labels": [
            "Connected objects",
            "Influence"
          ],
          "kind": "flow"
        },
        "items": [
          "Ordinary garments become connected",
          "Connected garments begin to make decisions",
          "Clothes move from showing feelings to shaping them"
        ],
        "answer": null,
        "why": "A navigation shoe receives data. An unused item might initiate a sale. A sports top can prompt a change in breathing.",
        "source": "3.4",
        "caseStudy": true
      },
      {
        "type": "drop",
        "title": "Inspect the prototypes",
        "prompt": "Connect each wearable to the data or mechanism that makes it work.",
        "visual": {
          "icons": [
            "phone",
            "jacket"
          ],
          "labels": [
            "Data",
            "Response"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Lechal",
            "A navigation app sends a left or right cue over Bluetooth"
          ],
          [
            "Connected wardrobe",
            "RFID tags track how often an item is worn"
          ],
          [
            "Chromat",
            "A dress expands in response to stress signals"
          ],
          [
            "Vitali",
            "A vibration and app guide a breathing exercise"
          ]
        ],
        "answer": null,
        "why": "The wardrobe was a research idea. A public demonstration or campaign can count as a signal before a product is widely sold.",
        "source": "3.3-4",
        "caseStudy": true
      },
      {
        "type": "choice",
        "title": "Who can challenge the decision?",
        "prompt": "A hiring tool rejects an applicant by mistake. Which question examines the shift in power identified in the drivers lecture?",
        "visual": {
          "icons": [
            "chip",
            "people"
          ],
          "labels": [
            "Hiring tool",
            "Responsibility"
          ],
          "kind": "flow"
        },
        "items": [
          "How fast did the software load?",
          "Who sets the rejection rules and who can overturn the result?",
          "How many jobs were advertised last month?"
        ],
        "answer": 1,
        "why": "An algorithm can move control to whoever sets its rules. Asking who can review a decision reveals how responsibility is shared.",
        "source": "*3.2 3.5",
        "caseStudy": true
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
        "In a research concept, RFID tags track wear. A neglected garment might text its owner or offer itself for donation or sale. Mass adoption is unproven."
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
      ],
      [
        "Power in algorithmic decisions",
        "people",
        "If a system screens applicants, ask who controls the criteria, who is responsible for errors and who has the skills to question the result."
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
    },
    "exampleSources": [
      "3.2",
      "3.2",
      "3.2",
      "3.3",
      "3.3",
      "3.4",
      "3.4",
      "3.4",
      "3.2-3",
      "*3.2",
      "3.2"
    ],
    "reading": "3.1-5"
  },
  {
    "name": "Forecasting and Food",
    "short": "Forecasting",
    "icon": "chart",
    "goal": "Choose a forecast method, then test a future meal.",
    "notes": [
      "A forecast says what could happen under clear assumptions. A structural break can make old data less useful.",
      "The four methods use past data, expert views, system models, or several possible worlds.",
      "Combine at least three signals in the same area. Explain how they interact, state the shift, then describe daily life by a specific date.",
      "Possible asks if there is a real path. Plausible asks if evidence supports it. Provocative asks what it makes us rethink.",
      "Test all three criteria, revise the weakest and ask who gains, who loses and whether we want that future."
    ],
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
        "why": "The old link stopped holding. A trend line that uses that link can give a poor forecast after the break.",
        "source": "4.3"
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
        "why": "Delphi uses several rounds, anonymous answers and controlled feedback. Experts can still share the same bias.",
        "source": "4.4"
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
        "why": "Correct maths cannot fix a wrong assumption. The lecture uses the housing crisis as an example.",
        "source": "4.5"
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
        "why": "Past data can extend a trend. System models link variables. Feedback returns to the start. Scenarios test a plan in several worlds.",
        "source": "*4.3-6"
      },
      {
        "type": "order",
        "title": "Build the future kitchen",
        "prompt": "Order the three broad stages of a combinatorial forecast before applying the detailed checklist.",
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
          "Identify key signals",
          "Analyse how they interact",
          "Model possible outcomes"
        ],
        "answer": null,
        "why": "Carbon labels could guide the ingredients a printer uses. VR may then affect perceived taste. Whether the cow simulation changed meat consumption was still open.",
        "source": "4.7-9"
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
        "why": "A working printer makes a path possible. Cost and time affect how plausible wide use is. The taste question challenges our idea of free choice.",
        "source": "*4.2 4.9"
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
        "why": "The date sets a time frame. The labels and printable meals show a real change. Cost explains what could slow it.",
        "source": "*4.9"
      },
      {
        "type": "choice",
        "title": "Restore the air traffic index",
        "prompt": "Set 2019 revenue passenger kilometres (RPK) to 100. The reading reports a drop of about 66% in 2020. What is the new index?",
        "visual": {
          "icons": [
            "plane",
            "chart"
          ],
          "labels": [
            "RPK 100",
            "2020"
          ],
          "kind": "flow"
        },
        "items": [
          "66",
          "94",
          "34"
        ],
        "answer": 2,
        "why": "100 × (1 − 0.66) = 34. The 66 measures what was lost. Even the earlier fit of R² = 0.984 did not guarantee a stable relationship with GDP.",
        "source": "*4.3",
        "caseStudy": true
      },
      {
        "type": "choice",
        "title": "Challenge the Delphi panel",
        "prompt": "After three anonymous rounds, robot makers agree on a launch date. None has studied household budgets. What is the main risk?",
        "visual": {
          "icons": [
            "people",
            "robot"
          ],
          "labels": [
            "Three rounds",
            "Home robot"
          ],
          "kind": "flow"
        },
        "items": [
          "A shared blind spot about affordability",
          "Participants know each other’s names",
          "There was only a single round"
        ],
        "answer": 0,
        "why": "Anonymous feedback can reduce pressure. If all experts overlook the same barrier, agreement can still lead to an implausible date.",
        "source": "*4.4",
        "caseStudy": true
      },
      {
        "type": "match",
        "title": "What did VR actually show?",
        "prompt": "Classify each statement by its evidence in the food lecture.",
        "visual": {
          "icons": [
            "goggles",
            "cow"
          ],
          "labels": [
            "Perception",
            "Behaviour"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Reported finding",
            "Identical cheese seemed more pungent in a virtual barn"
          ],
          [
            "Open question",
            "Would seeing life as a cow reduce meat consumption?"
          ],
          [
            "Unsupported leap",
            "VR can completely replace the flavour of any meal"
          ]
        ],
        "answer": null,
        "why": "Cornell tested perceived intensity in different settings. The Stanford example asked a different question about later behaviour. Its outcome was still pending in the reading.",
        "source": "4.8",
        "caseStudy": true
      },
      {
        "type": "order",
        "title": "Write a forecast for the cafeteria",
        "prompt": "Use the six-step checklist from the end of the lecture.",
        "visual": {
          "icons": [
            "search",
            "branch",
            "people"
          ],
          "labels": [
            "Signals",
            "Interaction",
            "Impact"
          ],
          "kind": "flow"
        },
        "items": [
          "Choose three or more signals in the same area",
          "Find how they enable or limit one another",
          "Name the combined shift from X to Y",
          "Describe daily life at a specific future date",
          "Test possible, plausible and provocative, then revise",
          "Ask who gains, who loses and whether we want it"
        ],
        "answer": null,
        "why": "The combined shift explains what emerges from the interaction. Testing the forecast and judging its consequences are separate steps.",
        "source": "4.9",
        "caseStudy": true
      },
      {
        "type": "drop",
        "title": "Choose a forecasting method",
        "prompt": "Route each brief to the method that fits the evidence available.",
        "visual": {
          "icons": [
            "chart",
            "sliders"
          ],
          "labels": [
            "Evidence",
            "Method"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Trend extrapolation",
            "Extend a stable sales series by one year"
          ],
          [
            "Delphi",
            "Ask experts privately in rounds where records are scarce"
          ],
          [
            "System modelling",
            "Simulate feedback between energy costs and demand"
          ],
          [
            "Scenario planning",
            "Stress-test one plan in several different futures"
          ]
        ],
        "answer": null,
        "why": "Stable data can support extrapolation. Structured expert feedback helps with sparse data. Models capture relationships. Scenarios test decisions when conditions could change sharply.",
        "source": "4.3-6",
        "caseStudy": true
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
        "The main forecast imagines software shaping taste, nutrition and carbon impact in the early 2040s. The reading also mentions an earlier version set around 2035."
      ],
      [
        "New practice · Try a slow rollout",
        "printer",
        "Suppose only some restaurants can pay for food printers. Ask what evidence would support wider use by the proposed date."
      ],
      [
        "Inside Delphi",
        "people",
        "Anonymous questionnaires, repeated rounds, a statistical summary and controlled feedback help experts reconsider their estimates. A panel can still share a bias."
      ],
      [
        "Food forecast scorecard",
        "tag",
        "The reading rates possibility and provocation high, plausibility medium to high. Cost, food traditions and trust in printed food can slow adoption."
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
    },
    "exampleSources": [
      "4.3",
      "4.4",
      "4.4-5",
      "4.5",
      "*4.4-5",
      "4.7",
      "4.8",
      "4.8",
      "4.8",
      "4.9",
      "*4.9",
      "4.4",
      "4.9"
    ],
    "reading": "4.1-9"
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
      "Try the same decision in several worlds and see where it works.",
      "Watch for anchoring on today, selecting only confirming evidence and staying silent for the sake of group agreement."
    ],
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
        "why": "A different rule changes what people do each day. A small number change can leave the world much the same.",
        "source": "*5.2"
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
        "why": "A trend gives a baseline, alternatives explore uncertainty, a normative scenario works toward a goal, and a wild card tests how well a team handles a rare shock.",
        "source": "5.3-4"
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
        "why": "Backcasting is the method of planning back from a desired outcome. The normative scenario describes that desired future and its path.",
        "source": "5.4"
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
        "why": "Scenarios reveal where a plan can fail. Test each option across worlds. Teams also use this to plan flexible products, prepare for shocks and build shared goals.",
        "source": "5.4-5"
      },
      {
        "type": "match",
        "title": "Spot the planning bias",
        "prompt": "The council is preparing for 2036. Diagnose each habit.",
        "visual": {
          "icons": [
            "people",
            "search"
          ],
          "labels": [
            "Council",
            "Bias"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Anchoring on the present",
            "We use today’s rules unchanged as our only future."
          ],
          [
            "Confirmation bias",
            "We keep only interviews that support our proposal."
          ],
          [
            "Groupthink",
            "I see a problem but stay silent to preserve agreement."
          ]
        ],
        "answer": null,
        "why": "Comparing several worlds gives the group a reason to challenge its starting point, seek conflicting evidence and invite dissent.",
        "source": "*5.1",
        "caseStudy": true
      },
      {
        "type": "choice",
        "title": "Repair a contradiction",
        "prompt": "The city has a strict carbon cap and very cheap electricity. What would make the story internally consistent?",
        "visual": {
          "icons": [
            "bolt",
            "factory"
          ],
          "labels": [
            "Power price",
            "Carbon cap"
          ],
          "kind": "flow"
        },
        "items": [
          "Give the scenario a higher probability.",
          "Explain how surplus solar power meets demand under the cap.",
          "Change the scenario name to Green City."
        ],
        "answer": 1,
        "why": "A cause must connect the conditions. A credible source of low-carbon supply can explain how a strict cap coexists with cheap electricity.",
        "source": "*5.2",
        "caseStudy": true
      },
      {
        "type": "choice",
        "title": "Learn from the oil shock",
        "prompt": "What made Shell’s earlier exploration of a price jump useful when the 1973 shock arrived, according to the reading?",
        "visual": {
          "icons": [
            "chart",
            "branch"
          ],
          "labels": [
            "Price shock",
            "Readiness"
          ],
          "kind": "flow"
        },
        "items": [
          "It proved that one exact price was certain.",
          "It prevented the shock from affecting oil markets.",
          "Planners had already considered how to respond to a sharp rise."
        ],
        "answer": 2,
        "why": "The value of scenario planning lies in how it changes decisions. A forecast can supply numbers for a world where the old assumptions fail.",
        "source": "5.2-4",
        "caseStudy": true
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
      ],
      [
        "Five checks for a story",
        "book",
        "Could it happen? Do the details fit together? Does it differ in structure? Does it affect a decision? Does it challenge an assumption?"
      ],
      [
        "Stakeholders at the table",
        "people",
        "Involve people who can influence a decision and those it affects. Building scenarios together helps them discuss uncertainty in shared terms."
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
    },
    "exampleSources": [
      "5.3",
      "5.1",
      "5.3-4",
      "5.4",
      "*5.4-5",
      "*5.1-3",
      "5.5",
      "5.2",
      "*5.2",
      "5.2",
      "5.5 5.9"
    ],
    "reading": "5.1-5"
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
      "Write a short card for each world. Then pick an action that helps in every world and a sign to watch.",
      "Keep high-impact, fairly certain changes in every world. Set aside low-impact factors."
    ],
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
        "why": "The firm can work on horizons at the same time. H1 protects the core. H2 tries an expansion. H3 explores new options.",
        "source": "5.5-6"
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
        "why": "The cone gets wider over time. A future can be preferable without being probable. Students can want a free AI tutor, but funding and rules affect how likely it is.",
        "source": "5.6"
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
        "why": "PESTLE covers outside factors. A team's own strengths or weaknesses are a better fit for SWOT.",
        "source": "*5.7"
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
        "why": "These factors can both have a large impact, and their futures are uncertain. Pick axes that can vary independently. The number already enrolled is known.",
        "source": "*5.4 5.8"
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
        "why": "Many students using the tool means high use. Limits on data collection mean strong privacy rules.",
        "source": "*5.4"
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
        "why": "Use the same template across worlds: name and type, daily life, drivers, effects on the team and its project, likelihood, and key actions.",
        "source": "5.8"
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
            "Carry a high-impact, fairly certain change into every world"
          ]
        ],
        "answer": null,
        "why": "A signpost tells you which world may be forming. A no-regret move helps across worlds. Include high-impact, low-uncertainty developments in every world.",
        "source": "*5.8-9"
      },
      {
        "type": "drop",
        "title": "Filter the PESTLE list",
        "prompt": "The council rated four factors. Decide where each belongs.",
        "visual": {
          "icons": [
            "grid",
            "search"
          ],
          "labels": [
            "Outside forces",
            "Screening"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Every scenario",
            "A high-impact demographic shift is fairly certain"
          ],
          [
            "Candidate axis",
            "Future regulation has high impact and high uncertainty"
          ],
          [
            "Set aside",
            "A highly uncertain trend has negligible impact"
          ],
          [
            "Internal review",
            "Our own team lacks data skills"
          ]
        ],
        "answer": null,
        "why": "Rank external factors by impact and uncertainty. An internal weakness belongs in an internal assessment such as SWOT.",
        "source": "*5.7-8",
        "caseStudy": true
      },
      {
        "type": "order",
        "title": "Zoom out from campus",
        "prompt": "Order the layers in the lecture’s onion diagram from the centre outwards.",
        "visual": {
          "icons": [
            "university",
            "globe"
          ],
          "labels": [
            "Centre",
            "Outer ring"
          ],
          "kind": "flow"
        },
        "items": [
          "Organisation and its own resources",
          "Market and customers",
          "Industry, suppliers and competitors",
          "Wider operating environment"
        ],
        "answer": null,
        "why": "A university sits within a market and an industry. Demographic, political and ecological forces act across the outer environment.",
        "source": "5.7",
        "caseStudy": true
      },
      {
        "type": "match",
        "title": "Complete the scenario template",
        "prompt": "Assign each note to its place in the scenario file.",
        "visual": {
          "icons": [
            "book",
            "people"
          ],
          "labels": [
            "Scenario card",
            "Project"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Drivers and causes",
            "A rise in energy costs led to local computing limits"
          ],
          [
            "Project implications",
            "The prototype now needs a lower-power mode"
          ],
          [
            "Likelihood",
            "The team rates this world as medium probability"
          ],
          [
            "Actions and insights",
            "Test the low-power mode this term and track costs"
          ]
        ],
        "answer": null,
        "why": "Name and type each scenario. Describe daily life in the present tense and include effects on both the organisation and its project. A likelihood rating still leaves other worlds worth testing.",
        "source": "*5.8-9",
        "caseStudy": true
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
        "In this campus exercise, subscription renewals and a draft data policy are signposts that help us tell which world is developing."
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
      ],
      [
        "From PESTLE to axes",
        "grid",
        "Use evidence for three to five factors per letter. Prioritise impact and uncertainty. Select two critical uncertainties that can vary independently."
      ],
      [
        "Eight fields for one scenario",
        "book",
        "Give the name, type and present-tense story. Describe effects on the organisation and the project separately. Add drivers, likelihood and actions."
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
    },
    "exampleSources": [
      "5.5-6",
      "*5.7",
      "5.7",
      "*5.4",
      "5.8",
      "*5.9",
      "*5.9",
      "*5.4",
      "5.7-8",
      "5.8"
    ],
    "reading": "5.4-9"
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
      "A perceptron adds weighted inputs and a bias. A threshold gives 0 or 1. A single straight boundary cannot separate the two XOR classes.",
      "Slide 11 uses a strict threshold. The city project shows how several agents share work. Agent types, backpropagation and XOR are extra practice."
    ],
    "questions": [
      {
        "type": "order",
        "title": "Add a study task",
        "prompt": "A Telegram user asks the n8n task manager to add a study task. Put the agent’s actions in order.",
        "visual": {
          "icons": [
            "phone",
            "book"
          ],
          "labels": [
            "Telegram",
            "Task table"
          ],
          "kind": "flow"
        },
        "items": [
          "Read the incoming message",
          "Choose the add_task tool",
          "Create the new task in the table"
        ],
        "answer": null,
        "why": "The trigger delivers the request. The agent picks a tool for the intent. list_task would show open tasks, while close_task would mark one complete.",
        "source": "*N.1"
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
        "why": "Reflex uses a rule. A model keeps state. A goal guides the plan. Utility compares results. Learning improves from experience.",
        "source": "X"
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
        "why": "Loss measures the error. Backpropagation finds the gradient, which helps the training method update the weights. Nonlinear activations help a network learn more complex rules.",
        "source": "X"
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
        "why": "On slide 11, binary inputs carry weights. A sum above the threshold gives 1. Equality or a lower sum gives 0.",
        "source": "S.11"
      },
      {
        "type": "choice",
        "title": "Run a perceptron",
        "prompt": "Inputs are (1, 1), weights are (2, −1), and bias is −0.5. Output is 1 when z > 0. What does it return?",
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
        "why": "Multiply each input by its weight and add the bias. 2 − 1 − 0.5 = 0.5. The sum exceeds zero, so the output is 1.",
        "source": "*S.11"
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
        "why": "The two 1s are in opposite corners. No straight line can split them from both 0s. One perceptron can model AND or OR, while a network with more layers can model XOR.",
        "source": "X"
      },
      {
        "type": "choice",
        "title": "Test the exact threshold",
        "prompt": "Use slide 11’s strict rule. Inputs are (1, 1), weights are (2, −1), bias is −1. Output is 1 only if z > 0. What happens?",
        "visual": {
          "icons": [
            "chip",
            "sliders"
          ],
          "labels": [
            "Weighted sum",
            "Threshold 0"
          ],
          "kind": "flow"
        },
        "items": [
          "z = 0, output 0",
          "z = 0, output 1",
          "z = 1, output 1"
        ],
        "answer": 0,
        "why": "2 × 1 − 1 × 1 − 1 = 0. Equality fails a strict greater-than test. Check the comparison sign before applying a step function.",
        "source": "*S.11",
        "caseStudy": true
      },
      {
        "type": "order",
        "title": "Verify a city request",
        "prompt": "A resident reports a broken streetlight without an address. Order the successful path in the n8n exercise.",
        "visual": {
          "icons": [
            "phone",
            "city"
          ],
          "labels": [
            "Message",
            "Ticket"
          ],
          "kind": "flow"
        },
        "items": [
          "Ask for the missing address",
          "Separate the house number and normalise the street",
          "Verify the address within Al-Khalil",
          "Register the verified request with a unique ticket ID",
          "Send confirmation with the ID and category"
        ],
        "answer": null,
        "why": "A missing address requires a follow-up. If verification fails, explain the failure and leave the request unregistered.",
        "source": "N.2-3",
        "caseStudy": true
      },
      {
        "type": "drop",
        "title": "Route an outage report",
        "prompt": "A city team needs help during an outage. Match each specialist with its task in the project example.",
        "visual": {
          "icons": [
            "city",
            "branch"
          ],
          "labels": [
            "City services",
            "Agent network"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Citizen services",
            "Register and classify the complaint"
          ],
          [
            "Grid monitoring",
            "Identify affected areas from grid conditions"
          ],
          [
            "Route optimisation",
            "Suggest suitable routes"
          ],
          [
            "Repair dispatch",
            "Organise a crew and track repairs"
          ]
        ],
        "answer": null,
        "why": "A coordination agent passes requests between modules. The network view shows which agent sent information and which task was delegated.",
        "source": "P.7 P.11",
        "caseStudy": true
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
        "With weights (1, 1), bias −1.5 and a rule of z > 0, (1, 1) gives 1 and the other inputs give 0."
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
      ],
      [
        "n8n and city reports",
        "phone",
        "Extract details, ask for any missing address, normalise and verify it in Al-Khalil. Register valid requests and alert the operator for urgent cases."
      ],
      [
        "A multi-agent city",
        "city",
        "A citizen services agent classifies a report. A coordinator delegates work to grid, transport or repair specialists. The network shows the handoffs."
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
    },
    "exampleSources": [
      "X",
      "X",
      "X",
      "S.11",
      "S.11 X",
      "*S.11",
      "X",
      "*S.11",
      "N.1-3",
      "P.7 P.11"
    ],
    "reading": "S.11 N.1-3 P.7 P.11 X"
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
      "A fluent reply can invent facts. Grounding checks evidence. RLHF uses human feedback to guide behaviour.",
      "The reading covers context, decoding and verification. The detailed attention calculations and variants are extra practice."
    ],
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
        "why": "A token can be a word or part of one. An embedding is a list of learned numbers. Position and nearby words help the model tell a river bank from a bank loan.",
        "source": "G.11"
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
        "why": "Self-attention uses words around a token to help find its meaning. Rates point to money. Hearing about a topic can point to curiosity.",
        "source": "F G.11"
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
        "why": "Compare a query with the keys. Use the scores to make weights, then combine the values.",
        "source": "X"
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
        "why": "The scores are scaled by the square root of the key size. Softmax makes weights. The weighted values give the result.",
        "source": "X"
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
        "why": "Multiply each value by its weight, then add: 0.75 × 8 + 0.25 × 4 = 7.",
        "source": "X"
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
        "why": "Attention controls which positions can share information. Multi-head attention can learn several kinds of links in parallel. Feed-forward layers process each position.",
        "source": "X"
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
        "why": "Greedy keeps one path. Beam keeps several candidates. Both use the model's next-token scores. In the FT example, the paths describe the Financial Times in different ways, so the whole phrase matters.",
        "source": "F G.12"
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
        "why": "A made-up reference is a hallucination. Smooth language does not prove that a source is real.",
        "source": "G.12"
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
        "why": "Grounding checks that the source exists and backs the claim. RLHF uses human feedback to improve the model's behaviour.",
        "source": "G.12"
      },
      {
        "type": "choice",
        "title": "Training or writing?",
        "prompt": "A student says parallel training means a language model writes an entire reply at once. Which explanation fits the reading?",
        "visual": {
          "icons": [
            "chip",
            "book"
          ],
          "labels": [
            "Training",
            "Generation"
          ],
          "kind": "flow"
        },
        "items": [
          "Every training step must wait for generated text.",
          "Training can process many positions together. Autoregressive writing adds one token, then predicts again.",
          "The model chooses the final token before it sees the prompt."
        ],
        "answer": 1,
        "why": "A transformer can train across positions in parallel. During autoregressive generation the next prediction depends on the continuation already chosen.",
        "source": "G.11 F",
        "caseStudy": true
      },
      {
        "type": "match",
        "title": "Investigate a polished citation",
        "prompt": "A tutor invents a paper. Separate the problem from two ways of improving answers.",
        "visual": {
          "icons": [
            "people",
            "search"
          ],
          "labels": [
            "Human rankings",
            "Evidence"
          ],
          "kind": "flow"
        },
        "items": [
          [
            "Hallucination",
            "A convincing title refers to a paper that never existed"
          ],
          [
            "Grounding",
            "Retrieve the paper and check that a passage supports the claim"
          ],
          [
            "RLHF",
            "Use human rankings of alternative answers to guide training"
          ]
        ],
        "answer": null,
        "why": "Preference feedback can shape behaviour. A preferred answer can still contain a false claim, so inspect the evidence for that specific claim.",
        "source": "*G.12",
        "caseStudy": true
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
        "Crane on a building site",
        "factory",
        "A crane lifting a steel beam is a machine. A crane spreading its wings is a bird. The surrounding words change the reading."
      ],
      [
        "Query, key and value",
        "search",
        "A query looks for a kind of information. Keys help match it. Values carry the content that gets combined."
      ],
      [
        "A weighted attention result",
        "chart",
        "In this exercise the values are 8 and 4 with weights 0.75 and 0.25. Multiply each pair and add to get 7."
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
      ],
      [
        "RNN and transformer",
        "chip",
        "A recurrent network processes the sequence step by step. A transformer can train on many positions in parallel, while autoregressive generation still adds one token at a time."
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
    },
    "exampleSources": [
      "F",
      "F G.11",
      "F",
      "F G.11",
      "F",
      "*G.11",
      "G.11",
      "X",
      "X",
      "G.12",
      "F",
      "F",
      "G.12",
      "*G.12",
      "G.11 F"
    ],
    "reading": "F G.11-12 X"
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
        "مخروط المستقبلات بيورجي نتائج أكثر كل ما نظرنا أبعد. التفكير النظمي بيربط الأجزاء. صدمة المستقبل هي ارتباك من سرعة التغيّر.",
        "الدراسة تابعت الربحية ونموّ القيمة السوقية كمؤشّرين منفصلين خلال سبع سنوات."
      ],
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
          "المحاضرة بتنسب لتسلا فكرة الرسائل اللاسلكية الشخصية سنة 1909. راجع المصدر الأصلي قبل اقتباس النص أو التاريخ."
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
          "بعيّنة المحاضرة، كانت ربحية الشركات المستعدّة أعلى بنحو 33% ونموّ قيمتها السوقية أعلى بنحو 200% من المتوسط. هاي علاقة إحصائية."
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
        ],
        [
          "مين الشركة المستعدّة؟",
          "clock",
          "بتقارن الشركة حاجة بيئتها للاستشراف مع نضج ممارساتها. التوافق بينهم محور الدراسة."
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
        },
        {
          "title": "اقرأ نتائج الدراسة",
          "prompt": "طابق كل رقم مع الشيء اللي قاسه في دراسة المحاضرة.",
          "why": "قارن الباحثون الاستعداد بأداء الشركات لاحقًا. فرّق بين نموّ القيمة السوقية وقيمة الشركة نفسها.",
          "items": [
            [
              "أعلى بنسبة 33%",
              "الربحية مقارنة بالشركات المتوسّطة"
            ],
            [
              "أعلى بنسبة 200%",
              "نموّ القيمة السوقية مقارنة بالشركات المتوسّطة"
            ],
            [
              "سبع سنوات",
              "الفترة بين قياسي 2008 و2015"
            ]
          ],
          "labels": [
            "2008",
            "2015"
          ]
        },
        {
          "title": "اختَر أفق التخطيط",
          "prompt": "قسمين مختلفين على ميزانية السنة الجاي. ليش معهد المستقبل IFTF ممكن يطلب منهم يتخيّلوا الجامعة بعد عشر سنين؟",
          "why": "عقد كامل بعطي التغيّر وقت يكبر. ممكن يساعد الفريق يتّفق على مستقبل مرغوب وهو لسه قادر يشتغل لتحقيقه.",
          "items": [
            "التوقّع الأبعد دايمًا خطؤه أقل.",
            "عشر سنين هي المدّة الوحيدة الصحيحة للتخطيط.",
            "الأفق الأبعد بخفّف الخلاف الآني وبترك مجال لتغيّرات كبيرة."
          ],
          "labels": [
            "ميزانية اليوم",
            "الجامعة بعد عشر سنين"
          ]
        },
        {
          "title": "افتح متحف الطعام",
          "prompt": "حطّ الفكرة خلف كل قطعة متخيّلة عند المعروض المناسب.",
          "why": "كل قطعة بتحوّل تطوّر حالي لفكرة بنقدر نناقشها. مين بتحكّم ببيانات المستشعر أو بطلب الشراء؟",
          "items": [
            [
              "لعبة الميكروبيوم",
              "مستشعر وخيارات طعام لجمع ميكروبات متنوّعة"
            ],
            [
              "مطعم تشرشل",
              "تنمية قطعة لحم دون تربية حيوان كامل"
            ],
            [
              "وكلاء المطبخ الأذكياء",
              "أجهزة بتقارن العروض وبتطلب المشتريات"
            ]
          ],
          "labels": [
            "المطبخ",
            "المعروضات"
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
        "اتبع الدليل للمصدر الأصلي واحفظ أمثلة بتاريخها.",
        "الحكم المتوازن بيوضّح الفائدة ومين ممكن ينحرم منها."
      ],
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
        ],
        [
          "البحث المتشعّب",
          "search",
          "تتبّع تفصيل صغير لحدّ ما توصل للإطلاق أو التجربة. ثبّت التاريخ واحفظه، وتابع المستجدّات بخلاصة RSS."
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
        },
        {
          "title": "عنوان عن مدينة عائمة",
          "prompt": "عنوان بخبرنا إن مدينة عائمة رح تسكنها آلاف العائلات. شو بنقدر نوثّق من مثال Oceanix؟",
          "why": "عرض التصميم حدث فعلي. السعة وتحمّل العواصف ادّعاءات عن التصميم المقترح، وبحاجة لأدلّة منفصلة.",
          "items": [
            "آلاف السكان عايشين فيها حاليًا.",
            "انعرض تصميم في نقاش بالأمم المتحدة.",
            "كل مدينة ساحلية رح تعتمد التصميم."
          ],
          "labels": [
            "Oceanix",
            "الدليل"
          ]
        },
        {
          "title": "ابنِ سجلّ إشارات",
          "prompt": "لسّه ما عندك مثال محدّد. تتبّع البحث من موضوع عام لبطاقة بترجع إلها لاحقًا.",
          "why": "تتبّع تفصيل صغير لمصدر أدق هو أسلوب Rabbit hole. توثيق التاريخ وتكرار البحث بساعدك تكتشف الأنماط.",
          "items": [
            "ابحث عن مستقبل الملابس",
            "تتبّع سترة محدّدة ذُكرت بالنتائج",
            "راجع تاريخ إطلاقها بالإعلان الأصلي",
            "احفظ الحدث والتاريخ والمصدر للمقارنة لاحقًا"
          ],
          "labels": [
            "بحث",
            "سجلّ"
          ]
        },
        {
          "title": "ناقش عرض الأزياء الافتراضي",
          "prompt": "أي رأي بجاوب عن «هل بدنا هالمستقبل؟» مع فائدة ومخاطرة وموقف معلّل؟",
          "why": "السؤال الأخير بطلب حكم قيمي. بتقدر تؤيد أو تعارض إذا وزنت مين رح يستفيد ومين ممكن ينحرم.",
          "items": [
            "نفتح العرض عالميًا مع نسخة خفيفة حتى ما نحرم أصحاب الإنترنت البطيء.",
            "ممكن المبيعات تتضاعف خلال عشر سنين إذا شاركت علامات أكثر.",
            "الهوية الرقمية وثقافة الألعاب بتحرّك الطلب على الأزياء."
          ],
          "labels": [
            "عرض رقمي",
            "الوصول"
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
        "الملابس الذكية ممكن تستقبل بيانات أو تعمل إجراء أو تغيّر إحساس وسلوك الشخص.",
        "اسأل مين بتحكّم بالقواعد والبيانات، مين براجع الخطأ ومين بتحمّل المسؤولية."
      ],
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
          "بالفكرة البحثية، بتسجّل شرائح RFID كم مرّة انلبست القطعة. القطعة المهملة ممكن تراسل صاحبها أو تعرض حالها للتبرّع أو البيع. انتشارها بالسوق غير مثبت."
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
        ],
        [
          "السلطة والقرارات الخوارزمية",
          "people",
          "إذا النظام بفرز المتقدّمين، اسأل مين بتحكّم بالمعايير ومين بتحمّل مسؤولية الخطأ ومين عنده مهارة يفحص القرار."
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
        },
        {
          "title": "تتبّع تغيّر الملابس",
          "prompt": "رتّب التحوّلات الثلاثة بالمحاضرة حسب ازدياد أثر الملابس على الشخص.",
          "why": "الحذاء بستقبل بيانات. قطعة مهملة ممكن تعرض حالها للبيع. والقطعة الرياضية ممكن تحفّزك تغيّر تنفّسك.",
          "items": [
            "من ملابس عادية إلى ملابس متّصلة",
            "من ملابس متّصلة إلى ملابس بتتّخذ قرارات",
            "من عكس المشاعر إلى التأثير فيها"
          ],
          "labels": [
            "أشياء متّصلة",
            "تأثير"
          ]
        },
        {
          "title": "افحص النماذج",
          "prompt": "اربط كل قطعة بالبيانات أو الآلية اللي بتشغّلها.",
          "why": "الخزانة فكرة بحثية. عرض النموذج أو حملة تمويل ممكن يكون إشارة قبل ما ينتشر المنتج بالسوق.",
          "items": [
            [
              "Lechal",
              "تطبيق ملاحة برسل اتجاه اليمين أو اليسار عبر البلوتوث"
            ],
            [
              "الخزانة المتّصلة",
              "شرائح RFID بتتتبّع تكرار لبس القطعة"
            ],
            [
              "Chromat",
              "فستان بتمدّد استجابة لإشارات التوتّر"
            ],
            [
              "Vitali",
              "اهتزاز وتطبيق بيوجّهوا تمرين تنفّس"
            ]
          ],
          "labels": [
            "بيانات",
            "استجابة"
          ]
        },
        {
          "title": "مين بقدر يعترض على القرار؟",
          "prompt": "أداة توظيف رفضت متقدّم بالخطأ. أي سؤال بفحص التحوّل في توزيع السلطة اللي ناقشته المحاضرة؟",
          "why": "الخوارزمية ممكن تنقل السلطة للي بحطّ القواعد. سؤال مين بقدر يراجع القرار بكشف كيف بتتوزّع المسؤولية.",
          "items": [
            "كم استغرق تحميل البرنامج؟",
            "مين بحطّ قواعد الرفض ومين بقدر يغيّر القرار؟",
            "كم وظيفة انعرضت الشهر الماضي؟"
          ],
          "labels": [
            "أداة توظيف",
            "مسؤولية"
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
        "ادمج ثلاث إشارات على الأقل بنفس المجال. اشرح التفاعل، صِف التحوّل من وضع لآخر، وتخيّل الحياة اليومية بتاريخ محدد.",
        "ممكن يعني في طريق عملي. معقول يعني الأدلة بتدعمه. مثير للتفكير يعني بخلّيك تراجع افتراضًا.",
        "افحص المعايير الثلاثة وعدّل أضعفها، واسأل مين بكسب ومين بخسر وهل بدنا هالمستقبل."
      ],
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
          "التوقّع الرئيسي بيتصوّر برامج بتعدّل الطعم والتغذية والأثر الكربوني في أوائل أربعينيات القرن الحالي. المحاضرة بتذكر كمان نسخة أقدم حوالي سنة 2035."
        ],
        [
          "تطبيق جديد · انتشار بطيء",
          "printer",
          "إذا فقط بعض المطاعم بتقدر تشتري طابعات، شو الدليل اللي بدعم انتشار أوسع بالتاريخ المقترح؟"
        ],
        [
          "كيف بتشتغل دلفي؟",
          "people",
          "استبيانات مجهولة، جولات متكرّرة، ملخّص إحصائي وتغذية راجعة منضبطة. بقدر الخبير يراجع تقديره، وممكن تظلّ اللجنة متحيّزة."
        ],
        [
          "تقييم توقّع الطعام",
          "tag",
          "الإمكان وإثارة التفكير مرتفعان، والمعقولية متوسّطة إلى مرتفعة. التكلفة والعادات والثقة بالطعام المطبوع ممكن تبطّئ التبنّي."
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
          "prompt": "رتّب المراحل الثلاث العامة للتوقّع بدمج الإشارات (Combinatorial forecasting) قبل تطبيق القائمة التفصيلية.",
          "why": "ملصق الكربون ممكن يوجّه اختيار مكوّنات الطباعة، والواقع الافتراضي ممكن يغيّر الإحساس بالطعم. أثر محاكاة البقرة على استهلاك اللحوم ظلّ سؤالًا مفتوحًا.",
          "items": [
            "حدّد الإشارات الأساسية",
            "حلّل كيف بتتفاعل مع بعض",
            "ابنِ نموذجًا للنتائج الممكنة"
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
        },
        {
          "title": "احسب مؤشّر السفر",
          "prompt": "خلّي مؤشّر كيلومترات الركّاب المدفوعة RPK في 2019 يساوي 100. المحاضرة بتذكر هبوط حوالي 66% في 2020. كم المؤشّر الجديد؟",
          "why": "‎100 × (1 − 0.66) = 34‎. الـ66 هي مقدار الانخفاض. حتى معامل التحديد السابق ‎R² = 0.984‎ ما ضمن ثبات العلاقة بالناتج المحلي.",
          "items": [
            "66",
            "94",
            "34"
          ],
          "labels": [
            "RPK 100",
            "2020"
          ]
        },
        {
          "title": "راجع لجنة دلفي",
          "prompt": "بعد ثلاث جولات مجهولة الهوية اتّفق مصنّعو الروبوتات على موعد إطلاق. ولا واحد درس ميزانيات الأسر. شو الخطر الأهم؟",
          "why": "إخفاء الأسماء بخفّف الضغط. إذا غفل كل الخبراء عن نفس العائق، ممكن يتفقوا على موعد غير معقول.",
          "items": [
            "نقطة عمياء مشتركة حول قدرة الأسر على الدفع",
            "المشاركون بعرفوا أسماء بعض",
            "صار في جولة واحدة فقط"
          ],
          "labels": [
            "ثلاث جولات",
            "روبوت منزلي"
          ]
        },
        {
          "title": "شو أثبت الواقع الافتراضي؟",
          "prompt": "صنّف كل عبارة حسب الدليل الوارد بمحاضرة الطعام.",
          "why": "تجربة كورنيل فحصت شدّة النكهة المحسوسة في بيئات مختلفة. مثال ستانفورد سأل عن السلوك لاحقًا وظلّت نتيجته غير محسومة بالنص.",
          "items": [
            [
              "نتيجة مذكورة",
              "نفس الجبنة بدت أقوى نكهة داخل حظيرة افتراضية"
            ],
            [
              "سؤال مفتوح",
              "هل عيش التجربة من منظور بقرة بقلّل استهلاك اللحوم؟"
            ],
            [
              "تعميم بلا دليل",
              "الواقع الافتراضي بقدر يستبدل نكهة أي وجبة بالكامل"
            ]
          ],
          "labels": [
            "إحساس",
            "سلوك"
          ]
        },
        {
          "title": "اكتب توقّعًا للكافتيريا",
          "prompt": "طبّق قائمة الخطوات الست من آخر المحاضرة.",
          "why": "التحوّل بفسّر النتيجة اللي بتطلع من التفاعل. اختبار التوقّع وتقييم أثره خطوتين منفصلتين.",
          "items": [
            "اختَر ثلاث إشارات أو أكثر بنفس المجال",
            "حدّد كيف بتمكّن أو بتقيّد بعضها",
            "صِف التحوّل المشترك من X إلى Y",
            "اوصف الحياة اليومية بتاريخ مستقبلي محدّد",
            "اختبر الإمكان والمعقولية وإثارة التفكير ثم عدّل",
            "اسأل مين بكسب ومين بخسر وهل بدنا هالمستقبل"
          ],
          "labels": [
            "إشارات",
            "تفاعل",
            "أثر"
          ]
        },
        {
          "title": "اختَر طريقة التوقّع",
          "prompt": "وزّع المهام على الطرق المناسبة حسب الأدلّة المتاحة.",
          "why": "الاستقرار بيدعم مدّ الاتجاه. رأي الخبراء المنظّم بفيد مع ندرة البيانات. النماذج بتمثّل العلاقات والسيناريوهات بتختبر القرارات عند تغيّر الظروف.",
          "items": [
            [
              "مدّ الاتجاه",
              "مدّ سلسلة مبيعات مستقرّة سنة إضافية"
            ],
            [
              "دلفي",
              "استشر الخبراء بسرّية على جولات عند ندرة السجلات"
            ],
            [
              "نمذجة الأنظمة",
              "حاكِ التغذية الراجعة بين تكلفة الطاقة والطلب"
            ],
            [
              "تخطيط السيناريوهات",
              "اختبر صمود خطّة واحدة في عدّة مستقبلات"
            ]
          ],
          "labels": [
            "دليل",
            "طريقة"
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
        "جرّب نفس القرار بعدّة عوالم وشوف وين بيشتغل.",
        "انتبه للارتكاز على الحاضر، وانتقاء الدليل المؤيّد بس، والسكوت حفاظًا على إجماع الفريق."
      ],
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
        ],
        [
          "خمس فحوص للقصة",
          "book",
          "هل ممكن تصير؟ تفاصيلها متّسقة؟ بنيتها مختلفة؟ بتأثّر على قرار؟ بتخلّينا نراجع افتراض؟"
        ],
        [
          "أصحاب المصلحة",
          "people",
          "أشرك اللي بأثّروا على القرار واللي بتأثّروا فيه. بناء السيناريوهات مع بعض بساعدهم يتناقشوا بلغة مشتركة."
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
        },
        {
          "title": "اكشف التحيّز",
          "prompt": "المجلس بخطّط لسنة 2036. شخّص كل سلوك.",
          "why": "مقارنة أكثر من عالم بتساعد الفريق يراجع افتراضاته، يفتّش عن دليل مخالف ويسمع رأي المعترض.",
          "items": [
            [
              "الارتكاز على الحاضر",
              "بنفترض إن قواعد اليوم هي المستقبل الوحيد."
            ],
            [
              "تحيّز التأكيد",
              "بنحتفظ بس بالمقابلات اللي بتدعم اقتراحنا."
            ],
            [
              "التفكير الجمعي",
              "شايف مشكلة وبسكت حتى ما أخالف إجماع الفريق."
            ]
          ],
          "labels": [
            "المجلس",
            "تحيّز"
          ]
        },
        {
          "title": "حلّ التناقض",
          "prompt": "المدينة عندها سقف صارم للانبعاثات وكهرباء رخيصة جدًّا. شو بخلي السيناريو متّسق داخليًا؟",
          "why": "لازم تربط الظروف بسبب مقنع. وفرة مصدر قليل الانبعاثات ممكن تفسّر كيف بتجتمع الكهرباء الرخيصة مع سقف صارم.",
          "items": [
            "نرفع احتمال السيناريو.",
            "نشرح كيف فائض الطاقة الشمسية بغطّي الطلب ضمن السقف.",
            "نغيّر اسم السيناريو للمدينة الخضراء."
          ],
          "labels": [
            "سعر الطاقة",
            "سقف الانبعاثات"
          ]
        },
        {
          "title": "درس صدمة النفط",
          "prompt": "حسب القراءة، ليش استفادت شِل من استكشاف ارتفاع الأسعار قبل صدمة 1973؟",
          "why": "قيمة السيناريو بتظهر بأثره على القرار. التوقّع بزوّدنا بأرقام لندرس عالم ممكن تنهار فيه الافتراضات القديمة.",
          "items": [
            "أثبتت إن سعر واحد محدّد حتمي.",
            "منعت تأثير الصدمة على أسواق النفط.",
            "المخطّطون سبق وفكّروا كيف يتعاملوا مع ارتفاع حاد."
          ],
          "labels": [
            "صدمة الأسعار",
            "استعداد"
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
        "اكتب بطاقة لكل عالم. اختار إجراءً مفيدًا بكل عالم ومؤشّرًا تراقبه.",
        "احتفظ بالعوامل عالية الأثر وشبه المؤكّدة بكل العوالم واستبعد العوامل قليلة الأثر."
      ],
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
          "في تمرين الجامعة، تجديد الاشتراكات ومسودة سياسة البيانات مؤشّرات بتساعدنا نعرف أيّ سيناريو عم يتشكّل."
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
        ],
        [
          "من PESTLE للمحاور",
          "grid",
          "وثّق من ثلاثة لخمسة عوامل لكل حرف. قيّم الأثر والغموض، واختَر عاملين حاسمين غير مؤكّدين ممكن يتغيّروا باستقلال."
        ],
        [
          "ثمان خانات لكل سيناريو",
          "book",
          "اكتب اسم ونوع وقصة بصيغة الحاضر. افصل أثره على المؤسّسة عن أثره على المشروع. أضف المحرّكات والاحتمال والإجراءات."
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
          "why": "المؤشّر بدلك على السيناريو اللي عم يتشكّل. الإجراء المفيد بكل الحالات بنفع بكل عالم. احمل العوامل عالية الأثر وقليلة الغموض لكل السيناريوهات.",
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
              "احتفظ بتحوّل عالي الأثر وشبه مؤكّد في كلّ العوالم"
            ]
          ],
          "labels": [
            "تقرير التجديد",
            "تدريب الموظفين"
          ]
        },
        {
          "title": "صفِّ قائمة PESTLE",
          "prompt": "المجلس قيّم أربعة عوامل. اختَر مكان كل واحد.",
          "why": "رتّب العوامل الخارجية حسب الأثر والغموض. ضعف مهارات فريقك نقطة داخلية بتقدر تفحصها ضمن SWOT.",
          "items": [
            [
              "كل السيناريوهات",
              "تحوّل سكّاني عالي الأثر وشبه مؤكّد"
            ],
            [
              "محور محتمل",
              "التشريع القادم عالي الأثر وعالي الغموض"
            ],
            [
              "استبعِد من التحليل",
              "اتجاه غامض جدًّا لكن أثره ضئيل"
            ],
            [
              "مراجعة داخلية",
              "فريقنا نفسه بفتقر لمهارات البيانات"
            ]
          ],
          "labels": [
            "قوى خارجية",
            "فرز"
          ]
        },
        {
          "title": "ابتعد عن مركز الجامعة",
          "prompt": "رتّب طبقات مخطّط البصلة من المركز للخارج.",
          "why": "الجامعة جزء من سوق وقطاع. التحوّلات السكّانية والسياسية والبيئية بتأثّر من الحلقة الخارجية.",
          "items": [
            "المؤسّسة ومواردها",
            "السوق والعملاء",
            "القطاع والمورّدون والمنافسون",
            "بيئة العمل الأوسع"
          ],
          "labels": [
            "المركز",
            "الحلقة الخارجية"
          ]
        },
        {
          "title": "أكمِل قالب السيناريو",
          "prompt": "حدّد مكان كل ملاحظة في ملف السيناريو.",
          "why": "سمِّ السيناريو وحدّد نوعه. اوصف الحياة بصيغة الحاضر وأثرها على المؤسّسة والمشروع. تقدير الاحتمال بخلّي في مجال لاختبار عوالم ثانية.",
          "items": [
            [
              "المحرّكات والأسباب",
              "ارتفاع تكلفة الطاقة أدّى لتقييد الحوسبة المحلية"
            ],
            [
              "الأثر على المشروع",
              "النموذج الأوّلي بحاجة لوضع موفّر للطاقة"
            ],
            [
              "الاحتمال",
              "الفريق بقدّر احتمال هالعالم بالمتوسّط"
            ],
            [
              "الخلاصات والإجراءات",
              "جرّب وضع التوفير هالفصل وراقب التكاليف"
            ]
          ],
          "labels": [
            "بطاقة السيناريو",
            "المشروع"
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
        "الـPerceptron بجمع المدخلات الموزونة والانحياز. العتبة تعطي ٠ أو ١. خط واحد ما بفصل XOR.",
        "الشريحة 11 بتشترط تجاوز العتبة. مشروع المدينة بيوضّح توزيع العمل بين الوكلاء. أنواع الوكلاء والانتشار العكسي وXOR تدريب إضافي."
      ],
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
          "مع وزنَيْ ١ وانحياز −1.5 وعتبة z > 0، المدخل (1, 1) بعطي 1 والباقي 0."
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
        ],
        [
          "بلاغات المدينة في n8n",
          "phone",
          "استخرج التفاصيل واطلب العنوان الناقص. وحّد صيغته وتحقّق منه بالخليل. سجّل الطلبات الصالحة ونبّه المشغّل للحالات العاجلة."
        ],
        [
          "مدينة متعدّدة الوكلاء",
          "city",
          "وكيل خدمات المواطنين بصنّف البلاغ ووكيل التنسيق بفوّض العمل لمختصّين بالشبكة أو النقل أو الإصلاح. خريطة الشبكة بتعرض انتقال المهام."
        ]
      ],
      "questions": [
        {
          "title": "أضِف مهمّة دراسة",
          "prompt": "مستخدم طلب من وكيل المهام في n8n عبر تيليغرام إضافة مهمّة دراسة. رتّب خطواته.",
          "why": "المشغّل بوصل الطلب والوكيل بختار الأداة حسب المطلوب. أداة list_task بتعرض المهام المفتوحة، وأداة close_task بتعلّم المهمّة كمكتملة.",
          "items": [
            "اقرأ الرسالة الواردة",
            "اختَر أداة add_task",
            "أنشئ المهمّة الجديدة بالجدول"
          ],
          "labels": [
            "تيليغرام",
            "جدول المهام"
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
          "why": "بالشريحة 11، المدخلات الثنائية إلها أوزان. إذا المجموع تجاوز العتبة فالناتج 1، وعند المساواة أو أقل فالناتج 0.",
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
          "prompt": "المدخلات (1, 1)، والأوزان (2, −1)، والانحياز −0.5. الناتج 1 لما z > 0. شو بيرجع؟",
          "why": "اضرب كل مدخل بوزنه واجمع مع الانحياز. ‎2 − 1 − 0.5 = 0.5‎. المجموع بتجاوز الصفر، فالناتج 1.",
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
        },
        {
          "title": "اختبر حدّ العتبة",
          "prompt": "طبّق قاعدة الشريحة 11. المدخلات ‎(1, 1)‎ والأوزان ‎(2, −1)‎ والانحياز ‎−1‎. الناتج 1 فقط إذا ‎z > 0‎. شو بصير؟",
          "why": "‎2 × 1 − 1 × 1 − 1 = 0‎. المساواة ما بتحقّق شرط أكبر من. راجع إشارة المقارنة قبل ما تطبّق دالّة الخطوة.",
          "items": [
            "‎z = 0‎، الناتج 0",
            "‎z = 0‎، الناتج 1",
            "‎z = 1‎، الناتج 1"
          ],
          "labels": [
            "المجموع الموزون",
            "العتبة 0"
          ]
        },
        {
          "title": "تحقّق من بلاغ بلدي",
          "prompt": "مواطن بلّغ عن لمبة شارع مطفّية بدون عنوان. رتّب مسار النجاح في تمرين n8n.",
          "why": "العنوان الناقص بتطلبه من المواطن. إذا فشل التحقّق، وضّح السبب واترك الطلب بدون تسجيل.",
          "items": [
            "اطلب العنوان الناقص",
            "افصل رقم البيت ووحّد صيغة اسم الشارع",
            "تحقّق من العنوان ضمن الخليل",
            "سجّل البلاغ المتحقّق منه برقم تذكرة فريد",
            "أرسل تأكيدًا فيه الرقم والفئة"
          ],
          "labels": [
            "رسالة",
            "تذكرة"
          ]
        },
        {
          "title": "وجّه بلاغ انقطاع",
          "prompt": "فريق المدينة بتعامل مع انقطاع كهرباء. طابق كل وكيل مع دوره بمثال المشروع.",
          "why": "وكيل التنسيق بمرّر الطلبات بين الوحدات. خريطة الشبكة بتبيّن مين أرسل المعلومة وأي مهمّة فوّضها.",
          "items": [
            [
              "خدمات المواطنين",
              "تسجيل الشكوى وتصنيفها"
            ],
            [
              "مراقبة الشبكة",
              "تحديد المناطق المتأثّرة من حالة الشبكة"
            ],
            [
              "تحسين المسار",
              "اقتراح طرق مناسبة"
            ],
            [
              "إرسال فرق الصيانة",
              "تنظيم الفريق ومتابعة الإصلاح"
            ]
          ],
          "labels": [
            "خدمات المدينة",
            "شبكة الوكلاء"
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
        "الجواب الطليق ممكن يختلق معلومات. الإسناد بفحص الدليل وRLHF بستخدم التغذية البشرية.",
        "القراءة بتغطّي السياق واختيار الوحدات والتحقّق. تفاصيل حساب الانتباه وأنواعه تدريب إضافي."
      ],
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
          "كلمة crane في سياقين",
          "factory",
          "لما ترفع crane عارضة فولاذية فهي رافعة، ولما تفرد جناحيها فهي طائر الكركي. الكلمات المحيطة بتغيّر المعنى."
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
        ],
        [
          "الشبكة المتكرّرة والمحوّل",
          "chip",
          "شبكة RNN بتعالج التسلسل خطوة خطوة. المحوّل بتدرّب على مواقع كثيرة بالتوازي، والتوليد المتتابع بضيف وحدة كل مرّة."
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
        },
        {
          "title": "تدريب أم كتابة؟",
          "prompt": "طالب بحكي إن التدريب المتوازي بعني إن النموذج بكتب الردّ كامل دفعة واحدة. أي تفسير بوافق القراءة؟",
          "why": "المحوّل بقدر يتدرّب على مواقع بالتوازي. أثناء التوليد المتتابع بعتمد توقّع الوحدة الجايّة على التكملة اللي اختارها لحدّ الآن.",
          "items": [
            "كل خطوة تدريب بتستنى نص مولّد.",
            "التدريب بعالج مواقع كثيرة مع بعض. التوليد المتتابع بضيف وحدة وبعيد التوقّع.",
            "النموذج بختار آخر وحدة قبل ما يشوف السؤال."
          ],
          "labels": [
            "التدريب",
            "التوليد"
          ]
        },
        {
          "title": "افحص مرجع مقنع",
          "prompt": "مساعد دراسي اخترع ورقة بحثية. ميّز المشكلة عن طريقتين لتحسين الإجابات.",
          "why": "تفضيلات البشر بتأثّر على سلوك النموذج. حتى الجواب المفضّل ممكن يحتوي خطأ، فافحص الدليل على الادّعاء نفسه.",
          "items": [
            [
              "هلوسة",
              "عنوان مقنع لبحث غير موجود"
            ],
            [
              "إسناد بالدليل",
              "استرجاع البحث وفحص المقطع اللي بدعم الادّعاء"
            ],
            [
              "RLHF",
              "استخدام ترتيب البشر لإجابات بديلة لتوجيه التدريب"
            ]
          ],
          "labels": [
            "تقييم البشر",
            "الدليل"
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
        "Конус показує більше результатів далі в часі. Системне мислення пов’язує частини. Шок майбутнього — розгубленість від швидких змін.",
        "Упродовж семи років дослідники окремо вивчали прибутковість і зростання капіталізації."
      ],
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
          "Лекція приписує Теслі ідею особистих бездротових повідомлень 1909 року. Звір дату й слова з першоджерелом перед цитуванням."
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
          "У вибірці лекції пильні фірми мали приблизно на 33% вищу прибутковість і на 200% вище зростання ринкової капіталізації за середнє. Це зв’язок між показниками."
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
        ],
        [
          "Що означає пильність?",
          "clock",
          "Фірма порівнює потребу середовища у форсайті зі зрілістю власних практик. Дослідження вивчає відповідність між ними."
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
        },
        {
          "title": "Прочитай результати дослідження",
          "prompt": "Зістав кожну цифру з показником дослідження з лекції.",
          "why": "Дослідники зіставили готовність із подальшими результатами. Зростання капіталізації та сама вартість компанії вимірюють різні речі.",
          "items": [
            [
              "На 33% вище",
              "Прибутковість порівняно з пересічними фірмами"
            ],
            [
              "На 200% вище",
              "Зростання ринкової капіталізації порівняно з пересічними фірмами"
            ],
            [
              "Сім років",
              "Проміжок між вимірюваннями 2008 і 2015 років"
            ]
          ],
          "labels": [
            "2008",
            "2015"
          ]
        },
        {
          "title": "Вибери горизонт",
          "prompt": "Дві кафедри сперечаються про бюджет на рік. Чому IFTF може запропонувати уявити університет через десять років?",
          "why": "За десятиліття зміни встигають проявитися. Команда може погодити бажаний напрям, поки ще є час діяти.",
          "items": [
            "Дальші прогнози завжди точніші.",
            "Десятиліття є єдиним правильним терміном.",
            "Довший горизонт послаблює поточні суперечки й дає час великим змінам."
          ],
          "labels": [
            "Бюджет сьогодні",
            "Через десять років"
          ]
        },
        {
          "title": "Відкрий музей їжі",
          "prompt": "Розклади ідеї біля відповідних уявних експонатів.",
          "why": "Кожен предмет дає привід обговорити сучасне явище. Хто контролює дані датчика чи замовлення?",
          "items": [
            [
              "Гра про мікробіом",
              "Датчик і вибір їжі допомагають збирати різні мікроби"
            ],
            [
              "Ресторан Черчилля",
              "Вирощування шматка м’яса без цілої тварини"
            ],
            [
              "Кухонні агенти",
              "Прилади порівнюють пропозиції й роблять замовлення"
            ]
          ],
          "labels": [
            "Кухня",
            "Експонати"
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
        "Простеж підказку до першоджерела й збережи датовані приклади.",
        "Зважене судження враховує вигоду й тих, кого можуть виключити."
      ],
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
        ],
        [
          "Пошук за деталлю",
          "search",
          "Іди за дрібною деталлю до запуску чи випробування, звір дату й збережи запис. Підключи RSS для оновлень."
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
        },
        {
          "title": "Заголовок про плавуче місто",
          "prompt": "Заголовок обіцяє місто для тисяч людей. Яку подію з прикладу Oceanix можна підтвердити?",
          "why": "Презентація відбулася. Місткість і стійкість проєкту до штормів потребують окремої перевірки.",
          "items": [
            "Там уже живуть тисячі людей.",
            "Проєкт представили під час обговорення в ООН.",
            "Кожне прибережне місто прийме цей проєкт."
          ],
          "labels": [
            "Oceanix",
            "Докази"
          ]
        },
        {
          "title": "Створи журнал сигналів",
          "prompt": "Конкретного прикладу ще немає. Пройди шлях від широкого запиту до запису для майбутніх порівнянь.",
          "why": "Пошук за окремою деталлю веде до конкретного джерела. Дати й регулярний перегляд допомагають помітити закономірності.",
          "items": [
            "Пошукай майбутнє одягу",
            "Перейди до конкретної куртки зі знайдених матеріалів",
            "Звір дату випуску з початковим оголошенням",
            "Збережи подію, дату й джерело для порівняння"
          ],
          "labels": [
            "Пошук",
            "Журнал"
          ]
        },
        {
          "title": "Обговори віртуальний показ",
          "prompt": "Який коментар дає зважену відповідь на запитання «Чи хочемо ми цього майбутнього?»",
          "why": "Останнє питання потребує судження. Можна захищати різні позиції, якщо зважити, хто отримає доступ, а кого можуть виключити.",
          "items": [
            "Відкрити показ для всіх країн і додати легку версію для студентів із повільним зв’язком.",
            "За десять років продажі можуть подвоїтися, якщо прийдуть нові бренди.",
            "Цифрова ідентичність та ігрова культура підсилюють попит."
          ],
          "labels": [
            "Цифровий показ",
            "Доступ"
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
        "Розумний одяг може отримувати дані, діяти або змінювати відчуття й поведінку людини.",
        "З’ясуй, хто контролює правила й дані, хто може оскаржити помилку й хто відповідає."
      ],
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
          "У дослідницькій концепції RFID-мітки фіксують носіння. Забута річ може написати власникові або запропонувати себе для пожертви чи продажу. Масове використання не доведено."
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
        ],
        [
          "Влада й алгоритми",
          "people",
          "Якщо система відбирає кандидатів, з’ясуй, хто задає критерії, відповідає за помилки й може перевірити рішення."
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
        },
        {
          "title": "Простеж зміни гардероба",
          "prompt": "Розташуй три переходи з лекції за зростанням впливу на людину.",
          "why": "Взуття отримує дані. Забута річ може ініціювати продаж. Спортивний топ може підказати змінити дихання.",
          "items": [
            "Звичайні речі під’єднуються до мережі",
            "Під’єднані речі починають приймати рішення",
            "Одяг переходить від відображення емоцій до впливу на них"
          ],
          "labels": [
            "Під’єднані речі",
            "Вплив"
          ]
        },
        {
          "title": "Оглянь прототипи",
          "prompt": "З’єднай кожну річ із даними чи механізмом, завдяки яким вона працює.",
          "why": "Шафа була дослідницькою ідеєю. Показ прототипу або кампанія збору коштів може стати сигналом і до масових продажів.",
          "items": [
            [
              "Lechal",
              "Навігатор передає напрям ліворуч або праворуч через Bluetooth"
            ],
            [
              "Під’єднана шафа",
              "Мітки RFID фіксують частоту носіння"
            ],
            [
              "Chromat",
              "Сукня розширюється у відповідь на ознаки стресу"
            ],
            [
              "Vitali",
              "Вібрація та застосунок скеровують дихальну вправу"
            ]
          ],
          "labels": [
            "Дані",
            "Реакція"
          ]
        },
        {
          "title": "Хто може оскаржити рішення?",
          "prompt": "Система помилково відхилила кандидата. Яке запитання виявляє зміну розподілу влади з лекції?",
          "why": "Алгоритм може передати контроль тим, хто задає правила. Право перегляду рішення показує розподіл відповідальності.",
          "items": [
            "Як швидко завантажилась програма?",
            "Хто встановлює правила відмови й хто може змінити рішення?",
            "Скільки вакансій було минулого місяця?"
          ],
          "labels": [
            "Добір кадрів",
            "Відповідальність"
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
        "Поєднай щонайменше три сигнали в одній сфері. Поясни взаємодію й перехід від одного стану до іншого, опиши звичайний день на певну дату.",
        "Можливий має реальний шлях. Правдоподібний має докази. Провокативний змушує переглянути припущення.",
        "Перевір три критерії, виправ найслабший і запитай, хто виграє, хто програє та чи хочемо ми цього."
      ],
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
          "Основний прогноз описує вплив програм на смак, поживність і викиди на початку 2040-х. У тексті згадано й попередній варіант на період близько 2035 року."
        ],
        [
          "Нова вправа · повільне поширення",
          "printer",
          "Якщо принтери доступні лише деяким ресторанам, які докази підтримають ширше впровадження до заданої дати؟"
        ],
        [
          "Як працює Дельфі",
          "people",
          "Анонімні анкети, повторні раунди, статистика та контрольований зворотний зв’язок допомагають переглянути оцінки. Спільна упередженість може залишитися."
        ],
        [
          "Оцінка прогнозу їжі",
          "tag",
          "Можливість і провокативність високі, правдоподібність від середньої до високої. Ціна, традиції й довіра до друкованої їжі впливають на поширення."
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
          "prompt": "Упорядкуй три загальні етапи комбінаторного прогнозу перед детальною перевіркою.",
          "why": "Етикетка може вплинути на вибір складників для друку, а VR на сприйняття смаку. Вплив симуляції корови на споживання м’яса в лекції лишався відкритим.",
          "items": [
            "Визнач ключові сигнали",
            "Проаналізуй їхню взаємодію",
            "Змоделюй можливі результати"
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
        },
        {
          "title": "Віднови індекс перевезень",
          "prompt": "Візьми оплачені пасажиро-кілометри (RPK) за 2019 рік за 100. У 2020 році спад склав приблизно 66%. Який новий індекс?",
          "why": "100 × (1 − 0.66) = 34. Число 66 вимірює втрату. Навіть попереднє значення R² = 0.984 не гарантувало сталого зв’язку з ВВП.",
          "items": [
            "66",
            "94",
            "34"
          ],
          "labels": [
            "RPK 100",
            "2020"
          ]
        },
        {
          "title": "Перевір експертів Дельфі",
          "prompt": "Після трьох анонімних раундів виробники роботів погодили дату запуску. Ніхто не дослідив бюджети родин. У чому ризик?",
          "why": "Анонімність зменшує тиск. Якщо всі проігнорували ту саму перешкоду, навіть узгоджена дата може бути неправдоподібною.",
          "items": [
            "Спільна сліпа пляма щодо доступності ціни",
            "Учасники знають імена одне одного",
            "Був лише один раунд"
          ],
          "labels": [
            "Три раунди",
            "Домашній робот"
          ]
        },
        {
          "title": "Що показала VR?",
          "prompt": "Класифікуй твердження за доказами з лекції про їжу.",
          "why": "У Корнеллі виміряли сприйняту інтенсивність у різних умовах. У Стенфорді досліджували подальшу поведінку. У тексті результат ще відкритий.",
          "items": [
            [
              "Виявлений ефект",
              "Той самий сир здавався гострішим у віртуальному корівнику"
            ],
            [
              "Відкрите питання",
              "Чи зменшить досвід життя корови споживання м’яса?"
            ],
            [
              "Безпідставний висновок",
              "VR може повністю замінити смак будь-якої страви"
            ]
          ],
          "labels": [
            "Сприйняття",
            "Поведінка"
          ]
        },
        {
          "title": "Напиши прогноз для їдальні",
          "prompt": "Застосуй шість кроків з кінця лекції.",
          "why": "Спільний перехід пояснює наслідок взаємодії. Перевірка прогнозу й оцінка наслідків є окремими кроками.",
          "items": [
            "Вибери три чи більше сигналів в одній сфері",
            "Визнач, як вони сприяють або заважають один одному",
            "Назви спільний перехід від X до Y",
            "Опиши звичайний день на певну дату",
            "Перевір можливість, правдоподібність і провокативність, внеси зміни",
            "Запитай, хто виграє, хто програє і чи хочемо ми цього"
          ],
          "labels": [
            "Сигнали",
            "Взаємодія",
            "Вплив"
          ]
        },
        {
          "title": "Обери метод прогнозу",
          "prompt": "Зістав завдання з методом за доступними даними.",
          "why": "Стабільність підтримує екстраполяцію. За нестачі даних допомагають експерти. Моделі описують зв’язки. Сценарії перевіряють рішення за різких змін.",
          "items": [
            [
              "Екстраполяція",
              "Продовжити стабільний ряд продажів на рік"
            ],
            [
              "Дельфі",
              "За браку даних провести раунди анонімного опитування експертів"
            ],
            [
              "Системне моделювання",
              "Змоделювати зворотний зв’язок між ціною енергії та попитом"
            ],
            [
              "Планування сценаріїв",
              "Перевірити один план у кількох різних світах"
            ]
          ],
          "labels": [
            "Дані",
            "Метод"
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
        "Спробуй однакове рішення в кількох світах і подивись, де воно працює.",
        "Остерігайся прив’язки до сьогодення, добору лише зручних доказів і мовчання заради згоди."
      ],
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
        ],
        [
          "П’ять перевірок історії",
          "book",
          "Чи можлива вона? Чи узгоджені деталі? Чи відрізняється структура? Чи стосується рішення? Чи ставить під сумнів припущення?"
        ],
        [
          "Зацікавлені сторони",
          "people",
          "Запроси тих, хто впливає на рішення й кого воно стосується. Спільна побудова сценаріїв допомагає обговорювати невизначеність."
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
        },
        {
          "title": "Розпізнай упередження",
          "prompt": "Рада планує 2036 рік. Визнач кожну звичку.",
          "why": "Зіставлення кількох світів спонукає перевіряти вихідні припущення, шукати суперечливі факти й слухати незгоду.",
          "items": [
            [
              "Прив’язка до сьогодення",
              "Наше єдине майбутнє повторює нинішні правила."
            ],
            [
              "Упередження підтвердження",
              "Залишаємо лише інтерв’ю на підтримку нашого плану."
            ],
            [
              "Групове мислення",
              "Бачу проблему, але мовчу заради згоди."
            ]
          ],
          "labels": [
            "Рада",
            "Упередження"
          ]
        },
        {
          "title": "Усунь суперечність",
          "prompt": "У місті сувора межа викидів і дуже дешева електрика. Що зробить історію внутрішньо узгодженою?",
          "why": "Умови потрібно пов’язати причиною. Достатнє джерело енергії з малими викидами може пояснити низькі ціни за суворого ліміту.",
          "items": [
            "Збільшити ймовірність сценарію.",
            "Пояснити, як надлишок сонячної енергії покриває попит у межах ліміту.",
            "Змінити назву на «Зелене місто»."
          ],
          "labels": [
            "Ціна енергії",
            "Ліміт викидів"
          ]
        },
        {
          "title": "Урок нафтового шоку",
          "prompt": "За текстом, чим допоміг Shell попередній розгляд стрибка цін під час шоку 1973 року?",
          "why": "Цінність сценарію у впливі на рішення. Прогноз може надати числа для світу, в якому попередні припущення не діють.",
          "items": [
            "Він довів неминучість однієї точної ціни.",
            "Він захистив нафтові ринки від шоку.",
            "Планувальники вже обміркували відповідь на різке зростання."
          ],
          "labels": [
            "Стрибок цін",
            "Готовність"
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
        "Напиши картку для кожного світу. Обери корисну дію для всіх і індикатор для відстеження.",
        "Врахуй впливові майже певні зміни в кожному світі. Відклади чинники з низьким впливом."
      ],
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
          "У вправі про університет поновлення підписок і проєкт політики даних допомагають помітити, який сценарій розвивається."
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
        ],
        [
          "Від PESTLE до осей",
          "grid",
          "Підкріпи доказами три-п’ять чинників на літеру. Оціни вплив та невизначеність і вибери дві незалежні критичні невизначеності."
        ],
        [
          "Вісім полів сценарію",
          "book",
          "Назви сценарій і тип, опиши події в теперішньому часі. Розділи вплив на організацію і проєкт. Додай рушії, імовірність та дії."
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
          "why": "Індикатор підказує, який світ формується. Безпрограшний крок корисний у всіх світах. Урахуй у кожному сценарії впливові зміни з низькою невизначеністю.",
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
              "Врахувати впливову й майже певну зміну в усіх світах"
            ]
          ],
          "labels": [
            "Звіт про поновлення",
            "Навчання працівників"
          ]
        },
        {
          "title": "Відфільтруй PESTLE",
          "prompt": "Рада оцінила чотири чинники. Знайди місце для кожного.",
          "why": "Оціни зовнішні чинники за впливом і невизначеністю. Внутрішню слабкість можна оцінити в межах SWOT.",
          "items": [
            [
              "Усі сценарії",
              "Майже певна демографічна зміна з великим впливом"
            ],
            [
              "Можлива вісь",
              "Регулювання має великий вплив і високу невизначеність"
            ],
            [
              "Відкласти",
              "Дуже непевна тенденція з незначним впливом"
            ],
            [
              "Внутрішній аналіз",
              "Нашій команді бракує навичок роботи з даними"
            ]
          ],
          "labels": [
            "Зовнішні сили",
            "Відбір"
          ]
        },
        {
          "title": "Віддалися від університету",
          "prompt": "Упорядкуй шари діаграми «цибулина» від центру назовні.",
          "why": "Університет працює в межах ринку й галузі. Демографічні, політичні та екологічні сили належать до зовнішнього шару.",
          "items": [
            "Організація та її ресурси",
            "Ринок і клієнти",
            "Галузь, постачальники й конкуренти",
            "Ширше середовище діяльності"
          ],
          "labels": [
            "Центр",
            "Зовнішнє кільце"
          ]
        },
        {
          "title": "Доповни шаблон сценарію",
          "prompt": "Визнач місце кожної нотатки в картці сценарію.",
          "why": "Назви сценарій та його тип. Опиши щоденне життя в теперішньому часі й наслідки для організації та проєкту. Інші світи також варто перевірити.",
          "items": [
            [
              "Рушії та причини",
              "Подорожчання енергії спричинило обмеження локальних обчислень"
            ],
            [
              "Наслідки для проєкту",
              "Прототипу тепер потрібен енергоощадний режим"
            ],
            [
              "Імовірність",
              "Команда оцінює шанси цього світу як середні"
            ],
            [
              "Висновки й дії",
              "Цього семестру випробувати ощадний режим і відстежувати витрати"
            ]
          ],
          "labels": [
            "Картка",
            "Проєкт"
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
        "Перцептрон додає зважені входи та зміщення. Поріг дає 0 або 1. Однією прямою XOR не розділити.",
        "На слайді 11 поріг строгий. Проєкт міста демонструє співпрацю агентів. Типи агентів, зворотне поширення й XOR є додатковими вправами."
      ],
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
          "За ваг 1 і 1, зміщення −1.5 та порога z > 0 пара (1, 1) дає 1, решта — 0."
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
        ],
        [
          "Звернення в n8n",
          "phone",
          "Виділи деталі, уточни відсутню адресу, нормалізуй і перевір її в Аль-Халілі. Зареєструй дійсні заявки й сповісти оператора про термінові."
        ],
        [
          "Місто з багатьма агентами",
          "city",
          "Агент послуг класифікує звернення. Координатор передає роботу фахівцям із мережі, транспорту чи ремонту. Схема показує передачу завдань."
        ]
      ],
      "questions": [
        {
          "title": "Додай завдання",
          "prompt": "Користувач Telegram просить агента n8n додати навчальне завдання. Розташуй кроки за порядком.",
          "why": "Тригер передає запит. Агент добирає інструмент за наміром. list_task показує відкриті завдання, а close_task позначає одне з них виконаним.",
          "items": [
            "Прочитати вхідне повідомлення",
            "Вибрати інструмент add_task",
            "Створити нове завдання в таблиці"
          ],
          "labels": [
            "Telegram",
            "Таблиця завдань"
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
          "why": "На слайді 11 двійкові входи мають ваги. Якщо сума перевищує поріг, вихід 1. Якщо дорівнює порогу або менша, вихід 0.",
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
          "prompt": "Входи (1, 1), ваги (2, −1), зміщення −0.5. Вихід дорівнює 1, якщо z > 0. Який результат?",
          "why": "Помнож входи на ваги й додай зміщення. 2 − 1 − 0.5 = 0.5. Сума перевищує нуль, тож вихід 1.",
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
        },
        {
          "title": "Перевір рівність порогу",
          "prompt": "Використай строге правило зі слайда 11. Входи (1, 1), ваги (2, −1), зміщення −1. Вихід 1 лише за z > 0. Який результат?",
          "why": "2 × 1 − 1 × 1 − 1 = 0. Рівність не задовольняє строгу нерівність. Перевір знак порівняння перед застосуванням ступінчастої функції.",
          "items": [
            "z = 0, вихід 0",
            "z = 0, вихід 1",
            "z = 1, вихід 1"
          ],
          "labels": [
            "Зважена сума",
            "Поріг 0"
          ]
        },
        {
          "title": "Перевір звернення",
          "prompt": "Мешканець повідомив про несправний ліхтар без адреси. Упорядкуй успішний шлях у вправі n8n.",
          "why": "Уточни відсутню адресу. Якщо перевірка не вдалась, поясни це й залиш звернення незареєстрованим.",
          "items": [
            "Запитати відсутню адресу",
            "Відокремити номер будинку й уніфікувати назву вулиці",
            "Перевірити адресу в межах Аль-Халіля",
            "Зареєструвати перевірене звернення з унікальним номером",
            "Надіслати підтвердження з номером і категорією"
          ],
          "labels": [
            "Повідомлення",
            "Заявка"
          ]
        },
        {
          "title": "Скеруй звернення про збій",
          "prompt": "У місті зникло живлення. Зістав завдання з агентами з прикладу проєкту.",
          "why": "Агент координації передає запити між модулями. Схема мережі показує, хто передав дані та яке завдання доручив.",
          "items": [
            [
              "Послуги громадянам",
              "Зареєструвати та класифікувати скаргу"
            ],
            [
              "Моніторинг мережі",
              "Визначити постраждалі райони за станом мережі"
            ],
            [
              "Оптимізація маршрутів",
              "Запропонувати зручні маршрути"
            ],
            [
              "Координація ремонту",
              "Організувати бригаду й відстежувати ремонт"
            ]
          ],
          "labels": [
            "Міські служби",
            "Мережа агентів"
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
        "Плавна відповідь може вигадати факти. Обґрунтування перевіряє докази, а RLHF використовує людський зворотний зв’язок.",
        "Текст охоплює контекст, декодування й перевірку. Детальні обчислення та види уваги є додатковими вправами."
      ],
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
          "Два значення слова crane",
          "factory",
          "Crane піднімає балку як підйомний кран, а розправляє крила як журавель. Сусідні слова допомагають обрати значення."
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
        ],
        [
          "RNN і трансформер",
          "chip",
          "Рекурентна мережа проходить послідовність крок за кроком. Трансформер навчається на багатьох позиціях паралельно, а авторегресія додає по одному токену."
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
        },
        {
          "title": "Тренування чи написання?",
          "prompt": "Студент вважає, що паралельне навчання означає створення всієї відповіді одразу. Що пояснює текст?",
          "why": "Трансформер може навчатися на позиціях паралельно. Під час авторегресивної генерації наступний прогноз залежить від уже обраного продовження.",
          "items": [
            "На кожному кроці навчання слід чекати згенерованого тексту.",
            "Навчання обробляє багато позицій одночасно. Авторегресія додає токен і прогнозує знову.",
            "Модель обирає останній токен до отримання запиту."
          ],
          "labels": [
            "Навчання",
            "Генерація"
          ]
        },
        {
          "title": "Перевір переконливу цитату",
          "prompt": "Помічник вигадав статтю. Відрізни проблему від двох способів покращення відповідей.",
          "why": "Людські вподобання впливають на поведінку. Навіть обрана відповідь може містити помилку, тому перевір докази конкретного твердження.",
          "items": [
            [
              "Галюцинація",
              "Переконлива назва неіснуючої праці"
            ],
            [
              "Обґрунтування джерелом",
              "Знайти статтю й звірити твердження з уривком"
            ],
            [
              "RLHF",
              "Використати людське ранжування відповідей для навчання"
            ]
          ],
          "labels": [
            "Людські оцінки",
            "Докази"
          ]
        }
      ]
    }
  ]
};

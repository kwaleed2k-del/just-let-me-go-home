/* ===========================================
   CONTENT.JS - All Game Content & Data
   Just Let Me Go Home
   =========================================== */

var CHARACTERS = {
  risheq: { name: "Risheq", emoji: "\ud83c\udfce\ufe0f", desc: "Dreams of a Porsche. Has $0 out of $1,000,000 saved.", tag: "The Dreamer" },
  amer: { name: "Amer", emoji: "\ud83e\udd1d", desc: "Can't say no if you make a convincing argument.", tag: "Mr. Reasonable" },
  nader: { name: "Nader", emoji: "\ud83e\udd12", desc: "Works 1 day a month. Still asks for salary.", tag: "Sick Leave Legend" },
  kareem: { name: "Kareem", emoji: "\ud83d\udcaa", desc: "Ambitious & talented. Do NOT tell him he's wrong.", tag: "Never Wrong" },
  luay: { name: "Luay", emoji: "\ud83d\udd11", desc: "Has root access to literally everything.", tag: "God Mode" },
  mayar: { name: "Mayar", emoji: "\ud83c\udfe0", desc: "Works remotely. Gets pinged at midnight anyway.", tag: "Remote Ghost" }
};

var BOSSES = {
  dali: { name: "Dali", emoji: "\ud83d\udc40", title: "Co-Founder" },
  bacem: { name: "Bacem", emoji: "\ud83d\ude80", title: "Deployer of Chaos" },
  ashraf: { name: "Ashraf", emoji: "\ud83c\udfa5", title: "Project Manager" },
  alaa: { name: "Alaa Al Jarf", emoji: "\ud83d\udcb8", title: "CEO" }
};

/* --- Nader Easter Egg: Round 0 --- */
var NADER_ROUND_ZERO = {
  sceneTitle: "HR Emergency Call",
  speaker: null,
  dialogue: [
    "Your phone rings. It's HR. <em>\"Nader, our records show you've taken 347 sick days this year. The year has 365 days.\"</em> You clear your throat nervously.",
    "HR is calling. <em>\"Nader, we found your 'doctor's notes' folder. They're all written in the same handwriting... yours.\"</em> You start sweating.",
    "The HR lady sounds tired. <em>\"Nader, you called in sick on a Saturday. We don't even work Saturdays.\"</em> She sighs deeply."
  ],
  choices: [
    { label: "\ud83e\udd12", text: "\"I have a rare condition called... office-itis. It flares up near buildings.\"" },
    { label: "\ud83d\udcdd", text: "\"My doctor wrote a note. No you can't call him. He's... also sick.\"" }
  ],
  outcomes: [
    {
      text: "HR puts you on hold for 20 minutes. When they come back, they say <strong>\"Fine. But you're coming in TODAY.\"</strong> You reluctantly put on pants for the first time this week.",
      sc: 5, ta: 30, ot: 0.5
    },
    {
      text: "HR audibly facepalms through the phone. <strong>\"We're docking your pay. What pay? Good question.\"</strong> They hang up. You're somehow still employed.",
      sc: 8, ta: 30, ot: 0.5
    }
  ]
};

/* --- Helper to pick random from array --- */
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* --- ROUNDS: 12 rounds of suffering --- */
var ROUNDS = {
  1: {
    sceneTitle: "The 4:58 PM Deploy",
    speaker: "bacem",
    dialogue: [
      "It's 4:58 PM. You're packing your bag when <em>Bacem</em> stands up with the energy of a man who has never feared production. <em>\"I just deployed to production. Can you test real quick?\"</em>",
      "Two minutes to freedom. <em>Bacem</em> cracks his knuckles. <em>\"Hey, I pushed a small fix to prod. Just 47 files changed. Should be fine, but test it?\"</em> Your soul leaves your body.",
      "At 4:58 PM, the deployment notification pings. <em>Bacem</em> grins like a man with nothing to lose. <em>\"Yalla quick test, it's just a tiny change to the payment system.\"</em>"
    ],
    choices: [
      { label: "\ud83d\udcbb", text: "\"Fine, I'll test it... but I'm timing this.\"" },
      { label: "\ud83d\ude36", text: "\"I suddenly can't read. What deploy?\"" }
    ]
  },
  2: {
    sceneTitle: "The Stare",
    speaker: "dali",
    dialogue: [
      "It's 5:00 PM. You stand up. <em>Dali</em> slowly turns to face you. His eyes \u2014 those disappointed, all-knowing eyes \u2014 lock onto yours. He doesn't say anything. He just... <em>stares</em>.",
      "The clock strikes five. You reach for your bag. That's when you feel it \u2014 <em>The Stare</em>. Dali's eyes bore into your soul like two disappointed laser beams.",
      "5:00 PM. Freedom is close. But Dali has already noticed you moving. His gaze is fixed. Unblinking. <em>Like a cat watching prey.</em>"
    ],
    isStareRound: true,
    choices: [
      { label: "\ud83d\ude22", text: "\"Dali... I just want to go home...\"" },
      { label: "\ud83d\udcba", text: "Slowly sit back down and pretend you were stretching" }
    ]
  },
  3: {
    sceneTitle: "The Quick Sync",
    speaker: "ashraf",
    dialogue: [
      "<em>Ashraf</em> appears from nowhere. <em>\"Hey, quick sync. 5 minutes max.\"</em> He starts a recording. The meeting will last 45 minutes. You both know this.",
      "<em>Ashraf</em> pops up on your screen. <em>\"Can I get 5 minutes? I just need to align on a few things.\"</em> He's already sharing his screen with 47 tabs open.",
      "You hear the dreaded words: <em>\"Quick sync?\"</em> Ashraf is already recording before you can respond. <em>\"For the record,\"</em> he says, <em>\"this will be brief.\"</em> (Narrator: It was not brief.)"
    ],
    choices: [
      { label: "\ud83c\udfa5", text: "\"Sure, but I'm watching the recording at 2x speed later.\"" },
      { label: "\ud83c\udfc3", text: "Pretend your internet died (you're in the office)" }
    ]
  },
  4: {
    sceneTitle: "\u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a\u061f",
    speaker: "alaa",
    dialogue: [
      "The ground shakes. A shadow falls over your desk. <em>Alaa Al Jarf</em> materializes behind you. <em>\"\u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a \u064a\u0627 \u0632\u0644\u0645\u0629?\"</em> The AC stops. Time freezes.",
      "<em>Alaa Al Jarf</em> appears. You don't know how \u2014 he wasn't there a second ago. <em>\"\u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a?\"</em> he asks, looking at you as if you personally ate the company's revenue.",
      "The fluorescent lights flicker. A chill runs down your spine. <em>Alaa</em> is standing behind you. <em>\"I see a lot of typing but no revenue. \u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a \u064a\u0627 \u0632\u0644\u0645\u0629?\"</em>"
    ],
    choices: [
      { label: "\ud83d\udcb0", text: "\"The money is... in the code? Code IS money?\"" },
      { label: "\ud83d\ude4f", text: "Point at Bacem and slowly back away" }
    ]
  },
  5: {
    sceneTitle: "Character Crisis",
    speaker: null,
    dialogue: [""],
    isCharacterRound: true,
    characterVariants: {
      risheq: {
        sceneTitle: "The Porsche Dream",
        dialogue: ["You open a Porsche configurator 'just for motivation.' <em>A fully loaded 911 GT3 RS stares back at you.</em> Your bank account has $3.47. The screen feels like it's mocking you."],
        choices: [
          { label: "\ud83c\udfce\ufe0f", text: "\"Only 999,997 more dollars to go! I can do this.\"" },
          { label: "\ud83d\ude2d", text: "Close the tab (you can't, you've bookmarked 47 Porsche pages)" }
        ]
      },
      amer: {
        sceneTitle: "The Convincing",
        speaker: "dali",
        dialogue: ["Dali puts his hand on your shoulder. <em>\"Amer, you're the most reasonable person here. That's why I need you to stay for just 2 more hours.\"</em> His argument is flawless. You hate that."],
        choices: [
          { label: "\ud83e\udd1d", text: "\"When you put it like that... I guess I can stay...\"" },
          { label: "\ud83d\ude45", text: "\"No. Wait... okay fine. NO! ...maybe?\"" }
        ]
      },
      nader: {
        sceneTitle: "The HR Call Returns",
        dialogue: ["HR calls again. <em>\"Nader, we see you're in the building. Our records say you're supposed to be sick.\"</em> They sound confused. You're also confused. How ARE you here?"],
        choices: [
          { label: "\ud83e\udd12", text: "\"I'm here in spirit only. My body is at home, sick.\"" },
          { label: "\ud83d\udcf1", text: "Hang up and pretend the call never happened" }
        ]
      },
      kareem: {
        sceneTitle: "The Code Review",
        dialogue: ["Someone left a comment on your PR: <em>\"Maybe try a different approach?\"</em> Your blood pressure spikes. Your 47-paragraph response begins forming in your mind. <em>No one questions your code.</em>"],
        choices: [
          { label: "\ud83d\udcaa", text: "Write a 47-paragraph response explaining why they're wrong" },
          { label: "\ud83d\udd25", text: "Close the PR and reopen it so the comment disappears" }
        ]
      },
      luay: {
        sceneTitle: "Root Access Temptation",
        dialogue: ["You have root access to everything. <em>Everything.</em> The server room hums with possibility. You could change everyone's password. You could give yourself a raise in the database. You could delete Bacem's deployment pipeline."],
        choices: [
          { label: "\ud83d\udd11", text: "Revoke Bacem's deploy access \"for security reasons\"" },
          { label: "\ud83d\udcbe", text: "Add yourself as admin to every service, just in case" }
        ]
      },
      mayar: {
        sceneTitle: "The Midnight Ping",
        dialogue: ["It's midnight. You're in bed. Your phone buzzes. Then buzzes again. <em>43 unread messages in #general.</em> Bacem deployed at 11:58 PM. Everything is on fire. <em>\"@mayar are you awake?\"</em>"],
        choices: [
          { label: "\ud83d\udca4", text: "Turn off notifications (the guilt will keep you up anyway)" },
          { label: "\ud83c\udfe0", text: "\"Sorry just saw this\" (sent 0.3 seconds after the ping)" }
        ]
      }
    }
  },
  6: {
    sceneTitle: "The Elevator of False Hope",
    speaker: "ashraf",
    dialogue: [
      "You make it to the elevator. Freedom is one button press away. The doors open. <em>Ashraf is inside, phone recording.</em> <em>\"Oh perfect, I need to sync with you about the sync we had about the previous sync.\"</em>",
      "The elevator dings. Your heart soars. Then you see <em>Ashraf</em> inside with his phone up. <em>\"Great, I was just about to call you. I have follow-ups on the follow-up meeting.\"</em>"
    ],
    choices: [
      { label: "\ud83d\udeb6", text: "Take the stairs (17 floors)" },
      { label: "\ud83c\udfa5", text: "Get in the elevator and accept your fate" }
    ]
  },
  7: {
    sceneTitle: "No No No Don't Worry",
    speaker: "dali",
    dialogue: [
      "<em>Dali</em> intercepts you in the hallway. <em>\"No no no, don't worry about it, but...\"</em> Every time he says 'don't worry,' you should worry. <em>\"Can you just rewrite the entire frontend by tomorrow? It's easy.\"</em>",
      "Dali smiles warmly. <em>\"No no no don't worry,\"</em> he says, which means you should absolutely worry. <em>\"Just a small thing \u2014 rebuild the entire authentication system tonight. Simple, right?\"</em>",
      "<em>\"Don't worry about it,\"</em> Dali says with the calmness of a man who has never written a line of code. <em>\"Just migrate all our data to a new platform by morning. Take your time. But also hurry.\"</em>"
    ],
    choices: [
      { label: "\ud83d\ude31", text: "\"Dali... that's 3 months of work.\" \"No no don't worry, it's fine.\"" },
      { label: "\ud83d\ude2d", text: "Just nod and start crying internally" }
    ]
  },
  8: {
    sceneTitle: "\u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a: Part 2",
    speaker: "alaa",
    dialogue: [
      "<em>Alaa</em> returns. He always returns. <em>\"\u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a \u064a\u0627 \u0632\u0644\u0645\u0629?\"</em> You check the clock. It's been 15 minutes since he last asked. The money hasn't appeared.",
      "<em>Alaa</em> appears again, this time from behind a plant. <em>\"I asked about the money 15 minutes ago. Has it arrived yet?\"</em> You wonder if he knows how money works.",
      "You feel a presence. It's <em>Alaa</em> again. <em>\"Every second you're not making revenue, a pixel dies. \u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a?\"</em>"
    ],
    choices: [
      { label: "\ud83d\udcb8", text: "\"I'll make the website generate money somehow\"" },
      { label: "\ud83e\uddd8", text: "Meditate and hope he goes away" }
    ]
  },
  9: {
    sceneTitle: "Production is on Fire",
    speaker: "bacem",
    dialogue: [
      "Remember that 4:58 PM deploy? <em>Production is on fire.</em> Bacem is frantically typing. <em>\"It works on my machine!\"</em> he insists. Monitoring shows 500 errors. The clients are calling.",
      "The 4:58 deploy has evolved into a full incident. <em>Bacem</em> is sweating. <em>\"Okay so MAYBE I didn't test it locally first.\"</em> 47 alerts fire simultaneously.",
      "Slack is exploding. The deploy broke payments. <em>Bacem</em> says <em>\"relax, I'll just rollback\"</em> \u2014 but there are no backups. There were never backups."
    ],
    choices: [
      { label: "\ud83d\udd25", text: "Roll up sleeves and fix it (you know you'll get no credit)" },
      { label: "\ud83e\udee3", text: "\"Have you tried turning it off and on again?\"" }
    ]
  },
  10: {
    sceneTitle: "Calling for Backup",
    speaker: null,
    dialogue: [
      "In desperation, you call <em>Nader</em> for help. He picks up sounding like he's on a beach. <em>\"I can't come in, my elbow hurts.\"</em> Which elbow? <em>\"Both. And my knees. And my existence.\"</em>",
      "You try calling <em>Nader</em>. He answers on the 47th ring. <em>\"I would help, but I have elbow anxiety. It's a real condition. My doctor wrote a note.\"</em> Did his doctor also have elbow anxiety?"
    ],
    choices: [
      { label: "\ud83d\udcf1", text: "\"Nader, please. We're all dying here.\"" },
      { label: "\ud83e\udd12", text: "\"Can I get elbow anxiety too? Asking for myself.\"" }
    ]
  },
  11: {
    sceneTitle: "The Parking Lot (So Close)",
    speaker: null,
    dialogue: [
      "You've made it to the parking lot. Your car is <em>right there</em>. Freedom is 20 steps away. Then your phone buzzes. The group chat: <em>\"@everyone mandatory meeting in 5 minutes.\"</em>",
      "The parking lot. You can smell freedom. You can see your car. Then 47 notifications arrive simultaneously. <em>Dali shared a Google Doc. Ashraf is recording. Bacem deployed again.</em>"
    ],
    choices: [
      { label: "\ud83d\ude97", text: "Sprint to the car (your legs won't move)" },
      { label: "\ud83d\udcf1", text: "Check the group chat (you know you shouldn't)" }
    ]
  },
  12: {
    sceneTitle: "The Final Door",
    speaker: "bacem",
    dialogue: [
      "Your hand is on the door handle. One push and you're free. Then you hear it. The deployment notification. <em>Bacem has deployed to production at 4:58 PM.</em> Wait... 4:58 PM? You check the clock. <em>Time has reset.</em> It's 4:58 PM again. It was always 4:58 PM.",
      "The door. The beautiful, magnificent door to the outside world. You reach for it. A Slack ping echoes: <em>\"deploying to prod rn \ud83d\ude80\"</em> \u2014 Bacem. The clock on the wall melts. It's 4:58 PM. <em>It was always 4:58 PM.</em>"
    ],
    isGlitchRound: true,
    choices: [
      { label: "\ud83d\udea8", text: "\"NOT AGAIN!\" (scream into the void)" },
      { label: "\ud83e\udee0", text: "Accept that time is a flat circle in this office" }
    ]
  }
};

/* --- OUTCOMES: Results for each choice --- */
var OUTCOMES = {
  1: [
    { text: "You sit back down. The 'quick test' reveals 17 critical bugs. <strong>Bacem shrugs: \"Ship it.\"</strong> You fix them anyway because you have standards and no life.", sc: 12, ta: 45, ot: 1, pop: ["\ud83d\ude80", "Bacem", "it works on my machine \ud83d\ude0e"] },
    { text: "You pretend not to see the deploy notification. Your phone buzzes. Then your laptop. Then the office TV shows a 500 error. <strong>There is no escape from a Bacem deploy.</strong>", sc: 10, ta: 30, ot: 0.5, pop: ["\ud83d\ude80", "Bacem", "I see you reading this. Test it."] }
  ],
  2: [
    { text: "You try to explain that it's 5 PM, the legal end of your workday. Dali nods understandingly. <strong>\"I hear you. But what if you stayed... voluntarily?\"</strong> The stare continues. You sit down.", sc: 15, ta: 20, ot: 0.5 },
    { text: "You pretend you were just stretching. Nobody buys it. <strong>Dali's stare intensifies by 340%.</strong> You can feel it through the back of your head for the rest of the evening.", sc: 12, ta: 15, ot: 0.5, pop: ["\ud83d\udc40", "Dali", "I saw you reach for your bag. I always see."] }
  ],
  3: [
    { text: "The 'quick sync' enters its 43rd minute. Ashraf has shared his screen showing a spreadsheet with 847 rows. <strong>You've aged 3 years.</strong> He says 'one more thing' for the 11th time.", sc: 10, ta: 45, ot: 1, pop: ["\ud83c\udfa5", "Ashraf", "Let me share one more document..."] },
    { text: "You say your internet died. <strong>You're sitting 3 feet from Ashraf.</strong> He looks at you. You look at him. The ethernet cable is visibly plugged into your laptop. <em>\"Interesting,\"</em> he says, and writes something down.", sc: 8, ta: 20, ot: 0.5, pop: ["\ud83c\udfa5", "Ashraf", "I'm documenting this for the record."] }
  ],
  4: [
    { text: "You try to explain that code doesn't literally produce physical money. Alaa stares blankly. <strong>\"\u0628\u0633 \u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a?\"</strong> The conversation loops. You're stuck in a money paradox.", sc: 15, ta: 15, ot: 0.5, pop: ["\ud83d\udcb8", "Alaa Al Jarf", "\u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a \u064a\u0627 \u0632\u0644\u0645\u0629\u0629\u0629\u0629?"] },
    { text: "You point at Bacem. Alaa turns to Bacem. Bacem points at you. <strong>It's a pointing standoff.</strong> Alaa shakes his head and walks away, muttering about revenue. He'll be back.", sc: 10, ta: 10, ot: 0.5, pop: ["\ud83d\udcb8", "Alaa Al Jarf", "I'm watching all of you."] }
  ],
  5: {
    risheq: [
      { text: "You spend 45 minutes configuring a Miami Blue 911 GT3 RS. You add every option. The total is $247,000. <strong>You make approximately $247 after taxes.</strong> The math doesn't add up. But the dream lives on.", sc: 8, ta: 45, ot: 1 },
      { text: "You can't close the tab. You've opened 6 more tabs. <strong>You're now watching Porsche reviews on company time.</strong> Somewhere, Alaa senses lost productivity.", sc: 5, ta: 30, ot: 0.5 }
    ],
    amer: [
      { text: "You agreed. Of course you agreed. <strong>You always agree.</strong> Dali pats your shoulder. \"I knew I could count on you.\" That's the most terrifying sentence you've ever heard.", sc: 15, ta: 120, ot: 2, pop: ["\ud83d\udc40", "Dali", "You're the best. Never leave. \u2764\ufe0f"] },
      { text: "You try to say no. Your mouth opens. <strong>\"Okay sure\"</strong> comes out. HOW? You practiced saying no in the mirror this morning. Dali smiles. The trap is set.", sc: 12, ta: 90, ot: 1.5, pop: ["\ud83d\udc40", "Dali", "I knew you'd come around."] }
    ],
    nader: [
      { text: "HR is confused. You're confused. <strong>Schr\u00f6dinger's employee \u2014 simultaneously sick and present.</strong> They file this under 'Things We Don't Want To Deal With.'", sc: 5, ta: 15, ot: 0.5 },
      { text: "The call never happened. <strong>But HR's records now show you as 'present with elbow anxiety.'</strong> A new medical condition you've pioneered.", sc: 3, ta: 10, ot: 0.5 }
    ],
    kareem: [
      { text: "Your 47-paragraph response causes Slack to lag. <strong>Three people quit the channel.</strong> But you've proven, with mathematical precision and 12 code examples, that you are correct. As always.", sc: 5, ta: 60, ot: 1, pop: ["\ud83d\udcaa", "Kareem", "I rest my case. All 47 paragraphs of it."] },
      { text: "The PR is closed and reopened. The comment is gone. <strong>But you can still feel it.</strong> Someone was wrong on the internet about YOUR code. Sleep will not come easy tonight.", sc: 8, ta: 30, ot: 0.5 }
    ],
    luay: [
      { text: "Bacem's deploy access is revoked. He doesn't notice for 2 hours. <strong>Those were the most peaceful 2 hours in company history.</strong> Then he asks for it back and you have to comply.", sc: 3, ta: 30, ot: 0.5, pop: ["\ud83d\udd11", "Luay", "Security audit. Very official. Trust me."] },
      { text: "You now have admin access to 847 services. <strong>You are god and it is lonely at the top.</strong> Also, you accidentally subscribed the company to 3 services you can't cancel.", sc: 5, ta: 20, ot: 0.5 }
    ],
    mayar: [
      { text: "You turned off notifications. You lasted 47 seconds before the guilt consumed you. <strong>You're now debugging at midnight in your pajamas.</strong> Work-life balance is a myth.", sc: 12, ta: 120, ot: 2 },
      { text: "\"Sorry just saw this\" you type, 0.3 seconds after the message arrived. <strong>Nobody believes you.</strong> You debug the issue while pretending you just woke up.", sc: 10, ta: 90, ot: 1.5 }
    ]
  },
  6: [
    { text: "You walk 17 floors of stairs. Your legs give out on floor 9. <strong>You sit on the stairwell for 20 minutes questioning your life.</strong> When you finally reach the bottom, the door is locked from the outside.", sc: 10, ta: 35, ot: 0.5 },
    { text: "The elevator ride with Ashraf feels like 3 hours. He syncs about the sync. <strong>He records the sync about the sync.</strong> By the time the doors open, you have 4 new action items.", sc: 8, ta: 25, ot: 0.5, pop: ["\ud83c\udfa5", "Ashraf", "Great sync! Let's schedule a follow-up sync."] }
  ],
  7: [
    { text: "\"3 months of work by tomorrow\" \u2014 you try to explain. Dali nods wisely. <strong>\"Just don't worry about it. Easy easy.\"</strong> He pats your shoulder and walks away. The task is now on your Jira board with priority: CRITICAL.", sc: 18, ta: 60, ot: 2, pop: ["\ud83d\udc40", "Dali", "No no no don't worry. It's easy. Trust me."] },
    { text: "You nod. The tears are internal. <strong>Your soul has left your body and is filing a complaint with HR.</strong> Dali smiles warmly, unaware he just assigned 3 months of work as a 'quick task.'", sc: 15, ta: 45, ot: 1.5 }
  ],
  8: [
    { text: "You promise the website will generate money. <strong>You add a 'Make Money' button that does nothing.</strong> Alaa clicks it 47 times. No money appears. He is displeased.", sc: 12, ta: 20, ot: 0.5, pop: ["\ud83d\udcb8", "Alaa Al Jarf", "\u0647\u0627\u064a \u0645\u0634 \u0645\u0635\u0627\u0631\u064a, \u0647\u0627\u064a \u0632\u0631 \u0641\u0627\u0636\u064a"] },
    { text: "You meditate at your desk. Om. <strong>Alaa watches you meditate for 10 minutes.</strong> He calculates the cost of your meditation per second. It's not nothing.", sc: 8, ta: 15, ot: 0.5 }
  ],
  9: [
    { text: "You fix production. It takes 2 hours. <strong>Bacem deploys again while you're fixing it.</strong> It breaks again. You fix it again. He deploys again. You're in a deploy-fix loop for eternity.", sc: 15, ta: 120, ot: 2, pop: ["\ud83d\ude80", "Bacem", "Oops. Deploying the fix for the fix."] },
    { text: "You suggest turning it off and on again. <strong>It actually works.</strong> Everyone is shocked. Bacem takes credit for the fix. You die a little inside but at least production is up.", sc: 10, ta: 30, ot: 0.5 }
  ],
  10: [
    { text: "Nader sympathizes but his elbow prevents him from typing, clicking, or having any useful workplace function. <strong>\"I would help but my doctor said no elbowing.\"</strong> He hangs up and goes back to the beach.", sc: 10, ta: 15, ot: 0.5, pop: ["\ud83e\udd12", "Nader", "My elbows send their regards."] },
    { text: "Nader tells you about elbow anxiety. It sounds real when he explains it. <strong>You start to wonder if YOUR elbows are anxious.</strong> You flex them nervously. Oh no. Is this how it starts?", sc: 8, ta: 20, ot: 0.5 }
  ],
  11: [
    { text: "Your legs literally refuse to move. It's like the office has a gravitational pull. <strong>You stand in the parking lot for 10 minutes before turning back.</strong> Your car keys are crying.", sc: 12, ta: 30, ot: 0.5 },
    { text: "You check the group chat. Mistake. <strong>47 unread messages. 3 @everyone pings. Bacem deployed. Dali is sharing motivational quotes. Ashraf is recording.</strong> You walk back inside.", sc: 15, ta: 45, ot: 1, pop: ["\ud83d\udc40", "Dali", "Welcome back! I knew you'd return. \u2764\ufe0f"] }
  ],
  12: [
    { text: "<strong>Time is a flat circle.</strong> The clock resets. 4:58 PM. Bacem is deploying. Dali is staring. Ashraf is recording. Alaa is asking about money. It's the same day. It's always the same day. <em>You never go home.</em>", sc: 20, ta: 0, ot: 3 },
    { text: "You accept it. The office is your home now. <strong>The chairs are your bed. The vending machine is your kitchen. Bacem's deploys are your alarm clock.</strong> You never left. You were always here. <em>You will always be here.</em>", sc: 20, ta: 0, ot: 3 }
  ]
};

/* --- BREAKDOWNS: When sanity hits 0 --- */
var BREAKDOWNS = {
  risheq: {
    emoji: "\ud83c\udfce\ufe0f",
    title: "Porsche Meltdown",
    text: "Risheq opens every Porsche configurator simultaneously. His screen fills with 911s, Taycans, and Cayennes. He starts speaking exclusively in horsepower numbers. <strong>\"492... no, 518... NEIN, 620!\"</strong> HR finds him whispering to a Hot Wheels car."
  },
  amer: {
    emoji: "\ud83e\udd1d",
    title: "The Yes Machine Breaks",
    text: "Amer finally snaps. He stands up and says <strong>\"NO!\"</strong> The entire office freezes. Then he immediately says \"sorry, I mean yes.\" Then \"NO!\" Then \"yes, definitely, whatever you need.\" He's stuck in a yes/no loop. IT tries rebooting him."
  },
  nader: {
    emoji: "\ud83e\udd12",
    title: "Terminal Elbow Failure",
    text: "Both of Nader's elbows become infinitely anxious. He can no longer bend his arms. He walks around like a human T-pose. <strong>HR declares him 'permanently horizontal.'</strong> He's somehow still on payroll."
  },
  kareem: {
    emoji: "\ud83d\udcaa",
    title: "The Never Wrong Paradox",
    text: "Kareem encounters an error he can't explain. His brain enters an infinite loop trying to prove it's not his fault. <strong>He writes a 200-page document titled 'Why The Universe Is Wrong.'</strong> Peer review: rejected. He writes another 200 pages about why the rejection is wrong."
  },
  luay: {
    emoji: "\ud83d\udd11",
    title: "Root Access Rampage",
    text: "Luay goes full god mode. He changes everyone's desktop wallpaper to his face. He makes all passwords 'luay123'. <strong>He promotes himself to CEO in the database.</strong> The actual CEO, Alaa, is briefly demoted to 'intern' before IT notices."
  },
  mayar: {
    emoji: "\ud83c\udfe0",
    title: "Remote Collapse",
    text: "Mayar's 'working from home' disguise falls apart. Her Zoom background glitches, revealing she's been at the beach for 6 months. <strong>\"My wifi is cutting o\u2014\" she says, but the camera shows clear skies and a cocktail.</strong> She's been attending meetings from a hammock."
  }
};

/* --- ENDINGS: Game over text per character --- */
var ENDINGS = {
  risheq: "The Porsche is still a dream. But hey, at least you earned enough overtime to buy... a Porsche keychain. Almost.",
  amer: "You stayed late because someone asked nicely. And then someone else asked. And someone else. You're still there. You live at the office now.",
  nader: "You somehow got credit for a full day's work despite arriving at 5:30 PM and spending most of it arguing with HR about your elbows. Legendary.",
  kareem: "You proved everyone wrong. Multiple times. In writing. With citations. Nobody read it but you know the truth. And that's what matters.",
  luay: "You have root access. You had the power to delete the entire company and walk away. But you didn't. Because deep down, you love the chaos.",
  mayar: "You attended 7 meetings on mute with your camera off while watching Netflix. Nobody noticed. Remote work is an art form and you are Picasso."
};

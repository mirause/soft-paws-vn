const assets = {
  backgrounds: {
    throne: "./assets/backgrounds/throne_hall.png",
    bed: "./assets/backgrounds/bedchamber.png",
    council: "./assets/backgrounds/council_chamber.png",
    entrance: "./assets/backgrounds/forbidden_entrance.png",
    library: "./assets/backgrounds/forbidden_library.png",
  },
  characters: {
    cat: {
      guarded: "./assets/characters/cat_guarded.png",
      angry: "./assets/characters/cat_angry.png",
      soft: "./assets/characters/cat_soft.png",
    },
    antalia: {
      guarded: "./assets/characters/antalia_guarded.png",
      angry: "./assets/characters/antalia_angry.png",
      soft: "./assets/characters/antalia_soft.png",
    },
    cedric: {
      neutral: "./assets/characters/cedric_neutral.png",
      stern: "./assets/characters/cedric_stern.png",
      soft: "./assets/characters/cedric_soft.png",
    },
    general: {
      proud: "./assets/characters/general_proud.png",
      stern: "./assets/characters/general_stern.png",
      uneasy: "./assets/characters/general_uneasy.png",
    },
    minister: {
      smile: "./assets/characters/minister_smile.png",
      offended: "./assets/characters/minister_offended.png",
      nervous: "./assets/characters/minister_nervous.png",
    },
    scribe: {
      gentle: "./assets/characters/scribe_gentle.png",
      warning: "./assets/characters/scribe_warning.png",
      tired: "./assets/characters/scribe_tired.png",
    },
    maid: {
      polite: "./assets/characters/maid_polite.png",
      concerned: "./assets/characters/maid_concerned.png",
      surprised: "./assets/characters/maid_surprised.png",
    },
    servant: {
      neutral: "./assets/characters/servant_neutral.png",
      startled: "./assets/characters/servant_startled.png",
      ashamed: "./assets/characters/servant_ashamed.png",
    },
  },
  cg: {
    catIntro: "./assets/cg/antalia_cat_intro.png",
    throneGift: "./assets/cg/throne_gift.png",
    softOrder: "./assets/cg/soft_order.png",
    openCage: "./assets/cg/open_cage.png",
    morningBreakfast: "./assets/cg/morning_breakfast.png",
    saveCat: "./assets/cg/save_the_cat.png",
    councilSignal: "./assets/cg/council_map_signal.png",
    eveningFable: "./assets/cg/evening_fable.png",
    moonCorridor: "./assets/cg/moon_corridor.png",
    humanReveal: "./assets/cg/antalia_human_reveal.png",
    librarySpellbook: "./assets/cg/library_spellbook.png",
    libraryConfrontation: "./assets/cg/library_confrontation.png",
    truceLibrary: "./assets/cg/truce_library.png",
    refugeeCamp: "./assets/cg/refugee_camp.png",
    archiveLedger: "./assets/cg/archive_ledger.png",
    oldCapitalRuins: "./assets/cg/old_capital_ruins.png",
    altarMemory: "./assets/cg/altar_memory.png",
    palaceCoup: "./assets/cg/palace_coup.png",
    infirmaryAftermath: "./assets/cg/infirmary_aftermath.png",
    finalRitual: "./assets/cg/final_ritual.png",
    sunriseEnding: "./assets/cg/sunrise_ending.png",
  },
  music: {
    goldberg: "./assets/music/goldberg_aria.ogg",
    gymnopedie: "./assets/music/gymnopedie_no1.ogg",
    toccata: "./assets/music/toccata_bwv565.ogg",
  },
};

const initialStats = {
  closeness: 0,
  vigilance: 0,
  observation: 0,
};

const story = {
  start: {
    chapter: "序章",
    bg: "throne",
    speaker: "旁白",
    text: "聖歷一七四年，滅國戰爭結束後的第三十日。北境大將軍凱旋而歸。他沒有獻上敵國國王的首級，只讓四名披甲侍衛抬進來一隻金絲籠。",
    next: "general_gift",
  },
  general_gift: {
    speaker: "大將軍",
    text: "陛下，臣在貓族王宮廢墟裡找到了她。火燒過三重殿門，偏偏這隻籠子完好無損。臣不敢擅自處置，布偶貓族最後的王室血脈，如今交由陛下裁斷。",
    next: "throne_gift_cg",
  },
  throne_gift_cg: {
    cg: "throneGift",
    cgMotion: "throneGift",
    speaker: "旁白",
    text: "鐵甲的影子伏在臺階下，籠中淺杏色的毛髮被殿頂冷光照亮。眾臣把那當作戰利品，塞德裡克卻先看見了她沒有求饒的眼睛。",
    next: "cat_intro_cg",
  },
  cat_intro_cg: {
    cg: "catIntro",
    cgMotion: "catIntro",
    speaker: "旁白",
    text: "籠門後的藍眼睛抬了起來。寵物不會用那樣的目光看人。她隔著金絲籠審視王座，像在把新敵人的呼吸、手指和每一次停頓都記進心裡。",
    next: "cat_reveal",
  },
  cat_reveal: {
    sprite: "cat",
    speaker: "旁白",
    text: "金絲籠被抬上殿來。籠中蜷縮著一隻布偶貓，藍寶石般的眼睛藏在蓬鬆淺杏色長毛下，耳尖和尾尖帶著深褐色斑紋。",
    next: "cedric_first_line",
  },
  cedric_first_line: {
    speaker: "塞德裡克",
    text: "長得倒是不錯。可惜滿殿的人只看得見毛色和血統。把籠子留下，軟墊換新的，水也換溫的。至於她聽不聽得懂，朕以後慢慢確認。",
    next: "inner_observe",
  },
  inner_observe: {
    speaker: "塞德裡克",
    text: "她在發抖，爪尖卻沒有縮回去。怕到極點的活物會先找出口，她先盯住我的喉嚨。好，很好，滿殿的人都把她當貓，只有她自己還記得該恨誰。",
    next: "opening_image",
  },
  opening_image: {
    speaker: "旁白",
    text: "王座廳的歡呼聲像潮水一樣湧來。塞德裡克坐在最高處，年輕得幾乎不該擁有這座陰冷的宮殿，也冷靜得幾乎不像一個剛贏下戰爭的人。",
    next: "cedric_mask",
  },
  cedric_mask: {
    speaker: "塞德裡克",
    text: "勝利只會讓所有人開始計算下一次背叛的日子。慶功酒還沒涼，新的刀已經在袖口裡找位置了。",
    next: "minister_execute",
  },
  minister_execute: {
    speaker: "大臣",
    text: "陛下，貓族殘部尚有俘虜。留著他們，北境軍心難安；放他們修橋，百姓又會說王室心軟。依臣看，今夜處決，明日朝會便少一樁麻煩。",
    next: "theme_stated",
  },
  theme_stated: {
    speaker: "老書記官",
    text: "陛下，籠子只能攔身體。人若還願意等待，總會在鎖孔裡聽見風聲。先王當年也愛說麻煩要快刀斬斷，可宮裡留下的舊傷，哪一道是刀能治好的？",
    next: "cedric_lie",
  },
  cedric_lie: {
    speaker: "塞德裡克",
    text: "我沒有反駁。十六歲以後，我就把這些話收進抽屜最深處。王座下面沒有童話，只有帳本、軍報和一群等著看你露怯的人。愛太貴，恐懼便宜得多。",
    next: "spare_prisoners",
  },
  spare_prisoners: {
    speaker: "塞德裡克",
    text: "俘虜押去北門營地，給藥，給熱湯。明日讓他們修橋。誰敢偷懶，按軍法；誰敢私刑，也按軍法。",
    next: "spare_prisoners_reason",
  },
  spare_prisoners_reason: {
    speaker: "塞德裡克",
    text: "死人不會繳稅，也不會告訴我貓族王宮那晚究竟少了哪幾道術式。",
    next: "court_reacts",
  },
  court_reacts: {
    speaker: "旁白",
    text: "群臣的笑聲停了一瞬。有人以為這是仁慈，有人聽出了算計。籠中的貓終於抬眼看了他一下，又立刻低下頭。",
    next: "injured_paw",
  },
  injured_paw: {
    speaker: "旁白",
    text: "她前爪內側有一道很細的血痕，被長毛遮住。抬籠的侍從沒有看見，獻寶的大將軍沒有看見，滿殿大臣也沒有看見。",
    next: "soft_order",
  },
  soft_order: {
    speaker: "塞德裡克",
    text: "換軟墊。讓獸醫在寢宮外候著，不準進來。若有人問，就說我不想我的戰利品第一天就壞掉。",
    next: "soft_order_cg",
  },
  soft_order_cg: {
    cg: "softOrder",
    cgMotion: "softOrder",
    speaker: "旁白",
    text: "侍女換下沾著血絲的軟墊時，殿中無人敢抬頭。塞德裡克的語氣冷得像判詞，手指卻在扶手上停了一拍，避開了貓受傷的前爪。",
    next: "mask_cost",
  },
  mask_cost: {
    speaker: "旁白",
    text: "這句話殘忍得剛好合乎王的身份。只有籠中那雙藍眼睛輕輕一顫，像是第一次意識到，這個年輕國王的殘酷也許有兩層皮。",
    next: "choice_throne",
  },
  choice_throne: {
    choices: [
      {
        label: "回到王座",
        hint: "讓這場獻禮結束",
        effects: {},
        next: "bedroom_night",
      },
      {
        label: "再看她一眼",
        hint: "確認那道目光",
        effects: { observation: 1 },
        next: "observed_light",
      },
    ],
  },
  observed_light: {
    speaker: "塞德裡克",
    text: "剛才那一瞬間，她的眼睛裡有光。貓會躲，野獸會咬；她在判斷。那是人才有的眼神。",
    next: "bedroom_night",
  },
  bedroom_night: {
    chapter: "序章",
    bg: "bed",
    sprite: "cat",
    cg: "openCage",
    cgMotion: "openCage",
    speaker: "旁白",
    text: "當夜，金絲籠被擺在國王寢宮一角。按照慣例，獸族戰俘應當關在籠中，但塞德裡克下令打開了籠門。",
    next: "bedroom_call",
  },
  bedroom_call: {
    speaker: "塞德裡克",
    text: "出來。門已經開了，別逼我像個無聊的暴君一樣對一隻貓宣布恩典。我不喜歡籠中鳥，也不喜歡把自己寢宮弄得像戰俘營。",
    next: "cat_out",
  },
  cat_out: {
    speaker: "旁白",
    text: "貓從籠中慢慢走出，每一步都帶著戒備。她在壁爐前蜷成一團，尾巴蓋住鼻子。",
    next: "cat_understands",
  },
  cat_understands: {
    speaker: "塞德裡克",
    text: "你聽得懂我說話，對吧？別急著裝傻。剛才我說「門」的時候，你先看門閂；我說「獸醫」的時候，你把受傷的爪子藏起來。普通貓沒有這麼會演。",
    next: "ear_twitch",
  },
  ear_twitch: {
    speaker: "旁白",
    text: "貓的耳朵猛地動了一下。黑暗中，壁爐火光映在她的藍色眼睛裡，像兩顆燃燒的寶石。",
    next: "bedroom_end",
  },
  bedroom_end: {
    speaker: "塞德裡克",
    text: "晚安，小貓。做個好夢，如果貓會做夢的話。夢裡要是想咬死我，記得排隊，宮裡想做這件事的人不少。",
    next: "night_scratch",
  },
  night_scratch: {
    speaker: "旁白",
    text: "幾秒後，黑暗中傳來極輕的腳步聲。她沒有慌亂衝向門口，每一步落下前都先試探地磚的重量。",
    next: "cedric_awake",
  },
  cedric_awake: {
    speaker: "塞德裡克",
    text: "我沒有睜眼。獵物若以為獵人睡著，才會露出真正的路線。",
    next: "cat_checks_door",
  },
  cat_checks_door: {
    speaker: "旁白",
    text: "她繞開門口，先到了書桌前。爪子撥開一卷邊境地圖，停在貓族舊王都的位置。",
    next: "cedric_wound",
  },
  cedric_wound: {
    speaker: "塞德裡克",
    text: "那座城的火，帳不該全算在我頭上。至少，那夜有幾份戰報被人改得太乾淨。",
    next: "ring_memory",
  },
  ring_memory: {
    speaker: "旁白",
    text: "他指尖碰到枕下的舊銀戒。那是先王留下的遺物，也是他至今不願給任何人看的弱點。王冠太重，重到每個人都預設他沒有傷口。",
    next: "cat_returns",
  },
  cat_returns: {
    speaker: "旁白",
    text: "天亮前，她無聲地回到床邊。沒有偷走地圖，也沒有碰那枚戒指，只在桌角留下一縷淺杏色長毛。",
    next: "morning",
  },
  morning: {
    chapter: "第一章",
    bg: "bed",
    sprite: "cat",
    speaker: "旁白",
    text: "晨光灑入寢宮。塞德裡克從床上坐起，發現貓正趴在他胸口，蜷成一個毛茸茸的圓團。",
    next: "morning_line",
  },
  morning_line: {
    speaker: "塞德裡克",
    text: "你什麼時候跑上來的？膽子不小。",
    next: "morning_paw",
  },
  morning_paw: {
    speaker: "旁白",
    text: "貓緩緩睜眼，先看他的臉，再看他枕邊的銀戒。她沒有碰，只把受傷的前爪藏進胸前長毛裡。",
    next: "breakfast_cg",
  },
  breakfast_cg: {
    cg: "morningBreakfast",
    cgMotion: "morningBreakfast",
    speaker: "旁白",
    text: "晨光落在銀盤和白瓷碗上，魚湯的熱氣慢慢升起。寢宮裡第一次像一個可以吃早飯的地方，冷硬的囚室氣味淡了下去。",
    next: "breakfast_arrives",
  },
  breakfast_arrives: {
    speaker: "侍女",
    text: "陛下，早膳送到了。御廚按您的吩咐，魚湯沒有放辛香料，奶酪也換成了溫的。奴婢已經交代過外間，誰也不許多看這隻貓一眼。",
    next: "cat_surprised",
  },
  cat_surprised: {
    speaker: "旁白",
    text: "安塔莉亞的耳尖動了一下。那一瞬間，她像是忘了自己該裝成沒有靈智的寵物。",
    next: "cedric_excuse",
  },
  cedric_excuse: {
    speaker: "塞德裡克",
    text: "別誤會。朕只是討厭麻煩。戰利品病了，御醫要寫摺子，大臣要講體統。",
    next: "cedric_excuse_b",
  },
  cedric_excuse_b: {
    speaker: "塞德裡克",
    text: "你若真想報復我，至少先活到能開口罵人的時候。",
    next: "cat_first_soften",
  },
  cat_first_soften: {
    speaker: "旁白",
    text: "她低頭舔了舔爪尖，沒有回應。可那條一直緊繃的尾巴，終於不再像弓弦一樣僵硬。",
    next: "choice_morning",
  },
  choice_morning: {
    choices: [
      {
        label: "伸手試探",
        hint: "試試她的底線",
        effects: { closeness: 2 },
        next: "touch_cat",
      },
      {
        label: "傳早膳來",
        hint: "把體面留在桌上",
        effects: { closeness: -1 },
        flags: { cold: true },
        next: "ignore_cat",
      },
      {
        label: "逗她開口",
        hint: "看她會不會失手",
        effects: { closeness: 5, observation: 1 },
        flags: { teaser: true },
        next: "teaser_cat",
      },
    ],
  },
  touch_cat: {
    speaker: "旁白",
    text: "她沒有立刻躲開，只用尾巴擋住自己的臉。那點默許藏得很深，像被她自己也嫌棄。",
    next: "breakfast_result",
  },
  ignore_cat: {
    speaker: "旁白",
    text: "她蹲在窗臺上梳理毛髮，藍眼睛偶爾掃過來，像在確認你到底是真冷漠，還是另有打算。",
    next: "breakfast_result",
  },
  teaser_cat: {
    speaker: "旁白",
    text: "黑檀木桿，銀色絲線，末端綴著羽毛和鈴鐺。貓的耳朵瞬間豎直，瞳孔微微放大，卻硬是別過臉去。",
    next: "teaser_line",
  },
  teaser_line: {
    speaker: "塞德裡克",
    text: "嘖，耳朵都豎成這樣了，還要裝作不在乎。行，有骨氣。朕今天心情好，可以假裝沒看見你剛才往前挪了半寸。",
    next: "breakfast_result",
  },
  breakfast_result: {
    speaker: "旁白",
    text: "早膳後，她繞開籠子，選了離書桌最近的地毯趴下。距離仍遠，可那已經是願意聽見他說話的位置。",
    next: "save_the_cat",
  },
  save_the_cat: {
    cg: "saveCat",
    cgMotion: "saveCat",
    speaker: "旁白",
    text: "午後，王宮花園傳來侍從的呵斥。一隻從戰俘營跑來的灰白小貓被逼到噴泉邊，渾身溼透，爪子還勾著半塊發硬的麵包。",
    next: "servant_raise_hand",
  },
  servant_raise_hand: {
    speaker: "侍從",
    text: "陛下，這種野東西會弄髒花園。它還從戰俘營偷了麵包，若讓管事看見，屬下也要挨罰。屬下這就把它帶走，絕不會讓它再驚擾您。",
    next: "cedric_save_cat",
  },
  cedric_save_cat: {
    speaker: "塞德裡克",
    text: "處理？北門營地今天缺一個會抓老鼠的。把它擦乾，送過去。",
    next: "cedric_save_cat_b",
  },
  cedric_save_cat_b: {
    speaker: "塞德裡克",
    text: "再讓廚房多煮一鍋魚湯。若有人問起，告訴他，朕討厭浪費能活下來的東西。",
    next: "antalia_watches",
  },
  antalia_watches: {
    speaker: "旁白",
    text: "安塔莉亞站在窗臺陰影裡看著這一幕。她明明還是貓的模樣，眼神卻像一個失去國家的人，第一次看見敵人沒有踩碎一件小小的東西。",
    next: "cedric_need",
  },
  cedric_need: {
    speaker: "塞德裡克",
    text: "我不救貓。我只是不喜歡無意義的損耗。",
    next: "antalia_silent_answer",
  },
  antalia_silent_answer: {
    speaker: "旁白",
    text: "她沒有拆穿他，只在經過他腳邊時，用尾巴尖很輕地掃了一下他的靴面。像一句不情願的：我看見了。",
    next: "council",
  },
  council: {
    chapter: "第一章",
    bg: "council",
    sprite: "cat",
    speaker: "旁白",
    text: "議事廳裡，大臣們為邊境糧草爭吵不休。塞德裡克坐在主位，一隻手撐著下巴，另一隻手放在膝蓋上。",
    next: "minister_cat",
  },
  minister_cat: {
    speaker: "大臣",
    text: "陛下！議事廳乃國政重地，帶著獸族玩物入席，外臣若聽見，只會以為我國朝綱散亂。邊境剛平，禮法更不能先亂。",
    next: "quiet_reply",
  },
  quiet_reply: {
    speaker: "塞德裡克",
    text: "她比你們安靜多了。至少她不會把同一句「有失體統」換三種說法再講一遍。繼續，糧草的帳還沒算完。",
    next: "cat_pat",
  },
  cat_pat: {
    speaker: "旁白",
    text: "貓似乎聽懂了，尾巴輕輕拍了一下塞德裡克的手背，然後閉上眼睛繼續睡。",
    next: "council_info",
  },
  council_info: {
    speaker: "塞德裡克",
    text: "這個動作不像貓會做的。更像是一個不耐煩的女孩子，在用肢體語言表達：閉嘴。",
    next: "grain_case",
  },
  grain_case: {
    speaker: "大臣",
    text: "北境雪災，糧草告急。若要救民，就得從南境抽糧；可南境剛被戰火掏空。",
    next: "grain_case_b",
  },
  grain_case_b: {
    speaker: "大臣",
    text: "再抽一次，地方貴族會借題發難。陛下，無論撥不撥糧，都有人等著把罪名寫到您頭上。",
    next: "cedric_hard_choice",
  },
  cedric_hard_choice: {
    speaker: "旁白",
    text: "這是王最熟悉的題。無論選哪邊，都有人會死；無論怎麼解釋，史書只會留下一句輕飄飄的昏聵或殘忍。",
    next: "cat_map_signal",
  },
  cat_map_signal: {
    cg: "councilSignal",
    cgMotion: "councilSignal",
    speaker: "旁白",
    text: "膝上的貓忽然伸爪，按住地圖上一條廢棄水道。那條水道通向貓族舊倉，戰報裡說那裡已經被燒成灰燼。",
    next: "cedric_reads_signal",
  },
  cedric_reads_signal: {
    speaker: "塞德裡克",
    text: "北境軍走水道。若舊倉還有糧，先救三座城；若沒有，就把水道改成撤民路線。",
    next: "cedric_reads_signal_b",
  },
  cedric_reads_signal_b: {
    speaker: "塞德裡克",
    text: "傳令的人別提這隻貓。寫成朕臨時想起的舊戰圖，省得你們又爭爪印合不合禮法。",
    next: "minister_mock",
  },
  minister_mock: {
    speaker: "大臣",
    text: "陛下，這是那隻貓碰出來的位置，怎能當真？朝堂決策若靠一隻貓的爪子，史官明日就敢把臣等寫成笑話。",
    next: "cedric_public_shield",
  },
  cedric_public_shield: {
    speaker: "塞德裡克",
    text: "所以功勞歸我，錯也歸我。你們若連一條廢水道都不敢查，明日就把官印交給她，至少她找位置比你們吵架快。",
    next: "cat_reaction_council",
  },
  cat_reaction_council: {
    speaker: "旁白",
    text: "滿廳寂靜裡，安塔莉亞低下頭，假裝自己只是在舔爪。但塞德裡克感覺到，她的尾巴沒有再離開他的手背。",
    next: "after_council",
  },
  after_council: {
    speaker: "旁白",
    text: "散朝後，塞德裡克獨自回到寢宮。貓跟在三步之外，始終保持著能逃跑、也能聽見他說話的距離。",
    next: "cedric_confesses_little",
  },
  cedric_confesses_little: {
    speaker: "塞德裡克",
    text: "我十五歲時，也被人關在這座宮殿裡。我的籠子鋪著紅毯，門口站著禮官，外面的人見了還要下跪。可籠子大一點，並不會讓夜裡更暖。",
    next: "cat_listens",
  },
  cat_listens: {
    speaker: "旁白",
    text: "她停住腳步。信任還遠，同情也談不上。可她聽懂了籠子的形狀，聽懂了他為何把話說得那麼輕。",
    next: "false_victory",
  },
  false_victory: {
    speaker: "旁白",
    text: "傍晚，北境傳來急報：水道確有舊倉，糧草足夠三城撐過七日。朝臣讚頌國王英明，沒人知道那是貓族公主給出的路。",
    next: "cedric_reward",
  },
  cedric_reward: {
    speaker: "塞德裡克",
    text: "今晚的魚湯多放一份。理由？朕今日心情好。誰若問這份賞賜給誰，就說給那張舊地圖，畢竟它比某些活人有用。",
    next: "antalia_almost_purr",
  },
  antalia_almost_purr: {
    speaker: "旁白",
    text: "貓埋頭喝湯，喉間差點滾出一聲輕微的呼嚕。她猛地停住，羞惱地抬眼看他，像是在警告他不準聽見。",
    next: "evening_book",
  },
  evening_book: {
    speaker: "旁白",
    text: "入夜前，塞德裡克在書桌上攤開一本舊童話。那是王宮裡少數沒有被戰爭和政務染髒的東西，紙頁邊緣已經被翻得發軟。",
    next: "cedric_reads_fable",
  },
  cedric_reads_fable: {
    cg: "eveningFable",
    cgMotion: "eveningFable",
    speaker: "塞德裡克",
    text: "故事裡說，月亮把迷路的貓藏進國王的袖子裡。國王起初以為自己撿到寶物。",
    next: "cedric_reads_fable_b",
  },
  cedric_reads_fable_b: {
    speaker: "塞德裡克",
    text: "後來他才明白，那隻貓每天夜裡都在替他趕走噩夢。小孩子才信這種結尾。",
    next: "cedric_reads_fable_c",
  },
  cedric_reads_fable_c: {
    speaker: "塞德裡克",
    text: "不過老書記官念的時候，我每次都裝睡。",
    next: "cat_pretends_sleep",
  },
  cat_pretends_sleep: {
    speaker: "旁白",
    text: "窗臺上的貓閉著眼，尾巴卻一下比一下慢地晃。她顯然在聽，又堅決不肯承認自己在聽。",
    next: "cedric_tutor_memory",
  },
  cedric_tutor_memory: {
    speaker: "塞德裡克",
    text: "老書記官以前也給我念過這段。他說人會把害怕失去的東西叫作所有物，這樣失去時就能假裝只是財產損壞。",
    next: "antalia_opens_eye",
  },
  antalia_opens_eye: {
    speaker: "旁白",
    text: "安塔莉亞睜開一隻眼。那一眼沒有溫柔，卻有判斷。她在判斷這個國王說這些話，是誘餌，是懺悔，還是他自己也不懂的求救。",
    next: "cedric_not_ready",
  },
  cedric_not_ready: {
    speaker: "塞德裡克",
    text: "別這樣看我。我還沒高尚到能放你走。可我也沒低劣到要靠一把鎖證明你屬於我。今晚先這樣，半步也算進步。",
    next: "quiet_bond",
  },
  quiet_bond: {
    speaker: "旁白",
    text: "她輕輕跳下窗臺，繞開他的手，最後選在離書桌半步遠的地毯上蜷下。原諒還沒有來，今晚她暫時不走。",
    next: "moon",
  },
  moon: {
    chapter: "月圓之夜",
    bg: "entrance",
    sprite: null,
    speaker: "旁白",
    text: "月圓之夜，貓窩裡只剩一團被精心整理過的毯子。塞德裡克放下酒杯，身形無聲地沒入走廊陰影。",
    next: "debate_follow",
  },
  debate_follow: {
    cg: "moonCorridor",
    cgMotion: "moonCorridor",
    speaker: "塞德裡克",
    text: "我本可以叫衛兵，封死密道，再讓宮廷法師把每一塊石磚刻上禁制。",
    next: "debate_follow_b",
  },
  debate_follow_b: {
    speaker: "塞德裡克",
    text: "那樣很省事，我也很擅長省事。可她若明天繼續裝睡，我大概會覺得自己贏得很難看。",
    next: "arc_choice_private",
  },
  arc_choice_private: {
    speaker: "塞德裡克",
    text: "我想起老書記官那句討厭的話。鎖能關門，關不住人願不願意回頭。至少今晚，我想看看她究竟要去哪，也看看我有沒有膽量不先伸手抓住她。",
    next: "magic_wall",
  },
  magic_wall: {
    speaker: "旁白",
    text: "王宮深處的死胡同前，幽藍色術式一條接一條熄滅。月光照在貓的身上，然後皮毛褪去，少女的身影緩緩成形。",
    next: "human_reveal_cg",
  },
  human_reveal_cg: {
    cg: "humanReveal",
    cgMotion: "humanReveal",
    speaker: "旁白",
    text: "月光像銀色王冠落在她發間。塞德裡克終於看見安塔莉亞真正的樣子，也看見她拼命藏住的孤獨與驕傲。",
    next: "human_reveal",
  },
  human_reveal: {
    sprite: "antalia",
    speaker: "旁白",
    text: "金髮如瀑，藍眼如海。她頭頂豎著淺杏色貓耳，腰間垂著蓬鬆長尾，赤足踩在冰涼石板上。",
    next: "antalia_first",
  },
  antalia_first: {
    speaker: "安塔莉亞",
    text: "破。別抖，別停，別回頭。父王說過，王室血脈記得回家的路。哪怕那條路只剩一頁被人藏起來的舊書。",
    next: "antalia_goal",
  },
  antalia_goal: {
    speaker: "旁白",
    text: "那道咒沒有指向王宮外牆。幽藍色術式向內塌陷，禁書庫的封印露出縫隙。一個急著逃走的人，不會先去偷一本七百年前的舊書。",
    next: "follow_library",
  },
  follow_library: {
    speaker: "塞德裡克",
    text: "玩夠了。",
    next: "library_inside",
  },
  library_inside: {
    chapter: "禁書庫",
    bg: "library",
    sprite: "antalia",
    speaker: "旁白",
    text: "禁書庫內，黑色書架與蒼白長明燈圍住石臺。安塔莉亞背對入口，俯身閱讀攤開的羊皮紙。",
    next: "library_page",
  },
  library_page: {
    speaker: "旁白",
    text: "羊皮紙上畫著一枚被剖開的月輪。旁邊的古語被她用指尖一行行描過：靈魂可切，記憶可封，形體可偽。",
    next: "antalia_private_goal",
  },
  antalia_private_goal: {
    cg: "librarySpellbook",
    cgMotion: "librarySpellbook",
    speaker: "安塔莉亞",
    text: "父王說過，王室血脈不會無故退化。我醒來時只剩貓的身體，記憶像被剪斷的線。",
    next: "antalia_private_goal_b",
  },
  antalia_private_goal_b: {
    speaker: "安塔莉亞",
    text: "若我找不到術式源頭，就只能聽別人用籠子、項圈和食盆定義我是誰。",
    next: "cedric_hears_name",
  },
  cedric_hears_name: {
    speaker: "旁白",
    text: "她說「父王」時，聲音幾乎碎在喉嚨裡。公主的驕傲撐著她站直，女兒的痛卻從每個字縫裡漏出來。",
    next: "cedric_memory_of_report",
  },
  cedric_memory_of_report: {
    speaker: "塞德裡克",
    text: "戰報裡寫的是貓族王族死於宮廷自焚。可自焚的宮殿不會把術式痕跡擦得那麼乾淨。",
    next: "cedric_can_use_her",
  },
  cedric_can_use_her: {
    speaker: "塞德裡克",
    text: "如果她真能解開靈魂切割術，我就能拿到先王戰爭的證據，也能把朝堂上那些老狐狸從暗處逼出來。",
    next: "cedric_catches_self",
  },
  cedric_catches_self: {
    speaker: "旁白",
    text: "他本該只想到利用。可看見她赤足站在寒冷石地上，指節因為翻書太久而發白，他忽然覺得這念頭有些刺耳。",
    next: "caught",
  },
  caught: {
    cg: "libraryConfrontation",
    cgMotion: "libraryConfrontation",
    speaker: "塞德裡克",
    text: "三年來，你每天晚上從我的床上爬起來，變成人，光著腳走到這裡。",
    next: "caught_b",
  },
  caught_b: {
    speaker: "塞德裡克",
    text: "就為了偷看一本七百年前的舊書？路線倒是謹慎，偏偏忘了石地會留下水痕。",
    next: "antalia_startled",
  },
  antalia_startled: {
    speaker: "旁白",
    text: "安塔莉亞猛地回身。貓耳完全豎起，尾巴炸開，藍眼睛縮成細線。她先掃過他的手，確認那裡沒有刀，再看向門。",
    next: "cedric_no_guards",
  },
  cedric_no_guards: {
    speaker: "塞德裡克",
    text: "別找了。沒有衛兵，沒有鎖鏈，也沒有魔法師。今晚這裡只有我。你若要逃，門在我身後；你若要打，我也不會喊人。",
    next: "antalia_accuse",
  },
  antalia_accuse: {
    speaker: "安塔莉亞",
    text: "所以你跟了一路，只為了欣賞戰利品會說話的樣子？還是想確認我除了裝貓、認路和翻舊書以外，還剩多少能被你放進帳本裡的價值？",
    next: "cedric_answer_badly",
  },
  cedric_answer_badly: {
    speaker: "塞德裡克",
    text: "都有。我可以撒謊，說自己只是擔心你踩傷腳，也可以說全是為了王國。可你已經聽過太多漂亮話了，我不想再拿一張新網蓋住舊網。",
    next: "truth_hurts",
  },
  truth_hurts: {
    speaker: "旁白",
    text: "這句誠實比謊言更傷人。安塔莉亞抿緊嘴唇，剛剛在花園和議事廳裡積攢起的一點點鬆動，又被迫縮回堅硬的殼裡。",
    next: "cedric_learns",
  },
  cedric_learns: {
    speaker: "塞德裡克",
    text: "話出口的一瞬間，我就知道自己錯了。王習慣把真心藏進刀鞘裡，說出口時總帶著刃。",
    next: "cedric_learns_b",
  },
  cedric_learns_b: {
    speaker: "塞德裡克",
    text: "可她今晚沒有站在朝堂上。她只是光著腳，抱著殘頁，還在找家的女孩。",
    next: "teaser_reveal",
  },
  teaser_reveal: {
    speaker: "旁白",
    text: "為了不讓自己顯得太認真，他從身後拿出那根逗貓棒。銀鈴在禁書庫裡響起，清脆得近乎殘忍。",
    next: "choice_library",
  },
  choice_library: {
    choices: [
      {
        label: "逼近一步",
        hint: "逼她先露牌",
        effects: { vigilance: 3, closeness: -1 },
        next: "pressure",
      },
      {
        label: "退開半步",
        hint: "把選擇還給她",
        effects: { vigilance: -2, closeness: 2 },
        next: "step_back",
      },
      {
        label: "輕碰耳尖",
        hint: "只有足夠近才做得到",
        requires: (stats) => stats.closeness >= 5 && stats.observation >= 1,
        effects: { closeness: 3, vigilance: 1 },
        next: "ear_touch",
      },
    ],
  },
  pressure: {
    speaker: "旁白",
    text: "她的尾巴炸成一團，藍眼睛裡翻起尖銳的敵意。你得到了答案，也把門關得更緊了一些。",
    next: "truth_hint",
  },
  step_back: {
    speaker: "塞德裡克",
    text: "行了，不逗你了。剛才那句話很難聽，我知道。你可以繼續討厭我，但別因為我嘴硬，就把能救你的線索一起扔掉。",
    next: "ask_discovered",
  },
  ear_touch: {
    speaker: "旁白",
    text: "指尖觸到貓耳的一瞬間，她整個人僵住。下一秒，她猛地按住你的手腕，卻沒有真的推開。",
    next: "ask_discovered",
  },
  ask_discovered: {
    speaker: "安塔莉亞",
    text: "你什麼時候發現的？別說從今晚開始。你看我的眼神早就不對，像獵人盯著陷阱，又像……算了，後半句當我沒說。",
    next: "first_day",
  },
  first_day: {
    speaker: "塞德裡克",
    text: "第一天。普通貓被撓下巴會舒服得眯眼睛，你卻先縮瞳孔，再放鬆。那是有意識地在控制自己的反應。",
    next: "truth_hint",
  },
  truth_hint: {
    speaker: "塞德裡克",
    text: "靈魂切割術。你查這個，是為了找貓族覆滅的真相？如果這東西也牽到我父王留下的舊案，我們就都沒有退路了。",
    next: "same_goal",
  },
  same_goal: {
    speaker: "塞德裡克",
    text: "你有沒有想過，我留著你的命，也許不只出於佔有欲。你要找奪走身體的人，我要找篡改戰報的人。兩條路撞在一起，總比各自撞牆強。",
    next: "chapter_end",
  },
  chapter_end: {
    speaker: "旁白",
    text: "長明燈的火光跳了一下。羊皮紙右下角的小字一閃而過：施術者亦可自我切割。",
    next: "ch2_dawn",
  },
  ch2_dawn: {
    chapter: "第二章",
    bg: "library",
    sprite: "antalia",
    cg: "truceLibrary",
    cgMotion: "librarySpellbook",
    speaker: "旁白",
    text: "天快亮時，兩人還坐在禁書庫裡。桌上只有一頁殘卷，一盞冷燈，還有一場誰都不肯先服軟的沉默。",
    next: "ch2_cedric_apology",
  },
  ch2_cedric_apology: {
    speaker: "塞德裡克",
    text: "昨晚那句「都有」，我收回一半。利用是真的。擔心也是真的。我說得太像審訊。",
    next: "ch2_antalia_boundary",
  },
  ch2_antalia_boundary: {
    speaker: "安塔莉亞",
    text: "我不需要你把話修得好聽。你要用我，就明說。你要幫我，也別裝成施捨。",
    next: "ch2_terms",
  },
  ch2_terms: {
    speaker: "塞德裡克",
    text: "那就立約。你查靈魂切割術，我查戰報。證據共享，行動同路。誰先藏刀，誰先退出。",
    next: "ch2_antalia_terms",
  },
  ch2_antalia_terms: {
    speaker: "安塔莉亞",
    text: "再加一條。貓族俘虜歸我查問。你的人不準逼供，不準拿他們當籌碼。",
    next: "ch2_cedric_terms",
  },
  ch2_cedric_terms: {
    speaker: "塞德裡克",
    text: "可以。你也答應我，今晚之後別再光腳踩石地。王室血脈凍病了，很難寫進盟約。",
    next: "ch2_first_smile",
  },
  ch2_first_smile: {
    speaker: "旁白",
    text: "安塔莉亞盯了他一會兒。她沒有笑，只是把尾巴從椅腳邊收了回來。那已經很接近讓步。",
    next: "choice_truce",
  },
  choice_truce: {
    choices: [
      {
        label: "寫下契約",
        hint: "把話寫死",
        effects: { vigilance: -1, observation: 1 },
        flags: { formalPact: true },
        next: "ch2_write_pact",
      },
      {
        label: "伸手言和",
        hint: "先給溫度",
        effects: { closeness: 2 },
        flags: { warmPact: true },
        next: "ch2_handshake",
      },
    ],
  },
  ch2_write_pact: {
    speaker: "旁白",
    text: "他們把盟約寫在殘卷背面。字跡並不漂亮，卻每一條都清楚。安塔莉亞收下了那頁紙。",
    next: "ch2_morning_camp",
  },
  ch2_handshake: {
    speaker: "旁白",
    text: "塞德裡克伸出手。安塔莉亞遲疑片刻，指尖碰上去，又很快撤開。她的耳尖紅得很明顯。",
    next: "ch2_morning_camp",
  },
  ch2_morning_camp: {
    bg: "entrance",
    cg: "refugeeCamp",
    cgMotion: "moonCorridor",
    speaker: "旁白",
    text: "清晨，他們去了北門營地。雪水和藥草味混在一起。貓族俘虜看見安塔莉亞，先跪下，再哭出聲。",
    next: "ch2_child",
  },
  ch2_child: {
    speaker: "旁白",
    text: "一個小女孩發著燒，懷裡抱著昨夜那隻灰白小貓。她看見王冠，下意識把面包藏進袖子。",
    next: "ch2_antalia_kneel",
  },
  ch2_antalia_kneel: {
    speaker: "安塔莉亞",
    text: "別跪。活下來的人不欠我跪禮。把手伸出來，我看看你燒到哪裡了。",
    next: "ch2_cedric_glove",
  },
  ch2_cedric_glove: {
    speaker: "塞德裡克",
    text: "藥箱給她。還有，營門外的貴族車隊攔住。今天誰都別來認領功勞。",
    next: "ch2_servant_report",
  },
  ch2_servant_report: {
    speaker: "侍從",
    text: "陛下，南境貴族已經在門口等了半個時辰。他們說糧車遲到，要您給說法。",
    next: "ch2_cedric_small_rule",
  },
  ch2_cedric_small_rule: {
    speaker: "塞德裡克",
    text: "讓他們等。這裡的孩子先退燒。糧車的事，我親自記帳。",
    next: "ch2_antalia_question",
  },
  ch2_antalia_question: {
    speaker: "安塔莉亞",
    text: "你總說記帳。人命在你的帳裡排第幾？",
    next: "ch2_cedric_answer",
  },
  ch2_cedric_answer: {
    speaker: "塞德裡克",
    text: "排在最前。只是很多人喜歡把自己的名字寫在前面，擋住後面的人命。",
    next: "ch2_antalia_watch",
  },
  ch2_antalia_watch: {
    speaker: "旁白",
    text: "安塔莉亞沒有接話。她低頭餵女孩喝藥，尾巴卻輕輕繞過小貓，替它擋住冷風。",
    next: "ch2_child_name",
  },
  ch2_child_name: {
    speaker: "侍從",
    text: "陛下，那孩子問灰貓能不能留下。營規裡沒有這一條。",
    next: "ch2_antalia_rule",
  },
  ch2_antalia_rule: {
    speaker: "安塔莉亞",
    text: "那就添一條。營地裡能活下來的小東西，都有名字。",
    next: "ch2_cedric_watch_rule",
  },
  ch2_cedric_watch_rule: {
    speaker: "塞德裡克",
    text: "你給我的律令寫得倒快。",
    next: "ch2_antalia_name_cat",
  },
  ch2_antalia_name_cat: {
    speaker: "安塔莉亞",
    text: "它叫麵包。因為它為了半塊麵包差點被扔出去。",
    next: "ch2_cedric_nearly_laugh",
  },
  ch2_cedric_nearly_laugh: {
    speaker: "旁白",
    text: "塞德裡克偏過臉，像是咳了一聲。安塔莉亞看見了，卻很寬容地放過他。",
    next: "ch2_future",
  },
  ch2_future: {
    speaker: "塞德裡克",
    text: "若舊王都還能重建，你第一條律令也打算這麼寫？",
    next: "ch2_antalia_future",
  },
  ch2_antalia_future: {
    speaker: "安塔莉亞",
    text: "第一條寫：不準把活物關進漂亮籠子。第二條寫：國王犯錯也要道歉。",
    next: "ch2_cedric_future",
  },
  ch2_cedric_future: {
    speaker: "塞德裡克",
    text: "第二條很危險。會讓很多國王失業。",
    next: "ch2_archive",
  },
  ch2_archive: {
    bg: "library",
    cg: "archiveLedger",
    cgMotion: "librarySpellbook",
    speaker: "旁白",
    text: "午後，老書記官帶來一箱封存帳冊。灰塵落下時，塞德裡克第一次看見先王的私印壓在貓族糧單上。",
    next: "ch2_scribe_warning",
  },
  ch2_scribe_warning: {
    speaker: "老書記官",
    text: "陛下，這些帳冊我藏了七年。先王死前燒過一批，剩下的只夠指向一個人。",
    next: "ch2_minister_name",
  },
  ch2_minister_name: {
    speaker: "塞德裡克",
    text: "大臣。難怪他急著處決俘虜。活口越少，帳越好改。",
    next: "ch2_antalia_memory",
  },
  ch2_antalia_memory: {
    speaker: "安塔莉亞",
    text: "我記得他的聲音。王宮起火那晚，有人在父王門外說：鑰匙已經換了。",
    next: "ch2_cedric_guilt",
  },
  ch2_cedric_guilt: {
    speaker: "塞德裡克",
    text: "我攻城時只看見火。我以為自己來晚了。也許從一開始，就有人等我背這口鍋。",
    next: "ch2_scribe_push",
  },
  ch2_scribe_push: {
    speaker: "老書記官",
    text: "真相不怕晚，怕的是你們查到一半，又用王的驕傲把門關上。",
    next: "ch2_choice_archive",
  },
  ch2_choice_archive: {
    choices: [
      {
        label: "先查帳冊",
        hint: "先穩證據",
        effects: { observation: 2 },
        flags: { ledgerProof: true },
        next: "ch2_check_books",
      },
      {
        label: "先問活口",
        hint: "先追活口",
        effects: { vigilance: 1 },
        flags: { witnessProof: true },
        next: "ch2_question_camp",
      },
    ],
  },
  ch2_check_books: {
    speaker: "旁白",
    text: "他們逐頁核對糧印。每一筆都很小，連起來卻像一條從貓族王宮拖回朝堂的血線。",
    next: "ch2_depart",
  },
  ch2_question_camp: {
    speaker: "旁白",
    text: "他們回到營地。老俘虜聽見大臣的名字，手抖得連碗都拿不穩，卻還是點了頭。",
    next: "ch2_depart",
  },
  ch2_depart: {
    chapter: "第三章",
    bg: "entrance",
    speaker: "旁白",
    text: "第三日，塞德裡克帶少數護衛出城。安塔莉亞披上灰鬥篷，第一次以自己的腳走向故國。",
    next: "ch3_road",
  },
  ch3_road: {
    speaker: "塞德裡克",
    text: "若你想現在回頭，還來得及。舊王都不會因為你遲一天去，就少疼一點。",
    next: "ch3_antalia_reply",
  },
  ch3_antalia_reply: {
    speaker: "安塔莉亞",
    text: "我怕疼。可我更怕有一天，我只記得自己怕過。",
    next: "ch3_night_camp",
  },
  ch3_night_camp: {
    speaker: "旁白",
    text: "夜裡他們在廢城外停下。風吹過斷牆，篝火很小，小到照不亮任何人的表情。",
    next: "ch3_cedric_father",
  },
  ch3_cedric_father: {
    speaker: "塞德裡克",
    text: "我父王教我第一件事，是別在別人面前哭。他說眼淚會變成把柄。",
    next: "ch3_antalia_father",
  },
  ch3_antalia_father: {
    speaker: "安塔莉亞",
    text: "我父王教我第一件事，是摔倒後先看自己痛不痛。痛就哭，哭完再站。",
    next: "ch3_cedric_envy",
  },
  ch3_cedric_envy: {
    speaker: "塞德裡克",
    text: "聽起來很奢侈。",
    next: "ch3_antalia_reply_soft",
  },
  ch3_antalia_reply_soft: {
    speaker: "安塔莉亞",
    text: "明天到舊王都，我可能會哭。你可以轉過身，也可以遞手帕。",
    next: "ch3_cedric_promise",
  },
  ch3_cedric_promise: {
    speaker: "塞德裡克",
    text: "我帶了兩塊。多的一塊給麵包擦爪子。",
    next: "ch3_ruins",
  },
  ch3_ruins: {
    cg: "oldCapitalRuins",
    cgMotion: "moonCorridor",
    speaker: "旁白",
    text: "舊王都只剩半截月門。風穿過焦黑的廊柱，帶起一串碎鈴聲。安塔莉亞在祭壇前停住。",
    next: "ch3_bell",
  },
  ch3_bell: {
    speaker: "旁白",
    text: "她撿起一枚小小的銀鈴。鈴舌已經斷了，搖起來沒有聲音。她卻像被那片安靜刺中。",
    next: "ch3_antalia_memory",
  },
  ch3_antalia_memory: {
    speaker: "安塔莉亞",
    text: "這是我弟弟的。他總把鈴系在尾巴上，跑過走廊時吵得人頭痛。",
    next: "ch3_cedric_space",
  },
  ch3_cedric_space: {
    speaker: "旁白",
    text: "塞德裡克停在三步之外。他沒有安慰，也沒有碰她。安塔莉亞終於允許自己哭了一會兒。",
    next: "ch3_general_arrive",
  },
  ch3_general_arrive: {
    speaker: "大將軍",
    text: "陛下，廢墟東側發現地下門。臣當年攻城時沒有見過那條路。",
    next: "ch3_antalia_anger",
  },
  ch3_antalia_anger: {
    speaker: "安塔莉亞",
    text: "你當然沒有見過。那是王族逃生道。知道它的人，本該都在這裡死了。",
    next: "ch3_general_guilt",
  },
  ch3_general_guilt: {
    speaker: "大將軍",
    text: "臣攻下城門時，內宮已經起火。若臣當日多追一步，也許還能救人。",
    next: "ch3_cedric_stop",
  },
  ch3_cedric_stop: {
    speaker: "塞德裡克",
    text: "悔罪留到查完再說。她現在需要路，不需要第二個男人在廢墟裡談自己有多痛。",
    next: "ch3_antalia_look",
  },
  ch3_antalia_look: {
    speaker: "旁白",
    text: "安塔莉亞抬頭看了他一眼。這次她沒有反駁。風把她的發尾吹到他披風上，又很快分開。",
    next: "ch3_altar",
  },
  ch3_altar: {
    cg: "altarMemory",
    cgMotion: "humanReveal",
    speaker: "旁白",
    text: "地下祭壇亮起時，月石映出一段殘影。先王倒在陣中，大臣的手按著王印，念完最後一句咒。",
    next: "ch3_memory_voice",
  },
  ch3_memory_voice: {
    speaker: "大臣",
    text: "王族血脈可分，王國也可分。貓族的身，給新王做鎖；貓族的魂，替舊王續命。",
    next: "ch3_antalia_break",
  },
  ch3_antalia_break: {
    speaker: "安塔莉亞",
    text: "他把我變成貓，為了把我帶到你身邊。你一直在替他看守鑰匙。",
    next: "ch3_cedric_recoil",
  },
  ch3_cedric_recoil: {
    speaker: "塞德裡克",
    text: "我戴了三年的王冠，原來只是他留給大臣的一把鎖。",
    next: "ch3_choice_altar",
  },
  ch3_choice_altar: {
    choices: [
      {
        label: "追回火光",
        hint: "立刻回宮",
        effects: { vigilance: 2 },
        flags: { urgentReturn: true },
        next: "ch3_return_now",
      },
      {
        label: "護住她",
        hint: "先接住她",
        effects: { closeness: 2 },
        flags: { heldGrief: true },
        next: "ch3_hold_grief",
      },
      {
        label: "問清鈴聲",
        hint: "補上記憶",
        effects: { observation: 2 },
        next: "ch3_ask_bell",
      },
    ],
  },
  ch3_return_now: {
    speaker: "旁白",
    text: "塞德裡克立刻下令回宮。安塔莉亞握緊斷鈴，跟上他時腳步很穩，眼睛卻紅著。",
    next: "ch3_return",
  },
  ch3_hold_grief: {
    speaker: "旁白",
    text: "他把披風披到她肩上。安塔莉亞抓住披風邊緣，像抓住最後一塊還沒有燒盡的布。",
    next: "ch3_return",
  },
  ch3_ask_bell: {
    speaker: "塞德裡克",
    text: "鈴聲斷了，不代表沒人聽見。你弟弟叫什麼？",
    next: "ch3_name",
  },
  ch3_name: {
    speaker: "安塔莉亞",
    text: "萊恩。他總說自己長大後要當最吵的國王。",
    next: "ch3_return",
  },
  ch3_return: {
    chapter: "第四章",
    bg: "throne",
    speaker: "旁白",
    text: "他們趕回王宮時，鐘聲已經亂了。大臣站在王座前，手裡拿著本該封在禁庫裡的舊王印。",
    next: "ch4_coup_cg",
  },
  ch4_coup_cg: {
    cg: "palaceCoup",
    cgMotion: "humanReveal",
    speaker: "旁白",
    text: "藍色鎖鏈從地磚裡升起。朝臣們跪倒一片，沒人敢看王座，也沒人敢看那個被鎖鏈護住的大臣。",
    next: "ch4_minister_claim",
  },
  ch4_minister_claim: {
    speaker: "大臣",
    text: "陛下，您被獸族妖女蠱惑。臣請出先王遺印，暫代國政，保王室清明。",
    next: "ch4_cedric_laugh",
  },
  ch4_cedric_laugh: {
    speaker: "塞德裡克",
    text: "你說保王室時，手別抖。那枚印只認血，不認你這種偷印的人。",
    next: "ch4_antalia_public",
  },
  ch4_antalia_public: {
    speaker: "安塔莉亞",
    text: "他認得我。你把我變成貓，把我送到王座邊。現在鑰匙自己走回來了。",
    next: "ch4_minister_cut",
  },
  ch4_minister_cut: {
    speaker: "大臣",
    text: "鑰匙就該插在鎖裡。公主殿下，你的魂本來就不完整。",
    next: "ch4_chain",
  },
  ch4_chain: {
    speaker: "旁白",
    text: "鎖鏈穿過月光，直撲安塔莉亞。塞德裡克一步擋在她身前，手背被藍火劃開。",
    next: "ch4_cedric_wound",
  },
  ch4_cedric_wound: {
    speaker: "塞德裡克",
    text: "我說過，誰先藏刀，誰先退出。你連上桌的資格都沒了。",
    next: "ch4_antalia_rune",
  },
  ch4_antalia_rune: {
    speaker: "旁白",
    text: "安塔莉亞抓住鎖鏈上的符文。她的貓耳被魔力壓得發顫，卻硬生生撕下一片藍光。",
    next: "ch4_false_loss",
  },
  ch4_false_loss: {
    speaker: "旁白",
    text: "王印突然亮起。塞德裡克膝蓋一軟，眼神空了一瞬。大臣終於露出笑意。",
    next: "ch4_minister_win",
  },
  ch4_minister_win: {
    speaker: "大臣",
    text: "先王留下的不只一把鎖。陛下，您身體裡的那一半魂，也該物歸原主。",
    next: "ch4_antalia_choice",
  },
  ch4_antalia_choice: {
    speaker: "安塔莉亞",
    text: "塞德裡克，看著我。你屬於你自己。你是那個把籠門打開的人。",
    next: "ch4_cedric_return",
  },
  ch4_cedric_return: {
    speaker: "塞德裡克",
    text: "我聽見了。別喊那麼大聲，我還沒死。",
    next: "ch4_retreat",
  },
  ch4_retreat: {
    speaker: "旁白",
    text: "大將軍率兵撞開側門。老書記官把帳冊舉過頭頂。朝臣的沉默裂出第一道縫。",
    next: "ch4_after",
  },
  ch4_after: {
    cg: "infirmaryAftermath",
    cgMotion: "moonCorridor",
    speaker: "旁白",
    text: "深夜，雨落在舊禮拜堂的彩窗上。塞德裡克坐在長椅邊，手上纏著安塔莉亞打的結。",
    next: "ch4_bandage",
  },
  ch4_bandage: {
    speaker: "安塔莉亞",
    text: "你剛才差點站不起來。",
    next: "ch4_cedric_joke",
  },
  ch4_cedric_joke: {
    speaker: "塞德裡克",
    text: "差點而已。王的膝蓋很貴，不能隨便送給叛臣看。",
    next: "ch4_antalia_angry_soft",
  },
  ch4_antalia_angry_soft: {
    speaker: "安塔莉亞",
    text: "別開玩笑。我叫你的時候，你真的不在了。",
    next: "ch4_cedric_soft",
  },
  ch4_cedric_soft: {
    speaker: "塞德裡克",
    text: "我回來了。因為你叫的是我的名字。",
    next: "ch4_near_confession",
  },
  ch4_near_confession: {
    speaker: "旁白",
    text: "安塔莉亞低頭繫緊繃帶。她的手指很穩，耳尖卻比燭火還紅。",
    next: "ch4_choice_after",
  },
  ch4_choice_after: {
    choices: [
      {
        label: "坐近一些",
        hint: "別退",
        effects: { closeness: 2 },
        next: "ch4_closer",
      },
      {
        label: "留下守夜",
        hint: "先穩住",
        effects: { vigilance: -1, observation: 1 },
        next: "ch4_watch",
      },
    ],
  },
  ch4_closer: {
    speaker: "旁白",
    text: "他沒有再說話，只把受傷的手放到她能碰到的位置。安塔莉亞沒有躲。",
    next: "ch5_plan",
  },
  ch4_watch: {
    speaker: "旁白",
    text: "他們隔著一盞燭火坐到天亮。誰都沒睡，誰也沒把沉默當成逃避。",
    next: "ch5_plan",
  },
  ch5_plan: {
    chapter: "終章",
    bg: "library",
    speaker: "旁白",
    text: "最後的術式藏在王座下。要破它，必須讓兩份被切開的魂同時承認自己的名字。",
    next: "ch5_scribe_key",
  },
  ch5_scribe_key: {
    speaker: "老書記官",
    text: "先王把恐懼切給兒子，把罪證切給貓族。你們若互相懷疑，術式就會合上。",
    next: "ch5_antalia_fear",
  },
  ch5_antalia_fear: {
    speaker: "安塔莉亞",
    text: "如果我失敗，會變回貓嗎？",
    next: "ch5_cedric_answer",
  },
  ch5_cedric_answer: {
    speaker: "塞德裡克",
    text: "你變成什麼都行。別把自己交給他就行。",
    next: "ch5_antalia_smile",
  },
  ch5_antalia_smile: {
    speaker: "安塔莉亞",
    text: "這句話聽起來很難聽。",
    next: "ch5_cedric_smile",
  },
  ch5_cedric_smile: {
    speaker: "塞德裡克",
    text: "我知道。可你聽懂了。",
    next: "ch5_final_cg",
  },
  ch5_final_cg: {
    bg: "throne",
    cg: "finalRitual",
    cgMotion: "humanReveal",
    speaker: "旁白",
    text: "月升到王座正上方時，斷開的王印在兩人掌心合攏。銀藍色光芒照亮整座大廳。",
    next: "ch5_minister_last",
  },
  ch5_minister_last: {
    speaker: "大臣",
    text: "你們以為信任能改寫術式？王國從來靠恐懼活著。",
    next: "ch5_cedric_last",
  },
  ch5_cedric_last: {
    speaker: "塞德裡克",
    text: "恐懼只能讓人跪下。站起來的人，你管不住。",
    next: "ch5_antalia_last",
  },
  ch5_antalia_last: {
    speaker: "安塔莉亞",
    text: "我的名字是安塔莉亞。鑰匙、戰利品、寵物，這些名字都滾開。",
    next: "ch5_break_spell",
  },
  ch5_break_spell: {
    speaker: "旁白",
    text: "鎖鏈一寸寸碎開。王印裡的舊魂發出尖嘯，又被晨光吞沒。大臣手中的印章裂成粉末。",
    next: "ch5_public_truth",
  },
  ch5_public_truth: {
    speaker: "旁白",
    text: "帳冊、殘卷和俘虜證詞擺上朝堂。舊案終於有了名字。死者仍然沉默，活人開始作證。",
    next: "ch5_public_choice",
  },
  ch5_public_choice: {
    speaker: "旁白",
    text: "有人要求立刻處死大臣。有人害怕牽出更多舊貴族。大廳裡第一次吵得像真正的朝堂。",
    next: "choice_trial",
  },
  choice_trial: {
    choices: [
      {
        label: "公開證詞",
        hint: "讓眾人聽見",
        effects: { observation: 1 },
        next: "ch5_open_trial",
      },
      {
        label: "護住證人",
        hint: "保住活口",
        effects: { vigilance: -1 },
        next: "ch5_guard_witness",
      },
    ],
  },
  ch5_open_trial: {
    speaker: "塞德裡克",
    text: "公開審。每一份證詞都念出來。王冠怕丟臉，百姓就只能丟命。",
    next: "ch5_antalia_public_grief",
  },
  ch5_guard_witness: {
    speaker: "安塔莉亞",
    text: "先護住證人。死得太快的罪人，只會把真相一起帶走。",
    next: "ch5_antalia_public_grief",
  },
  ch5_antalia_public_grief: {
    speaker: "旁白",
    text: "貓族俘虜站上臺階時，安塔莉亞沒有替他們說話。她只是站在那裡，讓他們自己說。",
    next: "ch5_cedric_public_grief",
  },
  ch5_cedric_public_grief: {
    speaker: "旁白",
    text: "塞德裡克也沒有替父王辯解。他聽完每一個名字，把手放在王冠上，又慢慢放下。",
    next: "ch5_minister_end",
  },
  ch5_minister_end: {
    speaker: "大臣",
    text: "陛下，臣只是替王國做了必要的事。",
    next: "ch5_sentence",
  },
  ch5_sentence: {
    speaker: "塞德裡克",
    text: "王國不需要你替它殺人。押下去，公開審判。讓每個失去家的人都能聽見判詞。",
    next: "ch5_after_trial",
  },
  ch5_after_trial: {
    speaker: "旁白",
    text: "秋天來時，北門營地拆了圍欄。舊王都的月門被扶正，第一批貓族孩子回去種下白花。",
    next: "ch5_garden_cg",
  },
  ch5_garden_cg: {
    cg: "sunriseEnding",
    cgMotion: "softOrder",
    speaker: "旁白",
    text: "新修好的花園裡，噴泉再次流動。那隻灰白小貓跳上石沿，驕傲得像剛巡視完自己的王國。",
    next: "ch5_no_crown",
  },
  ch5_no_crown: {
    speaker: "安塔莉亞",
    text: "你今天沒戴王冠。",
    next: "ch5_cedric_end",
  },
  ch5_cedric_end: {
    speaker: "塞德裡克",
    text: "太重。偶爾也該讓脖子休息。再說，有人看見王冠就想咬。",
    next: "ch5_antalia_end",
  },
  ch5_antalia_end: {
    speaker: "安塔莉亞",
    text: "我現在可以用人的牙咬。",
    next: "ch5_choice_end",
  },
  ch5_choice_end: {
    choices: [
      {
        label: "牽住她手",
        hint: "留在此刻",
        effects: { closeness: 1 },
        next: "ch5_hold_hand",
      },
      {
        label: "並肩出城",
        hint: "走向城門",
        effects: { observation: 1 },
        next: "ch5_side_by_side",
      },
    ],
  },
  ch5_hold_hand: {
    speaker: "旁白",
    text: "塞德裡克伸出手。這一次，安塔莉亞沒有碰一下就逃。她握住他，掌心溫熱。",
    next: "final_words",
  },
  ch5_side_by_side: {
    speaker: "旁白",
    text: "他們並肩走向城門。陽光落在兩道影子上，中間沒有籠子，也沒有鎖鏈。",
    next: "final_words",
  },
  final_words: {
    speaker: "塞德裡克",
    text: "安塔莉亞，留下來由你。離開也由你。你自己選。",
    next: "final_answer",
  },
  final_answer: {
    speaker: "安塔莉亞",
    text: "那我今天留下。明天也許出去看看。後天回來吵你。",
    next: "final_soft",
  },
  final_soft: {
    speaker: "塞德裡克",
    text: "聽起來很麻煩。",
    next: "final_smile",
  },
  final_smile: {
    speaker: "安塔莉亞",
    text: "你最討厭無意義的損耗吧？我很有用。",
    next: "final_close",
  },
  final_close: {
    speaker: "旁白",
    text: "塞德裡克笑了。那笑意卸下王座的重量，像一個終於學會開門的人，在日光裡鬆了一口氣。",
    next: "result",
  },
  result: {
    choices: [
      {
        label: "走向尾聲",
        hint: "看結局",
        next: "ending",
      },
    ],
  },
  ending: {
    chapter: "大結局",
    bg: "throne",
    sprite: "antalia",
    speaker: "系統",
    text: "大結局達成：軟爪之約。籠門打開後，留下和離開都成了自由。",
    next: null,
  },
};

const storySections = {
  "序章：獻禮與開籠": ["throneGift", "catIntro", "softOrder", "openCage"],
  "第一章：早膳、救貓與議事廳": ["morningBreakfast", "saveCat", "councilSignal", "eveningFable"],
  "月圓夜：真身、禁書與對峙": ["moonCorridor", "humanReveal", "librarySpellbook", "libraryConfrontation"],
  "第二章：臨時同盟與營地": ["truceLibrary", "refugeeCamp", "archiveLedger"],
  "第三章：舊王都與真相": ["oldCapitalRuins", "altarMemory", "palaceCoup"],
  "終章：政變、破咒與自由": ["infirmaryAftermath", "finalRitual", "sunriseEnding"],
};

const branchMap = [
  {
    id: "choice_throne",
    chapter: "序章",
    title: "獻禮後的第一眼",
    prompt: "塞德裡克要維持王的冷麵，還是承認自己看見了籠中貓的異常。",
  },
  {
    id: "choice_morning",
    chapter: "第一章",
    title: "早膳試探",
    prompt: "他可以靠近、維持體面，或故意逗她露出真實反應。",
  },
  {
    id: "choice_library",
    chapter: "月圓夜",
    title: "禁書庫對峙",
    prompt: "真相近在眼前，他選擇施壓、退讓，還是用親近打破僵局。",
  },
  {
    id: "choice_truce",
    chapter: "第二章",
    title: "臨時同盟",
    prompt: "這份同盟可以寫成契約，也可以先從伸手開始。",
  },
  {
    id: "ch2_choice_archive",
    chapter: "第二章",
    title: "追查舊帳",
    prompt: "線索分成兩端：死帳冊裡的證據，和活人口中的證詞。",
  },
  {
    id: "ch3_choice_altar",
    chapter: "第三章",
    title: "舊王都祭壇",
    prompt: "記憶正在崩落，塞德裡克必須決定先追線索，還是先接住她。",
  },
  {
    id: "ch4_choice_after",
    chapter: "終章前夜",
    title: "傷後守候",
    prompt: "政變之後，親近和克制都可能是照顧。",
  },
  {
    id: "choice_trial",
    chapter: "終章",
    title: "公開審判",
    prompt: "王座要選擇把真相交給眾人，還是先保住能說話的人。",
  },
  {
    id: "ch5_choice_end",
    chapter: "大結局",
    title: "城門前",
    prompt: "籠門已經打開，他最後要牽住此刻，或與她並肩走向城外。",
  },
  {
    id: "result",
    chapter: "大結局",
    title: "尾聲",
    prompt: "進入結局確認。",
  },
];

const dom = {
  title: document.querySelector("#title-screen"),
  stage: document.querySelector("#stage"),
  start: document.querySelector("#start-game"),
  continue: document.querySelector("#continue-game"),
  bg: document.querySelector("#background"),
  cgStage: document.querySelector("#cg-stage"),
  cg: document.querySelector("#event-cg"),
  cgEffects: document.querySelector("#cg-effects"),
  cast: document.querySelector("#cast-layer"),
  character: document.querySelector("#character"),
  chapter: document.querySelector("#chapter-label"),
  stats: document.querySelector("#stats-label"),
  speaker: document.querySelector("#speaker"),
  line: document.querySelector("#line"),
  dialogue: document.querySelector("#dialogue"),
  choices: document.querySelector("#choice-panel"),
  modal: document.querySelector("#modal"),
  modalTitle: document.querySelector("#modal-title"),
  modalBody: document.querySelector("#modal-body"),
  history: document.querySelector("#history-button"),
  inlineHistory: document.querySelector("#log-inline-button"),
  auto: document.querySelector("#auto-button"),
  skip: document.querySelector("#skip-button"),
  map: document.querySelector("#map-button"),
  save: document.querySelector("#save-button"),
  load: document.querySelector("#load-button"),
  quickSave: document.querySelector("#quick-save-button"),
  quickLoad: document.querySelector("#quick-load-button"),
  settings: document.querySelector("#settings-button"),
  inlineSettings: document.querySelector("#settings-inline-button"),
};

const storeKey = "soft-paws-save-v1";
const quickStoreKey = "soft-paws-quick-save-v1";
const settingsKey = "soft-paws-settings-v1";
const readKey = "soft-paws-read-v1";
const musicMoods = {
  throne: "goldberg",
  bed: "gymnopedie",
  council: "goldberg",
  entrance: "toccata",
  library: "toccata",
};

const speakerActors = {
  塞德裡克: "cedric",
  安塔莉亞: "antalia",
  大將軍: "general",
  大臣: "minister",
  老書記官: "scribe",
  侍女: "maid",
  侍從: "servant",
};

const actorNames = {
  cedric: "塞德裡克",
  antalia: "安塔莉亞",
  cat: "安塔莉亞",
  general: "大將軍",
  minister: "大臣",
  scribe: "老書記官",
  maid: "侍女",
  servant: "侍從",
};

const defaultExpressions = {
  cedric: "neutral",
  antalia: "guarded",
  cat: "guarded",
  general: "proud",
  minister: "smile",
  scribe: "gentle",
  maid: "polite",
  servant: "neutral",
};

const sceneCasts = {
  throne: ["cedric", "general", "minister", "scribe", "cat"],
  bed: ["cedric", "cat"],
  council: ["cedric", "minister", "cat"],
  entrance: ["cedric", "cat"],
  library: ["cedric", "antalia"],
};

const slotStyles = {
  farLeft: { x: "14%", height: "72vh", width: "min(25vw, 320px)" },
  left: { x: "30%", height: "78vh", width: "min(30vw, 380px)" },
  center: { x: "50%", height: "82vh", width: "min(34vw, 430px)" },
  right: { x: "70%", height: "78vh", width: "min(30vw, 380px)" },
  farRight: { x: "86%", height: "72vh", width: "min(25vw, 320px)" },
};

let state = {
  node: "start",
  stats: { ...initialStats },
  flags: {},
  history: [],
  choiceLog: {},
  currentBg: null,
  currentSprite: null,
};

window.__SOYA_DEBUG__ = {
  assets,
  story,
  storySections,
  speakerActors,
  get state() {
    return state;
  },
};

let typing = false;
let fullText = "";
let textTimer = null;
let autoTimer = null;
let autoMode = false;
let skipMode = false;
let currentNodeWasRead = false;
let linePages = [];
let linePageIndex = 0;
let readNodes = loadReadNodes();
let settings = loadSettings();
let audio = {
  ctx: null,
  tracks: {},
  current: null,
  mood: null,
};

function loadSettings() {
  try {
    return { speed: 18, music: 0.28, ...JSON.parse(localStorage.getItem(settingsKey)) };
  } catch {
    return { speed: 18, music: 0.28 };
  }
}

function saveSettings() {
  localStorage.setItem(settingsKey, JSON.stringify(settings));
}

function loadReadNodes() {
  try {
    const saved = JSON.parse(localStorage.getItem(readKey));
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function saveReadNodes() {
  localStorage.setItem(readKey, JSON.stringify([...readNodes]));
}

function preload() {
  const characterSources = Object.values(assets.characters).flatMap((expressions) => Object.values(expressions));
  [...Object.values(assets.backgrounds), ...characterSources, ...Object.values(assets.cg)].forEach((src) => {
    const image = new Image();
    image.src = src;
  });
}

function initAudio() {
  if (settings.music <= 0) return;
  if (!Object.keys(audio.tracks).length) {
    for (const [key, src] of Object.entries(assets.music)) {
      const track = new Audio(src);
      track.loop = true;
      track.preload = "auto";
      track.volume = 0;
      audio.tracks[key] = track;
    }
  }
  if (!audio.ctx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audio.ctx = new AudioContext();
  }
  if (audio.ctx?.state === "suspended") audio.ctx.resume();
}

function stopMood() {
  if (audio.current) {
    audio.current.pause();
    audio.current.currentTime = 0;
    audio.current.volume = 0;
  }
  audio.current = null;
}

function setMusicVolume(value) {
  settings.music = value;
  saveSettings();
  if (value <= 0) {
    stopMood();
    audio.mood = null;
  } else {
    initAudio();
    if (audio.current) audio.current.volume = value;
    if (state.currentBg) startMood(state.currentBg);
  }
}

function startMood(mood) {
  if (settings.music <= 0 || !musicMoods[mood]) return;
  initAudio();
  if (audio.mood === mood) return;
  const nextTrack = audio.tracks[musicMoods[mood]];
  if (!nextTrack) return;
  if (audio.current && audio.current !== nextTrack) {
    audio.current.pause();
    audio.current.currentTime = 0;
    audio.current.volume = 0;
  }
  audio.mood = mood;
  audio.current = nextTrack;
  audio.current.volume = settings.music;
  audio.current.play().catch(() => {});
}

function playUiTone(kind = "next") {
  if (settings.music <= 0 || !audio.ctx) return;
  const now = audio.ctx.currentTime;
  const osc = audio.ctx.createOscillator();
  const gain = audio.ctx.createGain();
  const master = audio.ctx.createGain();
  master.gain.value = 0.35;
  master.connect(audio.ctx.destination);
  osc.type = "sine";
  osc.frequency.value = kind === "choice" ? 740 : 520;
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.035, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
  osc.connect(gain);
  gain.connect(master);
  osc.start(now);
  osc.stop(now + 0.2);
}

function startGame(fromSave = false) {
  initAudio();
  clearAutoTimer();
  setSkipMode(false);
  if (fromSave) {
    loadGame(false);
  } else {
    state = {
      node: "start",
      stats: { ...initialStats },
      flags: {},
      history: [],
      choiceLog: {},
      currentBg: null,
      currentSprite: null,
    };
  }
  dom.title.classList.add("hidden");
  dom.stage.classList.remove("hidden");
  renderNode();
}

function applyEffects(node) {
  if (!node.effects) return;
  for (const [key, value] of Object.entries(node.effects)) {
    state.stats[key] = Math.max(0, (state.stats[key] ?? 0) + value);
  }
  if (node.flags) {
    Object.assign(state.flags, node.flags);
  }
}

function speakerActor(node) {
  return speakerActors[node.speaker] ?? null;
}

function expressionFor(actor, node) {
  if (node.expression?.[actor]) return node.expression[actor];
  const text = node.text ?? "";
  if (actor === "cedric") {
    if (/陛下|朕|別|沒有|錯|處理|戰報|所以/.test(text)) return "stern";
    if (/晚安|故事|十五歲|行了|同一樣東西/.test(text)) return "soft";
  }
  if (actor === "antalia") {
    if (/價值|戰利品|破|父王|什麼時候/.test(text)) return "angry";
    if (/孤獨|驕傲|真正/.test(text)) return "guarded";
  }
  if (actor === "cat") {
    if (/憤怒|警告|炸|戒備|敵人/.test(text)) return "angry";
    if (/尾巴|默許|呼嚕|暫時不走/.test(text)) return "soft";
  }
  if (actor === "minister") {
    if (/失體統|怎能當真|告急|造反/.test(text)) return "offended";
    if (/官印/.test(text)) return "nervous";
  }
  if (actor === "general") return /廢墟|尋得/.test(text) ? "proud" : "stern";
  if (actor === "scribe") return /鎖|留下/.test(text) ? "warning" : "gentle";
  if (actor === "maid") return /不適|吩咐/.test(text) ? "concerned" : "polite";
  if (actor === "servant") return /處理掉/.test(text) ? "ashamed" : "neutral";
  return defaultExpressions[actor] ?? "neutral";
}

function castForNode(node) {
  if (node.cast) return node.cast.slice();
  if (node.cg && !speakerActor(node)) return [];
  if (node.speaker === "系統" || node.choices) return [];
  const bg = Object.hasOwn(node, "bg") ? node.bg : state.currentBg;
  let cast = (sceneCasts[bg] ?? []).slice();
  if (node.sprite === "antalia" || node.cg === "humanReveal" || state.currentSprite === "antalia") {
    cast = cast.map((actor) => (actor === "cat" ? "antalia" : actor));
  }
  if (node.speaker === "侍女") cast = ["cedric", "cat", "maid"];
  if (node.speaker === "侍從") cast = ["cedric", "cat", "servant"];
  const active = speakerActor(node);
  if (active && !cast.includes(active)) cast.push(active);
  return [...new Set(cast)];
}

function slotFor(actor, cast) {
  const fixed = {
    cedric: cast.length >= 4 ? "farLeft" : "left",
    general: "left",
    minister: cast.length >= 4 ? "right" : "right",
    scribe: "farRight",
    cat: cast.length >= 3 ? "center" : "right",
    antalia: "right",
    maid: "right",
    servant: "right",
  };
  return fixed[actor] ?? "center";
}

function ensurePortrait(actor) {
  let portrait = dom.cast.querySelector(`[data-actor="${actor}"]`);
  if (!portrait) {
    portrait = document.createElement("img");
    portrait.dataset.actor = actor;
    portrait.alt = "";
    dom.cast.appendChild(portrait);
  }
  return portrait;
}

function ensureIdentityLabel(actor) {
  let label = dom.cast.querySelector(`[data-label-actor="${actor}"]`);
  if (!label) {
    label = document.createElement("span");
    label.dataset.labelActor = actor;
    label.textContent = actorNames[actor] ?? actor;
    dom.cast.appendChild(label);
  }
  return label;
}

function renderCast(node) {
  const cast = castForNode(node);
  const active = speakerActor(node);
  const visible = new Set(cast);
  for (const actor of cast) {
    const portrait = ensurePortrait(actor);
    const expression = expressionFor(actor, node);
    const source = assets.characters[actor]?.[expression] ?? assets.characters[actor]?.[defaultExpressions[actor]];
    if (source && portrait.getAttribute("src") !== source) portrait.src = source;
    const slot = slotFor(actor, cast);
    const style = slotStyles[slot] ?? slotStyles.center;
    portrait.dataset.slot = slot;
    portrait.className = `portrait ${actor} visible ${actor === active ? "speaking" : ""}`;
    portrait.style.setProperty("--portrait-x", style.x);
    portrait.style.setProperty("--portrait-height", style.height);
    portrait.style.setProperty("--portrait-width", style.width);

    const label = ensureIdentityLabel(actor);
    label.dataset.slot = slot;
    label.className = `portrait-label ${actor} visible ${actor === active ? "speaking" : ""}`;
    label.style.setProperty("--portrait-x", style.x);
  }
  for (const portrait of dom.cast.querySelectorAll(".portrait")) {
    if (!visible.has(portrait.dataset.actor)) {
      portrait.className = `portrait ${portrait.dataset.actor ?? ""}`;
    }
  }
  for (const label of dom.cast.querySelectorAll(".portrait-label")) {
    if (!visible.has(label.dataset.labelActor)) {
      label.className = `portrait-label ${label.dataset.labelActor ?? ""}`;
    }
  }
}

function renderNode() {
  clearTimeout(textTimer);
  clearAutoTimer();
  const node = story[state.node];
  if (!node) return;
  currentNodeWasRead = readNodes.has(state.node);
  linePages = [];
  linePageIndex = 0;

  dom.stage.classList.remove("has-choices");
  dom.choices.classList.add("hidden");
  dom.choices.innerHTML = "";

  if (node.chapter) dom.chapter.textContent = node.chapter;
  if (Object.hasOwn(node, "bg") && node.bg !== state.currentBg) {
    state.currentBg = node.bg;
    dom.bg.style.opacity = "0";
    window.setTimeout(() => {
      dom.bg.src = assets.backgrounds[node.bg];
      dom.bg.style.opacity = "1";
    }, 90);
    startMood(node.bg);
  }
  if (Object.hasOwn(node, "sprite")) {
    state.currentSprite = node.sprite;
  }
  if (Object.hasOwn(node, "cg")) {
    if (!node.cg) {
      dom.cgStage.classList.add("hidden");
    } else {
      dom.cg.src = assets.cg[node.cg];
      dom.cgStage.className = `cg-stage ${node.cgMotion ?? node.cg}`;
      dom.cg.style.animation = "none";
      dom.cgEffects.style.animation = "none";
      void dom.cg.offsetWidth;
      dom.cg.style.animation = "";
      dom.cgEffects.style.animation = "";
    }
  } else if (!node.choices) {
    dom.cgStage.classList.add("hidden");
  }

  renderCast(node);

  updateStats();

  if (node.choices) {
    typing = false;
    markNodeRead(state.node);
    setAutoMode(false);
    setSkipMode(false);
    dom.stage.classList.add("has-choices");
    dom.speaker.classList.remove("hidden");
    dom.speaker.textContent = "塞德裡克";
    dom.line.textContent = "塞德裡克的選擇。";
    renderChoices(node.choices);
    return;
  }

  if ((node.speaker ?? "旁白") === "旁白") {
    dom.speaker.textContent = "";
    dom.speaker.classList.add("hidden");
  } else {
    dom.speaker.classList.remove("hidden");
    dom.speaker.textContent = node.speaker ?? "";
  }
  linePages = splitTextPages(node.text ?? "");
  showTextPage(0);
}

function splitTextPages(text) {
  if (!text) return [""];
  const target = 34;
  const parts = text.match(/[^。！？；]+[。！？；]?|[^。！？；]+$/g) ?? [text];
  const pages = [];
  let buffer = "";
  for (const raw of parts) {
    const part = raw.trim();
    if (!part) continue;
    if (!buffer) {
      buffer = part;
    } else if (buffer.length + part.length <= target) {
      buffer += part;
    } else {
      pages.push(buffer);
      buffer = part;
    }
    while (buffer.length > target + 8) {
      pages.push(buffer.slice(0, target));
      buffer = buffer.slice(target);
    }
  }
  if (buffer) pages.push(buffer);
  return pages.length ? pages : [text];
}

function showTextPage(index) {
  const page = linePages[index] ?? "";
  linePageIndex = index;
  typeLine(page);
  state.history.push({ speaker: story[state.node]?.speaker ?? "旁白", text: page });
  trimHistory();
}

function typeLine(text) {
  typing = true;
  fullText = text;
  dom.line.textContent = "";
  let index = 0;
  const tick = () => {
    index += 1;
    dom.line.textContent = fullText.slice(0, index);
    if (index < fullText.length) {
      textTimer = window.setTimeout(tick, settings.speed);
    } else {
      typing = false;
      if (linePageIndex >= linePages.length - 1) markNodeRead(state.node);
      continueManagedAdvance();
    }
  };
  tick();
}

function finishTyping() {
  clearTimeout(textTimer);
  dom.line.textContent = fullText;
  typing = false;
  if (linePageIndex >= linePages.length - 1) markNodeRead(state.node);
  continueManagedAdvance();
}

function next() {
  clearAutoTimer();
  if (typing) {
    finishTyping();
    playUiTone();
    return;
  }
  if (linePageIndex < linePages.length - 1) {
    showTextPage(linePageIndex + 1);
    playUiTone();
    return;
  }
  const node = story[state.node];
  if (!node || node.choices) return;
  if (!node.next) {
    showModal("通關", resultSummary());
    setAutoMode(false);
    setSkipMode(false);
    return;
  }
  state.node = node.next;
  playUiTone();
  renderNode();
}

function renderChoices(choices) {
  dom.choices.classList.remove("hidden");
  choices.forEach((choice) => {
    const button = document.createElement("button");
    const enabled = !choice.requires || choice.requires(state.stats, state.flags);
    button.disabled = !enabled;
    button.textContent = enabled ? choice.label : `${choice.label} · 未解鎖`;
    button.addEventListener("click", () => {
      clearAutoTimer();
      setAutoMode(false);
      setSkipMode(false);
      initAudio();
      applyEffects(choice);
      state.choiceLog = state.choiceLog ?? {};
      state.choiceLog[state.node] = choice.label;
      state.node = choice.next;
      state.history.push({ speaker: "選擇", text: choice.label });
      playUiTone("choice");
      renderNode();
    });
    dom.choices.appendChild(button);
  });
}

function markNodeRead(id) {
  if (!id || readNodes.has(id)) return;
  readNodes.add(id);
  saveReadNodes();
}

function clearAutoTimer() {
  if (autoTimer) {
    clearTimeout(autoTimer);
    autoTimer = null;
  }
}

function setAutoMode(value) {
  autoMode = value;
  dom.auto?.classList.toggle("active", autoMode);
  if (autoMode) setSkipMode(false);
}

function setSkipMode(value) {
  skipMode = value;
  dom.skip?.classList.toggle("active", skipMode);
  if (skipMode) setAutoMode(false);
}

function continueManagedAdvance() {
  const node = story[state.node];
  if (!node || node.choices || dom.modal.open) return;
  if (skipMode) {
    if (currentNodeWasRead) {
      autoTimer = window.setTimeout(next, 90);
    } else {
      setSkipMode(false);
    }
    return;
  }
  if (autoMode) {
    const delay = Math.min(2800, Math.max(1100, fullText.length * 45));
    autoTimer = window.setTimeout(next, delay);
  }
}

function updateStats() {
  dom.stats.textContent = `親近 ${state.stats.closeness} · 警戒 ${state.stats.vigilance} · 觀察 ${state.stats.observation}`;
}

function trimHistory() {
  if (state.history.length > 80) state.history.splice(0, state.history.length - 80);
}

function saveGame(showToast = true, key = storeKey, title = "已存檔") {
  localStorage.setItem(key, JSON.stringify(state));
  if (key === storeKey) dom.continue.disabled = false;
  if (showToast) showModal(title, "<p>當前進度已儲存到瀏覽器。</p>");
}

function loadGame(showToast = true, key = storeKey, title = "已讀檔") {
  const raw = localStorage.getItem(key);
  if (!raw) {
    if (showToast) showModal("沒有存檔", "<p>還沒有可讀取的存檔。</p>");
    return false;
  }
  state = JSON.parse(raw);
  state.choiceLog = state.choiceLog ?? {};
  if (showToast) {
    dom.title.classList.add("hidden");
    dom.stage.classList.remove("hidden");
    showModal(title, "<p>已恢復到儲存的位置。</p>");
  }
  renderNode();
  return true;
}

function quickSave() {
  saveGame(true, quickStoreKey, "快速存檔");
}

function quickLoad() {
  loadGame(true, quickStoreKey, "快速讀檔");
}

function resultSummary() {
  let route = "雙刃之契";
  if (state.stats.closeness >= 8 && state.stats.vigilance <= 2) route = "掌中貓";
  if (state.stats.vigilance >= 5) route = "野貓歸林";
  if (state.flags.cold && state.stats.closeness <= 1) route = "籠中鳥";
  return `<p>大結局：<strong>軟爪之約</strong></p><p>當前導向：<strong>${route}</strong></p><p>親近 ${state.stats.closeness} · 警戒 ${state.stats.vigilance} · 觀察 ${state.stats.observation}</p><p>籠門打開後，留下和離開都成了自由。</p>`;
}

function showModal(title, html) {
  clearAutoTimer();
  setAutoMode(false);
  setSkipMode(false);
  dom.modalTitle.textContent = title;
  dom.modalBody.innerHTML = html;
  dom.modal.showModal();
}

function showHistory() {
  const rows = state.history
    .slice()
    .reverse()
    .map((item) => `<div class="history-line"><strong>${escapeHtml(item.speaker)}</strong><br>${escapeHtml(item.text)}</div>`)
    .join("");
  showModal("歷史", rows || "<p>暫無歷史。</p>");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function branchStatus(id) {
  if (state.node === id) return "當前";
  if (state.choiceLog?.[id]) return "已選擇";
  if (readNodes.has(id)) return "已讀到";
  return "未到達";
}

function branchMapHtml() {
  const cards = branchMap
    .map((entry, index) => {
      const node = story[entry.id];
      const selected = state.choiceLog?.[entry.id] ?? "";
      const status = branchStatus(entry.id);
      const statusClass = status === "未到達" ? "locked" : status === "當前" ? "current" : "read";
      const options = (node?.choices ?? [])
        .map((choice) => {
          const selectedClass = selected === choice.label ? " selected" : "";
          return `<span class="branch-option${selectedClass}">${escapeHtml(choice.label)}</span>`;
        })
        .join("");
      const selectedText = selected ? `<p class="branch-picked">本輪選擇：${escapeHtml(selected)}</p>` : "";
      return `<article class="branch-card ${statusClass}">
        <div class="branch-card-head">
          <span class="branch-index">${String(index + 1).padStart(2, "0")}</span>
          <span class="branch-chapter">${escapeHtml(entry.chapter)}</span>
          <span class="branch-status">${status}</span>
        </div>
        <h3>${escapeHtml(entry.title)}</h3>
        <p>${escapeHtml(entry.prompt)}</p>
        <div class="branch-options">${options}</div>
        ${selectedText}
      </article>`;
    })
    .join("");
  return `<div class="branch-map">
    <p class="branch-intro">你正在扮演塞德裡克。這裡按劇情順序回顧關鍵選擇，只保留玩家真正需要判斷的路線節點。</p>
    <div class="branch-cards">${cards}</div>
  </div>`;
}

function showBranchMap() {
  showModal("路線", branchMapHtml());
}

function showSettings() {
  showModal(
    "設定",
    `<label class="settings-row">文字速度
      <input id="speed-range" type="range" min="4" max="40" value="${settings.speed}" />
    </label>
    <label class="settings-row">音樂音量
      <input id="music-range" type="range" min="0" max="0.5" step="0.01" value="${settings.music}" />
    </label>
    <p>文字速度數值越小，文字出現越快。音樂會隨場景切換。</p>`,
  );
  document.querySelector("#speed-range").addEventListener("input", (event) => {
    settings.speed = Number(event.target.value);
    saveSettings();
  });
  document.querySelector("#music-range").addEventListener("input", (event) => {
    setMusicVolume(Number(event.target.value));
  });
}

function shouldIgnoreStageAdvance(event) {
  return Boolean(event.target.closest("button, dialog, .choice-panel, .topbar"));
}

dom.start.addEventListener("click", () => startGame(false));
dom.continue.addEventListener("click", () => startGame(true));
dom.dialogue.addEventListener("click", (event) => {
  if (!shouldIgnoreStageAdvance(event)) next();
});
dom.dialogue.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") next();
});
dom.history.addEventListener("click", showHistory);
dom.inlineHistory.addEventListener("click", showHistory);
dom.auto.addEventListener("click", () => {
  setAutoMode(!autoMode);
  if (autoMode && !typing) continueManagedAdvance();
});
dom.skip.addEventListener("click", () => {
  setSkipMode(!skipMode);
  if (skipMode) {
    if (typing) finishTyping();
    continueManagedAdvance();
  }
});
dom.map.addEventListener("click", showBranchMap);
dom.save.addEventListener("click", () => saveGame(true));
dom.load.addEventListener("click", () => loadGame(true));
dom.quickSave.addEventListener("click", quickSave);
dom.quickLoad.addEventListener("click", quickLoad);
dom.settings.addEventListener("click", showSettings);
dom.inlineSettings.addEventListener("click", showSettings);
dom.stage.addEventListener("click", (event) => {
  if (!shouldIgnoreStageAdvance(event) && !event.target.closest(".dialogue")) next();
});
dom.stage.addEventListener(
  "wheel",
  (event) => {
    if (event.deltaY < 0 && !dom.modal.open) {
      event.preventDefault();
      showHistory();
    }
  },
  { passive: false },
);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && dom.modal.open) dom.modal.close();
  if (event.key === "F5") {
    event.preventDefault();
    quickSave();
    return;
  }
  if (event.key === "F9") {
    event.preventDefault();
    quickLoad();
    return;
  }
  if ((event.key === "Enter" || event.key === " ") && !dom.modal.open) next();
});

preload();
dom.continue.disabled = !localStorage.getItem(storeKey);

export { story, assets, initialStats, storySections, speakerActors };

/*
 * 國中英語課程資料（八年級上、下學期）。單元名稱依翰林版（八上為 114 年修訂版）；文法重點是本站依單元名稱整理的，請對照課本。
 * 單字表、文法說明、對話、短文、例句都是本站自編。
 */
(function () {
  const { talk, read } = window.EN_HELP;
  const U = window.EN_UNIT, P = "phys", T = "chem";

  window.CURRICULUM.terms.push({
    id: "8A", name: "八年級上學期", short: "八上",
    chapters: [
      U("8A-1", "Unit 1", "How Was the Weather in Australia?", T,
        "複習過去式；用 How was …? 和 What was the weather like? 問過去的情況；天氣的說法。",
        ["會用 How was your trip? 問過去的經驗", "會說 sunny、rainy、windy、cloudy 等天氣", "會判斷句子要用 was／were 還是一般動詞過去式", "看到過去時間詞會用過去式"],
        [["weather", "名詞", "天氣"], ["sunny", "形容詞", "晴朗的"], ["cloudy", "形容詞", "多雲的"], ["windy", "形容詞", "風大的"], ["rainy", "形容詞", "下雨的"], ["warm", "形容詞", "溫暖的"], ["cool", "形容詞", "涼爽的"], ["trip", "名詞", "旅行"], ["country", "名詞", "國家"], ["vacation", "名詞", "假期"]],
        `
<ul>
  <li><b>問過去的情況</b>：How <b>was</b> the weather in Australia? → It <b>was</b> sunny and warm.</li>
  <li>= What <b>was</b> the weather <b>like</b>? → It was windy.</li>
  <li><b>問經驗</b>：How was your vacation? → It was great.</li>
  <li><b>be 動詞過去式 vs 一般動詞過去式</b>：It <b>was</b> hot.（說狀態）／ We <b>swam</b> in the sea.（說動作）；否定：It wasn't cold. ／ We didn't swim.</li>
  <li>天氣形容詞多半是名詞加 y：sun → sunny（重複 n）、rain → rainy、wind → windy、cloud → cloudy</li>
</ul>
<div class="box warn">易錯：同一句不能同時有 was 和一般動詞過去式：We were went…（錯）→ We went…；南半球的澳洲 12 月是夏天。</div>`,
        talk([["Ken", "How was your trip to Australia?", "你的澳洲之旅怎麼樣？"], ["Mia", "It was wonderful. We went there in December.", "很棒。我們十二月去的。"], ["Ken", "What was the weather like?", "天氣怎麼樣？"], ["Mia", "It was sunny and hot. It's summer there in December, so we swam at the beach every day.", "晴朗又熱。那裡十二月是夏天，所以我們每天都去海邊游泳。"]]),
        [["問過去", "How was the weather? — It was sunny.", "= What was the weather like?"], ["天氣", "sunny、rainy、windy、cloudy", "sun → sunny"], ["分清", "It was hot.（狀態）/ We swam.（動作）", ""]]),

      U("8A-2", "Unit 2", "You Can Learn About Game Design After You Join the Club", P,
        "助動詞 can；連接詞 when、before、after、because、so；時間子句用現在式表示未來。",
        ["會用 can + 原形動詞 說能力或可以", "會用 before、after、when 連接兩個動作", "會用 because（原因）和 so（結果）", "知道 after、when 帶出的時間子句用現在式表示未來"],
        [["club", "名詞", "社團"], ["join", "動詞", "加入"], ["design", "名詞／動詞", "設計"], ["game", "名詞", "遊戲"], ["learn", "動詞", "學習"], ["before", "連接詞", "在…之前"], ["after", "連接詞", "在…之後"], ["because", "連接詞", "因為"], ["so", "連接詞", "所以"], ["member", "名詞", "成員"]],
        `
<ul>
  <li><b>can</b> + 原形動詞：You <b>can learn</b> game design. ／ Can you swim? → Yes, I can. ／ No, I can't.</li>
  <li><b>時間連接詞</b>：I do my homework <b>before</b> I watch TV. ／ <b>After</b> I eat dinner, I take a walk.</li>
  <li><b>時間子句表示未來，用現在式</b>：You can learn game design <b>after you join</b> the club.（不是 after you will join）</li>
  <li><b>because</b> 說原因、<b>so</b> 說結果：I was tired <b>because</b> I slept late. ＝ I slept late, <b>so</b> I was tired.</li>
  <li>子句放句首時，後面加逗號：When I am free, I play games.</li>
</ul>
<div class="box warn">易錯：because 和 so 不能同時用在一句：Because it rained, so we stayed home.（錯）；can 後面用原形：She can sing.（不是 can sings）。</div>`,
        talk([["Amy", "What club do you want to join?", "你想參加什麼社團？"], ["Leo", "The game club. You can learn about game design after you join it.", "遊戲社。加入以後可以學遊戲設計。"], ["Amy", "Sounds cool. Can I join, too?", "聽起來很酷。我也可以加入嗎？"], ["Leo", "Sure. But finish your homework before you go to the meeting, because it ends late.", "當然。不過去開會前先把作業寫完，因為會很晚才結束。"]]),
        [["can", "You can learn … / Can you …? — Yes, I can.", "後接原形"], ["時間子句", "after / before / when + 現在式（表示未來）", ""], ["因果", "because + 原因；so + 結果", "不能同時用"]]),

      U("8A-3", "Unit 3", "Mom Was Doing the Dishes at Half Past Twelve", T,
        "過去進行式 was／were + V-ing：過去某個時間正在做的事；when 和 while 的用法。",
        ["會用 was／were + V-ing 說過去某時正在做的事", "會用 What were you doing at …? 問", "知道 while 後面常接進行式（一段時間）", "會用「when + 過去式」說另一個動作插進來"],
        [["do the dishes", "片語", "洗碗"], ["half past", "片語", "…點半"], ["while", "連接詞", "當…的時候"], ["when", "連接詞", "當…時"], ["suddenly", "副詞", "突然"], ["ring", "動詞", "（鈴）響（過去式 rang）"], ["fall", "動詞", "掉落（過去式 fell）"], ["noise", "名詞", "噪音"], ["happen", "動詞", "發生"], ["kitchen", "名詞", "廚房"]],
        `
<ul>
  <li><b>過去進行式</b>：was／were + V-ing：At half past twelve, Mom <b>was doing</b> the dishes.</li>
  <li><b>問句</b>：What <b>were</b> you <b>doing</b> at nine last night? → I <b>was reading</b>.</li>
  <li><b>when</b>：長動作（進行式）被短動作（過去式）打斷：I <b>was sleeping when</b> the phone <b>rang</b>.</li>
  <li><b>while</b>：兩個同時在進行的動作：Dad <b>was cooking while</b> Mom <b>was doing</b> the dishes.</li>
</ul>
${FIG.fig(FIG.tenses, "國中要學的時態整理")}
<div class="box warn">易錯：主詞 you、they 用 were：They were playing.（不是 was）；當下突然發生的短動作用過去式：the phone rang（不是 was ringing）。</div>`,
        talk([["Police", "What were you doing at half past twelve?", "十二點半時你們在做什麼？"], ["Ken", "My mom was doing the dishes, and I was watching TV.", "我媽媽在洗碗，我在看電視。"], ["Police", "Did you hear anything?", "你們有聽到什麼聲音嗎？"], ["Ken", "Yes. While we were talking, we heard a loud noise outside.", "有。我們在說話的時候，聽到外面一聲巨響。"]]),
        [["過去進行式", "was / were + V-ing", "At 9:00 I was reading."], ["when", "I was sleeping when the phone rang.", "長動作被短動作打斷"], ["while", "A was cooking while B was reading.", "同時進行"]]),

      U("8A-4", "Unit 4", "What Do You Want to Be in the Future?", P,
        "職業名稱；want、hope、plan、decide + to V；would like to；用 What do you want to be? 問志願。",
        ["會說、會拼常見職業", "會用 want / hope / plan / decide + to + 原形動詞", "會用 What do you want to be in the future? 問志願", "會用 would like to 有禮貌地說想要"],
        [["future", "名詞", "未來"], ["doctor", "名詞", "醫生"], ["nurse", "名詞", "護理師"], ["engineer", "名詞", "工程師"], ["cook", "名詞", "廚師"], ["police officer", "名詞", "警察"], ["reporter", "名詞", "記者"], ["dream", "名詞", "夢想"], ["hope", "動詞", "希望"], ["decide", "動詞", "決定"]],
        `
<ul>
  <li><b>問志願</b>：What do you want to <b>be</b> in the future? → I want to <b>be</b> a doctor.</li>
  <li><b>動詞 + to + 原形動詞</b>（不定詞）：want to、hope to、plan to、decide to、need to、learn to</li>
  <li>例：She <b>hopes to become</b> an engineer. ／ They <b>decided to help</b> the old man.</li>
  <li><b>would like to</b>＝want to，比較有禮貌：I'd like to be a reporter.（I'd = I would）</li>
  <li><b>問原因</b>：Why do you want to be a nurse? → <b>Because</b> I like helping people.</li>
</ul>
<div class="box warn">易錯：to 後面用原形動詞：want to be（不是 want to is、want to being）；主詞第三人稱單數時是 she wants to…，to 後面仍是原形。</div>`,
        read("Leo wants to be a cook in the future. He likes making food for his family. Every Sunday, he cooks lunch for everyone. He plans to learn cooking in high school, and he hopes to open his own restaurant one day.", "Leo 將來想當廚師。他喜歡為家人做菜，每個星期天都為大家煮午餐。他打算高中時學烹飪，也希望有一天開一家自己的餐廳。"),
        [["問志願", "What do you want to be? — I want to be a nurse.", ""], ["不定詞", "want / hope / plan / decide + to V", ""], ["禮貌", "I'd like to …", "= I want to …"]]),

      U("8A-5", "Unit 5", "How Do We Go to the Hotel?", P,
        "交通方式 by、take、on foot；問路與指路；It takes + 時間 + to V；How long does it take …?",
        ["會用 by bus、take a taxi、on foot 說交通方式", "會用 How do we get to …? 問路", "會用 turn left、go straight、on your right 指路", "會用 How long does it take …? 和 It takes … 說花多少時間"],
        [["hotel", "名詞", "旅館"], ["station", "名詞", "車站"], ["taxi", "名詞", "計程車"], ["MRT", "名詞", "捷運"], ["on foot", "片語", "步行"], ["turn", "動詞", "轉彎"], ["straight", "副詞", "直直地"], ["corner", "名詞", "轉角"], ["block", "名詞", "街區"], ["take", "動詞", "花費（時間）；搭乘"]],
        `
<ul>
  <li><b>交通方式</b>：go <b>by</b> bus／train／MRT（by 後面不加 a、the）＝ <b>take</b> a bus；walk ＝ go <b>on foot</b></li>
  <li><b>問怎麼去</b>：How do we go to the hotel? ／ How can I get to the station?</li>
  <li><b>指路</b>：Go straight for two blocks. ／ Turn left at the corner. ／ It's on your right.</li>
  <li><b>花多少時間</b>：How long does it take to get there? → <b>It takes</b> (us) twenty minutes <b>to walk</b> there.</li>
</ul>
<div class="box warn">易錯：by bus 不能說 by a bus；走路是 on foot（不是 by foot）；get to 某地，但 get home、get there 不加 to。</div>`,
        talk([["Tourist", "Excuse me. How do we go to the Sun Hotel?", "不好意思，請問太陽旅館怎麼去？"], ["Amy", "You can take the MRT or go on foot.", "你們可以搭捷運，也可以走路。"], ["Tourist", "How long does it take to walk there?", "走路要多久？"], ["Amy", "It takes about fifteen minutes. Go straight for three blocks and turn right. It's on your left.", "大約十五分鐘。直走三個路口後右轉，就在你左手邊。"]]),
        [["交通", "by bus = take a bus；on foot", ""], ["指路", "Go straight. / Turn left. / It's on your right.", ""], ["花時間", "It takes (sb) + 時間 + to V", "How long does it take …?"]]),

      U("8A-6", "Unit 6", "I'll Take Two Pairs of Gloves", T,
        "未來式 will 和 be going to；購物用語；成對的東西用 a pair of。",
        ["會用 will + 原形動詞 說未來或當下的決定", "會用 be going to + 原形動詞 說計畫", "會用 How much is／are …? 問價錢，I'll take … 決定購買", "會用 a pair of 數褲子、鞋子、手套"],
        [["glove", "名詞", "手套"], ["pair", "名詞", "一雙、一副"], ["sweater", "名詞", "毛衣"], ["scarf", "名詞", "圍巾"], ["price", "名詞", "價格"], ["cheap", "形容詞", "便宜的"], ["expensive", "形容詞", "貴的"], ["size", "名詞", "尺寸"], ["try on", "片語", "試穿"], ["tomorrow", "副詞", "明天"]],
        `
<ul>
  <li><b>will</b> + 原形動詞：未來、當下的決定：I <b>will</b> (I'll) take two pairs. ／ It <b>will</b> rain tomorrow.</li>
  <li><b>be going to</b> + 原形動詞：事先的計畫：We <b>are going to</b> visit Japan next month.</li>
  <li><b>否定</b>：will not = <b>won't</b>：I won't buy it. ／ She isn't going to come.</li>
  <li><b>購物</b>：How much <b>is</b> this scarf? ／ How much <b>are</b> these gloves? → They're 300 dollars. ／ Can I try it on? ／ I'll take it.</li>
  <li><b>成對的東西</b>：a pair of gloves／shoes／pants／glasses；兩雙：two <b>pairs</b> of gloves</li>
</ul>
<div class="box warn">易錯：will 後面用原形：He will go（不是 will goes）；a pair of shoes 當主詞看 pair，用單數：This pair of shoes is new.</div>`,
        talk([["Clerk", "Can I help you?", "需要幫忙嗎？"], ["Mia", "Yes. How much are these gloves?", "是的，這雙手套多少錢？"], ["Clerk", "They're 250 dollars a pair. It's going to be cold next week.", "一雙 250 元。下週會變冷喔。"], ["Mia", "OK. I'll take two pairs, one for me and one for my brother.", "好，我買兩雙，一雙給我、一雙給我弟弟。"]]),
        [["will", "I'll take it. / It will rain.", "won't = will not"], ["be going to", "We are going to visit Japan.", "事先的計畫"], ["成對", "a pair of gloves → two pairs of gloves", ""]])
    ]
  }, {
    id: "8B", name: "八年級下學期", short: "八下",
    chapters: [
      U("8B-1", "Unit 1", "The Steak Looks Yummy", P,
        "連綴動詞 look、sound、smell、taste、feel + 形容詞；look like + 名詞。",
        ["會用感官連綴動詞 + 形容詞描述感覺", "知道連綴動詞後面接形容詞，不接副詞", "會分清 look + 形容詞 和 look like + 名詞", "會描述食物的味道"],
        [["steak", "名詞", "牛排"], ["yummy", "形容詞", "好吃的"], ["delicious", "形容詞", "美味的"], ["smell", "動詞", "聞起來"], ["taste", "動詞", "嚐起來"], ["sound", "動詞", "聽起來"], ["feel", "動詞", "感覺；摸起來"], ["sweet", "形容詞", "甜的"], ["sour", "形容詞", "酸的"], ["soft", "形容詞", "柔軟的"]],
        `
<ul>
  <li><b>連綴動詞 + 形容詞</b>：The steak <b>looks yummy</b>. ／ The soup <b>smells good</b>. ／ The lemon <b>tastes sour</b>. ／ Your idea <b>sounds great</b>. ／ The blanket <b>feels soft</b>.</li>
  <li><b>look like + 名詞</b>：The cloud <b>looks like</b> a rabbit. ／ It <b>sounds like</b> a good plan.</li>
  <li>主詞是第三人稱單數時要加 s：It smells…、It tastes…</li>
</ul>
<div class="box warn">易錯：連綴動詞後面接形容詞，不接副詞：It tastes good.（不是 tastes well）；look 後面接名詞時要加 like：She looks like her mom.</div>`,
        talk([["Ken", "Wow, the steak looks yummy!", "哇，牛排看起來好好吃！"], ["Dad", "Try it. How does it taste?", "吃吃看，味道怎麼樣？"], ["Ken", "It tastes great, and the sauce smells sweet.", "很好吃，醬汁聞起來甜甜的。"], ["Dad", "That sounds like a good review!", "聽起來是個好評價！"]]),
        [["連綴動詞", "look / sound / smell / taste / feel + adj.", "It tastes good."], ["看起來像", "look like + 名詞", "It looks like a rabbit."]]),

      U("8B-2", "Unit 2", "Red Fire Ants Are the Most Dangerous Ants", P,
        "形容詞比較級與最高級：-er／more…than、the -est／the most；不規則變化；as … as。",
        ["會把形容詞變比較級（-er、more）和最高級（-est、most）", "比較兩者用 than，三者以上用 the + 最高級", "記得 good／bad／many 的不規則變化", "會用 as + 原級 + as 表示一樣"],
        [["dangerous", "形容詞", "危險的"], ["ant", "名詞", "螞蟻"], ["insect", "名詞", "昆蟲"], ["strong", "形容詞", "強壯的"], ["small", "形容詞", "小的"], ["heavy", "形容詞", "重的"], ["popular", "形容詞", "受歡迎的"], ["than", "連接詞", "比"], ["most", "副詞", "最"], ["bite", "動詞／名詞", "咬"]],
        `
<table><tr><th>原級</th><th>比較級</th><th>最高級</th></tr>
<tr><td>small</td><td>smaller</td><td>the smallest</td></tr>
<tr><td>big（重複字尾）</td><td>bigger</td><td>the biggest</td></tr>
<tr><td>heavy（y → i）</td><td>heavier</td><td>the heaviest</td></tr>
<tr><td>dangerous（較長的字）</td><td>more dangerous</td><td>the most dangerous</td></tr>
<tr><td>good／well</td><td>better</td><td>the best</td></tr>
<tr><td>bad</td><td>worse</td><td>the worst</td></tr>
<tr><td>many／much</td><td>more</td><td>the most</td></tr></table>
<ul>
  <li><b>兩者比較</b>：An elephant is <b>heavier than</b> a horse.</li>
  <li><b>三者以上</b>：Red fire ants are <b>the most dangerous</b> ants <b>in</b> this park. ／ Ken is <b>the tallest of</b> the three boys.</li>
  <li><b>一樣</b>：Mia is <b>as tall as</b> Amy.（中間用原級）</li>
</ul>
<div class="box warn">易錯：不能同時用 more 和 -er（more bigger 錯）；最高級前面要加 the；as … as 中間不能用比較級。</div>`,
        read("There are many kinds of ants in the world. Some ants are bigger than others. Red fire ants are not the biggest, but they are the most dangerous ants in our park. Their bites hurt more than other ant bites. If you see them, stay away and tell an adult.", "世界上有很多種螞蟻，有些比其他的大。紅火蟻不是最大的，卻是我們公園裡最危險的螞蟻，被牠咬比被其他螞蟻咬還痛。如果看到牠們，要遠離並告訴大人。"),
        [["比較級", "A is taller / more popular than B.", ""], ["最高級", "the tallest / the most popular (in / of …)", ""], ["一樣", "as + 原級 + as", ""], ["不規則", "good-better-best；bad-worse-worst", ""]]),

      U("8B-3", "Unit 3", "The Animals Work Hard", P,
        "副詞：形容詞加 ly 變副詞；副詞修飾動詞；hard／hardly、fast、well 等特殊副詞。",
        ["會把形容詞變成副詞（quick → quickly、happy → happily）", "知道形容詞修飾名詞、副詞修飾動詞", "記得 fast、hard、early、late 的副詞和形容詞同形，good 的副詞是 well", "分清 hard（努力地）和 hardly（幾乎不）"],
        [["work", "動詞", "工作"], ["hard", "副詞／形容詞", "努力地；困難的"], ["hardly", "副詞", "幾乎不"], ["quickly", "副詞", "快速地"], ["slowly", "副詞", "慢慢地"], ["carefully", "副詞", "小心地"], ["busy", "形容詞", "忙碌的"], ["bee", "名詞", "蜜蜂"], ["collect", "動詞", "收集"], ["well", "副詞", "好地"]],
        `
<table><tr><th>規則</th><th>形容詞 → 副詞</th></tr>
<tr><td>一般加 ly</td><td>quick → quickly、careful → carefully</td></tr>
<tr><td>子音＋y：去 y 加 ily</td><td>happy → happily、easy → easily</td></tr>
<tr><td>le 結尾：去 e 加 y</td><td>gentle → gently</td></tr>
<tr><td>同形</td><td>fast、hard、early、late</td></tr>
<tr><td>不規則</td><td>good → well</td></tr></table>
<ul>
  <li><b>形容詞修飾名詞</b>：Bees are <b>busy</b> insects. ／ <b>副詞修飾動詞</b>：Bees work <b>hard</b>.</li>
  <li><b>hardly</b>＝幾乎不：I can <b>hardly</b> hear you.（不是「努力地」）</li>
</ul>
<div class="box warn">易錯：friendly、lovely 是形容詞（雖然有 ly）；連綴動詞後面要用形容詞（look happy），一般動詞後面用副詞（sing happily）。</div>`,
        read("Many animals work hard every day. Bees fly quickly from flower to flower and collect food carefully. Ants carry heavy food slowly but never stop. Beavers build their homes well. Some animals hardly rest in summer, because they need to get ready for winter.", "許多動物每天都很努力工作。蜜蜂從一朵花快速飛到另一朵花，小心地採集食物。螞蟻慢慢地搬運很重的食物，但從不停止。河狸把家蓋得很好。有些動物在夏天幾乎不休息，因為要為冬天做準備。"),
        [["副詞", "quick → quickly；happy → happily；good → well", ""], ["同形", "fast、hard、early、late", ""], ["hardly", "幾乎不", "不是「努力地」"]]),

      U("8B-4", "Unit 4", "I Can Hear the Wind Blow", P,
        "感官動詞 see、hear、watch、feel + 受詞 + 原形動詞／V-ing；使役動詞 make、let、have + 受詞 + 原形動詞。",
        ["會用 hear / see / watch / feel + 受詞 + 原形動詞（看到整個動作）", "會用感官動詞 + 受詞 + V-ing（看到正在進行）", "會用 make / let / have + 受詞 + 原形動詞", "知道這些句型的受詞要用受格"],
        [["hear", "動詞", "聽到"], ["wind", "名詞", "風"], ["blow", "動詞", "吹"], ["notice", "動詞", "注意到"], ["shake", "動詞", "搖動"], ["let", "動詞", "讓"], ["make", "動詞", "使得"], ["leaf", "名詞", "葉子（複數 leaves）"], ["sound", "名詞", "聲音"], ["nature", "名詞", "大自然"]],
        `
<ul>
  <li><b>感官動詞 + 受詞 + 原形動詞</b>（整個動作）：I can hear the wind <b>blow</b>. ／ I saw him <b>cross</b> the street.</li>
  <li><b>感官動詞 + 受詞 + V-ing</b>（正在進行）：I heard Mia <b>singing</b> in her room.</li>
  <li><b>使役動詞 + 受詞 + 原形動詞</b>：Mom <b>made</b> me <b>clean</b> my room. ／ Dad <b>lets</b> us <b>play</b> games on Sunday. ／ The teacher <b>had</b> us <b>read</b> the story.</li>
</ul>
<div class="box warn">易錯：這些句型後面不加 to：let me go（不是 let me to go）；受詞用受格：watch him（不是 watch he）。</div>`,
        talk([["Leo", "Shh. Can you hear the wind blow through the trees?", "噓，你聽得到風吹過樹林嗎？"], ["Amy", "Yes. I can also hear the birds singing.", "聽得到。我也聽到鳥在唱歌。"], ["Leo", "My dad lets me come here every weekend.", "我爸爸讓我每個週末都來這裡。"], ["Amy", "This place makes me feel calm.", "這個地方讓我覺得很平靜。"]]),
        [["感官動詞", "see / hear / watch / feel + O + V / V-ing", ""], ["使役動詞", "make / let / have + O + V", "不加 to"]]),

      U("8B-5", "Unit 5", "All of the Food Stands Look Great", P,
        "數量代名詞 all、most、some、none、both、each + of the + 名詞；every 和 each；主詞與動詞一致。",
        ["會用 all / most / some / none of the + 名詞", "會用 both（兩者都）、either、neither", "知道 each、every 後面接單數名詞，動詞用單數", "會判斷 all of the + 複數名詞，動詞用複數"],
        [["food stand", "名詞", "小吃攤"], ["night market", "名詞", "夜市"], ["all", "代名詞", "全部"], ["most", "代名詞", "大部分"], ["none", "代名詞", "一個也沒有"], ["both", "代名詞", "兩者都"], ["each", "形容詞／代名詞", "每一個"], ["every", "形容詞", "每一個"], ["crowded", "形容詞", "擁擠的"], ["choose", "動詞", "選擇"]],
        `
<ul>
  <li><b>all／most／some + of the + 複數名詞 + 複數動詞</b>：<b>All of the food stands look</b> great. ／ Most of the students <b>are</b> here.</li>
  <li><b>all of the + 不可數名詞 + 單數動詞</b>：All of the water <b>is</b> gone.</li>
  <li><b>none</b>＝一個也沒有：None of the shops <b>are／is</b> open.（none 兩種都有人用；考試多看選項）</li>
  <li><b>兩者</b>：both（兩者都，複數）、either（兩者之一）、neither（兩者都不）：Both of my parents <b>like</b> stinky tofu.</li>
  <li><b>each／every + 單數名詞 + 單數動詞</b>：<b>Every</b> stand <b>has</b> a long line. ／ <b>Each</b> of the students <b>has</b> a ticket.</li>
</ul>
<div class="box warn">易錯：every 後面不能接複數名詞（every stands 錯）；each of the + 複數名詞，但動詞用單數（Each of them has…）。</div>`,
        read("Last Friday, Ken's family went to a night market. It was very crowded. All of the food stands looked great, so it was hard to choose. Each stand had something special. Both of Ken's sisters wanted bubble tea, but none of them wanted stinky tofu. Ken tried it and loved it!", "上星期五，Ken 一家人去夜市，人非常多。每個小吃攤看起來都很棒，所以很難選擇。每一攤都有特別的東西。Ken 的兩個姊姊都想喝珍珠奶茶，但兩個人都不想吃臭豆腐。Ken 吃了，而且很喜歡！"),
        [["all of", "All of the + 複數名詞 + 複數動詞", ""], ["兩者", "both / either / neither", ""], ["每一個", "each / every + 單數名詞 + 單數動詞", "Each of them has …"]]),

      U("8B-6", "Unit 6", "You Can Throw a Ball, Can't You?", P,
        "附加問句：前肯定後否定、前否定後肯定；助動詞與主詞的對應；附加問句的回答。",
        ["會依照前句的助動詞、be 動詞或時態，寫出附加問句", "知道前肯定後否定、前否定後肯定", "附加問句的主詞要用代名詞", "會依事實回答 Yes／No"],
        [["throw", "動詞", "丟、投"], ["catch", "動詞", "接住"], ["ball", "名詞", "球"], ["game", "名詞", "比賽"], ["win", "動詞", "贏"], ["lose", "動詞", "輸"], ["coach", "名詞", "教練"], ["player", "名詞", "選手"], ["field", "名詞", "場地"], ["fair", "形容詞", "公平的"]],
        `
<table><tr><th>前句</th><th>附加問句</th></tr>
<tr><td>You can throw a ball,</td><td>can't you?</td></tr>
<tr><td>She is a good player,</td><td>isn't she?</td></tr>
<tr><td>They play baseball,</td><td>don't they?</td></tr>
<tr><td>Ken went to the game,</td><td>didn't he?</td></tr>
<tr><td>You won't be late,</td><td>will you?</td></tr>
<tr><td>Mia doesn't like soccer,</td><td>does she?</td></tr></table>
<ul>
  <li>前句<b>肯定</b> → 附加問句<b>否定</b>；前句<b>否定</b> → 附加問句<b>肯定</b></li>
  <li>附加問句的主詞用代名詞：Ken → he、Mia → she、the players → they</li>
  <li>特別：I am …, <b>aren't I</b>? ／ Let's go, <b>shall we</b>?</li>
  <li><b>回答看事實</b>：Mia doesn't like soccer, does she? 如果她不喜歡 → No, she doesn't.</li>
</ul>
<div class="box warn">易錯：一般動詞句要用 do／does／did 做附加問句（She sings well, doesn't she?）；never、seldom 句子算否定，所以附加問句用肯定。</div>`,
        talk([["Coach", "You can throw a ball far, can't you?", "你可以把球丟很遠，對吧？"], ["Ken", "Yes, I can. But I can't catch well.", "是的。但是我接球接不太好。"], ["Coach", "You practiced yesterday, didn't you?", "你昨天有練習，對吧？"], ["Ken", "No, I didn't. It rained, didn't it?", "沒有。昨天下雨了，不是嗎？"]]),
        [["附加問句", "前肯定 → 後否定；前否定 → 後肯定", ""], ["一般動詞", "They play …, don't they? / He went …, didn't he?", ""], ["特殊", "I am …, aren't I? / Let's …, shall we?", ""]])
    ]
  });
})();

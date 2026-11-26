/*
 * 國中英語課程資料（七年級上、下學期）。單元名稱依翰林版；文法重點是本站依單元名稱整理的，請對照課本。
 * 單字表、文法說明、對話、短文、例句都是本站自編，不是課本內容；人物 Amy、Ken、Mia、Leo 是本站取的。
 * 每一課三個小節：0 Words 單字、1 Grammar 文法、2 Talk & Read 對話和短文（觀念表的 sec 對應這個順序）。
 */
(function () {
  // 單字表：[英文, 詞性, 中文]
  const words = list => `<table><tr><th>英文</th><th>詞性</th><th>中文</th></tr>${list.map(w => `<tr><td><b>${w[0]}</b></td><td>${w[1]}</td><td>${w[2]}</td></tr>`).join("")}</table>`;
  // 對話：[說話的人, 英文, 中文]
  const talk = lines => `<div class="example">${lines.map(l => `<div><b>${l[0]}：</b>${l[1]}<br><span class="small muted">${l[2]}</span></div>`).join("")}</div>`;
  // 短文：英文段落＋中文翻譯
  const read = (en, zh) => `<div class="example"><div>${en}</div><div class="small muted" style="margin-top:6px">${zh}</div></div>`;
  window.EN_HELP = { words, talk, read };
  // U(代碼, 第幾課, 單元名, 標籤, 摘要, 必會清單, 單字, 文法 html, 對話短文 html, 句型卡 [[名稱, 句型, 補充]])
  window.EN_UNIT = (id, no, title, subject, summary, checklist, wordList, grammar, talkHtml, formulas) => ({
    id, no, title, subject, summary, checklist,
    sections: [
      { title: "Words 重點單字", html: words(wordList) },
      { title: "Grammar 文法", html: grammar },
      { title: "Talk & Read 對話和短文", html: talkHtml }
    ],
    formulas: formulas.map(([name, f, note]) => ({ name, f, note: note || "" }))
  });
  const U = window.EN_UNIT, E = "earth", P = "phys", T = "chem";

  window.CURRICULUM = { terms: [
  {
    id: "7A", name: "七年級上學期", short: "七上",
    chapters: [
      U("7A-0", "Starter", "Starter 字母、發音與打招呼", E,
        "26 個字母的大小寫、短母音的發音、打招呼與自我介紹、教室用語。",
        ["會寫 26 個字母的大寫和小寫", "念得出 a、e、i、o、u 的短母音", "會用 Hello / Hi、I'm …、Nice to meet you. 打招呼", "聽得懂常見的教室用語"],
        [["hello", "感嘆詞", "哈囉"], ["name", "名詞", "名字"], ["nice", "形容詞", "好的"], ["meet", "動詞", "遇見、認識"], ["morning", "名詞", "早上"], ["afternoon", "名詞", "下午"], ["evening", "名詞", "晚上"], ["class", "名詞", "班級；課"], ["open", "動詞", "打開"], ["close", "動詞", "關上"]],
        `
<ul>
  <li><b>字母</b>：句子第一個字、人名、地名、星期、月份、I（我）都要大寫</li>
  <li><b>短母音</b>：a [æ] cat、e [ɛ] bed、i [ɪ] sit、o [ɑ] hot、u [ʌ] cup</li>
  <li><b>打招呼</b>：Good morning.（早上）／Good afternoon.（下午）／Good evening.（晚上）</li>
  <li><b>自我介紹</b>：Hi, I'm Amy. What's your name? → I'm Ken. Nice to meet you. → Nice to meet you, too.</li>
  <li><b>教室用語</b>：Open your books. ／ Close the door. ／ Stand up. ／ Sit down. ／ Listen carefully.</li>
</ul>
<div class="box warn">易錯：「我」的 I 不管在句子哪裡都大寫；Good night. 是道晚安（睡前、道別），不是晚上見面打招呼。</div>`,
        talk([["Amy", "Good morning. I'm Amy. What's your name?", "早安。我是 Amy。你叫什麼名字？"], ["Ken", "Hi, Amy. I'm Ken. Nice to meet you.", "嗨，Amy。我是 Ken。很高興認識你。"], ["Amy", "Nice to meet you, too.", "我也很高興認識你。"]]),
        [["自我介紹", "I'm Amy. What's your name?", ""], ["回應", "Nice to meet you. — Nice to meet you, too.", ""], ["招呼", "Good morning / afternoon / evening.", "Good night 是道晚安"]]),

      U("7A-1", "Unit 1", "Who's That Handsome Boy?", P,
        "be 動詞 am、is、are；人稱代名詞與所有格；用 Who's …? 問人、What's …? 問東西。",
        ["知道 I 配 am、he／she／it 配 is、you／we／they 配 are", "會用 Who's that boy? 問人，回答 He's my brother.", "會用 my、your、his、her、our、their", "會寫縮寫 I'm、he's、isn't、aren't"],
        [["handsome", "形容詞", "英俊的"], ["cute", "形容詞", "可愛的"], ["tall", "形容詞", "高的"], ["short", "形容詞", "矮的；短的"], ["friend", "名詞", "朋友"], ["classmate", "名詞", "同學"], ["brother", "名詞", "兄弟"], ["sister", "名詞", "姊妹"], ["teacher", "名詞", "老師"], ["student", "名詞", "學生"]],
        `
<table><tr><th>主詞</th><th>be 動詞</th><th>所有格（…的）</th></tr>
<tr><td>I 我</td><td>am</td><td>my</td></tr>
<tr><td>you 你／你們</td><td>are</td><td>your</td></tr>
<tr><td>he 他／she 她／it 它</td><td>is</td><td>his／her／its</td></tr>
<tr><td>we 我們／they 他們</td><td>are</td><td>our／their</td></tr></table>
<ul>
  <li><b>問人</b>：Who's that boy? → He's my brother.（Who's = Who is）</li>
  <li><b>問東西</b>：What's this? → It's a pen.</li>
  <li><b>問是不是</b>：Is she your sister? → Yes, she is. ／ No, she isn't.</li>
  <li><b>否定</b>：be 動詞後面加 not：He is not tall. = He isn't tall.</li>
</ul>
<div class="box warn">易錯：回答 Yes 的時候不能縮寫：Yes, he is.（不是 Yes, he's.）；his 是「他的」，he's 是「他是」。</div>`,
        talk([["Mia", "Who's that handsome boy?", "那個帥氣的男生是誰？"], ["Amy", "He's Leo. He's my classmate.", "他是 Leo，是我的同學。"], ["Mia", "Is he your good friend?", "他是你的好朋友嗎？"], ["Amy", "Yes, he is. And that girl is his sister.", "是的。那個女生是他的妹妹。"]]),
        [["問人", "Who's that boy? — He's my brother.", ""], ["be 動詞", "I am / He is / They are", ""], ["Yes/No", "Is she …? — Yes, she is. / No, she isn't.", "Yes 不縮寫"]]),

      U("7A-2", "Unit 2", "Where Are My Pencils?", P,
        "名詞的單數與複數；this／that／these／those；用 Where is／are …? 問位置和地方介系詞。",
        ["會把名詞變複數：加 s、es、ies 和不規則變化", "分清 this、that（單數）和 these、those（複數）", "會用 Where are my pencils? 問位置", "會用 in、on、under、next to、behind 說位置"],
        [["pencil", "名詞", "鉛筆"], ["eraser", "名詞", "橡皮擦"], ["box", "名詞", "盒子"], ["desk", "名詞", "書桌"], ["bag", "名詞", "袋子；書包"], ["under", "介系詞", "在…下面"], ["behind", "介系詞", "在…後面"], ["next to", "介系詞", "在…旁邊"], ["room", "名詞", "房間"], ["find", "動詞", "找到"]],
        `
<table><tr><th>規則</th><th>例子</th></tr>
<tr><td>一般加 s</td><td>pen → pens、book → books</td></tr>
<tr><td>s、x、sh、ch 結尾加 es</td><td>box → boxes、watch → watches</td></tr>
<tr><td>子音＋y：去 y 加 ies</td><td>city → cities（母音＋y 直接加 s：boy → boys）</td></tr>
<tr><td>不規則</td><td>man → men、woman → women、child → children、foot → feet、tooth → teeth</td></tr></table>
<ul>
  <li><b>this</b>（這個）／<b>that</b>（那個）配單數：This is a pen. → <b>these</b>／<b>those</b> 配複數：These are pens.</li>
  <li><b>問位置</b>：Where is my bag? → It's under the desk. ／ Where are my pencils? → They're in the box.</li>
</ul>
<div class="box warn">易錯：複數名詞前面不能再加 a；these 的答句用 they：What are these? → They're erasers.</div>`,
        talk([["Ken", "Mom, where are my pencils?", "媽，我的鉛筆在哪裡？"], ["Mom", "Are they in your bag?", "在你的書包裡嗎？"], ["Ken", "No, they aren't. My bag is empty.", "不在。我的書包是空的。"], ["Mom", "Look! They're under your desk, next to the box.", "你看！在你的書桌下面，盒子旁邊。"]]),
        [["複數", "box → boxes、city → cities、child → children", ""], ["指示代名詞", "this / that（單）；these / those（複）", ""], ["問位置", "Where are my pencils? — They're in the box.", ""]]),

      U("7A-3", "Unit 3", "Open the Magic Door", P,
        "祈使句：用原形動詞開頭叫別人做事；Don't 叫別人不要做；Let's 邀請大家一起做；受格代名詞。",
        ["知道祈使句用原形動詞開頭、沒有主詞", "會用 Don't + 原形動詞 說「不要…」", "會用 Let's + 原形動詞 提出邀請", "會用 me、you、him、her、us、them"],
        [["magic", "形容詞", "有魔力的"], ["door", "名詞", "門"], ["window", "名詞", "窗戶"], ["touch", "動詞", "觸摸"], ["quiet", "形容詞", "安靜的"], ["careful", "形容詞", "小心的"], ["help", "動詞", "幫忙"], ["follow", "動詞", "跟隨"], ["light", "名詞", "燈；光"], ["turn on", "片語", "打開（電器）"]],
        `
<ul>
  <li><b>祈使句</b>：原形動詞開頭：Open the door. ／ Be quiet, please.（形容詞前面要加 Be）</li>
  <li><b>否定</b>：Don't + 原形動詞：Don't touch it. ／ Don't be late.</li>
  <li><b>邀請</b>：Let's + 原形動詞：Let's go!（Let's = Let us）→ 回答 OK! ／ Good idea! ／ Sorry, I can't.</li>
  <li><b>受格</b>：動詞、介系詞後面用受格：Help <b>me</b>. ／ Follow <b>us</b>. ／ Look at <b>them</b>.</li>
</ul>
<table><tr><th>主格</th><td>I</td><td>you</td><td>he</td><td>she</td><td>it</td><td>we</td><td>they</td></tr><tr><th>受格</th><td>me</td><td>you</td><td>him</td><td>her</td><td>it</td><td>us</td><td>them</td></tr></table>
<div class="box warn">易錯：形容詞不能直接開頭當命令：要說 Be careful.（不是 Careful the door）；Let's 後面用原形：Let's play（不是 Let's to play、Let's playing）。</div>`,
        talk([["Leo", "Look at the old door. Let's open it!", "看那扇舊門。我們把它打開吧！"], ["Mia", "Be careful! Don't touch the lights.", "小心！不要碰那些燈。"], ["Leo", "Wow, it's a magic room. Follow me!", "哇，是魔法房間。跟我來！"], ["Mia", "Wait for me!", "等等我！"]]),
        [["命令", "Open the door, please.", "原形動詞開頭"], ["不要", "Don't touch it. / Don't be late.", ""], ["邀請", "Let's go. — OK! / Good idea!", ""]]),

      U("7A-4", "Unit 4", "What Time Is the Concert?", P,
        "時間的說法；用 What time …? 問時間、at + 幾點；一般動詞現在式（I、you、we、they）的問句與否定。",
        ["會用 What time is it? 問時間，說出 It's seven thirty.", "會用 at + 時間 說幾點做某事", "會用 Do you …? 問、Yes, I do. / No, I don't. 回答", "會用 don't + 原形動詞 說否定"],
        [["concert", "名詞", "音樂會"], ["o'clock", "副詞", "…點鐘"], ["half", "名詞", "一半"], ["quarter", "名詞", "十五分鐘；四分之一"], ["start", "動詞", "開始"], ["late", "形容詞", "遲的"], ["early", "形容詞", "早的"], ["ticket", "名詞", "票"], ["show", "名詞", "表演"], ["usually", "副詞", "通常"]],
        `
<ul>
  <li><b>問時間</b>：What time is it? → It's seven o'clock. ／ It's seven thirty.（= half past seven）／ It's seven forty-five.（= a quarter to eight）</li>
  <li><b>幾點做某事</b>：What time is the concert? → It's at seven thirty. ／ The show starts <b>at</b> 6:00.</li>
  <li><b>一般動詞問句</b>（主詞 I、you、we、they）：<b>Do</b> you get up early? → Yes, I do. ／ No, I don't.</li>
  <li><b>否定</b>：I <b>don't</b> watch TV at night.（don't = do not，後面接原形動詞）</li>
</ul>
<div class="box warn">易錯：o'clock 只用在整點（seven o'clock），不能說 seven thirty o'clock；a quarter to eight 是「差 15 分 8 點」＝ 7:45。</div>`,
        talk([["Amy", "What time is the concert?", "音樂會幾點？"], ["Ken", "It's at seven thirty.", "七點半。"], ["Amy", "What time is it now?", "現在幾點？"], ["Ken", "It's a quarter to seven. Let's go now. I don't want to be late.", "六點四十五。我們現在走吧，我不想遲到。"]]),
        [["問時間", "What time is it? — It's seven thirty.", "half past seven"], ["幾點", "The concert is at 7:30.", "時間前用 at"], ["Do 問句", "Do you …? — Yes, I do. / No, I don't.", ""]]),

      U("7A-5", "Unit 5", "What's the Date?", P,
        "月份、星期與序數；問日期和生日；時間介系詞 in、on、at。",
        ["會說、會拼 12 個月份和 7 天星期", "會用序數 first、second、third…說日期", "會用 What's the date today? 和 When is your birthday? 問答", "分清 in（月、年）、on（日期、星期）、at（幾點）"],
        [["date", "名詞", "日期"], ["birthday", "名詞", "生日"], ["January", "名詞", "一月"], ["February", "名詞", "二月"], ["first", "序數", "第一"], ["second", "序數", "第二"], ["third", "序數", "第三"], ["twelfth", "序數", "第十二"], ["twentieth", "序數", "第二十"], ["party", "名詞", "派對"]],
        `
<ul>
  <li><b>序數</b>：first（1st）、second（2nd）、third（3rd），其他多數加 th：fourth、fifth、ninth、twelfth、twentieth、twenty-first</li>
  <li><b>問日期</b>：What's the date today? → It's May 5th.（念 May fifth）</li>
  <li><b>問星期</b>：What day is it today? → It's Monday.</li>
  <li><b>問生日</b>：When is your birthday? → It's on March 3rd.</li>
  <li><b>介系詞</b>：<b>in</b> + 月份、年、季節（in May、in 2026）；<b>on</b> + 日期、星期（on May 5th、on Monday）；<b>at</b> + 幾點（at 8:00）</li>
</ul>
<div class="box warn">易錯：five → fifth、nine → ninth、twelve → twelfth 拼法會變；What's the date? 問「幾月幾日」，What day? 問「星期幾」。</div>`,
        talk([["Mia", "What's the date today?", "今天幾月幾日？"], ["Leo", "It's October 20th.", "十月二十日。"], ["Mia", "Oh, my birthday is on October 22nd. It's on Wednesday.", "喔，我的生日是十月二十二日，那天是星期三。"], ["Leo", "Happy early birthday! Let's have a party.", "提早祝你生日快樂！我們來辦個派對吧。"]]),
        [["問日期", "What's the date today? — It's May 5th.", ""], ["問星期", "What day is it today? — It's Monday.", ""], ["介系詞", "in May / on May 5th / at 8:00", ""]]),

      U("7A-6", "Unit 6", "There Are Some Elephants over There", P,
        "There is／are 表示「有」；some 和 any；How many … are there?；現在進行式描述正在發生的事。",
        ["會用 There is + 單數、There are + 複數 說某處有什麼", "知道肯定句多用 some，否定句和問句多用 any", "會用 How many … are there? 問數量", "會用 be 動詞 + V-ing 說「正在…」"],
        [["elephant", "名詞", "大象"], ["monkey", "名詞", "猴子"], ["zoo", "名詞", "動物園"], ["animal", "名詞", "動物"], ["over there", "片語", "在那裡"], ["some", "形容詞", "一些"], ["any", "形容詞", "任何的；一些"], ["sleep", "動詞", "睡覺"], ["swim", "動詞", "游泳"], ["eat", "動詞", "吃"]],
        `
<ul>
  <li><b>There is</b> + 單數：There is a bird in the tree. ／ <b>There are</b> + 複數：There are some elephants over there.</li>
  <li><b>問句</b>：Are there any monkeys? → Yes, there are. ／ No, there aren't.</li>
  <li><b>some／any</b>：肯定句用 some；否定句、問句用 any：There aren't any lions.</li>
  <li><b>數量</b>：How many tigers are there? → There are three.</li>
  <li><b>現在進行式</b>：be 動詞 + V-ing，說「正在做」：The monkeys <b>are eating</b> bananas. ／ Is the baby elephant sleeping?</li>
  <li>V-ing 拼法：一般加 ing（eat → eating）；字尾 e 去 e（make → making）；短母音＋子音重複字尾（swim → swimming、run → running）</li>
</ul>
<div class="box warn">易錯：How many 後面接複數名詞；進行式不能少 be 動詞：They are swimming.（不是 They swimming.）</div>`,
        read("Today Amy and Ken are at the zoo. There are some elephants over there. A baby elephant is drinking water. There are three monkeys in the tree. They are eating bananas. Are there any pandas? No, there aren't, but there is a big bear.", "今天 Amy 和 Ken 在動物園。那邊有幾隻大象，一隻小象正在喝水。樹上有三隻猴子，牠們正在吃香蕉。有熊貓嗎？沒有，但是有一隻大熊。"),
        [["有", "There is + 單數；There are + 複數", ""], ["some / any", "肯定 some；否定、問句 any", ""], ["進行式", "be + V-ing：They are eating.", "swim → swimming"]])
    ]
  }, {
    id: "7B", name: "七年級下學期", short: "七下",
    chapters: [
      U("7B-1", "Unit 1", "Do You Like Sports?", T,
        "一般動詞現在簡單式：主詞是第三人稱單數時動詞加 s／es；用 Does 問、doesn't 否定；like + V-ing。",
        ["知道 he、she、it、單數名詞當主詞時，現在式動詞要加 s／es", "會用 Does he …? 問，Yes, he does. / No, he doesn't. 回答", "知道 does、doesn't 後面的動詞要用原形", "會用 like + V-ing 或 like + to V 說喜歡做什麼"],
        [["sport", "名詞", "運動"], ["basketball", "名詞", "籃球"], ["baseball", "名詞", "棒球"], ["badminton", "名詞", "羽毛球"], ["team", "名詞", "隊伍"], ["practice", "動詞", "練習"], ["watch", "動詞", "觀看"], ["every day", "片語", "每天"], ["weekend", "名詞", "週末"], ["favorite", "形容詞", "最喜歡的"]],
        `
<table><tr><th>動詞字尾</th><th>第三人稱單數</th></tr>
<tr><td>一般</td><td>play → plays、like → likes</td></tr>
<tr><td>s、x、sh、ch、o</td><td>watch → watches、go → goes、do → does</td></tr>
<tr><td>子音＋y</td><td>study → studies（母音＋y：play → plays）</td></tr>
<tr><td>特殊</td><td>have → has</td></tr></table>
<ul>
  <li><b>肯定</b>：Ken <b>plays</b> basketball every day.</li>
  <li><b>問句</b>：<b>Does</b> Ken <b>play</b> baseball? → Yes, he does. ／ No, he doesn't.</li>
  <li><b>否定</b>：Mia <b>doesn't like</b> badminton.</li>
  <li><b>喜歡做…</b>：I like <b>playing</b> sports. = I like <b>to play</b> sports.</li>
</ul>
<div class="box warn">易錯：用了 does／doesn't，後面的動詞就要回到原形：Does she play…?（不是 Does she plays）；She doesn't like…（不是 doesn't likes）。</div>`,
        talk([["Leo", "Do you like sports, Mia?", "Mia，你喜歡運動嗎？"], ["Mia", "Yes, I do. I like playing badminton. My brother plays basketball every day.", "喜歡。我喜歡打羽毛球。我哥哥每天打籃球。"], ["Leo", "Does he play baseball, too?", "他也打棒球嗎？"], ["Mia", "No, he doesn't. He watches baseball games on weekends.", "不打。他週末看棒球比賽。"]]),
        [["第三人稱單數", "He plays / watches / studies / has", ""], ["Does 問句", "Does he play …? — Yes, he does. / No, he doesn't.", "does 後面用原形"], ["喜歡做", "like + V-ing = like + to V", ""]]),

      U("7B-2", "Unit 2", "How Often Do You Go to the Library?", T,
        "頻率副詞 always、usually、often、sometimes、seldom、never 的意思和位置；用 How often …? 問次數。",
        ["會排出頻率副詞的高低", "知道頻率副詞放在一般動詞前面、be 動詞後面", "會用 How often …? 問，回答 once a week、twice a month", "知道 never 本身是否定，不再加 not"],
        [["library", "名詞", "圖書館"], ["borrow", "動詞", "借（入）"], ["always", "副詞", "總是"], ["usually", "副詞", "通常"], ["often", "副詞", "常常"], ["sometimes", "副詞", "有時候"], ["seldom", "副詞", "很少"], ["never", "副詞", "從不"], ["once", "副詞", "一次"], ["twice", "副詞", "兩次"]],
        `
<ul>
  <li><b>頻率高到低</b>：always（100%）＞ usually ＞ often ＞ sometimes ＞ seldom ＞ never（0%）</li>
  <li><b>位置</b>：一般動詞<b>前面</b>：I <b>often</b> go to the library. ／ be 動詞<b>後面</b>：He is <b>always</b> late.</li>
  <li><b>問次數</b>：<b>How often</b> do you go to the library? → Once a week. ／ Twice a month. ／ Three times a year. ／ Every day.</li>
  <li><b>never</b>：I <b>never</b> eat breakfast late.（never 已經是否定，不能再加 don't）</li>
</ul>
<div class="box warn">易錯：一次 once、兩次 twice，三次以上才用 times（three times）；How often 問「多常」，How many 問「多少個」。</div>`,
        talk([["Amy", "How often do you go to the library?", "你多常去圖書館？"], ["Ken", "I usually go there twice a week. I borrow comic books.", "我通常一週去兩次，借漫畫。"], ["Amy", "I seldom go. I'm always busy after school.", "我很少去，放學後總是很忙。"], ["Ken", "Let's go together on Saturday!", "星期六我們一起去吧！"]]),
        [["頻率", "always > usually > often > sometimes > seldom > never", ""], ["位置", "一般動詞前、be 動詞後", "I often go … / He is always late."], ["How often", "Once / Twice / Three times a week.", ""]]),

      U("7B-3", "Unit 3", "Which Painting Do You Like?", P,
        "用 Which 在幾個裡面選；one／ones 代替前面說過的名詞；所有格代名詞 mine、yours、his、hers；Whose 問屬於誰。",
        ["會用 Which … do you like? 讓人從幾個中選", "會用 one（單數）、ones（複數）避免重複名詞", "會用 mine、yours、his、hers、ours、theirs", "會用 Whose … is this? 問東西是誰的"],
        [["painting", "名詞", "畫作"], ["picture", "名詞", "圖畫；照片"], ["which", "疑問詞", "哪一個"], ["whose", "疑問詞", "誰的"], ["color", "名詞", "顏色"], ["bright", "形容詞", "明亮的"], ["dark", "形容詞", "暗的"], ["mine", "代名詞", "我的（東西）"], ["artist", "名詞", "藝術家"], ["museum", "名詞", "博物館"]],
        `
<ul>
  <li><b>Which</b>：在有限的選項裡選：Which painting do you like, the red one or the blue one? → I like the blue one.</li>
  <li><b>one／ones</b>：代替前面提過的名詞：These shoes are old. I want new <b>ones</b>.</li>
  <li><b>所有格代名詞</b>＝所有格＋名詞：This book is <b>mine</b>.（= my book）</li>
  <li><b>Whose</b>：Whose bag is this? → It's <b>hers</b>.（= her bag）</li>
</ul>
<table><tr><th>所有格</th><td>my</td><td>your</td><td>his</td><td>her</td><td>our</td><td>their</td></tr><tr><th>所有格代名詞</th><td>mine</td><td>yours</td><td>his</td><td>hers</td><td>ours</td><td>theirs</td></tr></table>
<div class="box warn">易錯：所有格後面一定接名詞（my pen），所有格代名詞後面不能再接名詞（不能說 mine pen）。</div>`,
        talk([["Mia", "Which painting do you like?", "你喜歡哪一幅畫？"], ["Leo", "I like the bright one with the sunflowers. How about you?", "我喜歡有向日葵、顏色明亮的那幅。你呢？"], ["Mia", "I like the dark ones. They look quiet.", "我喜歡色調暗的那幾幅，看起來很安靜。"], ["Leo", "Whose notebook is this?", "這是誰的筆記本？"], ["Mia", "It's mine. Thanks!", "是我的，謝謝！"]]),
        [["選擇", "Which … do you like, A or B?", ""], ["代替名詞", "one（單）/ ones（複）", ""], ["誰的", "Whose bag is this? — It's hers.", "mine / yours / hers"]]),

      U("7B-4", "Unit 4", "How Much Flour Do You Need?", P,
        "可數與不可數名詞；How much 與 How many；單位詞 a cup of、a piece of；a few、a little、a lot of。",
        ["分清可數名詞（egg）和不可數名詞（flour、water）", "可數用 How many，不可數用 How much", "會用 a cup of、a bottle of、a piece of 數不可數名詞", "分清 a few（可數）和 a little（不可數）"],
        [["flour", "名詞", "麵粉"], ["sugar", "名詞", "糖"], ["butter", "名詞", "奶油"], ["egg", "名詞", "蛋"], ["need", "動詞", "需要"], ["bowl", "名詞", "碗"], ["spoon", "名詞", "湯匙"], ["bake", "動詞", "烘焙"], ["cookie", "名詞", "餅乾"], ["piece", "名詞", "一片、一塊"]],
        `
<ul>
  <li><b>可數</b>：可以一個一個數，有複數：an egg、two eggs</li>
  <li><b>不可數</b>：沒有複數、不加 a：flour、sugar、water、milk、bread、money</li>
  <li><b>問數量</b>：How <b>many</b> eggs do you need? → Three. ／ How <b>much</b> flour do you need? → Two cups.</li>
  <li><b>單位詞</b>：a cup of tea → two cups of tea；a bottle of water；a piece of cake；a bowl of rice</li>
  <li><b>一些</b>：a few + 可數（a few eggs）；a little + 不可數（a little sugar）；a lot of 兩種都可以</li>
</ul>
<div class="box warn">易錯：複數加在單位詞上：two cups of milk（不是 two cup of milks）；How much 也可以問價錢：How much is it?</div>`,
        talk([["Ken", "Let's bake cookies. How much flour do we need?", "我們來烤餅乾。需要多少麵粉？"], ["Amy", "We need two cups of flour and a little sugar.", "需要兩杯麵粉和一點糖。"], ["Ken", "How many eggs do we need?", "需要幾顆蛋？"], ["Amy", "Just a few. Two eggs are enough.", "幾顆就好，兩顆就夠了。"]]),
        [["數量", "How many + 可數複數；How much + 不可數", ""], ["單位詞", "a cup of / a bottle of / a piece of", "two cups of milk"], ["一些", "a few + 可數；a little + 不可數", ""]]),

      U("7B-5", "Unit 5", "There Was a Lot of Trash in the Sea", T,
        "be 動詞過去式 was、were；There was／were；表示過去的時間詞。",
        ["知道 I、he、she、it 配 was；you、we、they 配 were", "會用 There was／There were 說過去某處有什麼", "會用 Was／Were 開頭問過去，回答 Yes, it was.", "認得 yesterday、last week、ago 等過去時間詞"],
        [["trash", "名詞", "垃圾"], ["sea", "名詞", "海"], ["beach", "名詞", "海灘"], ["plastic", "名詞", "塑膠"], ["bottle", "名詞", "瓶子"], ["dirty", "形容詞", "髒的"], ["clean", "形容詞／動詞", "乾淨的；清理"], ["yesterday", "副詞", "昨天"], ["last", "形容詞", "上一個的"], ["ago", "副詞", "…以前"]],
        `
<table><tr><th>主詞</th><th>現在</th><th>過去</th></tr>
<tr><td>I、he、she、it、單數名詞</td><td>am／is</td><td><b>was</b></td></tr>
<tr><td>you、we、they、複數名詞</td><td>are</td><td><b>were</b></td></tr></table>
<ul>
  <li><b>過去的「有」</b>：There <b>was</b> a lot of trash on the beach. ／ There <b>were</b> many bottles in the sea.</li>
  <li><b>問句</b>：Were you at home yesterday? → Yes, I was. ／ No, I wasn't.</li>
  <li><b>過去時間詞</b>：yesterday、last night、last week、two days ago、in 2020</li>
</ul>
<div class="box warn">易錯：trash 是不可數名詞，所以用 There was a lot of trash（不是 were）；看到 yesterday、ago、last 就要用過去式。</div>`,
        read("Last Sunday, Mia and her classmates went to the beach. The beach was dirty. There was a lot of trash on the sand, and there were many plastic bottles in the sea. They picked up the trash for three hours. In the end, the beach was clean again.", "上星期天，Mia 和同學去海邊。海灘很髒，沙灘上有很多垃圾，海裡有很多塑膠瓶。他們撿了三個小時的垃圾，最後海灘又變乾淨了。"),
        [["過去的 be", "I / he / she / it was；you / we / they were", ""], ["過去的「有」", "There was + 單數 / 不可數；There were + 複數", ""], ["時間詞", "yesterday、last week、two days ago", ""]]),

      U("7B-6", "Unit 6", "We Rode a Bike to the Temple", T,
        "一般動詞過去式：規則動詞加 ed，不規則動詞要背；用 Did 問、didn't 否定。",
        ["會把規則動詞變過去式：ed、d、ied、重複字尾", "背熟常見不規則動詞的過去式", "會用 Did you …? 問，Yes, I did. / No, I didn't. 回答", "知道 did、didn't 後面用原形動詞"],
        [["ride", "動詞", "騎（過去式 rode）"], ["temple", "名詞", "寺廟"], ["visit", "動詞", "參觀；拜訪"], ["buy", "動詞", "買（過去式 bought）"], ["see", "動詞", "看見（過去式 saw）"], ["take", "動詞", "拿；搭（過去式 took）"], ["eat", "動詞", "吃（過去式 ate）"], ["go", "動詞", "去（過去式 went）"], ["fun", "名詞", "樂趣"], ["trip", "名詞", "旅行"]],
        `
<table><tr><th>規則</th><th>例子</th></tr>
<tr><td>一般加 ed</td><td>visit → visited、play → played</td></tr>
<tr><td>字尾 e 加 d</td><td>like → liked、dance → danced</td></tr>
<tr><td>子音＋y：去 y 加 ied</td><td>study → studied</td></tr>
<tr><td>短母音＋子音：重複字尾</td><td>stop → stopped、plan → planned</td></tr>
<tr><td>不規則</td><td>go → went、ride → rode、see → saw、eat → ate、buy → bought、take → took、have → had</td></tr></table>
<ul>
  <li><b>問句</b>：<b>Did</b> you <b>visit</b> the temple? → Yes, we did. ／ No, we didn't.</li>
  <li><b>否定</b>：We <b>didn't take</b> the bus.</li>
</ul>
<div class="box warn">易錯：用了 did／didn't，動詞要回到原形：Did you go…?（不是 Did you went）；過去式不分人稱，he 也是 went，不加 s。</div>`,
        talk([["Leo", "What did you do last weekend?", "你上週末做了什麼？"], ["Amy", "My family and I rode bikes to an old temple.", "我和家人騎腳踏車去一間老廟。"], ["Leo", "Did you eat anything there?", "你們在那裡有吃東西嗎？"], ["Amy", "Yes, we did. We bought some rice cakes and ate them under a big tree. It was a fun trip.", "有。我們買了一些米糕，在大樹下吃。那趟旅行很好玩。"]]),
        [["規則過去式", "visited、liked、studied、stopped", ""], ["不規則", "went、rode、saw、ate、bought、took", ""], ["Did 問句", "Did you …? — Yes, I did. / No, I didn't.", "did 後面用原形"]])
    ]
  }] };
})();

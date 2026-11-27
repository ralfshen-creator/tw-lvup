/*
 * 國中英語課程資料（九年級上、下學期）。單元名稱依翰林版（九上為 115 年修訂版）；文法重點是本站依單元名稱整理的，請對照課本。
 * 單字表、文法說明、對話、短文、例句都是本站自編。
 */
(function () {
  const { talk, read } = window.EN_HELP;
  const U = window.EN_UNIT, P = "phys", T = "chem";

  window.CURRICULUM.terms.push({
    id: "9A", name: "九年級上學期", short: "九上",
    chapters: [
      U("9A-1", "Unit 1", "Have You Had Breakfast Yet?", T,
        "現在完成式 have／has + 過去分詞；already、yet、just、ever、never；for 和 since；和過去式的差別。",
        ["會用 have／has + 過去分詞 造句", "知道 already、just 用在肯定句，yet 用在否定句和問句句尾", "會用 Have you ever …? 問經驗", "分清 for + 一段時間、since + 起點", "知道有 yesterday、ago 等明確過去時間時要用過去式"],
        [["breakfast", "名詞", "早餐"], ["already", "副詞", "已經"], ["yet", "副詞", "（否定、問句）還、已經"], ["just", "副詞", "剛剛"], ["ever", "副詞", "曾經"], ["never", "副詞", "從未"], ["since", "介系詞", "自從"], ["for", "介系詞", "（持續）…之久"], ["finish", "動詞", "完成"], ["been", "動詞", "be 的過去分詞"]],
        `
<ul>
  <li><b>現在完成式</b>：have／has + 過去分詞（p.p.）：I <b>have finished</b> my homework. ／ She <b>has eaten</b> breakfast.</li>
  <li><b>已經／還沒</b>：I have <b>already</b> eaten. ／ I haven't eaten <b>yet</b>. ／ Have you eaten <b>yet</b>?</li>
  <li><b>經驗</b>：Have you <b>ever</b> been to Japan? → Yes, I have. ／ No, I haven't.　I have <b>never</b> been there.</li>
  <li><b>持續到現在</b>：I have lived here <b>for</b> six years.（一段時間）／ <b>since</b> 2020.（起點）</li>
  <li><b>和過去式的差別</b>：有明確的過去時間（yesterday、last year、ago）要用過去式：I <b>ate</b> breakfast at seven.（不能說 have eaten at seven）</li>
  <li>常見過去分詞：eat → eaten、go → gone、see → seen、do → done、write → written、have → had、be → been</li>
</ul>
${FIG.fig(FIG.perfect, "現在完成式：從過去一直到現在")}
<div class="box warn">易錯：has been to（去過，已回來）和 has gone to（去了，還沒回來）意思不同；主詞第三人稱單數用 has。</div>`,
        talk([["Mom", "Have you had breakfast yet?", "你吃早餐了嗎？"], ["Ken", "Not yet. I've just finished my homework.", "還沒，我剛寫完作業。"], ["Mom", "Have you ever tried egg pancakes with cheese?", "你吃過起司蛋餅嗎？"], ["Ken", "No, I haven't. I've wanted to try them for a long time!", "沒吃過。我想吃很久了！"]]),
        [["完成式", "have / has + p.p.", ""], ["already / yet", "肯定 already；否定、問句 yet（句尾）", ""], ["for / since", "for + 一段時間；since + 起點", "以圖中例子而言：2020 年 9 月搬進來、2026 年 9 月說話 → for six years ＝ since 2020"], ["經驗", "Have you ever …? — Yes, I have. / No, I haven't.", ""]]),

      U("9A-2", "Unit 2", "The Movie Looks Exciting", P,
        "情緒形容詞 -ing 和 -ed：-ing 說「令人…的」事物，-ed 說人「感到…」；動名詞當主詞。",
        ["分清 exciting（令人興奮的）和 excited（感到興奮）", "會用 be interested in / be bored with 等片語", "會用連綴動詞 + 情緒形容詞", "會用動名詞（V-ing）當主詞，動詞用單數"],
        [["movie", "名詞", "電影"], ["exciting", "形容詞", "令人興奮的"], ["excited", "形容詞", "感到興奮的"], ["boring", "形容詞", "無聊的（事物）"], ["bored", "形容詞", "感到無聊的"], ["interesting", "形容詞", "有趣的"], ["interested", "形容詞", "感興趣的"], ["surprising", "形容詞", "令人驚訝的"], ["tired", "形容詞", "疲累的"], ["ending", "名詞", "結局"]],
        `
<table><tr><th>-ing：事物「令人…」</th><th>-ed：人「感到…」</th></tr>
<tr><td>The movie is <b>exciting</b>.</td><td>I'm <b>excited</b> about the movie.</td></tr>
<tr><td>The class is <b>boring</b>.</td><td>The students are <b>bored</b>.</td></tr>
<tr><td>The news is <b>surprising</b>.</td><td>We were <b>surprised</b> at the news.</td></tr></table>
<ul>
  <li>常見片語：be <b>interested in</b>、be <b>excited about</b>、be <b>surprised at</b>、be <b>bored with</b>、be <b>tired of</b></li>
  <li><b>動名詞當主詞</b>：<b>Watching</b> movies <b>is</b> fun.（動名詞當主詞看成單數）</li>
</ul>
<div class="box warn">易錯：人也可以用 -ing，意思是「這個人令人…」：He is boring.＝他是個無聊的人（別人覺得他無聊），和 He is bored（他覺得無聊）不同。</div>`,
        talk([["Mia", "The new movie looks exciting. Are you interested in it?", "那部新電影看起來很刺激。你有興趣嗎？"], ["Leo", "Yes! I'm excited about the ending. My brother says it's surprising.", "有！我很期待結局。我哥說結局很出人意料。"], ["Mia", "Watching movies with friends is fun.", "和朋友一起看電影很好玩。"], ["Leo", "Let's buy tickets now.", "我們現在去買票吧。"]]),
        [["情緒形容詞", "事物 -ing（exciting）；人 -ed（excited）", ""], ["片語", "be interested in / excited about / surprised at", ""], ["動名詞主詞", "Watching movies is fun.", "動詞用單數"]]),

      U("9A-3", "Unit 3", "The Soldier Was Saved by a Dog", T,
        "被動語態 be 動詞 + 過去分詞（+ by …）；現在式、過去式、未來式、助動詞的被動。",
        ["會把主動句改成被動句", "知道被動語態是 be 動詞 + 過去分詞", "會依時態改 be 動詞：is／was／will be／can be", "知道動作者不重要或不知道時可以省略 by …"],
        [["soldier", "名詞", "士兵"], ["save", "動詞", "拯救"], ["war", "名詞", "戰爭"], ["hurt", "動詞", "使受傷（過去分詞 hurt）"], ["find", "動詞", "找到（過去分詞 found）"], ["build", "動詞", "建造（過去分詞 built）"], ["make", "動詞", "製作（過去分詞 made）"], ["speak", "動詞", "說（過去分詞 spoken）"], ["hero", "名詞", "英雄"], ["brave", "形容詞", "勇敢的"]],
        `
<ul>
  <li><b>主動 → 被動</b>：A dog saved the soldier. → The soldier <b>was saved by</b> a dog.</li>
  <li><b>現在式</b>：English <b>is spoken</b> in many countries. ／ <b>過去式</b>：This temple <b>was built</b> in 1850.</li>
  <li><b>未來式</b>：The new library <b>will be opened</b> next year. ／ <b>助動詞</b>：The work <b>can be done</b> today.</li>
  <li><b>否定、問句</b>：The window <b>wasn't broken</b>. ／ <b>Was</b> the soldier <b>hurt</b>?</li>
  <li>動作者不重要或不知道，可以省略 by…：My bike was stolen.</li>
</ul>
<div class="box warn">易錯：被動語態不能少 be 動詞：The soldier saved by a dog（錯）；be 動詞要跟著主詞和時態變：The houses were built…</div>`,
        read("During a war long ago, a young soldier was hurt and couldn't walk. He was found by a dog. The dog stayed with him and barked loudly. Soon, the soldier was saved by other soldiers. Later, the dog was called a hero, and a small statue of it was made.", "很久以前一場戰爭中，一名年輕士兵受了傷，不能走路。一隻狗發現了他。狗陪在他身邊大聲吠叫，不久其他士兵救了他。後來這隻狗被稱為英雄，還有人為牠做了一座小雕像。"),
        [["被動語態", "be + p.p. (+ by …)", ""], ["各時態", "is spoken / was built / will be opened / can be done", ""]]),

      U("9A-4", "Unit 4", "Do You Know Where the File Is?", P,
        "間接問句：把問句放進另一個句子裡，語序變成「疑問詞 + 主詞 + 動詞」；Yes／No 問句用 if 或 whether。",
        ["會把 Where is the file? 改成 Do you know where the file is?", "知道間接問句要用直述句語序", "知道 do／does／did 在間接問句中要拿掉，動詞跟著變化", "會用 if／whether 連接 Yes／No 問句"],
        [["file", "名詞", "檔案"], ["folder", "名詞", "資料夾"], ["computer", "名詞", "電腦"], ["save", "動詞", "儲存"], ["delete", "動詞", "刪除"], ["password", "名詞", "密碼"], ["wonder", "動詞", "想知道"], ["whether", "連接詞", "是否"], ["remember", "動詞", "記得"], ["tell", "動詞", "告訴"]],
        `
<ul>
  <li><b>be 動詞</b>：Where <b>is</b> the file? → Do you know where the file <b>is</b>?</li>
  <li><b>一般動詞</b>：What time <b>does</b> the class <b>start</b>? → Can you tell me what time the class <b>starts</b>?</li>
  <li><b>過去式</b>：Where <b>did</b> he <b>go</b>? → I don't know where he <b>went</b>.</li>
  <li><b>Yes／No 問句</b>：Is she at home? → I wonder <b>if／whether</b> she is at home.</li>
  <li>前面是直述句時句尾用句號：I don't know where he lives<b>.</b>；前面是問句時用問號：Do you know where he lives<b>?</b></li>
</ul>
<div class="box warn">易錯：間接問句不能保留問句語序：Do you know where is the file?（錯）→ where the file is；拿掉 does 後，動詞要加 s（where she lives）。</div>`,
        talk([["Amy", "Do you know where the science file is?", "你知道自然科的檔案在哪裡嗎？"], ["Ken", "I'm not sure. Can you tell me when you saved it?", "我不確定。你可以告訴我你什麼時候存的嗎？"], ["Amy", "Last night. I wonder if I deleted it by mistake.", "昨晚。我在想是不是不小心刪掉了。"], ["Ken", "Let's check the trash folder first.", "我們先看看資源回收筒。"]]),
        [["間接問句", "疑問詞 + 主詞 + 動詞", "Do you know where the file is?"], ["拿掉助動詞", "what time the class starts / where he went", ""], ["是否", "I wonder if / whether …", ""]]),

      U("9A-5", "Unit 5", "The Man Who Shook Hands with Me Is My Favorite Star", P,
        "關係代名詞 who／that 當主詞：用來修飾前面的人；關係子句的動詞要配合先行詞。",
        ["會用 who／that 把兩個句子合成一句", "知道先行詞是人用 who 或 that", "會找出長句子真正的主詞和動詞", "知道關係子句的動詞要配合先行詞的單複數"],
        [["shake hands", "片語", "握手（過去式 shook）"], ["star", "名詞", "明星"], ["fan", "名詞", "粉絲"], ["singer", "名詞", "歌手"], ["actor", "名詞", "演員"], ["famous", "形容詞", "有名的"], ["autograph", "名詞", "親筆簽名"], ["crowd", "名詞", "人群"], ["scream", "動詞", "尖叫"], ["who", "關係代名詞", "（指人）…的"]],
        `
<ul>
  <li><b>合句</b>：The man is my favorite star. + He shook hands with me. → The man <b>who shook hands with me</b> is my favorite star.</li>
  <li><b>先行詞是人</b>：用 who 或 that：I have a friend <b>who／that</b> sings well.</li>
  <li><b>動詞配合先行詞</b>：The girl who <b>lives</b> next door <b>is</b> my classmate. ／ The boys who <b>play</b> soccer <b>are</b> tall.</li>
  <li><b>找主要動詞</b>：長句子先把 who 子句框起來，剩下的部分才是主要句子</li>
</ul>
${FIG.fig(FIG.relative, "用關係代名詞把兩句合成一句")}
<div class="box warn">易錯：who 已經代替了主詞，後面不能再寫 he／she：the man who he shook…（錯）；主要動詞看先行詞，不是看最靠近的名詞。</div>`,
        read("Yesterday, Mia went to a concert. The singer who sang the first song is her favorite star. After the concert, he walked into the crowd. The fans who were near him screamed. Then something amazing happened: the man who shook hands with Mia was the star himself!", "昨天 Mia 去聽演唱會。唱第一首歌的歌手是她最喜歡的明星。演唱會結束後，他走進人群，靠近他的粉絲都尖叫起來。接著發生了一件神奇的事：和 Mia 握手的人就是那位明星本人！"),
        [["關係代名詞（人）", "who / that + 動詞", "The man who shook hands with me …"], ["動詞一致", "先行詞單數 → 單數動詞", ""]]),

      U("9A-6", "Unit 6", "The Sign Which You Used Is Not OK", P,
        "關係代名詞 which／that 修飾事物；關係代名詞當受詞時可以省略；人用 who(m)、物用 which。",
        ["知道先行詞是物用 which 或 that", "分清關係代名詞當主詞（後面接動詞）和當受詞（後面接主詞＋動詞）", "知道當受詞的關係代名詞可以省略", "會綜合判斷 who、which、that"],
        [["sign", "名詞", "標誌；手勢"], ["use", "動詞", "使用"], ["meaning", "名詞", "意思"], ["culture", "名詞", "文化"], ["rude", "形容詞", "沒禮貌的"], ["polite", "形容詞", "有禮貌的"], ["hand", "名詞", "手"], ["foreign", "形容詞", "外國的"], ["different", "形容詞", "不同的"], ["which", "關係代名詞", "（指物）…的"]],
        `
<ul>
  <li><b>先行詞是物</b>：which 或 that：The book <b>which／that</b> is on the desk is mine.（當主詞）</li>
  <li><b>當受詞</b>：The sign <b>which</b> you used is not OK.＝The sign you used is not OK.（受詞可省略）</li>
  <li>判斷方法：關係代名詞後面<b>直接接動詞</b> → 當主詞，不能省；後面<b>接主詞＋動詞</b> → 當受詞，可以省</li>
  <li>人當受詞：The girl <b>who(m)／that</b> I met is from Japan.</li>
</ul>
<table><tr><th>先行詞</th><th>當主詞</th><th>當受詞</th></tr><tr><td>人</td><td>who／that</td><td>who(m)／that（可省）</td></tr><tr><td>物、動物</td><td>which／that</td><td>which／that（可省）</td></tr></table>
<div class="box warn">易錯：當受詞的關係子句不能再放受詞：The sign which you used it（錯）；指物不能用 who。</div>`,
        talk([["Leo", "In some countries, the sign which you just used is rude.", "在一些國家，你剛剛比的手勢是沒禮貌的。"], ["Amy", "Really? The sign I used means OK in Taiwan.", "真的嗎？我比的手勢在臺灣是 OK 的意思。"], ["Leo", "Yes. Signs which are polite in one culture can be rude in another.", "對。在一個文化裡有禮貌的手勢，在另一個文化可能很失禮。"], ["Amy", "I should learn about the cultures of the countries I visit.", "我應該先了解要去的國家的文化。"]]),
        [["關係代名詞（物）", "which / that", ""], ["當受詞可省略", "The sign (which) you used …", "後面接主詞＋動詞"], ["判斷", "後接動詞 → 當主詞；後接主詞 → 當受詞", ""]])
    ]
  }, {
    id: "9B", name: "九年級下學期", short: "九下",
    chapters: [
      U("9B-1", "Unit 1", "I Feel Lost, and So Do My Friends", P,
        "附和句：肯定用 so + 助動詞 + 主詞 或 too；否定用 neither + 助動詞 + 主詞 或 either。",
        ["會用 so + 助動詞／be 動詞 + 主詞 表示「…也是」", "會用 neither + 助動詞／be 動詞 + 主詞 表示「…也不」", "會依前句選 do／does／did、am／is／are、can 等", "會用 too（肯定）和 either（否定）放句尾"],
        [["lost", "形容詞", "迷惘的；迷路的"], ["future", "名詞", "未來"], ["worry", "動詞", "擔心"], ["choice", "名詞", "選擇"], ["advice", "名詞", "建議"], ["either", "副詞", "（否定）也"], ["neither", "副詞", "也不"], ["too", "副詞", "也"], ["exam", "名詞", "考試"], ["confident", "形容詞", "有自信的"]],
        `
<ul>
  <li><b>肯定附和</b>：I feel lost, and <b>so do</b> my friends.＝…, and my friends do, <b>too</b>.</li>
  <li><b>否定附和</b>：I can't decide, and <b>neither can</b> Ken.＝…, and Ken can't, <b>either</b>.</li>
  <li><b>依前句選字</b>：一般動詞現在式 → do／does；過去式 → did；be 動詞 → am／is／are／was／were；助動詞 → can、will、have</li>
  <li>例：She is worried, and so <b>am</b> I. ／ He went home early, and so <b>did</b> we. ／ They haven't finished, and neither <b>have</b> I.</li>
  <li>簡答：A: I like music. B: <b>So do I.</b> ／ A: I don't like tests. B: <b>Neither do I.</b>（= Me neither.）</li>
</ul>
<div class="box warn">易錯：so／neither 後面要倒裝：so do I（不是 so I do）；neither 本身是否定，不能再加 not（neither don't I 錯）；附和看「附和的人」：so does she。</div>`,
        talk([["Ken", "I feel lost about the future. I don't know which school to choose.", "我對未來感到迷惘，不知道要選哪所學校。"], ["Mia", "So do I, and neither does Leo.", "我也是，Leo 也不知道。"], ["Ken", "Maybe we should ask our teacher for advice.", "也許我們應該請老師給建議。"], ["Mia", "Good idea. I'm worried about the exam, too, but I'll keep trying.", "好主意。我也擔心考試，但我會繼續努力。"]]),
        [["肯定附和", "so + 助動詞 + 主詞；… too", "So do I."], ["否定附和", "neither + 助動詞 + 主詞；… either", "Neither can he."]]),

      U("9B-2", "Unit 2", "I Can Focus Neither in the Morning Nor at Night", P,
        "對等連接詞組：both … and、either … or、neither … nor、not only … but also；動詞要配合哪個主詞。",
        ["會用 both A and B（兩者都），動詞用複數", "會用 either A or B（不是 A 就是 B）、neither A nor B（兩者都不）", "會用 not only A but also B（不但…而且…）", "知道 either／neither／not only 句型的動詞看靠近的 B"],
        [["focus", "動詞", "專心"], ["both", "連接詞", "兩者都"], ["either", "連接詞", "不是…就是…"], ["neither", "連接詞", "既不…也不…"], ["nor", "連接詞", "也不"], ["energy", "名詞", "精力"], ["sleepy", "形容詞", "想睡的"], ["habit", "名詞", "習慣"], ["schedule", "名詞", "時間表"], ["rest", "名詞／動詞", "休息"]],
        `
<ul>
  <li><b>both A and B</b>：兩者都，動詞用複數：<b>Both</b> Ken <b>and</b> Mia <b>are</b> sleepy.</li>
  <li><b>either A or B</b>：不是 A 就是 B：You can study <b>either</b> in the morning <b>or</b> at night.</li>
  <li><b>neither A nor B</b>：兩者都不：I can focus <b>neither</b> in the morning <b>nor</b> at night.</li>
  <li><b>not only A but also B</b>：不但 A 而且 B：She is <b>not only</b> smart <b>but also</b> kind.</li>
  <li><b>就近原則</b>：either／neither／not only 句型當主詞時，動詞看靠近的 B：Neither my brother nor <b>I am</b> good at math. ／ Either you or <b>Leo has</b> the key.</li>
  <li>A、B 要是同類的詞：both 名詞 and 名詞、neither 介系詞片語 nor 介系詞片語</li>
</ul>
<div class="box warn">易錯：neither … nor 本身是否定，不能再加 not；both A and B 不用就近原則，一律用複數動詞。</div>`,
        read("Leo has a problem. He can focus neither in the morning nor at night. In the morning he is sleepy, and at night he plays games on his phone. His teacher told him to change both his schedule and his habits. Now he not only goes to bed early but also exercises after school. Either running or swimming gives him more energy.", "Leo 有個困擾：他早上和晚上都沒辦法專心。早上他很想睡，晚上又在手機上玩遊戲。老師要他改變作息和習慣。現在他不但早睡，放學後也會運動。跑步或游泳都讓他更有精神。"),
        [["兩者都", "both A and B + 複數動詞", ""], ["二選一 / 都不", "either A or B / neither A nor B", "動詞看 B"], ["不但而且", "not only A but also B", "動詞看 B"]]),

      U("9B-3", "Unit 3", "Is Time Travel Possible?", P,
        "虛主詞 It is + 形容詞 + (for 人) + to V；動名詞與不定詞當主詞；表達可能與推測的 may、might、must。",
        ["會用 It is + 形容詞 + (for sb) + to V", "知道 To V 或 V-ing 當主詞時，常改用 It 開頭", "會用 may／might 表示「可能」，must 表示「一定是」", "會讀懂說明科學想法的短文"],
        [["time travel", "名詞", "時光旅行"], ["possible", "形容詞", "可能的"], ["impossible", "形容詞", "不可能的"], ["science", "名詞", "科學"], ["scientist", "名詞", "科學家"], ["past", "名詞", "過去"], ["machine", "名詞", "機器"], ["may", "助動詞", "可能"], ["must", "助動詞", "一定；必須"], ["imagine", "動詞", "想像"]],
        `
<ul>
  <li><b>虛主詞 It</b>：<b>It is</b> hard <b>for</b> us <b>to imagine</b> time travel.＝To imagine time travel is hard for us.</li>
  <li><b>動名詞當主詞</b>：<b>Traveling</b> to the past <b>is</b> impossible today.（看成單數）</li>
  <li><b>推測</b>：It <b>may</b>／<b>might</b> be possible in the future.（可能）／ He <b>must</b> be tired after the long trip.（一定是，很有把握）</li>
  <li>may、might、must 後面接原形動詞</li>
</ul>
<div class="box warn">易錯：It is … for 人 to V，不是 It is … for 人 V-ing；It is nice of you to help me. 是稱讚人的品格時用 of。</div>`,
        read("Is time travel possible? Many people like to imagine it. In movies, it is easy for people to travel to the past in a machine. But scientists say traveling to the past is very difficult, maybe impossible. Still, it is interesting to think about. Some day, we might understand time better.", "時光旅行可能嗎？很多人喜歡想像。在電影裡，人們坐上機器就能輕鬆回到過去。但科學家說回到過去非常困難，也許不可能。不過，思考這件事還是很有趣。也許有一天，我們會更了解時間。"),
        [["虛主詞", "It is + adj. + (for sb) + to V", ""], ["動名詞主詞", "Traveling … is …", "單數動詞"], ["推測", "may / might（可能）；must（一定是）", ""]]),

      U("9B-4", "Unit 4", "Give Thanks to the Ones Who Have Helped You", T,
        "綜合複習：關係代名詞＋現在完成式、時態與句型整合；閱讀長句與會考閱讀的技巧。",
        ["會讀懂 the ones who have helped you 這類長名詞片語", "能綜合判斷句子要用的時態", "會用找主要動詞、拆子句的方法讀長句", "會寫感謝卡常用的句子"],
        [["thanks", "名詞", "感謝"], ["grateful", "形容詞", "感激的"], ["graduate", "動詞", "畢業"], ["support", "動詞／名詞", "支持"], ["memory", "名詞", "回憶"], ["encourage", "動詞", "鼓勵"], ["kindness", "名詞", "好意"], ["card", "名詞", "卡片"], ["proud", "形容詞", "驕傲的"], ["ones", "代名詞", "（指人或物）那些"]],
        `
<ul>
  <li><b>關係代名詞 + 完成式</b>：Give thanks to <b>the ones who have helped</b> you.（ones = people）</li>
  <li><b>讀長句的方法</b>：① 先找主要動詞；② 把 who／which／that 子句、介系詞片語用括號框起來；③ 看剩下的主幹</li>
  <li>例：The teacher [who has encouraged me for three years] <b>is</b> Ms. Lin. → 主幹：The teacher is Ms. Lin.</li>
  <li><b>時態判斷</b>：看時間詞：every day（現在式）、yesterday（過去式）、tomorrow（未來式）、since／for（現在完成式）、at that time（過去進行式）</li>
  <li><b>感謝句型</b>：Thank you for + V-ing／名詞：Thank you for helping me. ／ I'm grateful for your support.</li>
</ul>
${FIG.fig(FIG.tenses, "時態總整理")}
<div class="box warn">易錯：Thank you for 後面接 V-ing（for helping），不是 to help；the ones who have 用 have，因為 ones 是複數。</div>`,
        read("Dear Ms. Lin, I'm going to graduate next month. For three years, you have encouraged me when I felt lost. Thank you for believing in me. You are one of the teachers who have changed my life. I'll never forget your kindness. Love, Mia", "親愛的林老師：我下個月就要畢業了。三年來，每當我感到迷惘時，您都鼓勵我。謝謝您相信我。您是改變我人生的老師之一。我永遠不會忘記您的好。愛您的 Mia"),
        [["長名詞片語", "the ones who have helped you", ""], ["讀長句", "先找主要動詞，框起子句", ""], ["感謝", "Thank you for + V-ing", ""]])
    ]
  });
})();

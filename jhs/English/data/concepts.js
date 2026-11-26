/*
 * 觀念對照：每題對應到一個觀念，答錯時顯示該觀念的常見錯誤，並連回課文那一節。
 * sec：0 單字、1 文法、2 對話短文。題目用 concept 欄位指定觀念。
 */
(function () {
  // K(單元, 代碼, 名稱, sec, 關鍵字, 常見錯誤)
  const C = window.CONCEPTS = {};
  const K = (ch, id, name, sec, kw, pitfall) => (C[ch] = C[ch] || []).push({ id, name, sec, kw, pitfall });

  K("7A-0", "7A0-abc", "字母與發音", 1, ["字母", "大寫", "母音"], "句首、人名、地名、星期、月份和 I 都要大寫。");
  K("7A-0", "7A0-hi", "打招呼與教室用語", 1, ["morning", "Nice to meet", "name"], "Good night 是道晚安，不是見面打招呼。");
  K("7A-1", "7A1-w", "形容人的單字", 0, ["handsome", "classmate", "tall"], "handsome 形容男生，女生多用 pretty、beautiful。");
  K("7A-1", "7A1-be", "be 動詞與所有格", 1, ["am", "is", "are", "his", "her", "Who"], "I am、he／she／it is、you／we／they are；Yes 回答不縮寫。");
  K("7A-2", "7A2-pl", "名詞複數與 this／these", 1, ["複數", "these", "those", "boxes"], "s、x、sh、ch 結尾加 es；child → children；these 配複數。");
  K("7A-2", "7A2-where", "位置介系詞", 1, ["Where", "under", "behind", "next to"], "Where are + 複數；回答用 They're …");
  K("7A-3", "7A3-imp", "祈使句與 Let's", 1, ["Don't", "Let's", "Be"], "祈使句用原形動詞開頭；形容詞前加 Be；Let's 後接原形。");
  K("7A-3", "7A3-obj", "受格代名詞", 1, ["me", "him", "them", "us"], "動詞、介系詞後面用受格：help me、look at them。");
  K("7A-4", "7A4-time", "時間的說法", 1, ["What time", "o'clock", "half", "quarter"], "o'clock 只用在整點；a quarter to eight 是 7:45。");
  K("7A-4", "7A4-do", "Do 問句與 don't", 1, ["Do you", "don't"], "do／don't 後面接原形動詞。");
  K("7A-5", "7A5-date", "日期、序數與介系詞", 1, ["date", "birthday", "fifth", "twelfth", "on", "in"], "in + 月份；on + 日期、星期；at + 幾點；five → fifth。");
  K("7A-6", "7A6-there", "There is／are、some／any", 1, ["There is", "There are", "some", "any", "How many"], "There is + 單數；There are + 複數；否定、問句用 any。");
  K("7A-6", "7A6-ing", "現在進行式", 1, ["正在", "ing", "swimming"], "進行式不能少 be 動詞；swim → swimming。");
  K("7B-1", "7B1-3s", "第三人稱單數現在式", 1, ["Does", "doesn't", "plays", "watches"], "he／she 現在式加 s；用了 does 後面回到原形。");
  K("7B-2", "7B2-freq", "頻率副詞與 How often", 1, ["often", "usually", "never", "How often", "twice"], "頻率副詞放一般動詞前、be 動詞後；once、twice、three times。");
  K("7B-3", "7B3-which", "Which、one／ones、所有格代名詞", 1, ["Which", "Whose", "mine", "ones", "hers"], "所有格代名詞後面不接名詞；ones 代替複數名詞。");
  K("7B-4", "7B4-count", "可數與不可數", 1, ["How much", "How many", "a few", "a little", "cup of"], "可數用 How many、a few；不可數用 How much、a little。");
  K("7B-5", "7B5-was", "was／were", 1, ["was", "were", "There was", "yesterday", "ago"], "I／he／she／it was；you／we／they were；不可數用 There was。");
  K("7B-6", "7B6-past", "一般動詞過去式", 1, ["Did", "didn't", "went", "rode", "bought", "過去式"], "did／didn't 後面用原形；go → went、buy → bought。");
  K("8A-1", "8A1-was", "問過去的情況與天氣", 1, ["How was", "weather", "sunny", "windy"], "How was …? = What was … like?；was 和一般動詞過去式不能同時用。");
  K("8A-2", "8A2-conj", "連接詞與 can", 1, ["because", "so", "after", "before", "when", "can"], "because 和 so 不能同句；時間子句用現在式表示未來。");
  K("8A-3", "8A3-pc", "過去進行式", 1, ["was doing", "were", "while", "when"], "was／were + V-ing；長動作被短動作打斷用 when + 過去式。");
  K("8A-4", "8A4-to", "不定詞 to V 與職業", 1, ["want to", "hope", "plan", "decide", "be"], "want／hope／plan／decide + to + 原形。");
  K("8A-5", "8A5-way", "交通、問路與 It takes", 1, ["by", "on foot", "takes", "How long", "turn"], "by bus 不加 a；走路是 on foot；It takes + 時間 + to V。");
  K("8A-6", "8A6-will", "未來式與購物", 1, ["will", "going to", "pair", "How much"], "will 後接原形；be going to 說計畫；two pairs of。");
  K("8B-1", "8B1-link", "連綴動詞 + 形容詞", 1, ["looks", "tastes", "smells", "sounds", "feels", "like"], "連綴動詞後接形容詞（tastes good）；接名詞要加 like。");
  K("8B-2", "8B2-comp", "比較級與最高級", 1, ["than", "the most", "-est", "better", "as"], "兩者用比較級＋than；三者以上 the＋最高級；as + 原級 + as。");
  K("8B-3", "8B3-adv", "副詞", 1, ["ly", "hard", "hardly", "well", "quickly"], "副詞修飾動詞；good → well；hardly 是「幾乎不」。");
  K("8B-4", "8B4-sense", "感官動詞與使役動詞", 1, ["hear", "see", "watch", "make", "let", "have"], "感官／使役動詞 + 受詞 + 原形動詞，不加 to。");
  K("8B-5", "8B5-all", "all、both、each、every", 1, ["All of", "both", "each", "every", "none", "neither"], "each／every + 單數名詞 + 單數動詞；All of the + 複數 + 複數動詞。");
  K("8B-6", "8B6-tag", "附加問句", 1, ["附加問句", "can't you", "didn't", "isn't", "doesn't"], "前肯定後否定；一般動詞用 do／does／did；主詞換代名詞。");
  K("9A-1", "9A1-pp", "現在完成式", 1, ["have", "has", "already", "yet", "ever", "since", "for"], "already 用在肯定、yet 用在否定和問句；有 yesterday、ago 要用過去式。");
  K("9A-2", "9A2-ed", "-ing 與 -ed 形容詞", 1, ["exciting", "excited", "bored", "boring", "interested"], "事物 -ing（令人…），人 -ed（感到…）。");
  K("9A-3", "9A3-pass", "被動語態", 1, ["was saved", "被動", "by", "is spoken", "built"], "被動是 be + 過去分詞，be 動詞跟著主詞和時態變。");
  K("9A-4", "9A4-ind", "間接問句", 1, ["know where", "if", "whether", "tell me", "間接問句"], "間接問句用直述句語序：where the file is；拿掉 does 後動詞加 s。");
  K("9A-5", "9A5-who", "關係代名詞 who（主格）", 1, ["who", "關係代名詞", "that"], "who 代替主詞，後面不能再放 he／she；主要動詞看先行詞。");
  K("9A-6", "9A6-which", "關係代名詞 which 與省略", 1, ["which", "省略", "that"], "指物用 which／that；當受詞可以省略，後面不能再放受詞。");
  K("9B-1", "9B1-so", "附和句 so／neither", 1, ["So do I", "neither", "either", "too"], "so／neither 後面倒裝；neither 不能再加 not。");
  K("9B-2", "9B2-pair", "both、either、neither、not only", 1, ["both", "either", "neither", "nor", "not only", "but also"], "both … and 用複數動詞；either／neither／not only 句型的動詞看 B。");
  K("9B-3", "9B3-it", "虛主詞 It 與推測", 1, ["It is", "for", "to", "may", "might", "must"], "It is + adj. + for 人 + to V；must 表示很有把握的推測。");
  K("9B-4", "9B4-review", "長句閱讀與時態綜合", 1, ["Thank you for", "ones who", "時態", "長句"], "Thank you for + V-ing；讀長句先找主要動詞。");
  K("9B-4", "9B4-read", "閱讀理解", 2, ["短文", "閱讀", "main idea", "主旨"], "先看題目再回文章找關鍵字；主旨通常在第一句或最後一句。");
  // 每課的單字觀念（sec 0）
  ["7A-0","7A-2","7A-3","7A-4","7A-5","7A-6","7B-1","7B-2","7B-3","7B-4","7B-5","7B-6","8A-1","8A-2","8A-3","8A-4","8A-5","8A-6","8B-1","8B-2","8B-3","8B-4","8B-5","8B-6","9A-1","9A-2","9A-3","9A-4","9A-5","9A-6","9B-1","9B-2","9B-3"]
    .forEach(ch => K(ch, ch.replace("-", "") + "-w", "本課單字", 0, ["單字", "拼字", "意思"], "單字要會拼、會念，也要注意詞性和不規則變化。"));
  // 每課的閱讀觀念（sec 2）
  Object.keys(C).forEach(ch => { if (!C[ch].some(k => k.sec === 2)) K(ch, ch.replace("-", "") + "-read", "對話和短文閱讀", 2, ["對話", "短文", "閱讀"], "先找出誰、在哪裡、做什麼、為什麼；注意時間詞決定時態。"); });
})();

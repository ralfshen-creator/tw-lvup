/*
 * 國中英語擴充練習題（七年級）：每單元再加 15 題，讓每單元有 20 題。自編原創題。
 * EX(單元, 預設觀念, 題目陣列)；題目寫法：
 *   ["s", 題目, [正確選項, 干擾1, 干擾2, 干擾3], 解析, 觀念?]  單選：正確選項寫第一個，程式依題號輪流放到 A～D
 *   ["f", 題目, "答案|別名", 解析, 觀念?]                       填充（英文拼字判分；答案不用撇號）
 *   ["t", 題目, "O"或"X", 解析, 觀念?]                          是非
 *   ["m", 題目, [選項…], "AC", 解析, 觀念?]                     多選（照原順序，不輪換）
 *   ["s!", 題目, [選項…], "B", 解析, 觀念?]                     單選但選項順序固定（後來改寫的題目用，不影響其他題的答案位置）
 */
var EX = function (chapter, concept, items) {
  items.forEach(function (it, i) {
    var id = "x" + chapter.replace("-", "") + "-" + (i + 1), q = { id: id, chapter: chapter, kind: "concept", difficulty: 2 };
    if (it[0] === "s!") Object.assign(q, { type: "single", q: it[1], options: it[2], answer: it[3], explain: it[4], concept: it[5] || concept });
    else if (it[0] === "s") {
      var opts = it[2].slice(), pos = (EX.n++) % opts.length, right = opts.shift();
      opts.splice(pos, 0, right);
      Object.assign(q, { type: "single", q: it[1], options: opts, answer: "ABCD"[pos], explain: it[3], concept: it[4] || concept });
    } else if (it[0] === "f") Object.assign(q, { type: "fill", q: it[1], answer: it[2], explain: it[3], concept: it[4] || concept });
    else if (it[0] === "t") Object.assign(q, { type: "tf", q: it[1], answer: it[2], explain: it[3], concept: it[4] || concept });
    else Object.assign(q, { type: "multi", q: it[1], options: it[2], answer: it[3], explain: it[4], concept: it[5] || concept });
    if (/閱讀|對話/.test(q.q)) q.kind = "life";
    window.BUILTIN_QUESTIONS.push(q);
  });
};
// 單選題依出現順序輪流把正確答案放在 A、B、C、D
EX.n = 1;

// ===================== 七上 Starter =====================
EX("7A-0", "7A0-hi", [
  ["s", "早上七點遇到鄰居，應該說什麼？", ["Good morning.", "Good evening.", "Good night.", "Good afternoon."], "上午見面說 Good morning."],
  ["s", "A: What's your name? B: ___", ["I'm Ken.", "I'm fine.", "I'm twelve.", "Nice to meet you, too."], "問名字，回答 I'm + 名字。"],
  ["s", "老師說「Stand up.」，你應該怎麼做？", ["站起來", "坐下", "打開書", "安靜聽"], "stand up 站起來；sit down 坐下。"],
  ["s", "下列哪一個字的 a 念短母音 [æ]？", ["cat", "cake", "name", "day"], "cat 的 a 念 [æ]；cake、name、day 的 a 念 [e]。", "7A0-abc"],
  ["s", "下列哪一個字的 i 念短母音 [ɪ]？", ["sit", "kite", "five", "nice"], "sit 的 i 念 [ɪ]；kite、five、nice 是 i_e，念 [aɪ]。", "7A0-abc"],
  ["s", "下列哪一個字的 u 念短母音 [ʌ]？", ["cup", "cute", "June", "use"], "cup 的 u 念 [ʌ]。", "7A0-abc"],
  ["s", "下列哪一個需要大寫開頭？", ["Monday", "apple", "book", "pen"], "星期、月份、人名、地名要大寫。", "7A0-abc"],
  ["s", "晚上睡覺前向家人說什麼？", ["Good night.", "Good morning.", "Good afternoon.", "Hello."], "睡前、晚上道別說 Good night."],
  ["s!", "哪一個是小寫 b 對應的大寫字母？", ["D", "B", "P", "R"], "B", "小寫 b 的大寫是 B。D、P、R 和 b 的樣子有點像，要分清楚：d → D、p → P。", "7A0-abc"],
  ["f", "「關上門」：____ the door.（填一個字）", "close|shut", "本課的目標字是 close（關上）；shut 意思相同，也可以。open 是打開。", "7A0-w"],
  ["f", "「坐下」：Sit ____.（填一個字）", "down", "Sit down. 坐下。", "7A0-w"],
  ["t", "「Nice to meet you.」通常是第一次見面時說的。", "O", "初次見面的問候。"],
  ["t", "下午三點遇到老師說「Good evening.」是正確的。", "X", "下午要說 Good afternoon."],
  ["t", "英文句子的第一個字母要大寫。", "O", "句首字母大寫。", "7A0-abc"],
  ["m", "下列哪些是打招呼用語？（多選）", ["Hello.", "Hi.", "Good morning.", "Sit down."], "ABC", "Sit down 是教室指令。"]
]);

// ===================== 七上 Unit 1 =====================
EX("7A-1", "7A1-be", [
  ["s", "I ___ a student.", ["am", "is", "are", "be"], "主詞 I 配 am。"],
  ["s", "She ___ my sister.", ["is", "am", "are", "be"], "she 配 is。"],
  ["s", "They ___ my classmates.", ["are", "is", "am", "be"], "they 配 are。"],
  ["s", "Ken and Leo ___ good friends.", ["are", "is", "am", "be"], "兩個人當主詞，用 are。"],
  ["s", "This is Mia. ___ is my friend.", ["She", "He", "It", "They"], "Mia 是女生，用 She。"],
  ["s", "A: Is he your brother? B: No, ___", ["he isn't.", "he is.", "she isn't.", "he not."], "否定回答 No, he isn't."],
  ["s", "A: Are you a teacher? B: ___", ["No, I'm not.", "No, I amn't.", "No, you aren't.", "Yes, you are."], "問 you，答 I；am not 沒有縮寫成 amn't。"],
  ["s", "That is Amy and that is ___ dog.", ["her", "she", "hers", "he"], "her dog 她的狗；所有格後接名詞。"],
  ["s", "We are brothers. ___ mom is a nurse.", ["Our", "We", "Us", "Ours"], "我們的＝our。"],
  ["s", "A: Who's that tall man? B: ___", ["He's my teacher.", "It's a pen.", "She's my mom.", "Yes, he is."], "Who 問人，男生用 He's。"],
  ["f", "「我們」的所有格（我們的）是 ____。", "our", "we → our。"],
  ["f", "Leo ____ (be) my classmate.（寫出正確的 be 動詞）", "is", "Leo 是單數第三人稱，用 is。"],
  ["f", "「他們的」英文是 ____。", "their", "they 的所有格是 their。"],
  ["t", "「My brother are tall.」這個句子是正確的。", "X", "my brother 是單數，要用 is。"],
  ["t", "handsome 常用來形容男生「英俊的」。", "O", "handsome 英俊的。", "7A1-w"]
]);

// ===================== 七上 Unit 2 =====================
EX("7A-2", "7A2-pl", [
  ["s", "下列哪一個複數形正確？", ["boxes", "boxs", "boxies", "boxen"], "x 結尾加 es。"],
  ["s", "下列哪一個複數形正確？", ["babies", "babys", "babyes", "babis"], "子音＋y：去 y 加 ies。"],
  ["s", "下列哪一個複數形正確？", ["boys", "boies", "boyes", "boy"], "母音＋y 直接加 s。"],
  ["s", "下列哪一個複數形正確？", ["feet", "foots", "footes", "feets"], "foot 的複數是不規則的 feet。"],
  ["s", "___ is my pencil case.", ["This", "These", "Those", "They"], "is 配單數 This。"],
  ["s", "Look at ___ birds over there!", ["those", "that", "this", "it"], "over there 遠處、birds 複數，用 those。"],
  ["s", "A: What are these? B: ___", ["They're erasers.", "It's an eraser.", "These are eraser.", "They're eraser."], "these 回答用 They're + 複數。"],
  ["s", "A: Where is my bag? B: ___", ["It's behind the door.", "They're behind the door.", "Yes, it is.", "It's a bag."], "my bag 單數，用 It's。", "7A2-where"],
  ["s", "The cat is ___ the box. 牠在箱子裡面。", ["in", "on", "under", "behind"], "in 在裡面。", "7A2-where"],
  ["s", "下列哪一個複數形是錯的？", ["womans", "women", "children", "teeth"], "woman 的複數是 women。"],
  ["f", "watch → 複數：____", "watches", "ch 結尾加 es。"],
  ["f", "city → 複數：____", "cities", "子音＋y 去 y 加 ies。"],
  ["f", "「在…旁邊」：____ to（填一個字）", "next", "next to 在…旁邊。", "7A2-where"],
  ["t", "「These is my books.」這個句子是正確的。", "X", "these 配 are：These are my books."],
  ["t", "man 的複數是 men。", "O", "不規則變化。"]
]);

// ===================== 七上 Unit 3 =====================
EX("7A-3", "7A3-imp", [
  ["s", "___ the window, please. It's hot.", ["Open", "Opens", "Opening", "To open"], "祈使句用原形動詞開頭。"],
  ["s", "___ late for school.", ["Don't be", "Don't", "Not be", "No be"], "否定祈使句 Don't + 原形；形容詞前要 be。"],
  ["s", "___ go to the park after school.", ["Let's", "Let", "Lets'", "Let us to"], "Let's + 原形動詞。"],
  ["s", "A: Let's play basketball. B: ___", ["Good idea!", "Yes, I am.", "No, it isn't.", "I'm Ken."], "回應邀請：Good idea! / OK!"],
  ["s", "Please help ___. I can't open the box.", ["me", "I", "my", "mine"], "help 後面接受格 me。", "7A3-obj"],
  ["s", "Mia is my friend. I like ___ very much.", ["her", "she", "hers", "he"], "like 後接受格 her。", "7A3-obj"],
  ["s", "Ken and Leo are here. Let's wait for ___.", ["them", "they", "their", "theirs"], "for 後接受格 them。", "7A3-obj"],
  ["s", "下列哪一句是正確的祈使句？", ["Be careful!", "Is careful!", "Are careful!", "Being careful!"], "形容詞要用 Be 開頭：Be careful!"],
  ["s", "___ touch the hot pot!", ["Don't", "Not", "No", "Doesn't"], "否定祈使句用 Don't。"],
  ["s", "「我們」的受格是哪一個？", ["us", "we", "our", "ours"], "we → us。", "7A3-obj"],
  ["f", "Let's ____ (go) home now.（寫出正確形式）", "go", "Let's 後接原形。"],
  ["f", "he 的受格是 ____。", "him", "he → him。", "7A3-obj"],
  ["f", "「安靜」：Be ____, please.（填一個字）", "quiet", "Be quiet. 安靜。", "7A3-w"],
  ["t", "「Let's to play a game.」這個句子是正確的。", "X", "Let's 後直接接原形：Let's play a game."],
  ["t", "祈使句通常省略主詞 you。", "O", "例如 Open the door. 對象就是 you。"]
]);

// ===================== 七上 Unit 4 =====================
EX("7A-4", "7A4-time", [
  ["s", "6:15 的英文說法是哪一個？", ["six fifteen", "six fifty", "fifteen six", "six o'clock fifteen"], "6:15＝six fifteen＝a quarter past six。"],
  ["s", "8:30 也可以說成哪一個？", ["half past eight", "half to eight", "eight half", "half past nine"], "8:30＝half past eight。"],
  ["s", "9:45 也可以說成哪一個？", ["a quarter to ten", "a quarter past nine", "a quarter to nine", "half past nine"], "差 15 分 10 點＝a quarter to ten。"],
  ["s", "A: What time is it? B: ___", ["It's ten o'clock.", "It's Monday.", "It's May 5th.", "It's sunny."], "問時間回答幾點。"],
  ["s", "We have lunch ___ twelve.", ["at", "in", "on", "of"], "幾點用 at。"],
  ["s", "___ you go to school by bus?", ["Do", "Are", "Is", "Does"], "主詞 you、一般動詞 go，用 Do 問。", "7A4-do"],
  ["s", "A: Do they like music? B: Yes, ___", ["they do.", "they are.", "they like.", "we do."], "Do 問，do 答。", "7A4-do"],
  ["s", "I ___ eat breakfast at home. I eat at school.", ["don't", "doesn't", "not", "am not"], "主詞 I，否定用 don't。", "7A4-do"],
  ["s", "下列哪一個時間說法是錯的？", ["seven thirty o'clock", "seven o'clock", "seven thirty", "half past seven"], "o'clock 只用在整點。"],
  ["s", "The movie starts at 7:00. It's 6:50 now. 電影還有多久開始？", ["10 分鐘", "50 分鐘", "1 小時", "已經開始了"], "7:00 − 6:50 ＝ 10 分鐘。"],
  ["f", "「點半」：half ____ seven＝7:30（填一個字）", "past", "half past seven＝7:30。"],
  ["f", "____ you like music? — Yes, I do.（填一個字）", "Do|do", "主詞 you、一般動詞 like，用 Do 問。", "7A4-do"],
  ["f", "4:15＝a ____ past four.（填一個字）", "quarter", "a quarter＝15 分鐘。"],
  ["t", "「Do you get up early?」的否定回答是「No, I don't.」", "O", "Do 問，don't 否定答。", "7A4-do"],
  ["t", "「half past six」是 5:30。", "X", "half past six 是 6:30。"]
]);

// ===================== 七上 Unit 5 =====================
EX("7A-5", "7A5-date", [
  ["s", "「第三」的英文是哪一個？", ["third", "threeth", "thirdth", "three"], "1st first、2nd second、3rd third。"],
  ["s", "「第九」的英文是哪一個？", ["ninth", "nineth", "ninthe", "nineteenth"], "nine 去 e 加 th：ninth。"],
  ["s", "「第二十一」縮寫是哪一個？", ["21st", "21th", "21nd", "21rd"], "個位是 1 用 st：21st。"],
  ["s", "A: What's the date today? B: ___", ["It's July 4th.", "It's Friday.", "It's eight o'clock.", "It's hot."], "What's the date 問日期。"],
  ["s", "A: When is your birthday? B: ___", ["It's on May 2nd.", "It's at May 2nd.", "It's in May 2nd.", "I'm May."], "特定日期前用 on。"],
  ["s", "We have a school trip ___ October.", ["in", "on", "at", "of"], "月份前用 in。"],
  ["s", "I have piano lessons ___ Saturday.", ["on", "in", "at", "to"], "星期前用 on。"],
  ["s", "一年中的第一個月是哪一個？", ["January", "June", "July", "December"], "January 一月。", "7A5-w"],
  ["s", "下列哪一個月份拼字正確？", ["February", "Febuary", "Feburary", "Februry"], "February，注意中間的 r。", "7A5-w"],
  ["s", "Sunday 的下一天是哪一天？", ["Monday", "Saturday", "Tuesday", "Friday"], "Sunday 星期日 → Monday 星期一。", "7A5-w"],
  ["f", "「第五」：____", "fifth", "five → fifth。"],
  ["f", "「第十二」：____", "twelfth", "twelve → twelfth。"],
  ["f", "Christmas is ____ December 25th.（填介系詞）", "on", "特定日期用 on。"],
  ["t", "What day is it today? 是在問「今天星期幾」。", "O", "What day 問星期；What's the date 問日期。"],
  ["t", "「in 2026」的介系詞用法是正確的。", "O", "年份用 in。"]
]);

// ===================== 七上 Unit 6 =====================
EX("7A-6", "7A6-there", [
  ["s", "There ___ a cat under the table.", ["is", "are", "be", "am"], "a cat 單數用 is。"],
  ["s", "There ___ three dogs in the yard.", ["are", "is", "be", "has"], "three dogs 複數用 are。"],
  ["s", "There isn't ___ milk in the fridge.", ["any", "some", "a", "many"], "否定句用 any。"],
  ["s", "There are ___ apples on the table.", ["some", "any", "a", "much"], "肯定句用 some。"],
  ["s", "A: How many monkeys ___ there? B: Five.", ["are", "is", "do", "does"], "How many + 複數 + are there?"],
  ["s", "A: Is there a zoo in your city? B: ___", ["Yes, there is.", "Yes, it is.", "Yes, there are.", "Yes, I do."], "Is there 問，回答 there is / there isn't。"],
  ["s", "Look! The baby ___.", ["is sleeping", "sleeps", "sleeping", "are sleeping"], "Look! 表示正在發生，用 is + V-ing。", "7A6-ing"],
  ["s", "They ___ in the river now.", ["are swimming", "is swimming", "swimming", "are swiming"], "now 用現在進行式；swim → swimming。", "7A6-ing"],
  ["s", "下列 V-ing 拼字何者正確？", ["making", "makeing", "makking", "makeng"], "字尾 e 去 e 加 ing。", "7A6-ing"],
  ["s", "下列 V-ing 拼字何者正確？", ["running", "runing", "runneing", "runeing"], "run 重複 n：running。", "7A6-ing"],
  ["f", "There ____ (be) some water in the bottle.（寫出正確形式）", "is", "water 不可數，用 is。"],
  ["f", "write 的 V-ing 是 ____。", "writing", "字尾 e 去 e 加 ing。", "7A6-ing"],
  ["f", "sit 的 V-ing 是 ____。", "sitting", "短母音＋子音結尾，重複 t。", "7A6-ing"],
  ["t", "「The monkeys eating bananas now.」這個句子是正確的。", "X", "少了 be 動詞：The monkeys are eating bananas."],
  ["t", "「Are there any pandas?」的否定回答是「No, there aren't.」", "O", "Are there 問，there aren't 否定答。"]
]);

// ===================== 七下 Unit 1 =====================
EX("7B-1", "7B1-3s", [
  ["s", "My father ___ coffee every morning.", ["drinks", "drink", "drinking", "is drink"], "第三人稱單數加 s。"],
  ["s", "She ___ to school by bike.", ["goes", "go", "gos", "going"], "go → goes。"],
  ["s", "Leo ___ his homework after dinner.", ["does", "do", "dos", "doing"], "do → does。"],
  ["s", "My sister ___ a cute cat.", ["has", "have", "haves", "having"], "have → has。"],
  ["s", "___ your brother play baseball?", ["Does", "Do", "Is", "Are"], "your brother 單數，用 Does。"],
  ["s", "A: Does Amy like tennis? B: No, ___", ["she doesn't.", "she don't.", "she isn't.", "Amy don't."], "Does 問，doesn't 答。"],
  ["s", "Ken doesn't ___ fish.", ["eat", "eats", "eating", "ate"], "doesn't 後接原形。"],
  ["s", "My parents ___ tennis on weekends.", ["play", "plays", "playing", "is play"], "my parents 複數，動詞不加 s。"],
  ["s", "The baby ___ a lot every day.", ["cries", "crys", "cry", "cryes"], "子音＋y：去 y 加 ies。"],
  ["s", "I like ___ basketball.", ["playing", "play", "plays", "played"], "like + V-ing（或 to V）。"],
  ["f", "watch → 第三人稱單數：____", "watches", "ch 結尾加 es。"],
  ["f", "study → 第三人稱單數：____", "studies", "子音＋y 去 y 加 ies。"],
  ["f", "Mia does not ____ (like) badminton.（寫出正確形式）", "like", "does not 後接原形 like。"],
  ["t", "「He play basketball every day.」這個句子是正確的。", "X", "He plays basketball every day."],
  ["t", "「Does she likes sports?」這個句子是正確的。", "X", "Does 後接原形：Does she like sports?"]
]);

// ===================== 七下 Unit 2 =====================
EX("7B-2", "7B2-freq", [
  ["s", "下列頻率副詞，頻率最高的是哪一個？", ["always", "usually", "often", "sometimes"], "always 100%。"],
  ["s", "I ___ eat vegetables. I eat them every day.", ["always", "never", "seldom", "sometimes"], "每天都吃＝always。"],
  ["s", "Ken ___ late. He is late only once a year.", ["is seldom", "seldom is", "is always", "always is"], "很少＝seldom，放在 be 動詞後。"],
  ["s", "She ___ to the library on Sundays.", ["often goes", "goes often", "often go", "go often"], "頻率副詞放一般動詞前；she 加 es。"],
  ["s", "A: How often do you play tennis? B: ___", ["Three times a week.", "For two hours.", "At the park.", "With my dad."], "How often 問頻率。"],
  ["s", "「一個月一次」英文是哪一個？", ["once a month", "one a month", "one time month", "once month"], "一次＝once。"],
  ["s", "I ___ drink coffee. I don't like it.", ["never", "always", "usually", "often"], "不喜歡，所以從不喝。"],
  ["s", "A: ___ do you visit your grandparents? B: Every Sunday.", ["How often", "How many", "How much", "What time"], "Every Sunday 是頻率。"],
  ["s", "下列哪一句的副詞位置正確？", ["We usually have rice for dinner.", "We have usually rice for dinner.", "Usually we rice have for dinner.", "We have rice for usually dinner."], "頻率副詞放一般動詞前。"],
  ["s", "「三次」英文是哪一個？", ["three times", "three once", "thrice times", "third time"], "三次以上用 times。"],
  ["f", "我從不遲到：I am ____ late.（填頻率副詞）", "never", "never 從不。"],
  ["f", "「圖書館」英文是 ____。", "library", "library 圖書館。", "7B2-w"],
  ["f", "一週兩次：____ a week", "twice", "兩次＝twice。"],
  ["t", "「She always is happy.」這個句子是正確的。", "X", "be 動詞後：She is always happy."],
  ["t", "sometimes 的頻率比 often 低。", "O", "always ＞ usually ＞ often ＞ sometimes ＞ seldom ＞ never。"]
]);

// ===================== 七下 Unit 3 =====================
EX("7B-3", "7B3-which", [
  ["s", "A: ___ do you like, the red one or the blue one? B: The blue one.", ["Which", "Who", "Whose", "What time"], "在選項中選擇用 Which。"],
  ["s", "A: ___ cap is this? B: It's Ken's.", ["Whose", "Who", "Which", "Where"], "問誰的用 Whose。"],
  ["s", "This bike is ___. My dad bought it for me.", ["mine", "my", "me", "I"], "mine＝my bike。"],
  ["s", "Is this pen ___? — Yes, it's mine.", ["yours", "your", "you", "you're"], "yours＝your pen。"],
  ["s", "These are not my shoes. ___ are white.", ["Mine", "My", "Me", "I"], "Mine＝my shoes。"],
  ["s", "I don't like this shirt. Can I see another ___?", ["one", "ones", "it", "they"], "代替單數 shirt 用 one。"],
  ["s", "The green apples are sour. I want the red ___.", ["ones", "one", "it", "them"], "代替複數 apples 用 ones。"],
  ["s", "That is Leo and Mia's house. It's ___.", ["theirs", "their", "them", "they"], "their house＝theirs。"],
  ["s", "A: Whose books are these? B: They're ___.", ["hers", "her", "she", "she's"], "her books＝hers。"],
  ["s", "下列哪一句正確？", ["This is my bag. That one is yours.", "This is mine bag.", "That is yours bag.", "This bag is my."], "所有格代名詞後面不接名詞。"],
  ["f", "our room → It's ____.（填所有格代名詞）", "ours", "our + 名詞＝ours。"],
  ["f", "「畫作」英文是 ____。", "painting", "painting 畫作。", "7B3-w"],
  ["f", "____ painting do you like?（哪一幅；填一個字）", "Which|which", "Which + 名詞。"],
  ["t", "「Whose」是用來問「哪一個」。", "X", "Whose 問「誰的」；Which 問「哪一個」。"],
  ["t", "his 可以當所有格，也可以當所有格代名詞。", "O", "This is his pen. / This pen is his."]
]);

// ===================== 七下 Unit 4 =====================
EX("7B-4", "7B4-count", [
  ["s", "How ___ eggs do we need?", ["many", "much", "often", "long"], "eggs 可數，用 many。"],
  ["s", "How ___ water do you drink every day?", ["much", "many", "often", "old"], "water 不可數，用 much。"],
  ["s", "下列哪一個是可數名詞？", ["banana", "rice", "bread", "milk"], "banana 可數。"],
  ["s", "下列哪一個是不可數名詞？", ["juice", "orange", "cookie", "bowl"], "juice 不可數。"],
  ["s", "I'd like ___ of tea, please.", ["a cup", "a cups", "cup", "a piece"], "a cup of tea 一杯茶。"],
  ["s", "Can I have two ___ of cake?", ["pieces", "piece", "piece's", "pieces's"], "兩塊蛋糕：two pieces of cake。"],
  ["s", "There are only ___ cookies in the jar.", ["a few", "a little", "much", "a lot"], "cookies 可數，用 a few。"],
  ["s", "Please add ___ salt to the soup.", ["a little", "a few", "many", "few"], "salt 不可數，用 a little。"],
  ["s", "We need ___ butter for the cake.", ["some", "a", "many", "an"], "肯定句不可數名詞用 some。"],
  ["s", "A: How much is this bottle of water? B: ___", ["It's twenty dollars.", "There are two.", "I need three.", "It's at seven."], "How much 也可以問價錢。"],
  ["f", "「兩瓶水」：two ____ of water", "bottles", "複數加在單位詞上。"],
  ["f", "「糖」英文是 ____。", "sugar", "sugar 糖，不可數。", "7B4-w"],
  ["f", "How ____ flour do you need?（填一個字）", "much", "flour 不可數。"],
  ["t", "「two cups of milks」是正確的寫法。", "X", "milk 不可數：two cups of milk。"],
  ["t", "a lot of 可以接可數名詞，也可以接不可數名詞。", "O", "a lot of eggs / a lot of water。"]
]);

// ===================== 七下 Unit 5 =====================
EX("7B-5", "7B5-was", [
  ["s", "I ___ tired last night.", ["was", "were", "am", "is"], "last night 過去式，I 配 was。"],
  ["s", "They ___ at the zoo yesterday.", ["were", "was", "are", "is"], "they 配 were。"],
  ["s", "The beach ___ very clean ten years ago.", ["was", "were", "is", "are"], "ten years ago 過去式。"],
  ["s", "There ___ many people at the party last Sunday.", ["were", "was", "are", "is"], "many people 複數＋過去。"],
  ["s", "There ___ some juice in the cup this morning.", ["was", "were", "is", "are"], "juice 不可數＋過去。"],
  ["s", "A: Were you sick yesterday? B: Yes, ___", ["I was.", "I were.", "I am.", "I did."], "I 配 was。"],
  ["s", "A: Was the movie good? B: No, ___", ["it wasn't.", "it weren't.", "it isn't.", "it didn't."], "Was 問，wasn't 答。"],
  ["s", "Mia and I ___ in the same class last year.", ["were", "was", "are", "is"], "Mia and I＝we，用 were。"],
  ["s", "下列哪一個是表示過去的時間詞？", ["two days ago", "tomorrow", "next week", "now"], "ago 表示過去。"],
  ["s", "___ there a lot of trash on the beach last week?", ["Was", "Were", "Is", "Did"], "trash 不可數＋過去，用 Was。"],
  ["f", "We ____ (be) at home last weekend.（寫出正確形式）", "were", "we 的過去式 be 動詞是 were。"],
  ["f", "「垃圾」英文是 ____。", "trash", "trash 垃圾，不可數。", "7B5-w"],
  ["f", "My dog ____ (be) small two years ago.（寫出正確形式）", "was", "單數＋過去用 was。"],
  ["t", "「She were happy yesterday.」這個句子是正確的。", "X", "she 配 was：She was happy yesterday."],
  ["t", "last week、yesterday、ago 都是過去時間詞。", "O", "看到它們要用過去式。"]
]);

// ===================== 七下 Unit 6 =====================
EX("7B-6", "7B6-past", [
  ["s", "We ___ to the temple last Sunday.", ["went", "go", "goes", "goed"], "go 的過去式是 went。"],
  ["s", "I ___ a new bike yesterday.", ["bought", "buyed", "buy", "buys"], "buy → bought。"],
  ["s", "She ___ a movie last night.", ["saw", "seed", "see", "sees"], "see → saw。"],
  ["s", "They ___ lunch at noon yesterday.", ["had", "haved", "have", "has"], "此題看前後文為過去；have → had。"],
  ["s", "He ___ his room yesterday.", ["cleaned", "clean", "cleans", "cleanned"], "規則動詞加 ed。"],
  ["s", "Did you ___ the bus to school?", ["take", "took", "takes", "taking"], "Did 後接原形。"],
  ["s", "A: Did Ken call you? B: No, ___", ["he didn't.", "he doesn't.", "he wasn't.", "he don't."], "Did 問，didn't 答。"],
  ["s", "We ___ the museum last month.", ["visited", "visit", "visitted", "visits"], "visit → visited。"],
  ["s", "The bus ___ at the station a minute ago.", ["stopped", "stoped", "stops stopped", "stoping"], "stop 重複 p：stopped。"],
  ["s", "Amy ___ English last night.", ["studied", "studyed", "studys", "study"], "子音＋y：去 y 加 ied。"],
  ["f", "eat 的過去式是 ____。", "ate", "eat → ate。"],
  ["f", "ride 的過去式是 ____。", "rode", "ride → rode。"],
  ["f", "take 的過去式是 ____。", "took", "take → took。"],
  ["t", "「Did she went home?」這個句子是正確的。", "X", "Did 後接原形：Did she go home?"],
  ["t", "一般動詞過去式不分人稱，he、they 都用同一個形式。", "O", "例如 he went、they went。"]
]);

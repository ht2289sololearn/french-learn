/* 情境會話：每段 {t:標題, s:情境, lines:[[說話者, 法文, 中文],…], key:[重點詞句,…]}
   重點詞句裡 {{ }} 內為法文。 */
window.TALKS = [
{t:'初次見面', s:'在語言交換活動上認識新朋友', lines:[
 ['Léa','Bonjour ! Je m\'appelle Léa. Et vous ?','你好！我叫蕾雅。您呢？'],
 ['林','Bonjour, je m\'appelle Lin. Enchanté.','你好，我叫林。很高興認識你。'],
 ['Léa','Enchantée. Vous êtes d\'où ?','很高興認識你。您是哪裡人？'],
 ['林','Je suis taïwanais. J\'habite à Taipei.','我是台灣人，住在台北。'],
 ['Léa','Ah, c\'est super ! Vous parlez bien français.','啊，好棒！您法語說得很好。'],
 ['林','Merci, mais j\'apprends depuis trois mois seulement.','謝謝，不過我才學了三個月。'],
 ['Léa','On peut se tutoyer ?','我們可以用 tu 互相稱呼嗎？'],
 ['林','Oui, bien sûr !','當然可以！']],
 key:['{{Vous êtes d\'où ?}}：您是哪裡人？（口語）','{{depuis}}：從…以來（{{depuis trois mois}}＝三個月以來）','{{se tutoyer}}：互相用 tu 稱呼，表示關係變親近了']},
{t:'麵包店', s:'早上在巴黎的麵包店買早餐', lines:[
 ['店員','Bonjour madame !','女士，早安！'],
 ['客人','Bonjour ! Une baguette, s\'il vous plaît.','早安！請給我一根長棍麵包。'],
 ['店員','Une baguette. Et avec ceci ?','一根長棍麵包。還需要什麼嗎？'],
 ['客人','Deux croissants et un pain au chocolat.','兩個可頌和一個巧克力麵包。'],
 ['店員','Ce sera tout ?','這樣就好了嗎？'],
 ['客人','Oui, c\'est tout. Ça fait combien ?','對，就這些。總共多少錢？'],
 ['店員','Ça fait quatre euros quarante.','總共 4.40 歐元。'],
 ['客人','Voilà. Merci, bonne journée !','給您。謝謝，祝您有美好的一天！'],
 ['店員','Merci, à vous aussi !','謝謝，您也是！']],
 key:['{{Et avec ceci ?}}：還需要什麼嗎？（店員常說）','{{Ce sera tout ?}}／{{C\'est tout.}}：這樣就好了嗎？／就這些。','進店一定要先說 {{Bonjour}}，離開時說 {{Bonne journée}}']},
{t:'咖啡館點餐', s:'在咖啡館坐下來點飲料和甜點', lines:[
 ['服務生','Bonjour, vous avez choisi ?','您好，決定好了嗎？'],
 ['客人','Oui, je voudrais un café crème, s\'il vous plaît.','好了，我想要一杯牛奶咖啡。'],
 ['服務生','Et pour manger ?','要吃點什麼嗎？'],
 ['客人','Qu\'est-ce que vous me conseillez ?','您推薦什麼？'],
 ['服務生','La tarte aux pommes est faite maison.','蘋果塔是我們自己做的。'],
 ['客人','Très bien, je prends une tarte aux pommes.','很好，我點一份蘋果塔。'],
 ['服務生','Parfait. Je vous apporte ça tout de suite.','好的，我馬上為您送來。'],
 ['客人','L\'addition, s\'il vous plaît.','麻煩買單。'],
 ['服務生','Bien sûr. Vous payez par carte ?','好的。您刷卡嗎？']],
 key:['{{Je voudrais…}}：我想要…（點餐最禮貌的說法）','{{fait maison}}：自家手工做的','{{L\'addition, s\'il vous plaît.}}：買單。法國的服務生不會主動拿帳單來']},
{t:'問路', s:'在街上問路人怎麼去羅浮宮', lines:[
 ['你','Excusez-moi, monsieur. Où est le musée du Louvre, s\'il vous plaît ?','不好意思，先生。請問羅浮宮在哪裡？'],
 ['路人','Le Louvre ? Ce n\'est pas loin. Vous allez tout droit.','羅浮宮嗎？不遠，您直走。'],
 ['路人','Ensuite, vous tournez à gauche au deuxième feu.','然後在第二個紅綠燈左轉。'],
 ['你','À gauche au deuxième feu. C\'est à combien de minutes ?','在第二個紅綠燈左轉。走路要幾分鐘？'],
 ['路人','À pied, à peu près dix minutes.','走路大概十分鐘。'],
 ['你','Il y a une station de métro près d\'ici ?','這附近有地鐵站嗎？'],
 ['路人','Oui, juste là, à droite.','有，就在那裡，右手邊。'],
 ['你','Merci beaucoup, monsieur !','非常謝謝您，先生！']],
 key:['{{tout droit}}：直走；{{à gauche}}：往左；{{à droite}}：往右','{{le feu}}：紅綠燈','{{à peu près}}：大約']},
{t:'搭火車', s:'在車站櫃台買到里昂的火車票', lines:[
 ['你','Bonjour, un billet pour Lyon, s\'il vous plaît.','你好，我要一張到里昂的票。'],
 ['售票員','Aller simple ou aller-retour ?','單程還是來回？'],
 ['你','Aller-retour. Je pars demain matin et je reviens dimanche.','來回。我明天早上出發，星期天回來。'],
 ['售票員','Il y a un TGV à huit heures douze.','早上 8 點 12 分有一班高速列車。'],
 ['你','Parfait. C\'est combien ?','太好了。多少錢？'],
 ['售票員','Quatre-vingt-dix euros. Vous avez une carte de réduction ?','90 歐元。您有優惠卡嗎？'],
 ['你','Non. Le train part de quel quai ?','沒有。火車從哪個月台出發？'],
 ['售票員','Regardez le panneau, la voie est affichée vingt minutes avant.','請看看板，月台會在開車前 20 分鐘公布。']],
 key:['{{aller simple}}：單程；{{aller-retour}}：來回','{{la voie}}／{{le quai}}：月台','法國火車的月台常在開車前才公布在看板上（{{le panneau}}）']},
{t:'飯店入住', s:'晚上到飯店櫃台辦理入住', lines:[
 ['櫃台','Bonsoir, bienvenue !','晚安，歡迎光臨！'],
 ['你','Bonsoir. J\'ai une réservation au nom de Lin.','晚安。我有訂房，名字是林。'],
 ['櫃台','Un instant, s\'il vous plaît… Oui, une chambre double pour trois nuits.','請稍等……有的，一間雙人房，住三晚。'],
 ['你','C\'est ça. Le petit-déjeuner est compris ?','對。有含早餐嗎？'],
 ['櫃台','Oui, il est servi de sept heures à dix heures.','有，早餐從七點供應到十點。'],
 ['你','Il y a le wifi dans la chambre ?','房間裡有無線網路嗎？'],
 ['櫃台','Oui, le mot de passe est sur la carte. Voici votre clé, chambre trois cent douze.','有，密碼寫在卡片上。這是您的鑰匙，312 號房。'],
 ['你','Merci. L\'ascenseur est où ?','謝謝。電梯在哪裡？'],
 ['櫃台','Juste à droite. Bonne soirée !','就在右邊。祝您有美好的夜晚！']],
 key:['{{au nom de…}}：用…的名字（訂位、訂房都會用）','{{compris}}：包含在內','{{le mot de passe}}：密碼']},
{t:'服飾店試穿', s:'在服飾店看中一件毛衣', lines:[
 ['店員','Bonjour, je peux vous aider ?','您好，需要幫忙嗎？'],
 ['你','Non merci, je regarde seulement.','不用，謝謝，我只是看看。'],
 ['你','Excusez-moi, vous avez ce pull en bleu ?','不好意思，這件毛衣有藍色的嗎？'],
 ['店員','Oui. Quelle taille faites-vous ?','有。您穿什麼尺寸？'],
 ['你','Je fais du M. Je peux l\'essayer ?','我穿 M。可以試穿嗎？'],
 ['店員','Bien sûr, les cabines sont au fond.','當然，試衣間在最裡面。'],
 ['店員','Alors, ça vous va ?','怎麼樣，合身嗎？'],
 ['你','Il est un peu trop grand. Vous avez la taille en dessous ?','有點太大了。有小一號的嗎？'],
 ['店員','Voilà, en S.','這裡，S 號。'],
 ['你','Parfait, je le prends.','剛好，我要買這件。']],
 key:['{{Je regarde seulement.}}：我只是看看','{{Ça vous va ?}}：您穿起來合適嗎？','{{Je le prends.}}：我要買它（le 代替 le pull）']},
{t:'藥局', s:'感冒了，去藥局買藥', lines:[
 ['藥師','Bonjour, qu\'est-ce que je peux faire pour vous ?','您好，有什麼需要嗎？'],
 ['你','Bonjour. J\'ai mal à la gorge et j\'ai un peu de fièvre.','您好。我喉嚨痛，還有一點發燒。'],
 ['藥師','Depuis quand ?','從什麼時候開始的？'],
 ['你','Depuis hier soir.','從昨天晚上。'],
 ['藥師','Vous avez des allergies ?','您有過敏嗎？'],
 ['你','Non, aucune.','沒有，完全沒有。'],
 ['藥師','Prenez ce médicament trois fois par jour, après les repas.','這個藥一天吃三次，飯後吃。'],
 ['藥師','Si ça ne va pas mieux dans trois jours, allez voir un médecin.','如果三天後沒有好轉，請去看醫生。'],
 ['你','D\'accord, merci beaucoup.','好的，非常謝謝。']],
 key:['{{J\'ai mal à…}}：我…痛（{{à la tête}} 頭、{{au ventre}} 肚子、{{à la gorge}} 喉嚨）','{{trois fois par jour}}：一天三次','法國藥局（綠色十字招牌）的藥師可以給很多建議']},
{t:'打電話訂位', s:'打電話到餐廳訂週六晚上的位子', lines:[
 ['餐廳','Restaurant Le Petit Jardin, bonjour !','小花園餐廳，您好！'],
 ['你','Bonjour, je voudrais réserver une table pour samedi soir.','您好，我想訂星期六晚上的位子。'],
 ['餐廳','Pour combien de personnes ?','請問幾位？'],
 ['你','Pour quatre personnes, vers vingt heures.','四位，大約晚上八點。'],
 ['餐廳','Je suis désolé, à vingt heures c\'est complet. Vingt et une heures, ça vous va ?','很抱歉，八點已經客滿了。九點可以嗎？'],
 ['你','Oui, c\'est parfait.','可以，太好了。'],
 ['餐廳','C\'est à quel nom ?','請問大名？'],
 ['你','Au nom de Lin. L-I-N.','林。L-I-N。'],
 ['餐廳','Très bien, c\'est noté. À samedi !','好的，記下來了。星期六見！']],
 key:['{{c\'est complet}}：客滿了','{{C\'est à quel nom ?}}：用什麼名字訂？','拼名字時要會唸字母，請到「字母發音」頁練習']},
{t:'和朋友約週末', s:'用手機和朋友討論週末的計畫', lines:[
 ['Tom','Salut ! Tu fais quoi ce week-end ?','嗨！你這個週末要做什麼？'],
 ['你','Rien de spécial. Pourquoi ?','沒什麼特別的。怎麼了？'],
 ['Tom','On va faire un pique-nique au parc samedi. Tu veux venir ?','我們星期六要去公園野餐。你要來嗎？'],
 ['你','Avec plaisir ! À quelle heure ?','很樂意！幾點？'],
 ['Tom','Vers midi. Tu peux apporter des boissons ?','中午左右。你可以帶飲料嗎？'],
 ['你','Pas de problème. Et s\'il pleut ?','沒問題。那如果下雨呢？'],
 ['Tom','S\'il pleut, on ira au cinéma.','如果下雨，我們就去看電影。'],
 ['你','Super ! À samedi, alors.','太好了！那星期六見。']],
 key:['{{Tu fais quoi ?}}：你要做什麼？（口語問法）','{{Avec plaisir !}}：很樂意！','{{S\'il pleut, on ira…}}：si＋現在式，＋未來式（第 25 課）']}
];

/* 學習路線：[時間, 主題, 說明, 連到哪個分頁] */
window.PLAN = [
 ['第 1～2 週','字母與發音','把「字母發音」表的每一格都點過一次，特別練 u／ou、鼻母音和 r。每天做 10 分鐘拼字測驗，直到看到拼字就能唸出來。','alpha'],
 ['第 3～4 週','發音規則','逐條練習 12 條發音規則，每個例子都跟著唸三次。重點：字尾不發音、連音、ils parlent 的 -ent 不唸。','sound'],
 ['第 2 個月','A1 基礎（第 1～9 課）','être、avoir、陰陽性、否定、問句、-er 動詞、數字。每天一課，搭配動詞變位器練現在式。','lessons'],
 ['第 3 個月','A1 完成（第 10～18 課）','aller、疑問詞、部分冠詞、近未來式、想要／可以／必須。開始用情境會話練習點餐和問路。','talk'],
 ['第 4～5 個月','A2 過去與未來（第 19～26 課）','複合過去式、反身動詞、代名詞、未完成過去式、未來式。用變位器把每個常用動詞的時態練熟。','verbs'],
 ['第 6 個月','總複習與 DELF 準備','重聽所有情境會話，試著不看中文說出來。用單字庫的卡片模式複習全部單字，並做 DELF A1／A2 的模擬試題。','lessons']
];

/* 每天 25 分鐘：[分鐘, 做什麼, 說明] */
window.DAILY = [
 ['5 分鐘','複習單字','用單字庫的卡片模式，背 15～20 張。不熟的會自動排回後面。'],
 ['10 分鐘','學一個新重點','讀一課文法，例句每句都點來聽，跟著唸。'],
 ['5 分鐘','練習測驗','拼字讀音、單字或動詞變位，答錯的題目會更常出現。'],
 ['5 分鐘','聽和說','播放一段情境會話，一句一句跟著唸，模仿語調。']
];

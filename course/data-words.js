/* 單字庫：每行「法文|詞性標記|中文」。
   名詞都帶冠詞，從冠詞就能看出陰陽性（le／un＝陽性，la／une＝陰性）。
   冠詞是 l' 或複數 les 時，第二欄標出 m（陽性）或 f（陰性）。 */
window.WORD_CATS = {
'招呼語':`bonjour||你好／早安（白天）
bonsoir||晚上好
salut||嗨／掰（熟人）
au revoir||再見
à bientôt||待會見／再會
à demain||明天見
bonne nuit||晚安（睡前）
bonne journée||祝你有美好的一天
merci||謝謝
merci beaucoup||非常謝謝
de rien||不客氣
je vous en prie||不客氣（較正式）
s'il vous plaît||請（對您）
s'il te plaît||請（對你）
excusez-moi||不好意思（引起注意）
pardon||對不起／借過
désolé||抱歉（女性寫 désolée）
oui||是
non||不是
d'accord||好、同意
bien sûr||當然
enchanté||很高興認識你（女性寫 enchantée）
ça va ?||還好嗎？
ça va bien||很好
comment allez-vous ?||您好嗎？
pas mal||還不錯
bienvenue||歡迎
bon appétit||用餐愉快
bonne chance||祝好運
félicitations||恭喜`,
'數字':`zéro||0
un||1
deux||2
trois||3
quatre||4
cinq||5
six||6
sept||7
huit||8
neuf||9
dix||10
onze||11
douze||12
treize||13
quatorze||14
quinze||15
seize||16
dix-sept||17
dix-huit||18
dix-neuf||19
vingt||20
vingt et un||21
vingt-deux||22
trente||30
quarante||40
cinquante||50
soixante||60
soixante-dix||70（60＋10）
soixante et onze||71（60＋11）
quatre-vingts||80（4×20）
quatre-vingt-un||81
quatre-vingt-dix||90（4×20＋10）
cent||100
deux cents||200
mille||1000
premier||第一（陽性；陰性 première）
deuxième||第二
troisième||第三
la moitié||一半
une douzaine||一打（12 個）`,
'家人與人':`la famille||家庭
le père||父親
la mère||母親
les parents|m|父母
le frère||兄弟
la sœur||姊妹
le fils||兒子
la fille||女兒；女孩
le mari||丈夫
la femme||妻子；女人
le grand-père||祖父／外公
la grand-mère||祖母／外婆
l'oncle|m|叔叔、舅舅
la tante||阿姨、姑姑
le cousin||表兄弟／堂兄弟
la cousine||表姊妹／堂姊妹
l'enfant|m|小孩
le bébé||嬰兒
l'homme|m|男人
le garçon||男孩
l'ami|m|朋友（男）
l'amie|f|朋友（女）
le copain||男朋友；好朋友
la copine||女朋友；好朋友
le voisin||鄰居（男）
la voisine||鄰居（女）
monsieur||先生
madame||女士
les gens|m|人們
la personne||人（一個人）`,
'身體與健康':`le corps||身體
la tête||頭
les cheveux|m|頭髮
le visage||臉
l'œil|m|眼睛（複數 les yeux）
l'oreille|f|耳朵
le nez||鼻子
la bouche||嘴巴
la dent||牙齒
le cou||脖子
le bras||手臂
la main||手
le doigt||手指
le dos||背
le ventre||肚子
la jambe||腿
le pied||腳
le cœur||心臟
le médecin||醫生
la pharmacie||藥局
le médicament||藥
l'hôpital|m|醫院
la fièvre||發燒
le rhume||感冒
la toux||咳嗽
l'allergie|f|過敏
malade||生病的
fatigué||累的（陰性 fatiguée）
j'ai mal à la tête||我頭痛
en forme||身體狀況很好`,
'食物':`le pain||麵包
la baguette||法國長棍麵包
le croissant||可頌
le fromage||起司
le beurre||奶油
l'œuf|m|蛋
le jambon||火腿
le poulet||雞肉
le bœuf||牛肉
le porc||豬肉
le poisson||魚
les fruits de mer|m|海鮮
la viande||肉
le riz||米飯
les pâtes|f|義大利麵
la soupe||湯
la salade||沙拉
le légume||蔬菜
la tomate||番茄
la pomme de terre||馬鈴薯
les frites|f|薯條
la carotte||紅蘿蔔
l'oignon|m|洋蔥
le champignon||蘑菇
le fruit||水果
la pomme||蘋果
la banane||香蕉
l'orange|f|柳橙
la fraise||草莓
le citron||檸檬
le raisin||葡萄
le gâteau||蛋糕
la tarte||派、塔
le chocolat||巧克力
la glace||冰淇淋
le sucre||糖
le sel||鹽
le poivre||胡椒
la confiture||果醬
le yaourt||優格`,
'飲料與餐廳':`l'eau|f|水
le café||咖啡；咖啡館
le thé||茶
le lait||牛奶
le jus d'orange||柳橙汁
le vin||葡萄酒
la bière||啤酒
le chocolat chaud||熱可可
une carafe d'eau||一壺水（餐廳免費提供）
le restaurant||餐廳
la boulangerie||麵包店
le serveur||服務生（男）
la serveuse||服務生（女）
la carte||菜單
le menu||套餐
l'entrée|f|前菜
le plat||主菜
le dessert||甜點
le petit-déjeuner||早餐
le déjeuner||午餐
le dîner||晚餐
l'addition|f|帳單
le pourboire||小費
la table||桌子
la chaise||椅子
l'assiette|f|盤子
le verre||杯子（玻璃杯）
la tasse||杯子（咖啡杯）
la fourchette||叉子
le couteau||刀子`,
'時間與日期':`le temps||時間；天氣
l'heure|f|小時；點鐘
la minute||分鐘
le jour||天、日
la semaine||星期、週
le mois||月
l'an|m|年（l'année 也是年）
aujourd'hui||今天
demain||明天
hier||昨天
maintenant||現在
le matin||早上
l'après-midi|m|下午
le soir||晚上
la nuit||夜晚
midi||中午 12 點
minuit||午夜 12 點
lundi||星期一
mardi||星期二
mercredi||星期三
jeudi||星期四
vendredi||星期五
samedi||星期六
dimanche||星期日
le week-end||週末
janvier||一月
février||二月
mars||三月
avril||四月
mai||五月
juin||六月
juillet||七月
août||八月
septembre||九月
octobre||十月
novembre||十一月
décembre||十二月`,
'天氣與季節':`le soleil||太陽
la pluie||雨
la neige||雪
le vent||風
le nuage||雲
l'orage|m|雷雨
le ciel||天空
la température||溫度
il fait beau||天氣很好
il fait mauvais||天氣不好
il fait chaud||天氣熱
il fait froid||天氣冷
il pleut||下雨
il neige||下雪
le printemps||春天
l'été|m|夏天
l'automne|m|秋天
l'hiver|m|冬天
la saison||季節
le parapluie||雨傘`,
'城市與地點':`la ville||城市
le village||村莊
la rue||街道
la place||廣場
le quartier||街區
la maison||房子
l'appartement|m|公寓
l'immeuble|m|大樓
la gare||火車站
l'aéroport|m|機場
la banque||銀行
la poste||郵局
le supermarché||超市
le marché||市場
le magasin||商店
la boutique||小店
le musée||博物館
l'église|f|教堂
le parc||公園
le jardin||花園
l'école|f|學校
l'université|f|大學
la bibliothèque||圖書館
la librairie||書店
le cinéma||電影院
le théâtre||劇院
la piscine||游泳池
l'hôtel|m|飯店
le pont||橋
la mer||海
la plage||海灘
la montagne||山
la campagne||鄉下
à droite||往右
à gauche||往左`,
'交通':`la voiture||汽車
le bus||公車
le métro||地鐵
le train||火車
le TGV||高速列車
le tram||電車
le vélo||腳踏車
la moto||摩托車
le taxi||計程車
l'avion|m|飛機
le bateau||船
le billet||票
le ticket||票（地鐵、公車）
l'aller simple|m|單程票
l'aller-retour|m|來回票
le quai||月台
la voie||軌道（第幾號線）
la station||地鐵站
l'arrêt|m|公車站
la sortie||出口
l'entrée|f|入口
la correspondance||轉乘
le retard||誤點
à pied||走路
tout droit||直走`,
'家與房間':`la chambre||臥室
la cuisine||廚房；料理
la salle de bains||浴室
le salon||客廳
les toilettes|f|廁所
la porte||門
la fenêtre||窗戶
l'escalier|m|樓梯
l'ascenseur|m|電梯
l'étage|m|樓層
le lit||床
le canapé||沙發
le bureau||書桌；辦公室
l'armoire|f|衣櫃
la lampe||燈
la télévision||電視
l'ordinateur|m|電腦
le téléphone||電話
le portable||手機
la clé||鑰匙
le frigo||冰箱
la douche||淋浴
le miroir||鏡子
la serviette||毛巾；餐巾
le savon||肥皂
le livre||書
le stylo||原子筆
le papier||紙
le sac||包包
la valise||行李箱`,
'衣服與顏色':`les vêtements|m|衣服
la chemise||襯衫
le t-shirt||T 恤
le pull||毛衣
la veste||外套（短）
le manteau||大衣
le pantalon||長褲
le jean||牛仔褲
la jupe||裙子
la robe||洋裝
le short||短褲
les chaussures|f|鞋子
les chaussettes|f|襪子
le chapeau||帽子
l'écharpe|f|圍巾
les lunettes|f|眼鏡
la montre||手錶
la taille||尺寸
la couleur||顏色
blanc||白色（陰性 blanche）
noir||黑色（陰性 noire）
rouge||紅色
bleu||藍色（陰性 bleue）
vert||綠色（陰性 verte）
jaune||黃色
orange||橘色（不變化）
rose||粉紅色
violet||紫色（陰性 violette）
gris||灰色（陰性 grise）
marron||咖啡色（不變化）
beige||米色
clair||淺色的
foncé||深色的
à la mode||流行的
élégant||優雅的（陰性 élégante）`,
'購物與金錢':`l'argent|m|錢；銀
l'euro|m|歐元
le centime||分（歐元的百分之一）
le prix||價格
cher||貴的（陰性 chère）
bon marché||便宜的（不變化）
les soldes|f|折扣季
la réduction||折扣
la caisse||收銀台
la carte bancaire||金融卡、信用卡
la monnaie||零錢
le reçu||收據
le sac en plastique||塑膠袋
le kilo||公斤
la bouteille||瓶子
la boîte||盒子；罐頭
le paquet||包、袋
le cadeau||禮物
le client||客人（男）
la cliente||客人（女）
le vendeur||店員（男）
la vendeuse||店員（女）
ouvert||營業中（陰性 ouverte）
fermé||休息中（陰性 fermée）
gratuit||免費的（陰性 gratuite）`,
'工作與學校':`le travail||工作
le métier||職業
le bureau||辦公室
l'entreprise|f|公司
le collègue||同事（男）
la collègue||同事（女）
le patron||老闆
l'employé|m|員工
la réunion||會議
le salaire||薪水
l'étudiant|m|大學生（男）
l'étudiante|f|大學生（女）
l'élève|m|中小學學生
le professeur||老師
la classe||班級；教室
le cours||課程
la leçon||一課
l'examen|m|考試
les devoirs|m|功課
la question||問題
la réponse||答案
le mot||單字
la phrase||句子
la langue||語言；舌頭
le français||法語
l'anglais|m|英語
le chinois||中文
l'ingénieur|m|工程師
l'avocat|m|律師
le cuisinier||廚師`,
'興趣與休閒':`les vacances|f|假期
le voyage||旅行
le sport||運動
le football||足球
le tennis||網球
la natation||游泳
la randonnée||健行
la musique||音樂
la chanson||歌
le concert||演唱會
le film||電影
la série||影集
le jeu||遊戲
le jeu vidéo||電子遊戲
la photo||照片
la peinture||繪畫
la danse||舞蹈
la lecture||閱讀
le roman||小說
la fête||派對；節日
l'anniversaire|m|生日
le pique-nique||野餐
la promenade||散步
le chat||貓
le chien||狗`,
'形容詞':`grand||大的；高的（陰性 grande）
petit||小的（陰性 petite）
bon||好的；好吃的（陰性 bonne）
mauvais||壞的（陰性 mauvaise）
beau||美的、帥的（陰性 belle）
joli||漂亮的（陰性 jolie）
nouveau||新的（陰性 nouvelle）
vieux||老的、舊的（陰性 vieille）
jeune||年輕的
long||長的（陰性 longue）
court||短的（陰性 courte）
chaud||熱的（陰性 chaude）
froid||冷的（陰性 froide）
facile||容易的
difficile||困難的
content||高興的（陰性 contente）
heureux||幸福的（陰性 heureuse）
triste||難過的
gentil||親切的（陰性 gentille）
sympa||人很好的（口語）
intéressant||有趣的（陰性 intéressante）
ennuyeux||無聊的（陰性 ennuyeuse）
calme||安靜的
fort||強壯的（陰性 forte）
riche||有錢的
pauvre||貧窮的；可憐的
plein||滿的（陰性 pleine）
vide||空的
propre||乾淨的
sale||髒的
rapide||快的
lent||慢的（陰性 lente）
important||重要的（陰性 importante）
même||相同的
autre||其他的
seul||單獨的（陰性 seule）
prêt||準備好的（陰性 prête）
occupé||忙的（陰性 occupée）
libre||有空的；自由的
délicieux||美味的（陰性 délicieuse）
célèbre||有名的
français||法國的（陰性 française）
taïwanais||台灣的（陰性 taïwanaise）
chinois||中國的（陰性 chinoise）
anglais||英國的（陰性 anglaise）`,
'副詞與連接詞':`très||非常
trop||太
assez||足夠；相當
beaucoup||很多
un peu||一點點
bien||好地
mal||不好地
vite||快地
toujours||總是；仍然
souvent||常常
parfois||有時候
jamais||從不（和 ne 連用）
déjà||已經
encore||還、再
bientôt||很快
tard||晚
tôt||早
ici||這裡
là||那裡
aussi||也
et||和
ou||或
mais||但是
parce que||因為
alors||那麼、所以`,
'疑問詞與代名詞':`qui ?||誰？
que ?||什麼？
quoi ?||什麼？（口語）
où ?||哪裡？
quand ?||什麼時候？
comment ?||怎麼？如何？
pourquoi ?||為什麼？
combien ?||多少？
quel||哪一個（陰性 quelle）
je||我
tu||你
il||他；它（陽性）
elle||她；它（陰性）
nous||我們
vous||您；你們
ils||他們（陽性或混合）
elles||她們`
};

/* 動詞變位器的動詞：每行「原形||中文|類別」
   類別：1＝第一組（-er 規則動詞）、2＝第二組（-ir，像 finir）、3＝第三組（其他：-re 動詞與不規則動詞） */
window.VERBS = `parler||說話、說（語言）|1
aimer||喜歡、愛|1
habiter||住|1
travailler||工作|1
regarder||看|1
écouter||聽|1
chercher||找|1
trouver||找到|1
donner||給|1
jouer||玩；演奏|1
étudier||讀書、學習|1
visiter||參觀（地方）|1
penser||想、認為|1
demander||問、要求|1
oublier||忘記|1
fermer||關|1
porter||穿戴；拿|1
marcher||走路|1
danser||跳舞|1
chanter||唱歌|1
cuisiner||做菜|1
téléphoner||打電話|1
inviter||邀請|1
aider||幫忙|1
arriver||到達|1
entrer||進入|1
rentrer||回家|1
rester||停留|1
tomber||跌倒、掉落|1
monter||上去|1
manger||吃|1
voyager||旅行|1
nager||游泳|1
commencer||開始|1
acheter||買|1
préférer||比較喜歡|1
appeler||叫、打電話給|1
payer||付錢|1
essayer||嘗試；試穿|1
se lever||起床|1
se coucher||上床睡覺|1
s'appeler||名叫|1
s'habiller||穿衣服|1
se laver||洗澡、洗|1
se réveiller||醒來|1
se promener||散步|1
finir||結束、完成|2
choisir||選擇|2
réussir||成功|2
remplir||填滿；填寫|2
vendre||賣|3
attendre||等待|3
entendre||聽到|3
répondre||回答|3
perdre||遺失|3
descendre||下去|3
être||是|3
avoir||有|3
aller||去|3
faire||做|3
venir||來|3
revenir||回來|3
devenir||變成|3
prendre||拿；搭乘；點（餐）|3
apprendre||學習|3
comprendre||理解|3
pouvoir||能夠|3
vouloir||想要|3
devoir||必須|3
savoir||知道（事情、會做）|3
connaître||認識（人、地方）|3
voir||看見|3
dire||說|3
mettre||放；穿上|3
lire||讀|3
écrire||寫|3
boire||喝|3
partir||出發、離開|3
sortir||出去|3
dormir||睡覺|3
ouvrir||打開|3
offrir||送（禮物）|3
croire||相信|3
recevoir||收到|3
vivre||生活、活|3
courir||跑|3
naître||出生|3
mourir||死|3
envoyer||寄、送|3`;

/* 不規則動詞：p＝現在式 6 個人稱，pp＝過去分詞，fs＝未來式字根，is＝未完成過去式字根（省略時用 nous 的字根），
   imp＝祈使句 [tu, nous, vous]（null＝沒有祈使句），e＝1 表示複合過去式用 être */
window.IRREG = {
'être':{p:['suis','es','est','sommes','êtes','sont'],pp:'été',fs:'ser',is:'ét',imp:['sois','soyons','soyez']},
'avoir':{p:['ai','as','a','avons','avez','ont'],pp:'eu',fs:'aur',imp:['aie','ayons','ayez']},
'aller':{p:['vais','vas','va','allons','allez','vont'],pp:'allé',fs:'ir',e:1,imp:['va','allons','allez']},
'faire':{p:['fais','fais','fait','faisons','faites','font'],pp:'fait',fs:'fer'},
'venir':{p:['viens','viens','vient','venons','venez','viennent'],pp:'venu',fs:'viendr',e:1},
'revenir':{p:['reviens','reviens','revient','revenons','revenez','reviennent'],pp:'revenu',fs:'reviendr',e:1},
'devenir':{p:['deviens','deviens','devient','devenons','devenez','deviennent'],pp:'devenu',fs:'deviendr',e:1},
'prendre':{p:['prends','prends','prend','prenons','prenez','prennent'],pp:'pris',fs:'prendr'},
'apprendre':{p:['apprends','apprends','apprend','apprenons','apprenez','apprennent'],pp:'appris',fs:'apprendr'},
'comprendre':{p:['comprends','comprends','comprend','comprenons','comprenez','comprennent'],pp:'compris',fs:'comprendr'},
'pouvoir':{p:['peux','peux','peut','pouvons','pouvez','peuvent'],pp:'pu',fs:'pourr',imp:null},
'vouloir':{p:['veux','veux','veut','voulons','voulez','veulent'],pp:'voulu',fs:'voudr',imp:['veuille','veuillons','veuillez']},
'devoir':{p:['dois','dois','doit','devons','devez','doivent'],pp:'dû',fs:'devr',imp:null},
'savoir':{p:['sais','sais','sait','savons','savez','savent'],pp:'su',fs:'saur',imp:['sache','sachons','sachez']},
'connaître':{p:['connais','connais','connaît','connaissons','connaissez','connaissent'],pp:'connu',fs:'connaîtr'},
'voir':{p:['vois','vois','voit','voyons','voyez','voient'],pp:'vu',fs:'verr'},
'dire':{p:['dis','dis','dit','disons','dites','disent'],pp:'dit',fs:'dir'},
'mettre':{p:['mets','mets','met','mettons','mettez','mettent'],pp:'mis',fs:'mettr'},
'lire':{p:['lis','lis','lit','lisons','lisez','lisent'],pp:'lu',fs:'lir'},
'écrire':{p:['écris','écris','écrit','écrivons','écrivez','écrivent'],pp:'écrit',fs:'écrir'},
'boire':{p:['bois','bois','boit','buvons','buvez','boivent'],pp:'bu',fs:'boir'},
'partir':{p:['pars','pars','part','partons','partez','partent'],pp:'parti',fs:'partir',e:1},
'sortir':{p:['sors','sors','sort','sortons','sortez','sortent'],pp:'sorti',fs:'sortir',e:1},
'dormir':{p:['dors','dors','dort','dormons','dormez','dorment'],pp:'dormi',fs:'dormir'},
'ouvrir':{p:['ouvre','ouvres','ouvre','ouvrons','ouvrez','ouvrent'],pp:'ouvert',fs:'ouvrir'},
'offrir':{p:['offre','offres','offre','offrons','offrez','offrent'],pp:'offert',fs:'offrir'},
'croire':{p:['crois','crois','croit','croyons','croyez','croient'],pp:'cru',fs:'croir'},
'recevoir':{p:['reçois','reçois','reçoit','recevons','recevez','reçoivent'],pp:'reçu',fs:'recevr'},
'vivre':{p:['vis','vis','vit','vivons','vivez','vivent'],pp:'vécu',fs:'vivr'},
'courir':{p:['cours','cours','court','courons','courez','courent'],pp:'couru',fs:'courr'},
'naître':{p:['nais','nais','naît','naissons','naissez','naissent'],pp:'né',fs:'naîtr',e:1},
'mourir':{p:['meurs','meurs','meurt','mourons','mourez','meurent'],pp:'mort',fs:'mourr',e:1},
'envoyer':{p:['envoie','envoies','envoie','envoyons','envoyez','envoient'],pp:'envoyé',fs:'enverr'}
};

/* 複合過去式用 être 的 -er／-re 規則動詞（不規則動詞在 IRREG 用 e:1 標記；反身動詞一律用 être） */
window.ETRE_VERBS = ['arriver','entrer','rentrer','rester','tomber','monter','descendre'];

/* 假朋友：[法文, 中文真正意思, 看起來像的英文, 常被誤會成] */
window.FALSE_FRIENDS = [
 ['la librairie','書店','library','圖書館（圖書館是 la bibliothèque）'],
 ['attendre','等待','attend','參加（參加是 assister à）'],
 ['blesser','弄傷','bless','祝福（祝福是 bénir）'],
 ['la journée','一整天','journey','旅程（旅程是 le voyage）'],
 ['rester','停留','rest','休息（休息是 se reposer）'],
 ['le collège','國中','college','大學（大學是 l\'université）'],
 ['actuellement','目前、現在','actually','其實（其實是 en fait）'],
 ['éventuellement','可能、或許','eventually','最後終於（最後是 finalement）'],
 ['la monnaie','零錢；貨幣','money','錢（錢是 l\'argent）'],
 ['sympathique','人很好的','sympathetic','同情的'],
 ['le car','長途客運','car','汽車（汽車是 la voiture）'],
 ['la chair','肉、皮肉','chair','椅子（椅子是 la chaise）'],
 ['la location','租賃','location','位置（位置是 l\'emplacement）'],
 ['passer un examen','參加考試','pass an exam','考過（考過是 réussir un examen）'],
 ['le raisin','葡萄','raisin','葡萄乾（葡萄乾是 le raisin sec）'],
 ['la veste','外套','vest','背心（背心是 le gilet）'],
 ['user','用壞、磨損','use','使用（使用是 utiliser）'],
 ['demander','問、要求','demand','強硬要求（語氣比英文輕很多）']
];

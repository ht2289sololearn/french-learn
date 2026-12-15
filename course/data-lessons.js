/* 文法課程。{{ }} 內為法文。
   每課：{t:標題, lv:等級, goal:目標, body:HTML說明, ex:[[法文,中文],…], dr:[[題目,答案],…]} */
window.LESSONS = [
{t:'法語的骨架：Je suis…（我是…）', lv:'A1', goal:'會說「我是○○」，完成最簡單的自我介紹。',
body:`<p>好消息：法語的基本語序和中文一樣，都是<b>主詞＋動詞＋受詞</b>。中文說「我是學生」，法語說 {{Je suis étudiant}}，一個字對一個字。</p>
<p>第一個要學的動詞是 {{être}}（是）。它是不規則動詞，但用得最多，一定要先背熟：</p>
<table class="tbl"><tr><th>主詞</th><th>être（是）</th><th>中文</th></tr>
<tr><td>{{je}}</td><td>{{suis}}</td><td>我是</td></tr>
<tr><td>{{tu}}</td><td>{{es}}</td><td>你是</td></tr>
<tr><td>{{il／elle}}</td><td>{{est}}</td><td>他／她是</td></tr>
<tr><td>{{nous}}</td><td>{{sommes}}</td><td>我們是</td></tr>
<tr><td>{{vous}}</td><td>{{êtes}}</td><td>您是／你們是</td></tr>
<tr><td>{{ils／elles}}</td><td>{{sont}}</td><td>他們／她們是</td></tr></table>
<div class="pat">主詞 ＋ être ＋ 名詞／形容詞</div>
<h4>tu 和 vous：你和您</h4>
<p>{{tu}} 用在朋友、家人、小孩；{{vous}} 用在陌生人、店員、長輩，也是「你們」。<b>不確定時一律用 vous</b>，對陌生人說 tu 會很沒禮貌。</p>
<div class="tip">es 和 est 唸法完全一樣（都唸「ㄝ」），字尾的 s、t 都不發音。</div>
<div class="warn">說職業、國籍時，法語<b>不加</b>「一個」：<br>✕ {{Je suis un étudiant.}}<br>○ {{Je suis étudiant.}}（我是學生。）</div>`,
ex:[['Je suis Lin.','我是林。'],['Je suis taïwanais.','我是台灣人。（男生說）'],['Je suis taïwanaise.','我是台灣人。（女生說）'],['Tu es étudiant ?','你是學生嗎？'],['Elle est professeur.','她是老師。'],['Nous sommes amis.','我們是朋友。']],
dr:[['用法語說「我是學生」（男生）。','{{Je suis étudiant.}}'],['「您是法國人嗎？」要用 tu 還是 vous？','用 {{vous}}：{{Vous êtes français ?}}'],['填空：Ils ___ ici.（他們在這裡）','{{sont}}：{{Ils sont ici.}}']]},

{t:'名詞的陰陽性：le、la、un、une', lv:'A1', goal:'看到名詞就知道要用哪個冠詞，說出「一個」和「這個」。',
body:`<p>法語每一個名詞都有「性別」：<b>陽性</b>或<b>陰性</b>。這和東西本身是不是男生女生無關，例如桌子 {{table}} 是陰性、書 {{livre}} 是陽性。所以<b>背名詞時一定要連冠詞一起背</b>。</p>
<table class="tbl"><tr><th></th><th>陽性</th><th>陰性</th></tr>
<tr><td>定冠詞（這個、那個）</td><td>{{le}}</td><td>{{la}}</td></tr>
<tr><td>不定冠詞（一個）</td><td>{{un}}</td><td>{{une}}</td></tr></table>
<div class="pat">{{le livre}}（那本書）／{{un livre}}（一本書）<br>{{la table}}（那張桌子）／{{une table}}（一張桌子）</div>
<h4>遇到母音：le、la 變成 l'</h4>
<p>名詞以母音或不發音的 h 開頭時，le 和 la 都縮成 {{l'}}：{{l'ami}}（朋友）、{{l'eau}}（水）、{{l'hôtel}}（飯店）。這時看不出陰陽性，單字庫會幫你標出 m（陽性）或 f（陰性）。</p>
<div class="tip">猜性別的小規則：字尾是 -tion、-té、-ette、-ure 多半是陰性（{{la nation}}、{{la liberté}}）；字尾是 -ment、-age、-eau 多半是陽性（{{le moment}}、{{le fromage}}、{{le gâteau}}）。</div>
<div class="warn">中文和英文沒有陰陽性，所以台灣人很容易只背名詞：<br>✕ 只背 {{maison}}＝房子<br>○ 背 {{la maison}}＝房子（陰性）</div>`,
ex:[['Un café, s\'il vous plaît.','請給我一杯咖啡。'],['Une baguette, s\'il vous plaît.','請給我一根長棍麵包。'],['Le musée est grand.','這間博物館很大。'],['La gare est loin ?','火車站很遠嗎？'],['C\'est un ami.','這是一個朋友。'],['L\'hôtel est près d\'ici.','飯店離這裡很近。']],
dr:[['「一個男孩」怎麼說？','{{un garçon}}'],['「那間房子」怎麼說？（maison 是陰性）','{{la maison}}'],['為什麼是 l\'eau，不是 la eau？','因為 {{eau}} 是母音開頭，la 要縮成 {{l\'}}。']]},

{t:'複數：les、des 與字尾的 s', lv:'A1', goal:'會說「一些」和「這些」，並知道複數怎麼唸。',
body:`<p>複數很簡單：陽性、陰性都用同一組冠詞。名詞後面通常加 <b>s</b>，但這個 s <b>不發音</b>，所以聽的時候要靠冠詞分辨單數或複數。</p>
<table class="tbl"><tr><th></th><th>單數</th><th>複數</th></tr>
<tr><td>定冠詞</td><td>{{le／la／l'}}</td><td>{{les}}</td></tr>
<tr><td>不定冠詞</td><td>{{un／une}}</td><td>{{des}}</td></tr></table>
<div class="pat">{{le chat}} → {{les chats}}　{{une pomme}} → {{des pommes}}</div>
<p>{{le chat}} 和 {{les chats}} 的 chat 唸法完全一樣，只有 {{le}}（ㄌㄜ）和 {{les}}（ㄌㄝ）不同。</p>
<h4>特別的複數</h4>
<ul><li>-eau、-eu 結尾加 x：{{le gâteau}} → {{les gâteaux}}</li><li>-al 結尾變 -aux：{{le journal}} → {{les journaux}}</li><li>本來就是 s、x 結尾的不變：{{le bus}} → {{les bus}}</li><li>完全不規則：{{l'œil}}（眼睛）→ {{les yeux}}</li></ul>
<h4>連音</h4>
<p>{{les}}、{{des}} 後面接母音開頭的字時，s 要唸成 z 和後面連起來：{{les amis}} 唸「ㄌㄝ-ㄗㄚ-ㄇㄧ」。</p>
<div class="warn">{{des}} 是「一些」，中文常常不說，但法語<b>不能省略</b>：<br>✕ {{J'ai livres.}}<br>○ {{J'ai des livres.}}（我有書。）</div>`,
ex:[['les enfants','孩子們'],['des amis','一些朋友'],['J\'ai des questions.','我有一些問題。'],['Les croissants sont délicieux.','這些可頌很好吃。'],['Ce sont des étudiants.','這些是學生。']],
dr:[['「一些蘋果」怎麼說？','{{des pommes}}'],['le gâteau 的複數是？','{{les gâteaux}}'],['les amis 的 s 要不要唸？','要。後面接母音，唸成 z 連音：les‿amis。']]},

{t:'avoir（有）：年齡、飢餓與口渴', lv:'A1', goal:'會說「我有…」、自己幾歲，以及「我餓了、我渴了」。',
body:`<p>第二個最重要的動詞是 {{avoir}}（有）。它也是不規則動詞：</p>
<table class="tbl"><tr><th>主詞</th><th>avoir（有）</th></tr>
<tr><td>{{j'}}</td><td>{{ai}}</td></tr><tr><td>{{tu}}</td><td>{{as}}</td></tr><tr><td>{{il／elle}}</td><td>{{a}}</td></tr>
<tr><td>{{nous}}</td><td>{{avons}}</td></tr><tr><td>{{vous}}</td><td>{{avez}}</td></tr><tr><td>{{ils／elles}}</td><td>{{ont}}</td></tr></table>
<p>注意 {{je}} 遇到母音開頭要縮寫成 {{j'}}：{{j'ai}}，不能寫 je ai。</p>
<h4>用「有」表達的事情</h4>
<p>很多中文用「是」或形容詞說的事，法語用 avoir：</p>
<div class="pat">{{J'ai 30 ans.}}（我 30 歲。＝我有 30 年）<br>{{J'ai faim.}}（我餓了。＝我有飢餓）<br>{{J'ai soif.}}（我渴了。）<br>{{J'ai froid／chaud.}}（我覺得冷／熱。）<br>{{J'ai peur.}}（我害怕。）</div>
<h4>il y a：有（存在）</h4>
<p>{{il y a}} 是固定說法，表示「某地方有某物」，後面接單數、複數都一樣：{{Il y a un café ici.}}（這裡有一間咖啡館。）</p>
<div class="warn">說年齡不能用 être：<br>✕ {{Je suis 30 ans.}}<br>○ {{J'ai 30 ans.}}<br>說冷熱也一樣：✕ {{Je suis froid.}}（意思會變成「我是個冷淡的人」）○ {{J'ai froid.}}</div>`,
ex:[['J\'ai un frère et une sœur.','我有一個哥哥和一個姊姊。'],['Tu as quel âge ?','你幾歲？'],['J\'ai vingt-cinq ans.','我 25 歲。'],['Nous avons faim.','我們餓了。'],['Il y a un problème.','有一個問題。'],['Vous avez une chambre ?','你們有房間嗎？']],
dr:[['用法語說「我 18 歲」。','{{J\'ai dix-huit ans.}}'],['填空：Ils ___ soif.','{{ont}}：{{Ils ont soif.}}'],['「這附近有一間藥局」怎麼說？','{{Il y a une pharmacie près d\'ici.}}']]},

{t:'否定句：ne… pas', lv:'A1', goal:'會說「不是、沒有、不要」。',
body:`<p>法語的否定像一個「夾子」：把動詞夾在 {{ne}} 和 {{pas}} 中間。</p>
<div class="pat">主詞 ＋ ne ＋ 動詞 ＋ pas</div>
<p>{{Je suis français.}} → {{Je ne suis pas français.}}（我不是法國人。）</p>
<p>動詞是母音開頭時，ne 縮成 {{n'}}：{{Je n'ai pas faim.}}（我不餓。）</p>
<h4>否定之後，un／une／des 變成 de</h4>
<p>這是很多人會忘記的規則：說「沒有一個…」時，不定冠詞要換成 {{de}}（母音前 {{d'}}）。</p>
<table class="tbl"><tr><th>肯定</th><th>否定</th></tr>
<tr><td>{{J'ai une voiture.}}</td><td>{{Je n'ai pas de voiture.}}</td></tr>
<tr><td>{{Il y a des chambres.}}</td><td>{{Il n'y a pas de chambres.}}</td></tr></table>
<p>但 {{le／la／les}} 不變：{{Je n'aime pas le café.}}（我不喜歡咖啡。）</p>
<h4>其他否定詞</h4>
<p>把 pas 換掉，就有不同的意思：{{ne… jamais}}（從不）、{{ne… plus}}（不再）、{{ne… rien}}（什麼都不）。</p>
<div class="tip">口語裡法國人常常把 ne 省略：{{C'est pas grave.}}（沒關係。）聽得懂就好，自己寫的時候要寫完整。</div>
<div class="warn">✕ {{Je ne pas suis…}}（pas 放錯位置）<br>○ {{Je ne suis pas…}}（pas 放在動詞後面）<br>✕ {{Je n'ai pas une voiture.}}<br>○ {{Je n'ai pas de voiture.}}</div>`,
ex:[['Je ne suis pas fatigué.','我不累。'],['Je ne comprends pas.','我聽不懂。'],['Il n\'y a pas de problème.','沒問題。'],['Je n\'ai pas d\'argent.','我沒有錢。'],['Elle ne mange jamais de viande.','她從不吃肉。'],['Je n\'habite plus à Paris.','我不再住在巴黎了。']],
dr:[['把 Je parle anglais 改成否定。','{{Je ne parle pas anglais.}}'],['把 J\'ai des enfants 改成否定。','{{Je n\'ai pas d\'enfants.}}'],['「我什麼都不懂」怎麼說？','{{Je ne comprends rien.}}']]},

{t:'問句的三種問法', lv:'A1', goal:'會用三種方式問「是不是…？」，並回答 oui、non、si。',
body:`<p>法語問「是不是」的問句有三種，從最口語到最正式：</p>
<table class="tbl"><tr><th>方法</th><th>例子</th><th>用在哪裡</th></tr>
<tr><td>1. 句尾語調上揚</td><td>{{Vous parlez français ?}}</td><td>日常對話，最常用</td></tr>
<tr><td>2. 句首加 est-ce que</td><td>{{Est-ce que vous parlez français ?}}</td><td>口語、書面都可以</td></tr>
<tr><td>3. 主詞和動詞倒裝</td><td>{{Parlez-vous français ?}}</td><td>正式、書面</td></tr></table>
<div class="pat">{{Est-ce que}} ＋ 直述句 ＋ ?</div>
<p>{{est-ce que}} 本身沒有意思，就像中文句尾的「嗎」，只是放到句首。遇到母音縮成 {{est-ce qu'}}：{{Est-ce qu'il est là ?}}</p>
<h4>回答：oui、non 和 si</h4>
<p>用否定句問的時候，如果要回答「不，是有的」，要用 {{si}}，不能用 oui：</p>
<div class="pat">{{Tu n'as pas faim ?}}（你不餓嗎？）<br>— {{Si, j'ai faim.}}（不，我餓。）<br>— {{Non, je n'ai pas faim.}}（對，我不餓。）</div>
<div class="tip">倒裝時，如果動詞是母音結尾、主詞是 il／elle，中間要加 -t- 讓它好唸：{{A-t-il un frère ?}}</div>
<div class="warn">回答否定問句時，台灣人常照中文直覺答：<br>✕ {{Tu ne viens pas ? — Oui, je viens.}}<br>○ {{Tu ne viens pas ? — Si, je viens.}}（你不來嗎？—不，我會來。）</div>`,
ex:[['Vous êtes français ?','您是法國人嗎？'],['Est-ce que tu as faim ?','你餓了嗎？'],['Est-ce qu\'il y a un métro ici ?','這裡有地鐵嗎？'],['Parlez-vous anglais ?','您會說英文嗎？'],['Tu n\'es pas fatigué ? — Si, un peu.','你不累嗎？—不，有一點累。']],
dr:[['用 est-ce que 問「你是學生嗎？」','{{Est-ce que tu es étudiant ?}}'],['把 Vous avez une chambre 改成倒裝問句。','{{Avez-vous une chambre ?}}'],['「你不喜歡咖啡嗎？」—「不，我喜歡。」第二句要用 oui 還是 si？','用 {{si}}：{{Si, j\'aime le café.}}']]},

{t:'-er 動詞的現在式：parler', lv:'A1', goal:'會變化九成的法語動詞，說出「我說、你住、他喜歡」。',
body:`<p>法語九成的動詞都是 -er 結尾，而且變化規則完全一樣。學會這一課，就能用幾百個動詞！</p>
<p>方法：去掉 -er，加上字尾。</p>
<table class="tbl"><tr><th>主詞</th><th>字尾</th><th>parler（說）</th><th>唸法</th></tr>
<tr><td>{{je}}</td><td>-e</td><td>{{parle}}</td><td>ㄅㄚㄏㄌ</td></tr>
<tr><td>{{tu}}</td><td>-es</td><td>{{parles}}</td><td>ㄅㄚㄏㄌ</td></tr>
<tr><td>{{il／elle}}</td><td>-e</td><td>{{parle}}</td><td>ㄅㄚㄏㄌ</td></tr>
<tr><td>{{nous}}</td><td>-ons</td><td>{{parlons}}</td><td>ㄅㄚㄏ-ㄌㄛ（鼻音）</td></tr>
<tr><td>{{vous}}</td><td>-ez</td><td>{{parlez}}</td><td>ㄅㄚㄏ-ㄌㄝ</td></tr>
<tr><td>{{ils／elles}}</td><td>-ent</td><td>{{parlent}}</td><td>ㄅㄚㄏㄌ</td></tr></table>
<div class="tip">好消息：六個形式裡，有四個唸法完全一樣（parle、parles、parle、parlent）！-e、-es、-ent 都不發音，只有 nous 和 vous 聽得出不同。</div>
<h4>母音開頭的動詞</h4>
<p>{{aimer}}（喜歡）、{{habiter}}（住）：je 要縮成 j'，而且複數要連音：{{j'aime}}、{{nous‿aimons}}、{{ils‿habitent}}。</p>
<h4>法語沒有「進行式」</h4>
<p>{{Je parle}} 同時是「我說」和「我正在說」，不用另外加詞。</p>
<div class="warn">ils parlent 的 -ent 是最常被唸錯的地方：<br>✕ 唸成「ㄅㄚㄏ-ㄌㄤ」<br>○ 唸成「ㄅㄚㄏㄌ」，和 il parle 一樣</div>`,
ex:[['Je parle un peu français.','我會說一點法語。'],['Tu habites où ?','你住哪裡？'],['Elle aime le chocolat.','她喜歡巧克力。'],['Nous travaillons à Taipei.','我們在台北工作。'],['Vous regardez la télé ?','你們在看電視嗎？'],['Ils écoutent de la musique.','他們在聽音樂。']],
dr:[['變化 chercher（找）的 nous 形式。','{{nous cherchons}}'],['「我住在台北」怎麼說？','{{J\'habite à Taipei.}}'],['il parle 和 ils parlent 唸法一樣嗎？','一樣。-ent 不發音。']]},

{t:'形容詞：位置與陰陽性', lv:'A1', goal:'會描述人和東西，讓形容詞和名詞「配合」。',
body:`<p>法語的形容詞有兩個特點：<b>通常放在名詞後面</b>，而且要配合名詞的<b>陰陽性和單複數</b>。</p>
<div class="pat">名詞 ＋ 形容詞：{{un livre intéressant}}（一本有趣的書）</div>
<h4>變化規則</h4>
<table class="tbl"><tr><th></th><th>陽性</th><th>陰性（＋e）</th></tr>
<tr><td>單數</td><td>{{petit}}</td><td>{{petite}}</td></tr>
<tr><td>複數（＋s）</td><td>{{petits}}</td><td>{{petites}}</td></tr></table>
<p>加了 e 之後，前面的子音要唸出來：petit（ㄅㄜ-ㄉㄧ）→ petite（ㄅㄜ-ㄉㄧㄉ）。本來就是 e 結尾的不變：{{rouge}}、{{facile}}。</p>
<h4>特殊的陰性</h4>
<p>{{bon → bonne}}、{{gentil → gentille}}、{{heureux → heureuse}}、{{beau → belle}}、{{nouveau → nouvelle}}、{{vieux → vieille}}、{{blanc → blanche}}。</p>
<h4>放在名詞前面的 BAGS 形容詞</h4>
<p>表示 <b>B</b>eauty（美）、<b>A</b>ge（年齡）、<b>G</b>oodness（好壞）、<b>S</b>ize（大小）的少數短形容詞，放在名詞<b>前面</b>：{{un beau garçon}}、{{une petite maison}}、{{un bon restaurant}}、{{une jeune fille}}。</p>
<div class="warn">中文形容詞放前面，台灣人很容易照中文的順序：<br>✕ {{une rouge voiture}}<br>○ {{une voiture rouge}}（一輛紅色的車）</div>`,
ex:[['C\'est une ville très jolie.','這是一個很漂亮的城市。'],['Il est grand et gentil.','他又高又親切。'],['Elle est grande et gentille.','她又高又親切。'],['J\'ai une petite voiture blanche.','我有一輛白色的小車。'],['C\'est un bon restaurant.','這是一間好餐廳。'],['Les gâteaux sont délicieux.','這些蛋糕很好吃。']],
dr:[['「一棟大房子」怎麼說？（maison 陰性，grand 是 BAGS）','{{une grande maison}}'],['「她很高興」怎麼說？（content）','{{Elle est contente.}}'],['「一件黑色的裙子」怎麼說？（jupe 陰性）','{{une jupe noire}}']]},

{t:'數字 0～100', lv:'A1', goal:'會說價格、電話號碼和年齡，搞懂 70、80、90 的算法。',
body:`<p>0 到 69 都很規則，從 70 開始法語會用「算數」的方式說。</p>
<table class="tbl"><tr><th>數字</th><th>法語</th><th>數字</th><th>法語</th></tr>
<tr><td>1</td><td>{{un}}</td><td>11</td><td>{{onze}}</td></tr>
<tr><td>2</td><td>{{deux}}</td><td>12</td><td>{{douze}}</td></tr>
<tr><td>3</td><td>{{trois}}</td><td>16</td><td>{{seize}}</td></tr>
<tr><td>4</td><td>{{quatre}}</td><td>17</td><td>{{dix-sept}}</td></tr>
<tr><td>5</td><td>{{cinq}}</td><td>20</td><td>{{vingt}}</td></tr>
<tr><td>6</td><td>{{six}}</td><td>30</td><td>{{trente}}</td></tr>
<tr><td>7</td><td>{{sept}}</td><td>40</td><td>{{quarante}}</td></tr>
<tr><td>8</td><td>{{huit}}</td><td>50</td><td>{{cinquante}}</td></tr>
<tr><td>9</td><td>{{neuf}}</td><td>60</td><td>{{soixante}}</td></tr>
<tr><td>10</td><td>{{dix}}</td><td>100</td><td>{{cent}}</td></tr></table>
<h4>21、31…要加 et</h4>
<p>{{vingt et un}}（21）、{{trente et un}}（31）；其他用連字號：{{vingt-deux}}（22）。</p>
<h4>70、80、90：法語的算術</h4>
<div class="pat">70 ＝ 60＋10：{{soixante-dix}}<br>71 ＝ 60＋11：{{soixante et onze}}<br>80 ＝ 4×20：{{quatre-vingts}}<br>90 ＝ 4×20＋10：{{quatre-vingt-dix}}<br>99 ＝ 4×20＋19：{{quatre-vingt-dix-neuf}}</div>
<div class="tip">在比利時和瑞士，70 說 {{septante}}、90 說 {{nonante}}，簡單多了。但在法國一定要用上面的說法。</div>
<div class="warn">80 只有在「剛好 80」時才有 s：<br>✕ {{quatre-vingts-un}}<br>○ {{quatre-vingt-un}}（81）、{{quatre-vingts}}（80）</div>`,
ex:[['Ça coûte combien ?','這多少錢？'],['Ça fait quinze euros.','總共 15 歐元。'],['J\'ai trente-deux ans.','我 32 歲。'],['Soixante-quinze euros, s\'il vous plaît.','75 歐元，謝謝。'],['Quatre-vingt-dix-neuf centimes.','99 分。'],['Ma chambre, c\'est la quarante et un.','我的房間是 41 號。']],
dr:[['用法語說 72。','{{soixante-douze}}（60＋12）'],['用法語說 85。','{{quatre-vingt-cinq}}（4×20＋5）'],['用法語說 91。','{{quatre-vingt-onze}}（4×20＋11）']]},

{t:'aller（去）與 à、de 的縮合', lv:'A1', goal:'會說「我去咖啡館、我從台灣來」。',
body:`<p>{{aller}}（去）是 -er 結尾，但它是不規則動詞：</p>
<table class="tbl"><tr><th>主詞</th><th>aller</th></tr>
<tr><td>{{je}}</td><td>{{vais}}</td></tr><tr><td>{{tu}}</td><td>{{vas}}</td></tr><tr><td>{{il／elle}}</td><td>{{va}}</td></tr>
<tr><td>{{nous}}</td><td>{{allons}}</td></tr><tr><td>{{vous}}</td><td>{{allez}}</td></tr><tr><td>{{ils／elles}}</td><td>{{vont}}</td></tr></table>
<h4>à（到、在）＋ 冠詞</h4>
<p>{{à}} 遇到 le、les 會「黏」在一起，變成新的字：</p>
<table class="tbl"><tr><th>組合</th><th>變成</th><th>例子</th></tr>
<tr><td>à ＋ le</td><td>{{au}}</td><td>{{Je vais au cinéma.}}</td></tr>
<tr><td>à ＋ la</td><td>{{à la}}（不變）</td><td>{{Je vais à la gare.}}</td></tr>
<tr><td>à ＋ l'</td><td>{{à l'}}（不變）</td><td>{{Je vais à l'hôtel.}}</td></tr>
<tr><td>à ＋ les</td><td>{{aux}}</td><td>{{Je vais aux toilettes.}}</td></tr></table>
<h4>de（從、的）＋ 冠詞</h4>
<p>{{de}} 也一樣：de＋le＝{{du}}、de＋les＝{{des}}；de＋la、de＋l' 不變。{{Je viens du Japon.}}（我從日本來。）</p>
<h4>去城市、去國家</h4>
<p>城市用 {{à}}：{{à Paris}}。陰性國家用 {{en}}：{{en France}}；陽性國家用 {{au}}：{{au Japon}}；複數國家用 {{aux}}：{{aux États-Unis}}。台灣沒有冠詞時用 {{à Taïwan}}。</p>
<div class="warn">✕ {{Je vais à le cinéma.}}<br>○ {{Je vais au cinéma.}}<br>à 和 le 一定要合併，就像英文 do not 一定寫 don't 一樣自然。</div>`,
ex:[['Je vais au supermarché.','我去超市。'],['Tu vas à la plage ?','你要去海灘嗎？'],['Nous allons en France en juillet.','我們七月要去法國。'],['Ils vont aux États-Unis.','他們要去美國。'],['Je viens de Taïwan.','我從台灣來。'],['C\'est le livre du professeur.','這是老師的書。']],
dr:[['「我去博物館」怎麼說？（le musée）','{{Je vais au musée.}}'],['「他們去巴黎」怎麼說？','{{Ils vont à Paris.}}'],['de ＋ les 變成什麼？','{{des}}']]},

{t:'疑問詞：où、quand、comment、pourquoi…', lv:'A1', goal:'會問「在哪裡、什麼時候、怎麼、為什麼、多少」。',
body:`<table class="tbl"><tr><th>法語</th><th>中文</th><th>例子</th></tr>
<tr><td>{{où}}</td><td>哪裡</td><td>{{Où est la gare ?}}</td></tr>
<tr><td>{{quand}}</td><td>什麼時候</td><td>{{Quand est-ce que tu pars ?}}</td></tr>
<tr><td>{{comment}}</td><td>怎麼、如何</td><td>{{Comment tu t'appelles ?}}</td></tr>
<tr><td>{{pourquoi}}</td><td>為什麼</td><td>{{Pourquoi tu apprends le français ?}}</td></tr>
<tr><td>{{combien}}</td><td>多少</td><td>{{C'est combien ?}}</td></tr>
<tr><td>{{qui}}</td><td>誰</td><td>{{Qui est-ce ?}}</td></tr>
<tr><td>{{que／quoi}}</td><td>什麼</td><td>{{Qu'est-ce que c'est ?}}</td></tr>
<tr><td>{{quel／quelle}}</td><td>哪個</td><td>{{Quelle heure est-il ?}}</td></tr></table>
<h4>三種位置</h4>
<div class="pat">口語：{{Tu habites où ?}}（疑問詞放句尾）<br>標準：{{Où est-ce que tu habites ?}}<br>正式：{{Où habites-tu ?}}</div>
<p>回答「為什麼」用 {{parce que}}（因為）：{{Parce que j'aime la France.}}</p>
<p>{{quel}} 要配合名詞的陰陽性：{{quel jour}}（陽）、{{quelle heure}}（陰），唸法都一樣。</p>
<div class="tip">{{Qu'est-ce que c'est ?}}（這是什麼？）是一個整句記的固定說法，指著任何東西都能問。</div>
<div class="warn">「什麼」放在句尾時要用 quoi，不能用 que：<br>✕ {{Tu fais que ?}}<br>○ {{Tu fais quoi ?}}（你在做什麼？）／{{Qu'est-ce que tu fais ?}}</div>`,
ex:[['Où sont les toilettes ?','廁所在哪裡？'],['Comment allez-vous ?','您好嗎？'],['Combien de frères tu as ?','你有幾個兄弟？'],['Quand est-ce que le train part ?','火車什麼時候開？'],['Qu\'est-ce que vous voulez ?','您想要什麼？'],['Pourquoi pas ?','為什麼不呢？（好啊！）']],
dr:[['「你住哪裡？」用 est-ce que 的問法。','{{Où est-ce que tu habites ?}}'],['「現在幾點？」怎麼說？','{{Quelle heure est-il ?}}'],['回答「為什麼」要用哪個詞開頭？','{{parce que}}（因為）']]},

{t:'-ir、-re 動詞與 faire、prendre', lv:'A1', goal:'會變化第二組、第三組的常用動詞，說「我做、我搭、我點」。',
body:`<h4>第二組：-ir 動詞（finir 型）</h4>
<p>去掉 -ir，加上字尾。複數會多出 -iss-：</p>
<table class="tbl"><tr><th>主詞</th><th>finir（結束）</th><th>vendre（賣，-re 型）</th></tr>
<tr><td>{{je}}</td><td>{{finis}}</td><td>{{vends}}</td></tr>
<tr><td>{{tu}}</td><td>{{finis}}</td><td>{{vends}}</td></tr>
<tr><td>{{il／elle}}</td><td>{{finit}}</td><td>{{vend}}</td></tr>
<tr><td>{{nous}}</td><td>{{finissons}}</td><td>{{vendons}}</td></tr>
<tr><td>{{vous}}</td><td>{{finissez}}</td><td>{{vendez}}</td></tr>
<tr><td>{{ils／elles}}</td><td>{{finissent}}</td><td>{{vendent}}</td></tr></table>
<p>同類的：{{choisir}}（選擇）、{{réussir}}（成功）。-re 型：{{attendre}}（等）、{{répondre}}（回答）。</p>
<h4>兩個超常用的不規則動詞</h4>
<table class="tbl"><tr><th>主詞</th><th>faire（做）</th><th>prendre（拿、搭、點）</th></tr>
<tr><td>{{je}}</td><td>{{fais}}</td><td>{{prends}}</td></tr>
<tr><td>{{tu}}</td><td>{{fais}}</td><td>{{prends}}</td></tr>
<tr><td>{{il／elle}}</td><td>{{fait}}</td><td>{{prend}}</td></tr>
<tr><td>{{nous}}</td><td>{{faisons}}</td><td>{{prenons}}</td></tr>
<tr><td>{{vous}}</td><td>{{faites}}</td><td>{{prenez}}</td></tr>
<tr><td>{{ils／elles}}</td><td>{{font}}</td><td>{{prennent}}</td></tr></table>
<p>{{faire}} 用途很廣：{{faire du sport}}（運動）、{{faire les courses}}（買菜）、{{Il fait beau}}（天氣好）。{{prendre}} 用來點餐、搭車：{{Je prends un café.}}、{{Je prends le métro.}}</p>
<div class="tip">{{faisons}} 的 ai 唸成「ㄜ」，不唸「ㄝ」：ㄈㄜ-ㄗㄛ（鼻音）。</div>
<div class="warn">vous 的 faire 是 faites，不是規則變化：<br>✕ {{vous faisez}}<br>○ {{vous faites}}（同類的還有 {{vous êtes}}、{{vous dites}}）</div>`,
ex:[['Je finis le travail à six heures.','我六點下班。'],['Qu\'est-ce que tu fais ce soir ?','你今晚要做什麼？'],['Nous faisons une promenade.','我們在散步。'],['Je prends le métro.','我搭地鐵。'],['Vous prenez un dessert ?','您要點甜點嗎？'],['J\'attends le bus.','我在等公車。']],
dr:[['變化 choisir 的 nous 形式。','{{nous choisissons}}'],['「我點一杯茶」怎麼說？','{{Je prends un thé.}}'],['「您在做什麼？」怎麼說？','{{Qu\'est-ce que vous faites ?}}']]},

{t:'所有格：mon、ma、mes', lv:'A1', goal:'會說「我的、你的、他的」。',
body:`<p>法語的所有格要配合<b>後面名詞</b>的陰陽性和單複數，和「主人」是男是女無關。</p>
<table class="tbl stack"><tr><th>主人</th><th>陽性單數</th><th>陰性單數</th><th>複數</th></tr>
<tr><td>我的</td><td>{{mon}}</td><td>{{ma}}</td><td>{{mes}}</td></tr>
<tr><td>你的</td><td>{{ton}}</td><td>{{ta}}</td><td>{{tes}}</td></tr>
<tr><td>他的／她的</td><td>{{son}}</td><td>{{sa}}</td><td>{{ses}}</td></tr>
<tr><td>我們的</td><td>{{notre}}</td><td>{{notre}}</td><td>{{nos}}</td></tr>
<tr><td>您的／你們的</td><td>{{votre}}</td><td>{{votre}}</td><td>{{vos}}</td></tr>
<tr><td>他們的</td><td>{{leur}}</td><td>{{leur}}</td><td>{{leurs}}</td></tr></table>
<div class="pat">{{mon père}}（我的父親）　{{ma mère}}（我的母親）　{{mes parents}}（我的父母）</div>
<h4>母音開頭的陰性名詞用 mon</h4>
<p>為了好唸，陰性名詞如果是母音開頭，ma、ta、sa 要換成 {{mon、ton、son}}：{{mon amie}}（我的女性朋友）、{{mon école}}（我的學校）。</p>
<div class="warn">son／sa 看的是「東西」，不是「主人」：<br>他的媽媽、她的媽媽，都是 {{sa mère}}（mère 是陰性）<br>✕ 他的媽媽＝{{son mère}}（以為「他」是男生就用 son）<br>○ {{sa mère}}</div>`,
ex:[['C\'est mon frère.','這是我哥哥。'],['Ma sœur habite à Lyon.','我姊姊住在里昂。'],['Où sont mes clés ?','我的鑰匙在哪裡？'],['Comment s\'appelle ton ami ?','你朋友叫什麼名字？'],['Voici notre chambre.','這是我們的房間。'],['Votre passeport, s\'il vous plaît.','請出示您的護照。']],
dr:[['「我的車」怎麼說？（voiture 陰性）','{{ma voiture}}'],['「他的妹妹」怎麼說？','{{sa sœur}}'],['「我的學校」為什麼是 mon école？','{{école}} 是母音開頭，為了好唸，ma 改成 {{mon}}。']]},

{t:'部分冠詞：du、de la（一些）', lv:'A1', goal:'會在餐廳和市場說「我要一些麵包、一些水」。',
body:`<p>中文說「我要喝水」，不用說喝多少。法語卻一定要在「數不清的東西」前面加一個<b>部分冠詞</b>，意思是「一些、一部分」。</p>
<table class="tbl"><tr><th></th><th>部分冠詞</th><th>例子</th></tr>
<tr><td>陽性</td><td>{{du}}</td><td>{{du pain}}（一些麵包）</td></tr>
<tr><td>陰性</td><td>{{de la}}</td><td>{{de la confiture}}（一些果醬）</td></tr>
<tr><td>母音開頭</td><td>{{de l'}}</td><td>{{de l'eau}}（一些水）</td></tr>
<tr><td>複數</td><td>{{des}}</td><td>{{des pâtes}}（一些義大利麵）</td></tr></table>
<h4>三種冠詞怎麼選？</h4>
<ul><li><b>喜歡、討厭</b>（泛指這類東西）：用 le／la。{{J'aime le café.}}（我喜歡咖啡。）</li><li><b>吃、喝、買一些</b>：用部分冠詞。{{Je bois du café.}}（我喝咖啡。）</li><li><b>數得出一個</b>：用 un／une。{{Je prends un café.}}（我點一杯咖啡。）</li></ul>
<h4>否定和數量：一律變成 de</h4>
<p>否定句和數量詞後面，du、de la、des 都變成 {{de}}：{{Je ne bois pas de café.}}、{{beaucoup de sucre}}（很多糖）、{{un peu de lait}}（一點牛奶）、{{un kilo de pommes}}（一公斤蘋果）。</p>
<div class="warn">✕ {{Je mange pain.}}（漏掉冠詞）<br>✕ {{J'aime du chocolat.}}（「喜歡」要用 le）<br>○ {{Je mange du pain.}}　○ {{J'aime le chocolat.}}</div>`,
ex:[['Je voudrais du pain, s\'il vous plaît.','請給我一些麵包。'],['Tu veux de l\'eau ?','你要喝水嗎？'],['Il y a de la soupe ?','有湯嗎？'],['Je ne mange pas de viande.','我不吃肉。'],['Un kilo de tomates, s\'il vous plaît.','請給我一公斤番茄。'],['J\'aime le fromage, alors je mange du fromage tous les jours.','我喜歡起司，所以我每天都吃起司。']],
dr:[['「我喝牛奶」怎麼說？（le lait）','{{Je bois du lait.}}'],['「我不喝酒」怎麼說？（le vin）','{{Je ne bois pas de vin.}}'],['「我喜歡茶」要用 du thé 還是 le thé？','{{le thé}}：{{J\'aime le thé.}}（喜歡、討厭用定冠詞）']]},

{t:'時間、日期與天氣', lv:'A1', goal:'會問幾點、說日期，並聊天氣。',
body:`<h4>幾點</h4>
<div class="pat">{{Quelle heure est-il ?}}（現在幾點？）<br>{{Il est trois heures.}}（三點。）<br>{{Il est trois heures et quart.}}（三點十五分。）<br>{{Il est trois heures et demie.}}（三點半。）<br>{{Il est quatre heures moins le quart.}}（四點差十五分＝三點四十五分。）</div>
<p>正式場合（火車、電視）用 24 小時制：{{Le train part à quinze heures trente.}}（火車 15:30 開。）</p>
<h4>日期</h4>
<p>法語日期的順序是「日、月、年」，前面加 {{le}}：{{le 14 juillet}}（7 月 14 日）。只有每月一號用序數：{{le premier mai}}（5 月 1 日）。星期和月份<b>小寫</b>。</p>
<div class="pat">{{Nous sommes le combien ?}}／{{On est quel jour ?}}（今天幾號／星期幾？）<br>{{On est lundi.}}（今天星期一。）</div>
<p>星期前面加 le 表示「每」：{{le lundi}}＝每個星期一；不加則是「這個」：{{lundi}}＝這個星期一。</p>
<h4>天氣：用 il fait</h4>
<div class="pat">{{Il fait beau.}}（天氣好）{{Il fait chaud／froid.}}（熱／冷）<br>{{Il pleut.}}（下雨）{{Il neige.}}（下雪）{{Il y a du vent.}}（有風）</div>
<div class="warn">「在」幾點用 {{à}}，「在」星期幾不用介系詞：<br>✕ {{à lundi}}（不能這樣說「在星期一」）<br>○ {{à dix heures}}（在十點）、{{lundi}}（在星期一）。注意 {{À lundi !}} 是道別語「星期一見」，意思不同。</div>`,
ex:[['Il est midi.','現在中午十二點。'],['Le cours commence à neuf heures.','課九點開始。'],['On se voit samedi ?','我們星期六見面好嗎？'],['Mon anniversaire, c\'est le 3 octobre.','我的生日是 10 月 3 日。'],['Il fait très chaud aujourd\'hui.','今天很熱。'],['Il pleut depuis ce matin.','從早上就一直下雨。']],
dr:[['用法語說「兩點半」。','{{Il est deux heures et demie.}}'],['用法語說「5 月 1 日」。','{{le premier mai}}'],['「天氣很冷」怎麼說？','{{Il fait froid.}}']]},

{t:'近未來式：aller ＋ 動詞原形', lv:'A1', goal:'會說「我等一下要去…、明天要做…」。',
body:`<p>說未來最簡單的方法，和英文的 be going to 一樣：用 {{aller}} 的現在式，後面加<b>動詞原形</b>。</p>
<div class="pat">主詞 ＋ aller（現在式）＋ 動詞原形</div>
<table class="tbl"><tr><th>主詞</th><th>例子</th><th>中文</th></tr>
<tr><td>{{je}}</td><td>{{Je vais manger.}}</td><td>我要去吃了。</td></tr>
<tr><td>{{tu}}</td><td>{{Tu vas voir.}}</td><td>你等著看。</td></tr>
<tr><td>{{il／elle}}</td><td>{{Il va pleuvoir.}}</td><td>快下雨了。</td></tr>
<tr><td>{{nous}}</td><td>{{Nous allons partir.}}</td><td>我們要出發了。</td></tr>
<tr><td>{{vous}}</td><td>{{Vous allez aimer.}}</td><td>你們會喜歡的。</td></tr>
<tr><td>{{ils／elles}}</td><td>{{Ils vont arriver.}}</td><td>他們快到了。</td></tr></table>
<h4>否定</h4>
<p>ne… pas 夾住 aller，不是夾住原形動詞：{{Je ne vais pas sortir ce soir.}}（我今晚不出門。）</p>
<div class="tip">常和這些時間詞一起用：{{ce soir}}（今晚）、{{demain}}（明天）、{{ce week-end}}（這個週末）、{{la semaine prochaine}}（下週）。</div>
<div class="warn">後面的動詞一定是原形：<br>✕ {{Je vais mange.}}<br>○ {{Je vais manger.}}<br>✕ {{Je vais ne pas sortir.}}<br>○ {{Je ne vais pas sortir.}}</div>`,
ex:[['Je vais visiter le Louvre demain.','我明天要去參觀羅浮宮。'],['Qu\'est-ce que tu vas faire ce week-end ?','你這個週末要做什麼？'],['Nous allons prendre un taxi.','我們要搭計程車。'],['Le film va commencer.','電影快開始了。'],['Elle ne va pas venir.','她不會來。'],['Ils vont voyager en Italie cet été.','他們今年夏天要去義大利旅行。']],
dr:[['「我要學法語」怎麼說？（apprendre）','{{Je vais apprendre le français.}}'],['把 Nous allons dîner au restaurant 改成否定。','{{Nous n\'allons pas dîner au restaurant.}}'],['「快下雪了」怎麼說？（neiger）','{{Il va neiger.}}']]},

{t:'vouloir、pouvoir、devoir：想要、可以、必須', lv:'A1', goal:'會禮貌地提出要求、問「可以…嗎？」和說「我必須…」。',
body:`<p>這三個動詞後面都接<b>動詞原形</b>，是日常對話的萬用工具。</p>
<table class="tbl stack"><tr><th>主詞</th><th>vouloir（想要）</th><th>pouvoir（可以）</th><th>devoir（必須）</th></tr>
<tr><td>{{je}}</td><td>{{veux}}</td><td>{{peux}}</td><td>{{dois}}</td></tr>
<tr><td>{{tu}}</td><td>{{veux}}</td><td>{{peux}}</td><td>{{dois}}</td></tr>
<tr><td>{{il／elle}}</td><td>{{veut}}</td><td>{{peut}}</td><td>{{doit}}</td></tr>
<tr><td>{{nous}}</td><td>{{voulons}}</td><td>{{pouvons}}</td><td>{{devons}}</td></tr>
<tr><td>{{vous}}</td><td>{{voulez}}</td><td>{{pouvez}}</td><td>{{devez}}</td></tr>
<tr><td>{{ils／elles}}</td><td>{{veulent}}</td><td>{{peuvent}}</td><td>{{doivent}}</td></tr></table>
<div class="pat">{{Je veux partir.}}（我想走了。）<br>{{Vous pouvez répéter ?}}（您可以再說一次嗎？）<br>{{Je dois travailler.}}（我必須工作。）</div>
<h4>禮貌一點：je voudrais</h4>
<p>{{Je veux}} 對店員說會像小孩子吵著要東西。點餐、買東西請用 {{Je voudrais…}}（我想要…），是 vouloir 的條件式，第 26 課會詳細教。</p>
<h4>Est-ce que je peux… ?</h4>
<p>問「我可以…嗎？」：{{Est-ce que je peux payer par carte ?}}（我可以刷卡嗎？）</p>
<div class="warn">對店員直接說 je veux 很不禮貌：<br>✕ {{Je veux un café.}}<br>○ {{Je voudrais un café, s'il vous plaît.}}</div>`,
ex:[['Je voudrais une chambre pour deux nuits.','我想要一間房間，住兩晚。'],['Tu veux venir avec nous ?','你想跟我們一起來嗎？'],['Est-ce que je peux entrer ?','我可以進去嗎？'],['Vous pouvez parler plus lentement ?','您可以說慢一點嗎？'],['Nous devons partir à huit heures.','我們必須八點出發。'],['On ne peut pas fumer ici.','這裡不能抽菸。']],
dr:[['「您可以幫我嗎？」怎麼說？（aider）','{{Vous pouvez m\'aider ?}}'],['禮貌地說「我想要一杯水」。','{{Je voudrais un verre d\'eau, s\'il vous plaît.}}'],['「他們必須工作」怎麼說？','{{Ils doivent travailler.}}']]},

{t:'祈使句：請…、我們…吧', lv:'A1', goal:'會下指令、給建議，看得懂路標和告示。',
body:`<p>祈使句就是把主詞拿掉，直接用動詞。只有三種形式：tu、nous、vous。</p>
<table class="tbl stack"><tr><th>對象</th><th>parler</th><th>finir</th><th>aller</th></tr>
<tr><td>對你（tu）</td><td>{{Parle !}}</td><td>{{Finis !}}</td><td>{{Va !}}</td></tr>
<tr><td>我們…吧（nous）</td><td>{{Parlons !}}</td><td>{{Finissons !}}</td><td>{{Allons !}}</td></tr>
<tr><td>對您、你們（vous）</td><td>{{Parlez !}}</td><td>{{Finissez !}}</td><td>{{Allez !}}</td></tr></table>
<div class="tip">-er 動詞的 tu 形式要拿掉 s：{{Tu parles}} → {{Parle !}}。其他動詞保留 s：{{Tu finis}} → {{Finis !}}</div>
<h4>否定的祈使句</h4>
<p>用 ne… pas 夾住動詞：{{Ne parle pas !}}（別說話！）、{{Ne touchez pas.}}（請勿觸摸。）</p>
<h4>特別的祈使句</h4>
<p>être：{{sois、soyons、soyez}}（{{Soyez prudents !}} 請小心！）；avoir：{{aie、ayons、ayez}}（{{N'aie pas peur !}} 別怕！）。</p>
<p>問路時聽到的指示幾乎都是祈使句：{{Tournez à gauche.}}（左轉。）{{Allez tout droit.}}（直走。）{{Prenez la deuxième rue.}}（走第二條街。）</p>
<div class="warn">✕ {{Parles plus lentement !}}（-er 動詞的 tu 祈使句不加 s）<br>○ {{Parle plus lentement !}}<br>對陌生人要用 vous 形式，並加上 s'il vous plaît：{{Parlez plus lentement, s'il vous plaît.}}</div>`,
ex:[['Tournez à droite, s\'il vous plaît.','請右轉。'],['Allons au café !','我們去咖啡館吧！'],['Attends une minute !','等一下！'],['Ne mange pas trop vite.','不要吃太快。'],['Prenez la ligne 4.','請搭四號線。'],['Bonne journée, soyez prudents !','祝你們有美好的一天，請小心！']],
dr:[['對朋友說「看！」（regarder）','{{Regarde !}}'],['對陌生人說「請直走」。','{{Allez tout droit, s\'il vous plaît.}}'],['說「我們走吧！」（partir）','{{Partons !}}']]},

{t:'複合過去式（一）：avoir ＋ 過去分詞', lv:'A2', goal:'會說「我吃了、我看過、我去年買了…」，描述已經發生的事。',
body:`<p>法語口語最常用的過去式叫做<b>複合過去式（passé composé）</b>。它由兩部分組成：</p>
<div class="pat">主詞 ＋ avoir（現在式）＋ 過去分詞</div>
<p>{{J'ai mangé.}}（我吃了。）結構和英文的 I have eaten 很像，但意思就是一般的過去式。</p>
<h4>過去分詞怎麼做</h4>
<table class="tbl"><tr><th>動詞類型</th><th>規則</th><th>例子</th></tr>
<tr><td>-er</td><td>→ -é</td><td>{{parler → parlé}}、{{manger → mangé}}</td></tr>
<tr><td>-ir（finir 型）</td><td>→ -i</td><td>{{finir → fini}}、{{choisir → choisi}}</td></tr>
<tr><td>-re</td><td>→ -u</td><td>{{vendre → vendu}}、{{attendre → attendu}}</td></tr></table>
<h4>要背的不規則過去分詞</h4>
<p>{{avoir → eu}}、{{être → été}}、{{faire → fait}}、{{prendre → pris}}、{{voir → vu}}、{{boire → bu}}、{{lire → lu}}、{{dire → dit}}、{{écrire → écrit}}、{{mettre → mis}}、{{pouvoir → pu}}、{{vouloir → voulu}}、{{devoir → dû}}、{{ouvrir → ouvert}}。</p>
<h4>否定</h4>
<p>ne… pas 夾住 avoir：{{Je n'ai pas mangé.}}（我沒吃。）</p>
<div class="tip">-er 動詞的原形和過去分詞唸法一樣（parler、parlé 都唸 ㄅㄚㄏ-ㄌㄝ），聽的時候要靠前面的 ai、as、a 分辨。</div>
<div class="warn">否定時 pas 的位置：<br>✕ {{Je n'ai mangé pas.}}<br>○ {{Je n'ai pas mangé.}}（pas 放在 avoir 後面、過去分詞前面）</div>`,
ex:[['Hier, j\'ai visité le musée d\'Orsay.','我昨天參觀了奧賽美術館。'],['Tu as déjà mangé ?','你吃過了嗎？'],['Nous avons pris le train.','我們搭了火車。'],['Elle a fini ses devoirs.','她寫完功課了。'],['J\'ai vu un bon film.','我看了一部好電影。'],['Je n\'ai pas compris.','我沒聽懂。']],
dr:[['「我買了一本書」怎麼說？（acheter）','{{J\'ai acheté un livre.}}'],['faire 的過去分詞是？','{{fait}}'],['把 Il a bu du café 改成否定。','{{Il n\'a pas bu de café.}}']]},

{t:'複合過去式（二）：用 être 的動詞', lv:'A2', goal:'會說「我去了、我到了、她出生在…」，並讓過去分詞配合主詞。',
body:`<p>大部分動詞用 avoir，但有一群和「移動、改變狀態」有關的動詞要用 {{être}}：</p>
<div class="pat">主詞 ＋ être（現在式）＋ 過去分詞（配合主詞）</div>
<h4>用 être 的動詞（可以想成一棟房子裡的動作）</h4>
<p>{{aller}}（去）↔ {{venir}}（來）、{{arriver}}（到達）↔ {{partir}}（離開）、{{entrer}}（進入）↔ {{sortir}}（出去）、{{monter}}（上去）↔ {{descendre}}（下去）、{{naître}}（出生）↔ {{mourir}}（死）、{{rester}}（停留）、{{tomber}}（跌倒）、{{rentrer}}（回家）、{{revenir}}（回來）、{{devenir}}（變成）。另外，所有反身動詞（第 21 課）也都用 être。</p>
<h4>過去分詞要配合主詞</h4>
<table class="tbl"><tr><th>主詞</th><th>aller</th></tr>
<tr><td>{{je}}</td><td>{{suis allé(e)}}</td></tr>
<tr><td>{{tu}}</td><td>{{es allé(e)}}</td></tr>
<tr><td>{{il／elle}}</td><td>{{est allé／allée}}</td></tr>
<tr><td>{{nous}}</td><td>{{sommes allé(e)s}}</td></tr>
<tr><td>{{vous}}</td><td>{{êtes allé(e)(s)}}</td></tr>
<tr><td>{{ils／elles}}</td><td>{{sont allés／allées}}</td></tr></table>
<p>主詞是女生加 e，複數加 s。這些字母都不發音，所以只影響寫法。</p>
<div class="tip">monter、descendre、sortir、rentrer 後面如果接受詞，就改用 avoir：{{Je suis sorti.}}（我出門了。）／{{J'ai sorti la poubelle.}}（我把垃圾拿出去了。）</div>
<div class="warn">台灣人很容易全部用 avoir：<br>✕ {{J'ai allé à Paris.}}<br>○ {{Je suis allé à Paris.}}（女生寫 {{Je suis allée à Paris.}}）</div>`,
ex:[['Je suis arrivé à Paris hier soir.','我昨晚到了巴黎。'],['Elle est partie à huit heures.','她八點出發了。'],['Nous sommes restés trois jours à Nice.','我們在尼斯待了三天。'],['Tu es déjà allé en France ?','你去過法國嗎？'],['Il est tombé dans la rue.','他在街上跌倒了。'],['Je suis né à Taipei.','我出生在台北。']],
dr:[['「她來了」怎麼說？（venir）','{{Elle est venue.}}'],['「我們（全是女生）出去了」怎麼說？','{{Nous sommes sorties.}}'],['aller 的複合過去式用 avoir 還是 être？','用 {{être}}：{{je suis allé(e)}}']]},

{t:'反身動詞：se lever（起床）', lv:'A2', goal:'會描述一天的作息：起床、洗澡、穿衣服、睡覺。',
body:`<p>反身動詞的動作「回到自己身上」：{{se laver}} 是「洗自己」＝洗澡。動詞前面要加一個<b>反身代名詞</b>，跟著主詞變。</p>
<table class="tbl"><tr><th>主詞</th><th>反身代名詞</th><th>se lever（起床）</th></tr>
<tr><td>{{je}}</td><td>{{me}}</td><td>{{je me lève}}</td></tr>
<tr><td>{{tu}}</td><td>{{te}}</td><td>{{tu te lèves}}</td></tr>
<tr><td>{{il／elle}}</td><td>{{se}}</td><td>{{il se lève}}</td></tr>
<tr><td>{{nous}}</td><td>{{nous}}</td><td>{{nous nous levons}}</td></tr>
<tr><td>{{vous}}</td><td>{{vous}}</td><td>{{vous vous levez}}</td></tr>
<tr><td>{{ils／elles}}</td><td>{{se}}</td><td>{{ils se lèvent}}</td></tr></table>
<p>遇到母音，me、te、se 縮成 {{m'、t'、s'}}：{{je m'appelle}}（我名叫）、{{il s'habille}}（他穿衣服）。</p>
<h4>常用的反身動詞</h4>
<p>{{se réveiller}}（醒來）、{{se lever}}（起床）、{{se laver}}（洗澡）、{{s'habiller}}（穿衣服）、{{se promener}}（散步）、{{se coucher}}（上床）、{{s'appeler}}（名叫）、{{se reposer}}（休息）。</p>
<h4>否定與過去式</h4>
<p>否定：ne 放在反身代名詞前面：{{Je ne me lève pas tôt.}}<br>過去式一律用 être：{{Je me suis levé(e) à sept heures.}}（我七點起床。）</p>
<div class="warn">✕ {{Je lève à sept heures.}}（意思變成「我在七點舉起…」）<br>○ {{Je me lève à sept heures.}}<br>✕ {{Je ne lève me pas.}}<br>○ {{Je ne me lève pas.}}</div>`,
ex:[['Comment tu t\'appelles ?','你叫什麼名字？'],['Je m\'appelle Marie.','我叫瑪莉。'],['Je me réveille à six heures et demie.','我六點半醒來。'],['Il se douche le soir.','他晚上洗澡。'],['On se promène au parc ?','我們去公園散步好嗎？'],['Je me suis couché très tard hier.','我昨天很晚才睡。']],
dr:[['「我們十一點上床睡覺」怎麼說？（se coucher）','{{Nous nous couchons à onze heures.}}'],['「她叫蘇菲」怎麼說？','{{Elle s\'appelle Sophie.}}'],['反身動詞的複合過去式用 avoir 還是 être？','一律用 {{être}}：{{je me suis levé(e)}}']]},

{t:'受詞代名詞：le、la、lui、leur', lv:'A2', goal:'會用代名詞代替前面說過的人或東西，不必每次重複。',
body:`<p>中文說「我買了它」，法語會把「它」放到<b>動詞前面</b>：{{Je le prends.}}（我買它。）</p>
<h4>直接受詞（動詞後面直接接東西或人）</h4>
<table class="tbl"><tr><th>中文</th><th>代名詞</th><th>例子</th></tr>
<tr><td>我</td><td>{{me（m'）}}</td><td>{{Tu me comprends ?}}（你懂我嗎？）</td></tr>
<tr><td>你</td><td>{{te（t'）}}</td><td>{{Je t'aime.}}（我愛你。）</td></tr>
<tr><td>他、它（陽）</td><td>{{le（l'）}}</td><td>{{Le pain ? Je le prends.}}</td></tr>
<tr><td>她、它（陰）</td><td>{{la（l'）}}</td><td>{{La robe ? Je la prends.}}</td></tr>
<tr><td>他們、它們</td><td>{{les}}</td><td>{{Les clés ? Je les ai.}}</td></tr></table>
<h4>間接受詞（動詞＋à＋人）</h4>
<p>對「人」說話、給東西、打電話時，法語用 {{à}}：{{parler à}}、{{donner à}}、{{téléphoner à}}。這時代名詞用 {{lui}}（給他／她）和 {{leur}}（給他們）：{{Je lui téléphone.}}（我打電話給他。）</p>
<div class="pat">主詞 ＋（ne）＋ 代名詞 ＋ 動詞（＋ pas）</div>
<p>和原形動詞一起時，代名詞放在原形動詞前面：{{Je vais le faire.}}（我會去做。）</p>
<div class="warn">代名詞不能照中文、英文放在動詞後面：<br>✕ {{J'aime le.}}／✕ {{Je prends la.}}<br>○ {{Je l'aime.}}／○ {{Je la prends.}}</div>`,
ex:[['Ce pull, je le prends.','這件毛衣，我要買。'],['Tu connais Marie ? — Oui, je la connais.','你認識瑪莉嗎？—認識，我認識她。'],['Je ne les trouve pas.','我找不到它們。'],['Je lui donne un cadeau.','我送他一份禮物。'],['Tu peux m\'aider ?','你可以幫我嗎？'],['Je vais leur écrire.','我會寫信給他們。']],
dr:[['用代名詞回答：Tu regardes la télé ? — Oui, je ___ regarde.','{{la}}：{{Oui, je la regarde.}}'],['用代名詞改寫：Je téléphone à mon père.','{{Je lui téléphone.}}'],['把 Je prends le métro 中的 le métro 換成代名詞。','{{Je le prends.}}']]},

{t:'y 和 en：那裡、一些', lv:'A2', goal:'會說「我去那裡、我要一些、我有兩個」。',
body:`<h4>y：代替地點（那裡）</h4>
<p>{{y}} 代替「à＋地點」或「en＋地點」，放在動詞前面：</p>
<div class="pat">{{Tu vas à Paris ? — Oui, j'y vais demain.}}（你要去巴黎嗎？—對，我明天去那裡。）</div>
<p>固定說法：{{On y va !}}（我們走吧！）、{{Il y a…}}（有…）。</p>
<h4>en：代替數量（一些、其中的…）</h4>
<p>{{en}} 代替「de＋東西」，也就是 du、de la、des 或數量詞後面的名詞：</p>
<div class="pat">{{Tu veux du café ? — Oui, j'en veux.}}（你要咖啡嗎？—好，我要一些。）<br>{{Tu as des frères ? — Oui, j'en ai deux.}}（你有兄弟嗎？—有，我有兩個。）</div>
<p>說數量時，數字要放在句尾：{{J'en ai deux.}}、{{J'en voudrais un kilo.}}（我想要一公斤。）</p>
<div class="tip">在市場買東西很常用：{{Des pommes ? J'en prends trois.}}（蘋果嗎？我買三顆。）</div>
<div class="warn">回答數量時，台灣人常常漏掉 en：<br>✕ {{Tu as des enfants ? — Oui, j'ai deux.}}<br>○ {{Oui, j'en ai deux.}}（法語一定要有 en 代替「孩子」）</div>`,
ex:[['Tu connais Lyon ? — Oui, j\'y suis allé l\'année dernière.','你知道里昂嗎？—知道，我去年去過那裡。'],['On y va ?','我們走吧？'],['Il reste du pain ? — Non, il n\'y en a plus.','還有麵包嗎？—沒了，一個都不剩。'],['Des croissants ? J\'en voudrais quatre.','可頌嗎？我想要四個。'],['Tu bois du vin ? — Non, je n\'en bois pas.','你喝酒嗎？—不，我不喝。']],
dr:[['用 y 回答：Tu vas au cinéma ce soir ? — Oui, …','{{Oui, j\'y vais.}}'],['用 en 回答：Vous avez des enfants ? — Oui, (3)','{{Oui, j\'en ai trois.}}'],['「我們走吧！」怎麼說？','{{On y va !}}']]},

{t:'未完成過去式：以前常常…、當時正在…', lv:'A2', goal:'會描述過去的習慣和背景，並分辨它和複合過去式。',
body:`<p>法語有兩種主要的過去式，分工很清楚：</p>
<table class="tbl"><tr><th>複合過去式</th><th>未完成過去式（imparfait）</th></tr>
<tr><td>發生了一次、已經完成的事件</td><td>過去的習慣、狀態、背景描述</td></tr>
<tr><td>像照片：「咔嚓」一個動作</td><td>像影片的背景：持續在進行</td></tr>
<tr><td>{{J'ai mangé une pomme.}}（我吃了一顆蘋果。）</td><td>{{Je mangeais une pomme.}}（我當時正在吃蘋果。）</td></tr></table>
<h4>變化方法（只有一個例外）</h4>
<p>用現在式 nous 的形式，去掉 -ons，加上字尾：</p>
<div class="pat">{{nous parlons}} → {{parl-}} ＋ {{-ais, -ais, -ait, -ions, -iez, -aient}}</div>
<table class="tbl"><tr><th>主詞</th><th>parler</th><th>faire（nous faisons）</th></tr>
<tr><td>{{je}}</td><td>{{parlais}}</td><td>{{faisais}}</td></tr>
<tr><td>{{tu}}</td><td>{{parlais}}</td><td>{{faisais}}</td></tr>
<tr><td>{{il／elle}}</td><td>{{parlait}}</td><td>{{faisait}}</td></tr>
<tr><td>{{nous}}</td><td>{{parlions}}</td><td>{{faisions}}</td></tr>
<tr><td>{{vous}}</td><td>{{parliez}}</td><td>{{faisiez}}</td></tr>
<tr><td>{{ils／elles}}</td><td>{{parlaient}}</td><td>{{faisaient}}</td></tr></table>
<p>唯一的例外是 être：字根是 {{ét-}}：{{j'étais}}、{{c'était}}（那時候是…）。</p>
<h4>兩個一起用</h4>
<div class="pat">{{Je dormais quand le téléphone a sonné.}}（電話響的時候，我正在睡覺。）<br>背景（imparfait）＋ 突然發生的事（複合過去式）</div>
<div class="warn">描述過去的天氣、心情、樣子，要用未完成過去式：<br>✕ {{Hier, il a fait beau et j'ai été content.}}（文法上可以，但聽起來很不自然）<br>○ {{Hier, il faisait beau et j'étais content.}}</div>`,
ex:[['Quand j\'étais petit, j\'habitais à Tainan.','我小時候住在台南。'],['C\'était très bon !','那時候很好吃！（吃完後稱讚）'],['Il faisait froid ce jour-là.','那天很冷。'],['Avant, je buvais beaucoup de café.','我以前喝很多咖啡。'],['Nous regardions la télé quand il est arrivé.','他到的時候，我們正在看電視。']],
dr:[['finir 的 nous 是 finissons，那 je 的未完成過去式是？','{{je finissais}}'],['「那時候很棒」怎麼說？','{{C\'était super.}}'],['「我在睡覺時，她打電話來了」：哪個動作用 imparfait？','「在睡覺」用 imparfait：{{Je dormais quand elle a téléphoné.}}']]},

{t:'簡單未來式：我將會…', lv:'A2', goal:'會說計畫和預測：「明年我會去法國、明天會下雨」。',
body:`<p>除了近未來式（aller＋原形），法語還有一個「真正的」未來式。它比較正式，也用在比較遠、比較不確定的未來。</p>
<h4>變化方法：原形＋字尾</h4>
<p>直接用動詞原形當字根（-re 動詞去掉最後的 e），加上字尾：</p>
<div class="pat">{{-ai, -as, -a, -ons, -ez, -ont}}（就是 avoir 的現在式！）</div>
<table class="tbl"><tr><th>主詞</th><th>parler</th><th>finir</th><th>prendre</th></tr>
<tr><td>{{je}}</td><td>{{parlerai}}</td><td>{{finirai}}</td><td>{{prendrai}}</td></tr>
<tr><td>{{tu}}</td><td>{{parleras}}</td><td>{{finiras}}</td><td>{{prendras}}</td></tr>
<tr><td>{{il／elle}}</td><td>{{parlera}}</td><td>{{finira}}</td><td>{{prendra}}</td></tr>
<tr><td>{{nous}}</td><td>{{parlerons}}</td><td>{{finirons}}</td><td>{{prendrons}}</td></tr>
<tr><td>{{vous}}</td><td>{{parlerez}}</td><td>{{finirez}}</td><td>{{prendrez}}</td></tr>
<tr><td>{{ils／elles}}</td><td>{{parleront}}</td><td>{{finiront}}</td><td>{{prendront}}</td></tr></table>
<h4>不規則的字根（字尾一樣）</h4>
<p>{{être → ser-}}、{{avoir → aur-}}、{{aller → ir-}}、{{faire → fer-}}、{{venir → viendr-}}、{{pouvoir → pourr-}}、{{vouloir → voudr-}}、{{voir → verr-}}、{{savoir → saur-}}、{{devoir → devr-}}。</p>
<div class="tip">「如果…，就會…」：{{Si}} ＋ 現在式，＋ 未來式。{{S'il pleut, je resterai à la maison.}}（如果下雨，我就待在家。）</div>
<div class="warn">si（如果）後面不能用未來式：<br>✕ {{S'il pleuvra, je resterai à la maison.}}<br>○ {{S'il pleut, je resterai à la maison.}}</div>`,
ex:[['L\'année prochaine, j\'irai en France.','明年我會去法國。'],['Demain, il fera beau.','明天天氣會很好。'],['Nous serons là à huit heures.','我們八點會到。'],['Tu viendras avec nous ?','你會跟我們一起來嗎？'],['Je t\'appellerai ce soir.','我今晚會打電話給你。'],['Si tu as le temps, on visitera le château.','如果你有時間，我們就去參觀城堡。']],
dr:[['parler 的 nous 未來式是？','{{nous parlerons}}'],['「我會有時間」怎麼說？（avoir）','{{J\'aurai le temps.}}'],['「如果明天下雨，我們會去博物館」怎麼說？','{{S\'il pleut demain, nous irons au musée.}}']]},

{t:'比較級、最高級與禮貌條件式', lv:'A2', goal:'會比較兩樣東西、說「最…」，並用 je voudrais 禮貌地請求。',
body:`<h4>比較級</h4>
<table class="tbl"><tr><th>意思</th><th>句型</th><th>例子</th></tr>
<tr><td>比較…</td><td>{{plus}} ＋ 形容詞 ＋ {{que}}</td><td>{{Paris est plus grand que Lyon.}}</td></tr>
<tr><td>一樣…</td><td>{{aussi}} ＋ 形容詞 ＋ {{que}}</td><td>{{Il est aussi grand que moi.}}</td></tr>
<tr><td>比較不…</td><td>{{moins}} ＋ 形容詞 ＋ {{que}}</td><td>{{C'est moins cher que l'hôtel.}}</td></tr></table>
<p>例外：bon（好）的比較級是 {{meilleur}}（更好），不能說 plus bon：{{Ce gâteau est meilleur.}}</p>
<h4>最高級</h4>
<p>比較級前面加 le／la／les：{{C'est le plus beau musée de Paris.}}（這是巴黎最美的博物館。）{{C'est la meilleure boulangerie du quartier.}}</p>
<h4>條件式：禮貌的請求</h4>
<p>條件式的字根和未來式一樣，字尾用未完成過去式的字尾（-ais, -ais, -ait, -ions, -iez, -aient）。最常用的三個：</p>
<div class="pat">{{Je voudrais…}}（我想要…）<br>{{Pourriez-vous… ?}}（您能不能…？）<br>{{J'aimerais…}}（我很想…）</div>
<p>條件式也用來說「如果…，就會…」的假設：{{Si j'avais le temps, je voyagerais.}}（如果我有時間，我就會去旅行。）</p>
<div class="warn">✕ {{C'est plus bon.}}<br>○ {{C'est meilleur.}}（更好吃）<br>✕ {{Je veux l'addition.}}（對服務生太直接）<br>○ {{Je voudrais l'addition, s'il vous plaît.}}／{{L'addition, s'il vous plaît.}}</div>`,
ex:[['Le train est plus rapide que le bus.','火車比公車快。'],['Ce restaurant est moins cher.','這間餐廳比較便宜。'],['C\'est la plus belle ville du monde !','這是世界上最美的城市！'],['Je voudrais réserver une table pour ce soir.','我想訂今晚的位子。'],['Pourriez-vous m\'aider, s\'il vous plaît ?','您能幫我一下嗎？'],['J\'aimerais visiter Paris un jour.','我很希望有一天能去巴黎。']],
dr:[['「我的姊姊比我高」怎麼說？','{{Ma sœur est plus grande que moi.}}'],['「這是最好的咖啡館」怎麼說？（le café）','{{C\'est le meilleur café.}}'],['禮貌地說「我想要一個房間」。','{{Je voudrais une chambre, s\'il vous plaît.}}']]}
];

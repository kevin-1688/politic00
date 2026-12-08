/* ===== 2026 地方選舉資料存檔：姓名 | 縣市 | 存檔有專戶公告 | 職務 | 選區 ===== */
const RAW = `
陳瑩|台東縣|0|縣長|
劉建國|雲林縣|1|縣長|
陳品安|苗栗縣|1|縣長|
吳淑瑾|澎湖縣|1|縣長|
溫世政|南投縣|0|縣長|
林國漳|宜蘭縣|1|縣長|
蔡易餘|嘉義縣|1|縣長|
陳素月|彰化縣|1|縣長|
沈伯洋|臺北市|1|市長|
鄭朝方|新竹縣|1|縣長|
何欣純|臺中市|1|市長|
黃世杰|桃園市|1|市長|
蘇巧慧|新北市|1|市長|
陳亭妃|臺南市|1|市長|
賴瑞隆|高雄市|1|市長|
莊競程|新竹市|1|市長|
周春米|屏東縣|1|縣長|
王美惠|嘉義市|1|市長|
童子瑋|基隆市|1|市長|
黃明太|高雄市|1|議員|第二選舉區(茄萣區、湖內區、路竹區、阿蓮區、田寮區)
黃崇真|桃園市|1|議員|第七選舉區(中壢區)
蔡耀頡|臺中市|1|議員|第十二選舉區(太平區)
陳皇宇|臺南市|1|議員|第十一選舉區(仁德區、歸仁區、關廟區、龍崎區)
鄭功進|臺中市|1|議員|第十一選舉區(東區、南區)
沈家鳳|臺南市|1|議員|第一選舉區(新營區、柳營區、鹽水區、後壁區、白河區、東山區)
陳秋宏|臺南市|1|議員|第三選舉區(六甲區、官田區、麻豆區、大內區、下營區)
江瑞鴻|高雄市|1|議員|第五選舉區(大社區、仁武區、鳥松區、大樹區)
蔡怡萱|臺中市|1|議員|第四選舉區(后里區、豐原區)
謝家宜|臺中市|1|議員|第八選舉區(北屯區)
巫振興|高雄市|1|議員|第十二選舉區(平地原住民)
李倩萍|新北市|1|議員|第四選舉區(蘆洲區、三重區)
王珮毓|桃園市|1|議員|第八選舉區(平鎮區)
張勝富|高雄市|1|議員|第五選舉區(大社區、仁武區、鳥松區、大樹區)
何翊綾|臺中市|1|議員|第十一選舉區(東區、南區)
吳中源|臺中市|1|議員|第一選舉區(大甲區、大安區、外埔區)
胡家智|桃園市|1|議員|第四選舉區(蘆竹區)
黃家齊|桃園市|1|議員|第一選舉區(桃園區)
賴俊翰|臺北市|1|議員|第四選舉區(中山區、大同區)
周嘉韋|臺南市|1|議員|第八選舉區(北區、中西區)
唐儀靜|臺南市|1|議員|第六選舉區(安南區)
陳碧玉|臺南市|1|議員|第三選舉區(六甲區、官田區、麻豆區、大內區、下營區)
鄭佳欣|臺南市|1|議員|第十一選舉區(仁德區、歸仁區、關廟區、龍崎區)
王孝維|臺北市|1|議員|第二選舉區(內湖區、南港區)
余柷青|臺南市|1|議員|第三選舉區(六甲區、官田區、麻豆區、大內區、下營區)
林慧欣|高雄市|1|議員|第一選舉區(桃源區、那瑪夏區、甲仙區、六龜區、杉林區、內門區、旗山區、美濃區、茂林區)
謝舒凡|臺南市|1|議員|第二選舉區(北門區、學甲區、將軍區、七股區、佳里區、西港區)
李雨庭|高雄市|1|議員|第十一選舉區(大寮區、林園區)
陳韋任|新北市|1|議員|第九選舉區(新店區、深坑區、石碇區、坪林區、烏來區)
曾威|臺中市|1|議員|第三選舉區(大肚區、龍井區、烏日區)
鄭宇恩|新北市|1|議員|第一選舉區(石門區、三芝區、淡水區、八里區)
謝志忠|臺中市|1|議員|第四選舉區(后里區、豐原區)
王立任|臺中市|1|議員|第二選舉區(沙鹿區、清水區、梧棲區)
張維倩|新北市|1|議員|第六選舉區(中和區)
張耀中|高雄市|1|議員|第十一選舉區(大寮區、林園區)
許清順|桃園市|1|議員|第四選舉區(蘆竹區)
陳岱吟|新北市|1|議員|第三選舉區(新莊區)
陳金鐘|臺南市|1|議員|第十選舉區(東區)
彭一書|新北市|1|議員|第八選舉區(樹林區、鶯歌區、土城區、三峽區)
黃敬雅|高雄市|1|議員|第十選舉區(前鎮區、小港區)
吳昱鋒|高雄市|1|議員|第十選舉區(前鎮區、小港區)
洪村銘|高雄市|1|議員|第十一選舉區(大寮區、林園區)
陳俊維|新北市|1|議員|第四選舉區(蘆洲區、三重區)
賴懋慶|臺南市|1|議員|第三選舉區(六甲區、官田區、麻豆區、大內區、下營區)
江肇國|臺中市|1|議員|第十選舉區(中區、西區)
林建南|臺南市|1|議員|第八選舉區(北區、中西區)
陳俞融|臺中市|1|議員|第九選舉區(北區)
游吾和|桃園市|1|議員|第五選舉區(大園區)
廖宜琨|新北市|1|議員|第八選舉區(樹林區、鶯歌區、土城區、三峽區)
蔡秋蘭|臺南市|1|議員|第二選舉區(北門區、學甲區、將軍區、七股區、佳里區、西港區)
朱正軒|臺南市|1|議員|第七選舉區(永康區)
李宗豪|桃園市|1|議員|第二選舉區(龜山區)
李宗翰|臺南市|1|議員|第一選舉區(新營區、柳營區、鹽水區、後壁區、白河區、東山區)
陳琳潔|高雄市|1|議員|第二選舉區(茄萣區、湖內區、路竹區、阿蓮區、田寮區)
陳聖文|臺北市|1|議員|第六選舉區(大安區、文山區)
黃瓊慧|桃園市|1|議員|第一選舉區(桃園區)
鄭光峰|高雄市|1|議員|第十選舉區(前鎮區、小港區)
戴翎育|新北市|1|議員|第二選舉區(林口區、五股區、泰山區)
吳奕萱|新北市|1|議員|第三選舉區(新莊區)
邱婷蔚|新北市|1|議員|第四選舉區(蘆洲區、三重區)
張曉昀|桃園市|1|議員|第七選舉區(中壢區)
何權峰|高雄市|1|議員|第七選舉區(三民區)
洪健益|臺北市|1|議員|第三選舉區(松山區、信義區)
張以理|高雄市|1|議員|第四選舉區(楠梓區、左營區)
郭建盟|高雄市|1|議員|第八選舉區(前金區、新興區、苓雅區)
郭鴻儀|臺南市|1|議員|第十一選舉區(仁德區、歸仁區、關廟區、龍崎區)
陳淑華|臺中市|1|議員|第六選舉區(西屯區)
陳慧文|高雄市|1|議員|第九選舉區(鳳山區)
彭佳芸|新北市|1|議員|第四選舉區(蘆洲區、三重區)
蔡美華|新北市|1|議員|第十一選舉區(金山區、萬里區、汐止區)
蔡蘇秋金|臺南市|1|議員|第二選舉區(北門區、學甲區、將軍區、七股區、佳里區、西港區)
張家銨|臺中市|1|議員|第三選舉區(大肚區、龍井區、烏日區)
陳怡潔|臺北市|1|議員|選區待確認
簡嘉佑|臺中市|1|議員|第九選舉區(北區)
蘇致榮|高雄市|1|議員|第九選舉區(鳳山區)
李余典|新北市|1|議員|第四選舉區(蘆洲區、三重區)
張銘祐|臺北市|1|議員|第五選舉區(中正區、萬華區)
陳雅惠|臺中市|1|議員|第十一選舉區(東區、南區)
黃文志|高雄市|1|議員|第四選舉區(楠梓區、左營區)
黃文益|高雄市|1|議員|第八選舉區(前金區、新興區、苓雅區)
呂維胤|臺南市|1|議員|第九選舉區(安平區、南區)
李天生|臺中市|1|議員|第十三選舉區(大里區、霧峰區)
周麗津|臺南市|1|議員|第九選舉區(安平區、南區)
楊典忠|臺中市|1|議員|第二選舉區(沙鹿區、清水區、梧棲區)
蔡秉璁|高雄市|1|議員|第三選舉區(永安區、岡山區、燕巢區、彌陀區、梓官區、橋頭區)
魏筠|桃園市|1|議員|第七選舉區(中壢區)
李宇翔|新北市|1|議員|第二選舉區(林口區、五股區、泰山區)
周永鴻|臺中市|1|議員|第五選舉區(潭子區、大雅區、神岡區)
林子揚|臺北市|1|議員|第四選舉區(中山區、大同區)
林志誠|高雄市|1|議員|第三選舉區(永安區、岡山區、燕巢區、彌陀區、梓官區、橋頭區)
張玉嬿|臺中市|1|議員|第十二選舉區(太平區)
張佩芸|桃園市|1|議員|第十二選舉區(觀音區)
張嘉玲|新北市|1|議員|第六選舉區(中和區)
張肇良|桃園市|1|議員|第十選舉區(龍潭區)
陳怡潔|臺中市|1|議員|第二選舉區(沙鹿區、清水區、梧棲區)
陳秋萍|臺南市|1|議員|第七選舉區(永康區)
陳雅倫|桃園市|1|議員|第二選舉區(龜山區)
彭俊豪|桃園市|1|議員|第七選舉區(中壢區)
黃守達|臺中市|1|議員|第十選舉區(中區、西區)
鄧巧佩|高雄市|1|議員|第九選舉區(鳳山區)
王宣貿|臺南市|1|議員|第一選舉區(新營區、柳營區、鹽水區、後壁區、白河區、東山區)
王閔生|臺北市|1|議員|第六選舉區(大安區、文山區)
吳昇翰|新北市|1|議員|第八選舉區(樹林區、鶯歌區、土城區、三峽區)
林延鳳|臺北市|1|議員|第一選舉區(北投區、士林區)
林秉宥|新北市|1|議員|第三選舉區(新莊區)
林智鴻|高雄市|1|議員|第九選舉區(鳳山區)
張錦豪|新北市|1|議員|第十一選舉區(金山區、萬里區、汐止區)
許家睿|桃園市|1|議員|第三選舉區(八德區)
郭品辰|臺南市|1|議員|第六選舉區(安南區)
陳慈慧|臺北市|1|議員|第一選舉區(北投區、士林區)
游明諺|新北市|1|議員|第一選舉區(石門區、三芝區、淡水區、八里區)
項柏翰|桃園市|1|議員|第九選舉區(楊梅區)
劉仁照|桃園市|1|議員|第八選舉區(平鎮區)
劉耀仁|臺北市|1|議員|第五選舉區(中正區、萬華區)
顏蔚慈|新北市|1|議員|第四選舉區(蘆洲區、三重區)
李喬如|高雄市|1|議員|第六選舉區(鼓山區、鹽埕區、旗津區)
林祈烽|臺中市|1|議員|第六選舉區(西屯區)
林鈺梅|臺中市|1|議員|第五選舉區(潭子區、大雅區、神岡區)
林德宇|臺中市|1|議員|第十三選舉區(大里區、霧峰區)
施志昌|臺中市|1|議員|第一選舉區(大甲區、大安區、外埔區)
洪婉臻|臺北市|1|議員|第五選舉區(中正區、萬華區)
陳映辰|臺中市|1|議員|第五選舉區(潭子區、大雅區、神岡區)
曾咨耀|臺中市|1|議員|第八選舉區(北屯區)
蔡筱薇|臺南市|1|議員|第十選舉區(東區)
羅文崇|新北市|1|議員|第七選舉區(永和區)
山田摩衣|新北市|1|議員|第五選舉區(板橋區)
沈震南|臺南市|1|議員|第八選舉區(北區、中西區)
林富寶|高雄市|1|議員|第一選舉區(桃源區、那瑪夏區、甲仙區、六龜區、杉林區、內門區、旗山區、美濃區、茂林區)
林裔綺|新北市|1|議員|第十選舉區(平溪區、瑞芳區、雙溪區、貢寮區)
翁震州|新北市|1|議員|第三選舉區(新莊區)
張芬郁|臺中市|1|議員|第十三選舉區(大里區、霧峰區)
許淑華|臺北市|1|議員|第三選舉區(松山區、信義區)
郭凡|臺北市|1|議員|第三選舉區(松山區、信義區)
陳賢蔚|臺北市|1|議員|第一選舉區(北投區、士林區)
蔡麗青|臺南市|1|議員|第六選舉區(安南區)
戴瑋姍|新北市|1|議員|第五選舉區(板橋區)
簡舒培|臺北市|1|議員|第六選舉區(大安區、文山區)
尹立|高雄市|1|議員|第四選舉區(楠梓區、左營區)
何孟樺|臺北市|1|議員|第二選舉區(內湖區、南港區)
李昆穎|新北市|1|議員|第五選舉區(板橋區)
李雅慧|高雄市|1|議員|第四選舉區(楠梓區、左營區)
卓冠廷|新北市|1|議員|第八選舉區(樹林區、鶯歌區、土城區、三峽區)
林世宗|臺北市|1|議員|第一選舉區(北投區、士林區)
林依婷|臺南市|1|議員|第九選舉區(安平區、南區)
林亮君|臺北市|1|議員|第四選舉區(中山區、大同區)
邱俊憲|高雄市|1|議員|第五選舉區(大社區、仁武區、鳥松區、大樹區)
馬郁雯|臺北市|1|議員|第五選舉區(中正區、萬華區)
高嘉瑜|臺北市|1|議員|第二選舉區(內湖區、南港區)
康裕成|高雄市|1|議員|第七選舉區(三民區)
張文潔|臺北市|1|議員|第三選舉區(松山區、信義區)
張志豪|新北市|1|議員|第六選舉區(中和區)
張耀中|臺中市|1|議員|第七選舉區(南屯區)
陳乃瑜|新北市|1|議員|第九選舉區(新店區、深坑區、石碇區、坪林區、烏來區)
陳又新|臺北市|1|議員|第二選舉區(內湖區、南港區)
陳信秀|臺中市|1|議員|第八選舉區(北屯區)
陳俊諺|新北市|1|議員|第五選舉區(板橋區)
湯詠瑜|高雄市|1|議員|第八選舉區(前金區、新興區、苓雅區)
黃淑君|新北市|1|議員|第五選舉區(板橋區)
劉品妡|臺北市|1|議員|第六選舉區(大安區、文山區)
蔡永芳|桃園市|1|議員|第三選舉區(八德區)
鄭孟洳|高雄市|1|議員|第七選舉區(三民區)
簡煥宗|高雄市|1|議員|第六選舉區(鼓山區、鹽埕區、旗津區)
顏若芳|臺北市|1|議員|第四選舉區(中山區、大同區)
陳玉鈴|南投縣|1|議員|第四選舉區(竹山鎮、鹿谷鄉)
方文正|屏東縣|1|議員|第四選舉區(東港鎮、新園鄉、萬丹鄉)
陳秋蓉|彰化縣|1|議員|第四選舉區(員林市、大村鄉、永靖鄉)
施乃如|新竹市|1|議員|第二選舉區(舊南區)
簡維國|臺東縣|1|議員|第一選舉區(臺東市、蘭嶼鄉)
黃大祐|嘉義市|1|議員|第二選舉區(西區)
林群力|雲林縣|1|議員|第一選舉區(斗六市、莿桐鄉、林內鄉)
許展維|屏東縣|1|議員|第四選舉區(東港鎮、新園鄉、萬丹鄉)
蔣煙燈|彰化縣|1|議員|第二選舉區(鹿港鎮、福興鄉、秀水鄉)
周君綾|彰化縣|1|議員|第三選舉區(和美鎮、伸港鄉、線西鄉)
黃露慧|嘉義市|1|議員|第一選舉區(東區)
方冠丁|屏東縣|1|議員|第四選舉區(東港鎮、新園鄉、萬丹鄉)
陳炫諭|臺東縣|1|議員|第一選舉區(臺東市、蘭嶼鄉)
潘炩禕|屏東縣|1|議員|第三選舉區(潮州鎮、萬巒鄉、內埔鄉、竹田鄉、新埤鄉、枋寮鄉、泰武鄉、來義鄉、春日鄉)
高明達|雲林縣|1|議員|第二選舉區(斗南鎮、古坑鄉、大埤鄉)
利八魁|屏東縣|1|議員|第三選舉區(潮州鎮、萬巒鄉、內埔鄉、竹田鄉、新埤鄉、枋寮鄉、泰武鄉、來義鄉、春日鄉)
賴澤民|彰化縣|1|議員|第四選舉區(員林市、大村鄉、永靖鄉)
羅平道|屏東縣|1|議員|第五選舉區(崁頂鄉、林邊鄉、南州鄉、佳冬鄉)
曾怡芳|基隆市|1|議員|第七選舉區(七堵區)
吳亭亭|苗栗縣|1|議員|第四選舉區(後龍鎮、造橋鄉、竹南鎮)
李世斌|屏東縣|1|議員|第一選舉區(屏東市)
陳宜|基隆市|1|議員|第二選舉區(信義區)
洪巧娟|南投縣|1|議員|第二選舉區(草屯鎮、中寮鄉)
陳怡岳|嘉義縣|1|議員|第四選舉區(朴子市、東石鄉、六腳鄉)
曾煥燁|彰化縣|1|議員|第三選舉區(和美鎮、伸港鄉、線西鄉)
田珍綺|花蓮縣|1|議員|第一選舉區(花蓮市)
徐國銘|屏東縣|1|議員|第二選舉區(長治鄉、麟洛鄉、九如鄉、里港鄉、鹽埔鄉、高樹鄉、三地門鄉、霧臺鄉、瑪家鄉)
曾國維|新竹市|1|議員|第四選舉區(舊北區)
林峻輔|宜蘭縣|1|議員|第八選舉區(冬山鄉)
林詩穎|宜蘭縣|1|議員|第二選舉區(頭城鎮)
郭佩瑄|雲林縣|1|議員|第五選舉區(臺西鄉、麥寮鄉、東勢鄉、四湖鄉)
陳光軒|苗栗縣|1|議員|第五選舉區(頭份市、三灣鄉、南莊鄉)
楊玲宜|新竹市|1|議員|第四選舉區(舊北區)
廖崑堯|南投縣|1|議員|第五選舉區(埔里鎮、國姓鄉、仁愛鄉)
李清聖|屏東縣|1|議員|第一選舉區(屏東市)
莊依婕|花蓮縣|1|議員|第一選舉區(花蓮市)
劉珊伶|彰化縣|1|議員|第五選舉區(溪湖鎮、埔鹽鄉、埔心鄉)
林世明|彰化縣|1|議員|第一選舉區(彰化市、花壇鄉、芬園鄉)
邱毓興|苗栗縣|1|議員|第四選舉區(後龍鎮、造橋鄉、竹南鎮)
胡仁順|花蓮縣|1|議員|第一選舉區(花蓮市)
曾奕豪|嘉義市|1|議員|第二選舉區(西區)
劉彥伶|新竹市|1|議員|第一選舉區(舊東區)
林麗|宜蘭縣|1|議員|第一選舉區(宜蘭市)
凌子楚|嘉義市|1|議員|第一選舉區(東區)
楊子賢|彰化縣|1|議員|第一選舉區(彰化市、花壇鄉、芬園鄉)
潘筱潔|屏東縣|1|議員|第三選舉區(潮州鎮、萬巒鄉、內埔鄉、竹田鄉、新埤鄉、枋寮鄉、泰武鄉、來義鄉、春日鄉)
陳軍佐|基隆市|1|議員|第二選舉區(信義區)
藍駿宇|彰化縣|1|議員|第二選舉區(鹿港鎮、福興鄉、秀水鄉)
李姿婷|宜蘭縣|1|議員|第四選舉區(員山鄉)
陳詩弦|苗栗縣|1|議員|第五選舉區(頭份市、三灣鄉、南莊鄉)
游國連|宜蘭縣|1|議員|第一選舉區(宜蘭市)
詹琬惠|彰化縣|1|議員|第六選舉區(田中鎮、社頭鄉、二水鄉)
吳巧瀅|基隆市|1|議員|第四選舉區(中山區)
李俊諭|彰化縣|1|議員|第七選舉區(北斗鎮、田尾鄉、埤頭鄉、溪州鄉)
洪如萍|雲林縣|1|議員|第四選舉區(西螺鎮、二崙鄉、崙背鄉)
洪騰明|彰化縣|1|議員|第八選舉區(二林鎮、大城鄉、芳苑鄉、竹塘鄉)
蔡嘉峻|雲林縣|1|議員|第八選舉區(山地原住民)
林世賢|彰化縣|1|議員|第一選舉區(彰化市、花壇鄉、芬園鄉)
饒怡君|屏東縣|1|議員|第一選舉區(屏東市)
李淑芬|宜蘭縣|1|議員|第三選舉區(礁溪鄉)
林士凱|新竹市|1|議員|第四選舉區(舊北區)
黃永翔|基隆市|1|議員|第五選舉區(安樂區)
蔡岳儒|雲林縣|1|議員|第六選舉區(北港鎮、口湖鄉、水林鄉)
沈夙崢|南投縣|1|議員|第一選舉區(南投市、名間鄉)
陳思伃|花蓮縣|1|議員|第三選舉區(吉安鄉、壽豐鄉、鳳林鎮、光復鄉、豐濱鄉、萬榮鄉)
黃紀仁|基隆市|1|議員|第一選舉區(中正區)
方一祥|屏東縣|1|議員|第一選舉區(屏東市)
洪子超|彰化縣|1|議員|第八選舉區(二林鎮、大城鄉、芳苑鄉、竹塘鄉)
歐陽霆|新竹縣|1|議員|第二選舉區(竹北市東區)
蔡侑庭|屏東縣|1|議員|第一選舉區(屏東市)
王秋淑|南投縣|1|議員|第三選舉區(集集鎮、水里鄉、魚池鄉)
張之豪|基隆市|1|議員|第五選舉區(安樂區)
莊陞漢|彰化縣|1|議員|第一選舉區(彰化市、花壇鄉、芬園鄉)
蔡銘軒|南投縣|1|議員|第二選舉區(草屯鎮、中寮鄉)
余筱菁|新竹縣|1|議員|第三選舉區(湖口鄉)
邵啟月|新竹縣|1|議員|第二選舉區(竹北市東區)
蔡永順|雲林縣|1|議員|第五選舉區(臺西鄉、麥寮鄉、東勢鄉、四湖鄉)
張欣倩|彰化縣|1|議員|第四選舉區(員林市、大村鄉、永靖鄉)
陳建名|新竹市|1|議員|第三選舉區(舊西區)
陳漢澤|宜蘭縣|1|議員|第一選舉區(宜蘭市)
廖郁賢|雲林縣|1|議員|第一選舉區(斗六市、莿桐鄉、林內鄉)
蘇育德|澎湖縣|1|議員|第一選舉區(馬公市)
吳驊珈|基隆市|1|議員|第五選舉區(安樂區)
林煒軒|嘉義市|1|議員|第二選舉區(西區)
張庭綺|雲林縣|1|議員|第二選舉區(斗南鎮、古坑鄉、大埤鄉)
許明對|嘉義市|1|議員|第二選舉區(西區)
曾翰揚|新竹市|1|議員|第一選舉區(舊東區)
謝家倫|宜蘭縣|1|議員|第六選舉區(羅東鎮)
鍾佩玲|臺北市|0|議員|第一選舉區(北投區、士林區)
呂瀅瀅|臺北市|0|議員|第三選舉區(松山區、信義區)
李立聖|臺北市|0|議員|第四選舉區(中山區、大同區)
康家瑋|臺北市|0|議員|第五選舉區(中正區、萬華區)
徐嶔煌|臺北市|0|議員|第六選舉區(大安區、文山區)
高揚凱|臺北市|0|議員|第六選舉區(大安區、文山區)
翁昭仁|新北市|0|議員|第三選舉區(新莊區)
許昭興|新北市|1|議員|第七選舉區(永和區)
高乃芸|新北市|1|議員|第八選舉區(樹林區、鶯歌區、土城區、三峽區)
林銘仁|新北市|0|議員|第八選舉區(樹林區、鶯歌區、土城區、三峽區)
朱誼臻|新北市|0|議員|第十一選舉區(金山區、萬里區、汐止區)
蘇錦雄|新北市|0|議員|第十二選舉區(平地原住民)
布落．馬信|新北市|1|議員|第十三選舉區(山地原住民)
李光達|桃園市|1|議員|第一選舉區(桃園區)
余信憲|桃園市|1|議員|第一選舉區(桃園區)
李柏瑟|桃園市|1|議員|第一選舉區(桃園區)
簡智翔|桃園市|0|議員|第一選舉區(桃園區)
呂林小鳳|桃園市|1|議員|第三選舉區(八德區)
簡伊翎|桃園市|0|議員|第四選舉區(蘆竹區)
呂宇晟|桃園市|0|議員|第四選舉區(蘆竹區)
陳治文|桃園市|1|議員|第六選舉區(大溪區、復興區)
徐景文|桃園市|0|議員|第七選舉區(中壢區)
鄭淑方|桃園市|1|議員|第九選舉區(楊梅區)
張贊聞|桃園市|1|議員|第十選舉區(龍潭區)
陳睿生|桃園市|1|議員|第十一選舉區(新屋區)
林志強|桃園市|1|議員|第十三選舉區(平地原住民)
林東誼|臺中市|0|議員|第二選舉區(沙鹿區、清水區、梧棲區)
蕭隆澤|臺中市|1|議員|第五選舉區(潭子區、大雅區、神岡區)
何文海|臺中市|1|議員|第七選舉區(南屯區)
詹智翔|臺中市|1|議員|第十四選舉區(東勢區、石岡區、新社區、和平區)
張鴻斌|臺中市|0|議員|第十四選舉區(東勢區、石岡區、新社區、和平區)
吳通龍|臺南市|1|議員|第三選舉區(六甲區、官田區、麻豆區、大內區、下營區)
施朝清|臺南市|1|議員|第三選舉區(六甲區、官田區、麻豆區、大內區、下營區)
林志展|臺南市|1|議員|第三選舉區(六甲區、官田區、麻豆區、大內區、下營區)
李偉智|臺南市|1|議員|第三選舉區(六甲區、官田區、麻豆區、大內區、下營區)
劉益昌|臺南市|0|議員|第六選舉區(安南區)
黃肇輝|臺南市|0|議員|第七選舉區(永康區)
邱莉莉|臺南市|1|議員|第八選舉區(北區、中西區)
李啟維|臺南市|0|議員|第九選舉區(安平區、南區)
蔡旺詮|臺南市|0|議員|第十選舉區(東區)
卓佩于|臺南市|0|議員|第十選舉區(東區)
黃秋瑛|高雄市|0|議員|第三選舉區(永安區、岡山區、燕巢區、彌陀區、梓官區、橋頭區)
蔣宛庭|高雄市|0|議員|第三選舉區(永安區、岡山區、燕巢區、彌陀區、梓官區、橋頭區)
黃偵琳|高雄市|0|議員|第四選舉區(楠梓區、左營區)
黃飛鳳|高雄市|1|議員|第五選舉區(大社區、仁武區、鳥松區、大樹區)
林哲弘|高雄市|0|議員|第六選舉區(鼓山區、鹽埕區、旗津區)
張漢忠|高雄市|1|議員|第九選舉區(鳳山區)
張育臺|高雄市|0|議員|第九選舉區(鳳山區)
黃彥毓|高雄市|0|議員|第十選舉區(前鎮區、小港區)
林浤澤|高雄市|0|議員|第十選舉區(前鎮區、小港區)
黃雍琇|高雄市|0|議員|第十選舉區(前鎮區、小港區)
蔡昌達|高雄市|0|議員|第十一選舉區(大寮區、林園區)
張珈源|新竹縣|1|議員|第一選舉區（竹北市西區）
蔡蕥鍹|新竹縣|1|議員|第二選舉區（竹北市東區）
范格菱|新竹縣|1|議員|第二選舉區（竹北市東區）
蘇愛婷|新竹縣|0|議員|第二選舉區（竹北市東區）
陳禹同|新竹縣|0|議員|第二選舉區（竹北市東區）
何建樺|新竹縣|1|議員|第三選舉區（湖口鄉）
吳傳地|新竹縣|1|議員|第四選舉區（新豐鄉）
楊昌德|新竹縣|1|議員|第九選舉區（竹東鎮、五峰鄉）
範文鴻|新竹縣|0|議員|第十一選舉區（北埔鄉、峨眉鄉）
徐筱菁|苗栗縣|1|議員|第一選舉區(苗栗市、公館鄉、頭屋鄉)
許櫻萍|苗栗縣|1|議員|第一選舉區(苗栗市、公館鄉、頭屋鄉)
羅貴星|苗栗縣|1|議員|第二選舉區(銅鑼鄉、三義鄉、西湖鄉)
翁杰|苗栗縣|1|議員|第三選舉區(通宵鎮、苑裡鎮)
杜文卿|苗栗縣|1|議員|第三選舉區(通宵鎮、苑裡鎮)
許雅琳|彰化縣|1|議員|第一選舉區(彰化市、花壇鄉、芬園鄉)
李成濟|彰化縣|1|議員|第一選舉區(彰化市、花壇鄉、芬園鄉)
蔡匡威|彰化縣|0|議員|第二選舉區(鹿港鎮、福興鄉、秀水鄉)
施喻琁|彰化縣|0|議員|第二選舉區(鹿港鎮、福興鄉、秀水鄉)
蕭文雄|彰化縣|1|議員|第三選舉區(和美鎮、伸港鄉、線西鄉)
許書維|彰化縣|1|議員|第六選舉區(田中鎮、社頭鄉、二水鄉)
江熊一楓|彰化縣|0|議員|第七選舉區(北斗鎮、田尾鄉、埤頭鄉、溪州鄉)
陳似梅|彰化縣|0|議員|第七選舉區(北斗鎮、田尾鄉、埤頭鄉、溪州鄉)
吳棋楠|南投縣|0|議員|第一選舉區(南投市、名間鄉)
賴燕雪|南投縣|1|議員|第一選舉區(南投市、名間鄉)
李帛璋|南投縣|1|議員|第二選舉區(草屯鎮、中寮鄉)
陳宜君|南投縣|1|議員|第五選舉區(埔里鎮、國姓鄉、仁愛鄉)
蘇昱誠|南投縣|1|議員|第五選舉區(埔里鎮、國姓鄉、仁愛鄉)
江文登|雲林縣|1|議員|第一選舉區(斗六市、莿桐鄉、林內鄉)
林靖冠|雲林縣|1|議員|第一選舉區(斗六市、莿桐鄉、林內鄉)
林文彬|雲林縣|1|議員|第三選舉區(虎尾鎮、土庫鎮、褒忠鄉、元長鄉)
李明明|雲林縣|0|議員|第三選舉區(虎尾鎮、土庫鎮、褒忠鄉、元長鄉)
蔡秋敏|雲林縣|0|議員|第三選舉區(虎尾鎮、土庫鎮、褒忠鄉、元長鄉)
李泓儀|雲林縣|1|議員|第四選舉區(西螺鎮、二崙鄉、崙背鄉)
王裔迪|雲林縣|0|議員|第四選舉區(西螺鎮、二崙鄉、崙背鄉)
江佩曄|嘉義縣|1|議員|第一選舉區(水上鄉、鹿草鄉、太保市)
黃惠汝|嘉義縣|1|議員|第一選舉區(水上鄉、鹿草鄉、太保市)
黃榮俊|嘉義縣|1|議員|第一選舉區(水上鄉、鹿草鄉、太保市)
黃啟豪|嘉義縣|1|議員|第二選舉區(民雄鄉、新港鄉)
林秀琴|嘉義縣|1|議員|第二選舉區(民雄鄉、新港鄉)
林淑完|嘉義縣|1|議員|第二選舉區(民雄鄉、新港鄉)
江志明|嘉義縣|1|議員|第三選舉區(大林鎮、溪口鄉、梅山鄉)
莊信宗|嘉義縣|0|議員|第三選舉區(大林鎮、溪口鄉、梅山鄉)
姜梅紅|嘉義縣|0|議員|第四選舉區(朴子市、東石鄉、六腳鄉)
翁聰賢|嘉義縣|1|議員|第五選舉區(布袋鎮、義竹鄉)
張明達|嘉義縣|1|議員|第六選舉區(中埔鄉、竹崎鄉、番路鄉、大埔鄉、阿里山鄉)
陳柏麟|嘉義縣|0|議員|第六選舉區(中埔鄉、竹崎鄉、番路鄉、大埔鄉、阿里山鄉)
江季珍|嘉義縣|0|議員|第六選舉區(中埔鄉、竹崎鄉、番路鄉、大埔鄉、阿里山鄉)
羅士洋|嘉義縣|1|議員|第六選舉區(中埔鄉、竹崎鄉、番路鄉、大埔鄉、阿里山鄉)
黃建溢|屏東縣|0|議員|第三選舉區(潮州鎮、萬巒鄉、內埔鄉、竹田鄉、新埤鄉、枋寮鄉、泰武鄉、來義鄉、春日鄉)
劉孟君|屏東縣|1|議員|第四選舉區(東港鎮、新園鄉、萬丹鄉)
呂少騏|屏東縣|0|議員|第四選舉區(東港鎮、新園鄉、萬丹鄉)
周碧雲|屏東縣|0|議員|第五選舉區(崁頂鄉、林邊鄉、南州鄉、佳冬鄉)
潘芳泉|屏東縣|1|議員|第六選舉區(恆春鎮、車城鄉、滿州鄉、枋山鄉、獅子鄉、牡丹鄉)
李建華|屏東縣|0|議員|第六選舉區(恆春鎮、車城鄉、滿州鄉、枋山鄉、獅子鄉、牡丹鄉)
黃惠慈|宜蘭縣|0|議員|第一選舉區(宜蘭市)
于閔如|宜蘭縣|0|議員|第一選舉區(宜蘭市)
陳玉麟|宜蘭縣|1|議員|第四選舉區(員山鄉)
呂惠卿|宜蘭縣|1|議員|第六選舉區(羅東鎮)
薛呈懿|宜蘭縣|1|議員|第六選舉區(羅東鎮)
簡鳴佐|宜蘭縣|0|議員|第六選舉區(羅東鎮)
張明華|宜蘭縣|1|議員|第七選舉區(五結鄉)
沈信雄|宜蘭縣|1|議員|第七選舉區(五結鄉)
林佩螢|宜蘭縣|1|議員|第八選舉區(冬山鄉)
游雅絢|宜蘭縣|1|議員|第九選舉區(三星鄉、大同鄉)
謝政信|宜蘭縣|0|議員|第十選舉區(蘇澳鎮、南澳鄉)
林則箷|花蓮縣|0|議員|第三選舉區(吉安鄉、壽豐鄉、鳳林鎮、光復鄉、豐濱鄉、萬榮鄉)
蘇文將|花蓮縣|1|議員|第三選舉區(吉安鄉、壽豐鄉、鳳林鎮、光復鄉、豐濱鄉、萬榮鄉)
黃治維|臺東縣|1|議員|第一選舉區(臺東市、蘭嶼鄉)
呂黃春金|澎湖縣|0|議員|第一選舉區(馬公市)
蔡清續|澎湖縣|0|議員|第二選舉區(湖西鄉)
江清容|基隆市|1|議員|第一選舉區(中正區)
鄭文婷|基隆市|1|議員|第三選舉區(仁愛區)
施偉政|基隆市|1|議員|第四選舉區(中山區)
劉韋巡|基隆市|1|議員|第五選舉區(安樂區)
徐寅禹|基隆市|0|議員|第五選舉區(安樂區)
朱書昕|基隆市|1|議員|第六選舉區(暖暖區)
高願孝|基隆市|1|議員|第九選舉區(山地原住民)
鄭美娟|新竹市|1|議員|第一選舉區(舊東區，東區東門里等35里)
鄭宏輝|新竹市|1|議員|第一選舉區(舊東區，東區東門里等35里)
劉崇顯|新竹市|1|議員|第一選舉區(舊東區，東區東門里等35里)
戴振博|新竹市|0|議員|第四選舉區(舊北區，北區北門里等30里)
林盈徹|新竹市|1|議員|第五選舉區(香山區)
黃盈智|嘉義市|0|議員|第一選舉區(東區)
陳品蓁|嘉義市|1|議員|第二選舉區(西區)
蔡其雍|金門縣|0|議員|第一選舉區(金城鎮、金寧鄉、烏坵鄉)
`.trim();

/* 選舉種類代碼（供官網連結對應） */
const ELECTION = {
  "直轄市":{mayor:"115年直轄市市長選舉",coun:"115年直轄市議員選舉"},
  "縣市":{mayor:"115年縣(市)長選舉",coun:"115年縣(市)議員選舉"}
};
const SPECIAL = {"臺北市":1,"新北市":1,"桃園市":1,"臺中市":1,"臺南市":1,"高雄市":1}; // 直轄市

/* 縣市分區（北→南→東→離島） */
const REGIONS = [
  ["北部",["基隆市","臺北市","新北市","桃園市","新竹市","新竹縣","苗栗縣"]],
  ["中部",["臺中市","彰化縣","南投縣","雲林縣"]],
  ["南部",["嘉義市","嘉義縣","臺南市","高雄市","屏東縣"]],
  ["東部",["宜蘭縣","花蓮縣","臺東縣"]],
  ["離島",["澎湖縣","金門縣","連江縣"]]
];

/* 解析資料 */
const PEOPLE = RAW.split("\n").map(l=>{
  const [name,county,listed,role,dist]=l.split("|");
  return {name,county,listed:listed==="1",role,dist:dist||""};
});
const BY_COUNTY={};
PEOPLE.forEach(p=>{(BY_COUNTY[p.county]=BY_COUNTY[p.county]||[]).push(p)});

let CURRENT=null;

/* 戶名重建 */
function esc(s){return String(s==null?"":s).replace(/[&<>"\x27]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","\x27":"&#39;"}[c];});}
function track(n,p){try{if(window.gtag)window.gtag("event",n,p||{});}catch(e){}}

/* 首頁統計 */
function hasAcct(p){return p.listed;}
function buildStats(){
  const total=PEOPLE.length;
  const withAcct=PEOPLE.filter(hasAcct).length;
  const couns=PEOPLE.filter(p=>p.role==="議員").length;
  const counties=Object.keys(BY_COUNTY).length;
  document.getElementById("statRow").innerHTML=
    `<div class="stat"><b>${total}</b>民進黨提名人</div>`+
    `<div class="stat"><b>${withAcct}</b>存檔有公告</div>`+
    `<div class="stat"><b>${couns}</b>縣市／直轄市議員</div>`+
    `<div class="stat"><b>${counties}</b>個縣市</div>`;
}

/* 地圖 */
function buildMap(){
  let html="";
  REGIONS.forEach(([region,counties])=>{
    html+=`<div class="region"><div class="region-label">${region}</div><div class="tiles">`;
    counties.forEach(c=>{
      const list=BY_COUNTY[c]||[];
      const n=list.length;
      if(n===0){
        html+=`<div class="tile empty"><div class="cty">${c}</div><div class="cnt">尚無提名資料</div></div>`;
      }else{
        const na=list.filter(hasAcct).length;
        html+=`<div class="tile" data-archive-county="${esc(c)}">
          <div class="cty">${c}</div>
          <div class="cnt"><b>${n}</b> 位提名　<span class="cnt-acct">${na} 存檔有公告</span></div>
          <div class="bar" style="width:${Math.min(100,n*4)}%"></div></div>`;
      }
    });
    html+="</div></div>";
  });
  document.getElementById("mapArea").innerHTML=html;
}

/* 縣市頁（卡片頭像 + Fancybox 彈窗） */
const OFFICIAL_URL="https://ardata.cy.gov.tw/";

/* 自由授權肖像：經 Wikidata(P18)比對人物、Commons 取得作者與授權，已排除同名誤判。
   姓名(或 姓名@縣市) -> [Commons 檔名, 作者, 授權]。圖片即時自 Commons 載入，著作權屬原作者。 */
const WIKI_PHOTOS={
"林亮君":["時代力量議員林亮君參選時期.jpg","Caprice1244","CC BY-SA 4.0"],
"廖郁賢":["廖郁賢.jpg","Yunlin County Government","Attribution"],
"劉崇顯":["劉崇顯.jpg","Yuriy kosygin","CC BY-SA 4.0"],
"邱莉莉":["邱莉莉 1962.jpg","內政部","Attribution"],
"陳亭妃":["陳亭妃委員.jpg","立法院","Attribution"],
"高嘉瑜":["立法委員高嘉瑜.jpg","中華民國立法院","Attribution"],
"何欣純":["Ho Hsin-chun.jpg","Zhang Yongtai","Public domain"],
"陳淑華":["陳淑華.jpg","總統府","CC BY 2.0"],
"王閔生":["WangMingSheng.jpg","Ammonchen","CC BY-SA 3.0"],
"蔡旺詮":["蔡旺詮議員.jpg","內政部民政司","Attribution"],
"康裕成":["康裕成 Kang Yu-cheng.png","中華民國內政部","Attribution"],
"林世宗":["臺北市議會議員林世宗.jpg","中華民國內政部","Attribution"],
"彭俊豪":["彭俊豪議員.jpg","內政部","Attribution"],
"蘇巧慧":["立法委員蘇巧慧.jpg","中華民國立法院","Attribution"],
"賴瑞隆":["民進黨新科立委賴瑞隆.JPG","國會無雙","CC BY-SA 4.0"],
"鄭宇恩":["鄭宇恩 1986.jpg","內政部","Attribution"],
"周春米":["周春米.jpg","周春米","CC BY-SA 3.0"],
"黃守達":["選舉要靠爸？政治世襲化？(有話好說)(黃守達).png","有話好說 PTSTalk","CC BY 3.0"],
"簡舒培":["簡舒培議員.jpg","內政部民政司","Attribution"],
"戴瑋姍":["戴瑋姍.jpg","中華民國內政部","Attribution"],
"陳慈慧":["臺北市議會議員陳慈慧.jpg","內政部全球資訊網","Attribution"],
"鄭宏輝":["鄭宏輝.jpg","Yuriy kosygin","CC BY-SA 4.0"],
"呂黃春金":["呂黃春金 2018.jpg","中華民國內政部","Attribution"],
"江肇國":["江肇國議員.jpg","中華民國內政部","Attribution"],
"魏筠":["魏筠 Wei, Yun.jpg","中華民國內政部","Attribution"],
"王美惠":["立法委員 王美惠.jpg","中華民國立法院","Attribution"],
"莊競程":["立法委員莊競程.jpg","中華民國立法院","Attribution"],
"黃世杰":["立法委員黃世杰.jpg","立法院 委員研究室","CC BY-SA 4.0"],
"鄭孟洳":["鄭孟洳議員.jpg","內政部","Attribution"],
"山田摩衣":["山田摩衣.jpg","新北市議會","Attribution"],
"蔡其雍":["蔡其雍議員.jpg","內政部","Attribution"],
"周永鴻":["周永鴻議員.jpg","內政部","Attribution"],
"何孟樺":["Ho Meng-Hua portrait.jpg","Johnason Chen","CC BY 2.0"],
"蘇育德":["蘇育德.jpg","中華民國內政部全球資訊網","Attribution"],
"陳賢蔚":["臺北市議員陳賢蔚.jpg","臺北市議會","Public domain"],
"林延鳳":["臺北市議會議員林延鳳.jpg","內政部全球資訊網","Attribution"],
"童子瑋":["童子瑋 2018.jpg","內政部","Attribution"],
"彭一書":["新北市議會彭一書議員內政部官方肖像.jpg","中華民國內政部","Attribution"],
"黃彥毓":["高雄市議員黃彥毓.jpg","Carol550091","CC BY-SA 4.0"],
"朱正軒":["朱正軒議員.jpg","內政部","Attribution"],
"施乃如":["施乃如 1977.jpg","中華民國內政部","Attribution"],
"薛呈懿":["選舉要靠爸？政治世襲化？(有話好說)(薛呈懿).png","有話好說 PTSTalk","CC BY 3.0"],
"卓冠廷":["卓冠廷.jpg","中華民國內政部","Attribution"],
"江熊一楓":["江熊一楓議員.jpg","內政部","Attribution"],
"林盈徹":["林盈徹 1980.jpg","內政部","Attribution"],
"呂林小鳳":["呂林小鳳.jpg","中華民國內政部","Attribution"],
"張芬郁":["Chang phen yu.jpg","Saimmx","CC0"],
"林志展":["林志展 1965.jpg","內政部","Attribution"],
"沈伯洋":["Dr Puma Shen at Kuma Academy Lecture 24 Feb 2023.jpg","S099001","CC BY 4.0"],
"陳建名":["陳建名 1985.jpg","內政部","Attribution"],
"吳驊珈":["吳驊珈議員.jpg","內政部","Attribution"],
"許家睿":["許家睿.jpg","Jhsuan","CC BY-SA 4.0"],
"李宗翰":["李宗翰議員.png","內政部","Attribution"],
"張耀中@臺中市":["張耀中議員大頭照.jpg","Chang, Yao-Chung","CC BY-SA 4.0"],
"顏若芳":["顏若芳議員.jpg","內政部","Attribution"],
"張之豪":["張之豪議員.jpg","內政部","Attribution"]
};
/* 候選人自行提供之照片（本地檔，置於 img/） */
const LOCAL_PHOTOS={"羅文崇":"https://luo-wen-chong.vercel.app/images/hero-portrait-bust-v2.webp"};
function avatarHue(name){ let h=0; for(const ch of name) h=(h*31+ch.charCodeAt(0))%360; return h; }
function commonsThumb(f){return "https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(f)+"?width=240";}
function wikiPhoto(p){return WIKI_PHOTOS[p.name+"@"+p.county]||WIKI_PHOTOS[p.name]||null;}
function avatar(p){
  const bg=`hsl(${avatarHue(p.name)},44%,42%)`, ini=esc(p.name.slice(0,1));
  const local=(typeof LOCAL_PHOTOS!=="undefined")&&LOCAL_PHOTOS[p.name];
  const wp=wikiPhoto(p);
  const src=local||(wp?commonsThumb(wp[0]):"");
  const img=src?`<img src="${esc(src)}" alt="${esc(p.name)} 照片" loading="lazy">`:"";
  return `<div class="avatar" style="--ac:${bg}"><span>${ini}</span>${img}</div>`;
}
function renderCredits(){
  const box=document.getElementById("photoCredits"); if(!box) return;
  const items=Object.keys(WIKI_PHOTOS).map(k=>{
    const nm=k.split("@")[0], v=WIKI_PHOTOS[k];
    const link="https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(v[0]);
    return `<a href="${link}" target="_blank" rel="noopener">${esc(nm)}</a>（${esc(v[1]||"Wikimedia Commons")}／${esc(v[2]||"")}）`;
  });
  box.innerHTML="照片來源（維基共享資源 Wikimedia Commons，經 Wikidata 比對人物，依各圖授權標示，著作權屬原作者）："+items.join("、")+"。";
}

function countySubtitle(c){
  const list=BY_COUNTY[c]||[], lead=list.filter(p=>p.role!=="議員").length, na=list.filter(hasAcct).length;
  return `${SPECIAL[c]?"直轄市":"縣市"}　民進黨提名 ${list.length} 人（首長 ${lead}、議員 ${list.length-lead}）・存檔有公告 ${na} 人`;
}

function countyInner(c,kw){
  const list=(BY_COUNTY[c]||[]).filter(p=>!kw||p.name.includes(kw));
  const leads=list.filter(p=>p.role!=="議員"), couns=list.filter(p=>p.role==="議員");
  couns.sort((a,b)=>distNum(a)-distNum(b)||a.name.localeCompare(b.name,"zh-Hant"));
  let html="";
  if(leads.length){
    html+=`<div class="group-title"><span class="pill">首長</span>縣市長／市長　${leads.length} 位</div><div class="cards">`;
    leads.forEach(p=>html+=card(p,"lead")); html+="</div>";
  }
  if(couns.length){
    html+=`<div class="group-title"><span class="pill">議員</span>${SPECIAL[c]?"直轄市":"縣市"}議員　${couns.length} 位</div>`;
    let cur=null;
    couns.forEach(p=>{const dl=distLabel(p); if(dl!==cur){ if(cur!==null) html+="</div>"; html+=`<div class="dist-sub">${esc(dl)}</div><div class="cards">`; cur=dl; } html+=card(p,"coun");});
    if(cur!==null) html+="</div>";
  }
  if(!list.length) html=`<div class="empty-note">查無「${esc(kw)}」或此縣市沒有符合條件的存檔資料。</div>`;
  return html;
}

function showCounty(c){
  CURRENT=c;
  track("open_county",{county:c});
  if(window.Fancybox){
    const html=`<div class="fb-county" role="dialog" aria-label="${c} 地方選舉存檔">
      <div class="fb-head">
        <div><h2>${c}</h2><div class="fb-sub">${countySubtitle(c)}</div></div>
        <a class="official" href="${OFFICIAL_URL}" target="_blank" rel="noopener">查閱監察院會計報告 ↗</a>
      </div>
      <input class="fb-search" placeholder="輸入姓名篩選…" aria-label="姓名篩選">
      <div class="fb-body">${countyInner(c,"")}</div>
    </div>`;
    window.Fancybox.show([{src:html,type:"html"}],{mainClass:"fb-pop",dragToClose:false});
    return;
  }
  /* 後備：Fancybox 未載入（離線）時，改用整頁檢視 */
  document.getElementById("home").classList.remove("active");
  document.getElementById("county").classList.add("active");
  document.getElementById("cSearch").value="";
  document.getElementById("cName").textContent=c;
  document.getElementById("cSub").textContent=countySubtitle(c);
  document.getElementById("cOfficial").href=OFFICIAL_URL;
  renderCounty(c,"");
  window.scrollTo(0,0);
}

function renderCounty(c,kw){ document.getElementById("cBody").innerHTML=countyInner(c,kw); }

function fbFilter(input){
  const root=input.closest(".fb-county"), kw=input.value.trim();
  root.querySelectorAll(".card").forEach(cd=>{ cd.style.display=(!kw||(cd.dataset.name||"").includes(kw))?"":"none"; });
}



/* 社群帳號：來源為 Wikidata 標註之官方臉書(P2013)／IG(P2003)，僅取「直接命中、且為人物」之項目，
   並排除跨縣市同名者，降低連錯人風險。未收錄者於卡片提供「找臉書」搜尋連結。 */
const SOCIAL={
"陳品安":["pinanchen064",""],
"鄭朝方":["newchange13",""],
"謝志忠":["mang.guo.9659",""],
"洪健益":["ryoudo",""],
"高嘉瑜":["ntufishfans","ntufish"],
"何欣純":["94achun","a_chun1973"],
"陳淑華":["chenshuhua1970",""],
"王閔生":["iwangyou",""],
"黃守達":["taichungedada",""],
"簡舒培":["justmatchtaipei","shupei1977"],
"顏若芳":["234624180072135","yengafang"],
"林德宇":["187rain",""],
"林亮君":["sabrinalim.tw","sabrinalim.tw"],
"周永鴻":["chouyunghong",""],
"張銘祐":["mingyu19840717",""],
"王立任":["wanglizen.coastline",""],
"沈伯洋":["pumashen","pumashen"],
"陳又新":["NewAgainChen",""],
"施志昌":["ChihChang43",""],
"何孟樺":["TaipeiHmh","taipeihmh"],
"洪婉臻":["100038120630705","hungwanjen"],
"陳聖文":["sheng.wenC","sheng.wen.dw"],
"林延鳳":["callmeifeng","callmeifeng"],
"陳賢蔚":["bestserviceforTPE","alchen0712"],
"劉耀仁":["LiuYaoRen",""],
"陳雅倫":["sexymeo","ellen_chan_nga_lun"],
"邱婷蔚":["TingweiChiu",""],
"彭俊豪":["pengwintaoyuan",""],
"蘇巧慧":["chiaohui.su","su.chiaohui"],
"鄭宇恩":["yuencheng1986",""],
"彭佳芸":["239410119414734","natally1013"],
"魏筠":["WeiyunIN",""],
"張錦豪":["zhenhaochangntc",""],
"李余典":["lee.yudien",""],
"張維倩":["attorneyivy",""],
"廖宜琨":["kevin820705",""],
"山田摩衣":["yamada.banqiao","yamada_banqiao"],
"顏蔚慈":["ritayen.office",""],
"李宇翔":["eliotyliii","realeliotyli"],
"林秉宥":["100015507095868",""],
"劉仁照":["vlog72",""],
"黃瓊慧":["pupudog0308","qn_taiwan"],
"許家睿":["taoyuanCJ","cjcheerup"],
"張芬郁":["Changphenyu",""],
"陳亭妃":["fififamily","chen_tingfei"],
"賴瑞隆":["zenolai2","zenolai"],
"卓冠廷":["TimCho0410","ktcho_0410"],
"戴瑋姍":["wei3wei3","wei335453"],
"呂維胤":["564408486971527",""],
"黃敬雅":["chingyataiwan","kerina_luvtw"],
"陳乃瑜":["newsevalynchen",""],
"朱正軒":["chchu.tw","chchu.tw"],
"蔡筱薇":["Hsiaoweitasi","nice_tn_wei"],
"康裕成":["Kangyucheng.1",""],
"施乃如":["9.so.good",""],
"李喬如":["twsweetheart",""],
"簡煥宗":["2014cky",""],
"周春米":["RiceChouChunMi","choulittlerice"],
"尹立":["yinlih",""],
"林智鴻":["chihhung.lin.54",""],
"凌子楚":["grantling0919",""],
"王美惠":["ahueimoto","ahueimoto"],
"莊競程":["Power3C","legislator2020"],
"鄭孟洳":["mengju1214",""],
"黃文益":["mdsn3838",""],
"陳建名":["passionhsinchu","oppyspace"],
"童子瑋":["wayne201817","tungtung_keelung"],
"張之豪":["JihoTiun",""],
"陳光軒":["xuan.miaoli","xuan741010"],
"廖郁賢":["nppyuhsien","yuhsien.liao.npp"],
"陳詩弦":["100063494659640",""],
"楊子賢":["tzuhsienyangch",""],
"蔡銘軒":["ming.xuan.169",""],
"張欣倩":["zhangxinqian","chang_chienchien"],
"歐陽霆":["OY2018","oyt1991"],
"余筱菁":["Hakkameme.LoveTaiwan",""],
"曾怡芳":["qidusasa",""],
"陳宜":["chenyi.lovekeelung",""],
"陳軍佐":["100080191479528",""],
"吳巧瀅":["61561484506603",""],
"黃永翔":["skyfall6009",""],
"黃紀仁":["61587203717911",""],
"吳驊珈":["HuaJiaGo",""],
"賴俊翰":["61581573608455",""],
"王孝維":["wang.make.a.comeback",""],
"林子揚":["alwaysyang0127",""],
"陳慈慧":["amber.chen.5682",""],
"許淑華":["shua0522",""],
"郭凡":["fankuo.tw",""],
"林世宗":["Taipei.Lin.Strong",""],
"張文潔":["wenjbrighttpe",""],
"劉品妡":["liupinhsinn",""],
"李倩萍":["sereneping",""],
"陳韋任":["61587989126443",""],
"陳岱吟":["61584364344191",""],
"彭一書":["abook1028",""],
"陳俊維":["61582399108272",""],
"戴翎育":["61557896278755",""],
"吳奕萱":["61585299840289",""],
"蔡美華":["tw.tsaimeihua",""],
"張嘉玲":["100078163374031",""],
"吳昇翰":["wushenghantw",""],
"游明諺":["61580458173363",""],
"羅文崇":["luo.wen.chong.2025",""],
"林裔綺":["lin.yi.qi.21102",""],
"翁震州":["wongjhenjhou",""],
"李昆穎":["yingforfuture",""],
"陳俊諺":["profile.php?id=61587938910044",""],
"黃淑君":["shuchun2022",""],
"黃世杰":["SCHuangLawyer",""],
"黃崇真":["cchuang0223",""],
"王珮毓":["581peiyu",""],
"胡家智":["profile.php?id=61578040209282",""],
"黃家齊":["hcc3920888",""],
"許清順":["call3129777",""],
"游吾和":["you.wu.he",""],
"李宗豪":["TYleehao",""],
"張曉昀":["YunloveZhongli",""],
"張佩芸":["61583386995275",""],
"張肇良":["zao.liang4798751",""],
"項柏翰":["61584336966983",""],
"蔡永芳":["cai.yong.fang.478141",""],
"邵啟月":["moon.moon.zhubei",""],
"吳亭亭":["wu.ting.ting.157772",""],
"邱毓興":["100075894382721",""],
"蔡耀頡":["tsaiyaochieh",""],
"鄭功進":["tccjing",""],
"蔡怡萱":["syuan0701",""],
"謝家宜":["100078246512890",""],
"何翊綾":["mingchen4417",""],
"吳中源":["coastlinekeepgoing",""],
"曾威":["taichungtsengwei",""],
"江肇國":["TC.AKuo",""],
"陳俞融":["chenitaiwan",""],
"張家銨":["jangjiaan",""],
"簡嘉佑":["kaiutwn",""],
"陳雅惠":["yahui236236",""],
"李天生":["tensheng",""],
"楊典忠":["mgyu49",""],
"張玉嬿":["myishuc0988",""],
"林祈烽":["cfengtheupright",""],
"林鈺梅":["61572754954500",""],
"陳映辰":["inchen329",""],
"曾咨耀":["OnlyTseng",""],
"陳信秀":["show.beitun",""],
"陳秋蓉":["smile219",""],
"蔣煙燈":["LightUpFuXing",""],
"周君綾":["zhou.jun.ling.481793",""],
"賴澤民":["laizemin",""],
"曾煥燁":["profile.php?id=61586492319526",""],
"劉珊伶":["630630fb",""],
"林世明":["ShihMing0824",""],
"藍駿宇":["lanchunyulan",""],
"詹琬惠":["100088080090080",""],
"李俊諭":["100066884110323",""],
"洪騰明":["hong.teng.ming.2025",""],
"林世賢":["LinShihHsien",""],
"洪子超":["profile.php?id=100082492636942",""],
"莊陞漢":["hank.juang.2025",""],
"高明達":["gao.ming.da.2025",""],
"郭佩瑄":["kuopeihsuan2026",""],
"洪如萍":["p6960306",""],
"蔡嘉峻":["61585258022771",""],
"蔡岳儒":["taiwanyouth168",""],
"蔡永順":["profile.php?id=61584653797721",""],
"張庭綺":["chi.chi.736",""],
"陳怡岳":["yuyuehchen.tw",""],
"黃大祐":["100063743469324",""],
"黃露慧":["Lulu.Chiayi",""],
"曾奕豪":["chiayihaowecan",""],
"林煒軒":["WSLCHIAYI",""],
"許明對":["vincent19720319",""],
"陳皇宇":["chen.huang.yu.425582",""],
"陳怡潔@臺北市":["507Chenyichieh",""],
"陳怡潔@臺中市":["EJChenEJChen",""],
"張耀中@臺中市":["TaichungBetter",""],
"張志豪@臺北市":["firechc119",""],
"張志豪@新北市":["chih.hao2017",""],
"沈家鳳":["katherine.bibi",""],
"陳秋宏":["chen.qiu.hong.813471",""],
"周嘉韋":["wayonly",""],
"唐儀靜":["tangiching",""],
"陳碧玉":["100049475036784",""],
"鄭佳欣":["cch19790403",""],
"余柷青":["yucc.tn",""],
"謝舒凡":["HsiehShuFan",""],
"陳金鐘":["supergoldenbell",""],
"賴懋慶":["lai.mao.qing",""],
"林建南":["lin.jian.nan.325225",""],
"蔡秋蘭":["tsaichiulan",""],
"李宗翰":["litsunghan",""],
"郭鴻儀":["hungyi2018",""],
"蔡蘇秋金":["Jiali14039",""],
"周麗津":["mingdezhou0802",""],
"陳秋萍":["chyouping",""],
"王宣貿":["TainanRmao",""],
"曾國維":["61577735596730",""],
"沈震南":["61587722931384",""],
"蔡麗青":["liching666",""],
"林依婷":["01ting",""],
"黃明太":["huang.ming.tai.21433",""],
"江瑞鴻":["100063860734329",""],
"張勝富":["zhang.sheng.fu.971511",""],
"林慧欣":["Lim.fi.him",""],
"李雨庭":["KaohsiungCityCouncilleeyuting",""],
"吳昱鋒":["beewu99",""],
"洪村銘":["Erichong6721",""],
"陳琳潔":["chen.lin.jie.425635",""],
"鄭光峰":["btg0666e",""],
"何權峰":["sanminhochuanfeng",""],
"張以理":["changyili1109",""],
"郭建盟":["GaoXiongShiYiYuanGuoJianMeng",""],
"陳慧文":["hwcfs",""],
"蘇致榮":["fengshanarong",""],
"黃文志":["wenchih0717",""],
"蔡秉璁":["pctsai1991",""],
"林志誠":["zhicheng1128",""],
"鄧巧佩":["chiaopei0929",""],
"林富寶":["linfupao",""],
"李雅慧":["liyahui0830",""],
"邱俊憲":["khhchiu",""],
"湯詠瑜":["tang162",""],
"張耀中@高雄市":["61572120912600",""],
"巫振興":["100000377862064","fuyan_ici"],
"楊玲宜":["Hsinchu.LingYi",""],
"劉彥伶":["captainGINAonduty",""],
"林士凱":["linshihkaii",""],
"曾翰揚":["Raker.young",""],
"方文正":["fang.wen.zheng.177925",""],
"許展維":["profile.php?id=100005028044085",""],
"方冠丁":["fang.guan.ding",""],
"潘炩禕":["61560926832004",""],
"利八魁":["mp7789101",""],
"羅平道":["profile.php?id=100069092101417",""],
"李世斌":["apin0505",""],
"徐國銘":["xu.guo.ming.679587",""],
"李清聖":["100063679391221",""],
"潘筱潔":["profile.php?id=61576403384635",""],
"饒怡君":["rao.yi.jun.981347",""],
"方一祥":["100063710080119",""],
"蔡侑庭":["a08061219",""],
"簡維國":["weikuokuo",""],
"陳炫諭":["profile.php?id=61577059288143",""],
"田珍綺":["waybackhualien",""],
"莊依婕":["joe.boej",""],
"胡仁順":["RENSHUN989",""],
"陳思伃":["61576633258844",""],
"林峻輔":["linjunfu269",""],
"林詩穎":["ShihYing.Ling",""],
"林麗":["Yilanlinli",""],
"李姿婷":["TzuTing226",""],
"游國連":["vadim19790817",""],
"李淑芬":["profile.php?id=61585479501096",""],
"陳漢澤":["tanhantik.yilan",""],
"謝家倫":["chialun0708",""],
"蘇育德":["eter.su1986",""],
"馬郁雯":["100084505533044",""],
"林群力":["100063839194916",""],
"陳玉鈴":["100068750604092",""],
"洪巧娟":["Chiao.Chuan925",""],
"廖崑堯":["xuldjpul",""],
"沈夙崢":["shensucheng",""],
"王秋淑":["100006721425704",""],
"郭品辰":["sidy36",""],
"余信憲@桃園市":["taoyuanilive","yu.councilor"],
"呂宇晟@桃園市":["2022luyucheng","lu_yu_cheng"],
"吳通龍@臺南市":["曾文區-台南市議員-吳通龍-100064757707225",""],
"邱莉莉@臺南市":["liliservice2012",""],
"黃彥毓@高雄市":["DPPKHVincentHuang",""],
"羅貴星@苗栗縣":["lokuehsing",""],
"徐筱菁@苗栗縣":["100005632667684",""],
"鄭宏輝@新竹市":["service.chh",""],
"劉崇顯@新竹市":["iHsinChu.Liu","ihsinchu.liu"],
"施偉政@基隆市":["shihweijeng","weijeng616"],
"羅文崇@新北市":["luo.wen.chong.2025","wenchonglo"]
};
const WEBSITE={"羅文崇@新北市":"https://luo-wen-chong.vercel.app/"};
function social(p){
  const s=SOCIAL[p.name+"@"+p.county]||(hasAcct(p)?(SOCIAL[p.name]||["",""]):["",""]), fb=s[0], ig=s[1];
  const web=(typeof WEBSITE!=="undefined")&&(WEBSITE[p.name+"@"+p.county]||(hasAcct(p)?WEBSITE[p.name]:""));
  let h='<div class="social">';
  if(web) h+=`<a class="sbtn web" href="${esc(web)}" target="_blank" rel="noopener">🌐 個人網站</a>`;
  if(fb) h+=`<a class="sbtn fb" href="https://www.facebook.com/${fb}" target="_blank" rel="noopener">臉書</a>`;
  if(ig) h+=`<a class="sbtn ig" href="https://www.instagram.com/${ig}" target="_blank" rel="noopener">IG</a>`;
  if(!fb&&!web) h+=`<a class="sbtn search" href="https://www.google.com/search?q=${encodeURIComponent(p.name+" "+p.county+" "+p.role+" 臉書")}" target="_blank" rel="noopener">🔍 找臉書</a>`;
  return h+'</div>';
}
function distLabel(p){
  return p.role!=="議員" ? "縣市長／市長（全縣市）"
    : (p.dist==="選區待確認" ? "選區待確認" : (p.dist||"—"));
}
function distNum(p){
  const m=(p.dist||"").match(/第([一二三四五六七八九十]+)選舉區/);
  if(!m) return 999;
  const z=m[1], d={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9};
  if(z==="十") return 10;
  if(z[0]==="十") return 10+(d[z[1]]||0);
  if(z.length>1 && z.indexOf("十")>0) return (d[z[0]]||0)*10+(d[z[z.length-1]]||0);
  return d[z]||999;
}
function showMember(name,county){
  const p=(BY_COUNTY[county]||[]).find(x=>x.name===name);
  if(!p||!window.Fancybox) return;
  track("view_member",{member:name,county:county});
  const dl=distLabel(p);
  const sub=p.county+(dl&&dl!=="—"?(" ・ "+dl):"");
  const archiveBlock=`<div class="m-acct">
      <div class="m-dlabel">2026/11/25 存檔</div>
      <p class="na-note">${hasAcct(p) ? "此存檔收錄專戶公告。" : "此存檔未收錄專戶公告。"}</p>
      <a class="sbtn search" href="${OFFICIAL_URL}" target="_blank" rel="noopener">查閱監察院會計報告 ↗</a>
    </div>`;
  const html=`<div class="fb-member">
    <div class="m-top">${avatar(p)}<div><div class="m-name">${esc(p.name)}<span class="badge ${p.role==="議員"?"coun":"lead"}">${esc(p.role)}</span></div><div class="m-cty">${esc(sub)}</div></div></div>
    ${archiveBlock}
    ${social(p)}
  </div>`;
  window.Fancybox.show([{src:html,type:"html"}],{mainClass:"fb-pop"});
}
function card(p,type){
  const acc=hasAcct(p);
  return `<div class="card clickable${acc?"":" noacct"}" role="button" tabindex="0" data-name="${esc(p.name)}" data-archive-member="${esc(p.name)}" data-member-county="${esc(p.county)}" title="查看歷史資料">
    <div class="chead">${avatar(p)}<div class="name">${esc(p.name)}<span class="badge ${type}">${esc(p.role)}</span></div></div>
    <div class="kv"><span class="k">選區</span><span class="v">${esc(distLabel(p))}</span></div>
    <div class="card-cta">查看歷史資料 ›</div>
  </div>`;
}

function showHome(){
  document.getElementById("county").classList.remove("active");
  document.getElementById("home").classList.add("active");
  window.scrollTo(0,0);
}


/* ===== 台灣地理輪廓 SVG 地圖（開檔即時抓取內政部縣市界資料並前端解碼） ===== */
const MAP_W=600, MAP_H=860, MAP_PAD=14;
const TOPO_URL="https://cdn.jsdelivr.net/npm/taiwan-atlas/counties-mercator-10t.json";
const normCty = s => s.replace(/台/g,"臺"); // 圖資用「台」，本站資料用「臺」

function countyCount(name){return (BY_COUNTY[name]||[]).length;}

function lerpColor(t){ // 0..1 -> 淺綠到深綠
  const L=[222,243,233], D=[15,107,65], k=Math.pow(t,0.6);
  return `rgb(${L.map((c,i)=>Math.round(c+(D[i]-c)*k)).join(",")})`;
}

async function renderSvgMap(){
  const wrap=document.getElementById("svgWrap"), legend=document.getElementById("mapLegend");
  document.getElementById("svgMap").innerHTML='<div class="map-loading">地圖載入中…</div>';
  try{
    const topo=await fetch(TOPO_URL).then(r=>{if(!r.ok)throw 0;return r.json();});
    const tr=topo.transform;
    const dec=arc=>{let x=0,y=0;return arc.map(p=>{x+=p[0];y+=p[1];return tr?[x*tr.scale[0]+tr.translate[0],y*tr.scale[1]+tr.translate[1]]:[p[0],p[1]];});};
    const arcs=topo.arcs.map(dec);
    const byIdx=i=>i<0?arcs[~i].slice().reverse():arcs[i];
    const ring=idxs=>{let c=[];idxs.forEach((ai,k)=>{let a=byIdx(ai);if(k)a=a.slice(1);c=c.concat(a);});return c;};
    const polys=g=>g.type==="Polygon"?g.arcs.map(ring):g.type==="MultiPolygon"?[].concat(...g.arcs.map(p=>p.map(ring))):[];
    const geoms=topo.objects.counties.geometries;
    const raw=geoms.map(g=>({name:normCty(g.properties.COUNTYNAME),rings:polys(g)}));
    let minx=1e9,miny=1e9,maxx=-1e9,maxy=-1e9;
    raw.forEach(c=>c.rings.forEach(r=>r.forEach(([x,y])=>{if(x<minx)minx=x;if(y<miny)miny=y;if(x>maxx)maxx=x;if(y>maxy)maxy=y;})));
    const s=Math.min((MAP_W-2*MAP_PAD)/(maxx-minx),(MAP_H-2*MAP_PAD)/(maxy-miny));
    const offx=MAP_PAD+((MAP_W-2*MAP_PAD)-(maxx-minx)*s)/2, offy=MAP_PAD+((MAP_H-2*MAP_PAD)-(maxy-miny)*s)/2;
    const tx=x=>Math.round((x-minx)*s+offx), ty=y=>Math.round((y-miny)*s+offy);
    const max=Math.max(1,...Object.keys(BY_COUNTY).map(countyCount));
    let paths="";
    raw.forEach(c=>{
      let d="";
      c.rings.forEach(r=>{if(r.length<3)return;let pts=r.map(([x,y])=>[tx(x),ty(y)]).filter((p,i,a)=>i===0||p[0]!==a[i-1][0]||p[1]!==a[i-1][1]);if(pts.length<3)return;d+="M"+pts.map(p=>p[0]+" "+p[1]).join("L")+"Z";});
      if(!d)return;
      const n=countyCount(c.name);
      const fill=n>0?lerpColor(n/max):"#d3dce3";
      const cls=n>0?"has":"nodata";
      paths+=`<path d="${d}" fill="${fill}" stroke="#ffffff" stroke-width="1" class="${cls}" data-c="${c.name}" data-n="${n}"><title>${c.name}　${n>0?n+" 位提名":"尚無資料"}</title></path>`;
    });
    // 六都名稱標籤（固定座標，對應 viewBox 0 0 600 860）
    const LBL={"臺北市":[497,62],"新北市":[466,135],"桃園市":[408,131],"臺中市":[356,272],"臺南市":[223,520],"高雄市":[287,580]};
    let labels="";
    for(const k in LBL){ if(BY_COUNTY[k]){ labels+=`<text x="${LBL[k][0]}" y="${LBL[k][1]}" class="cty-label">${k}</text>`; } }
    document.getElementById("svgMap").innerHTML=
      `<svg viewBox="0 0 ${MAP_W} ${MAP_H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2026 台灣地方選舉提名地圖">${paths}${labels}</svg>`;
    // 互動
    const tip=document.getElementById("mapTip");
    document.querySelectorAll("#svgMap path.has").forEach(p=>{
      p.addEventListener("click",()=>showCounty(p.dataset.c));
      p.addEventListener("mousemove",e=>{
        const r=wrap.getBoundingClientRect();
        tip.style.left=(e.clientX-r.left)+"px"; tip.style.top=(e.clientY-r.top)+"px";
        tip.innerHTML=`${p.dataset.c}　<b>${p.dataset.n}</b> 位提名`; tip.style.opacity=1;
      });
      p.addEventListener("mouseleave",()=>tip.style.opacity=0);
    });
    legend.innerHTML=`民進黨提名人數：少 <span class="sw" style="background:${lerpColor(.15)}"></span><span class="sw" style="background:${lerpColor(.45)}"></span><span class="sw" style="background:${lerpColor(.8)}"></span><span class="sw" style="background:${lerpColor(1)}"></span> 多　·　<span class="sw" style="background:#d3dce3"></span>尚無資料`;
  }catch(err){
    // 無法載入圖資（離線等）→ 隱藏地圖，保留下方縣市清單
    wrap.style.display="none"; legend.style.display="none";
    document.querySelector("#home .map-intro p").innerHTML="（地圖需連線載入；目前改以下方清單呈現）點選縣市查看該縣市的提名存檔。";
  }
}

buildStats();
buildMap();
renderSvgMap();
renderCredits();

/* 全站候選人搜尋 */
function globalSearch(q){
  q=(q||"").trim();
  var box=document.getElementById("gResults"); if(!box) return;
  if(!q){ box.innerHTML=""; box.classList.remove("show"); return; }
  var hits=PEOPLE.filter(function(p){return p.name.indexOf(q)>=0;}).slice(0,30);
  box.innerHTML = hits.length
    ? hits.map(function(p){
        var meta = p.role==="議員" ? (" ・ "+esc(distLabel(p))) : (" ・ "+esc(p.role));
        return '<div class="gr-item" role="button" tabindex="0" data-archive-pick="'+esc(p.name)+'" data-member-county="'+esc(p.county)+'"><b>'+esc(p.name)+'</b> <span class="gr-meta">'+esc(p.county)+meta+'</span></div>';
      }).join("")
    : '<div class="gr-empty">查無「'+esc(q)+'」</div>';
  box.classList.add("show");
}
function gPick(name,county){ var i=document.getElementById("gSearch"); if(i)i.value=""; var b=document.getElementById("gResults"); if(b){b.innerHTML="";b.classList.remove("show");} showMember(name,county); }
document.addEventListener("click",function(e){ var g=document.getElementById("gResults"); if(g&&!e.target.closest(".gsearch")) g.classList.remove("show"); });
document.addEventListener("keydown",function(e){
  if(e.key==="Enter"||e.key===" "){ var el=e.target;
    if(el&&el.classList&&((el.classList.contains("card")&&el.classList.contains("clickable"))||el.classList.contains("gr-item"))){ e.preventDefault(); el.click(); } }
});

/* 回到頂部 */
(function(){ var b=document.getElementById("toTop"); if(!b) return; window.addEventListener("scroll",function(){ b.classList.toggle("show", window.scrollY>500); }); b.onclick=function(){ window.scrollTo({top:0,behavior:"smooth"}); }; })();

/* Archive controls. */
document.addEventListener("click", e => {
  const trigger = e.target.closest("[data-archive-county], [data-archive-member], [data-archive-pick], #backHome");
  if (!trigger) return;
  const d = trigger.dataset;
  if (d.archiveCounty) showCounty(d.archiveCounty);
  else if (d.archiveMember) showMember(d.archiveMember, d.memberCounty);
  else if (d.archivePick) gPick(d.archivePick, d.memberCounty);
  else if (trigger.id === "backHome") showHome();
});
document.addEventListener("input", e => {
  const el = e.target;
  if (el.id === "gSearch") globalSearch(el.value);
  else if (el.id === "cSearch") renderCounty(CURRENT, el.value);
  else if (el.matches(".fb-search")) fbFilter(el);
});
document.addEventListener("error", e => {
  if (e.target.matches?.(".avatar img, .av img, .m-top img, .chead img")) e.target.remove();
}, true);

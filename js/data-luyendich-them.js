// ============================================================
// LUYỆN DỊCH BỔ SUNG: thêm câu cho HSK 3–4, tạo mới cho HSK 5–6
// Cấu trúc giống data-luyendich.js. Nạp SAU data-luyendich.js.
// ============================================================
(function () {
  const T = (vi, answers, py, words, need = [], avoid = []) => ({ vi, answers, py, words, need, avoid });
  const Z = (zh, py, vi, keys) => ({ zh, py, vi: [vi], keys });
  const add = (k, tr, zv) => { if (!HSK[k]) return; HSK[k].translate = (HSK[k].translate || []).concat(tr); HSK[k].zhvi = (HSK[k].zhvi || []).concat(zv); };

  add("3.0-3", [
    T("Tôi để quên điện thoại trên taxi rồi.", ["我把手机忘在出租车上了"], ["Wǒ bǎ shǒujī wàng zài chūzūchē shang le."], ["我", "把", "手机", "忘在", "出租车上", "了", "被"],
      [["把", "Câu chữ 把 (bǎ): 我把手机 + 忘在 + nơi chốn + 了."]], [["被", "Người làm (我) đứng đầu câu nên dùng 把 (bǎ), không dùng 被 (bèi)."]]),
    T("Bạn nghe hiểu được lời cô giáo nói không?", ["你听得懂老师的话吗", "你听得懂老师说的话吗", "老师的话你听得懂吗", "老师说的话你听得懂吗"], ["Nǐ tīng de dǒng lǎoshī de huà ma?"], ["你", "听得懂", "老师的话", "吗", "听不"],
      [["得", "Bổ ngữ khả năng: 听得懂 (tīng de dǒng) = nghe hiểu được."]]),
    T("Tôi đã đến Bắc Kinh hai lần.", ["我去过两次北京", "我去过北京两次"], ["Wǒ qùguo liǎng cì Běijīng."], ["我", "去过", "两次", "北京", "二"],
      [["过", "Trải nghiệm “đã từng”: 去过 (qùguo)."]], [["二", "Trước lượng từ 次 dùng 两 (liǎng), không dùng 二 (èr)."]]),
    T("Chỉ có cuối tuần tôi mới có thời gian.", ["只有周末我才有时间", "我只有周末才有时间"], ["Zhǐyǒu zhōumò wǒ cái yǒu shíjiān."], ["只有", "周末", "我", "才", "有时间", "就"],
      [["才", "只有 (zhǐyǒu) đi với 才 (cái)."]], [["就", "只有…才… là cặp cố định; 就 đi với 只要."]]),
  ], [
    Z("他跑得没有我快。", "Tā pǎo de méiyǒu wǒ kuài.", "Anh ấy chạy không nhanh bằng tôi.", [["chạy"], ["không nhanh bằng", "chậm hơn", "không bằng"]]),
    Z("这么多作业，我今天做不完。", "Zhème duō zuòyè, wǒ jīntiān zuò bu wán.", "Nhiều bài tập thế này, hôm nay tôi làm không xong.", [["bài tập"], ["hôm nay"], ["không xong", "không hết", "không kịp"]]),
    Z("请你再说一遍。", "Qǐng nǐ zài shuō yí biàn.", "Xin bạn nói lại một lần nữa.", [["nói lại", "nhắc lại"], ["lần", "lượt"]]),
    Z("为了学好汉语，她每天都练习口语。", "Wèile xué hǎo Hànyǔ, tā měitiān dōu liànxí kǒuyǔ.", "Để học tốt tiếng Trung, ngày nào cô ấy cũng luyện nói.", [["để"], ["tiếng trung", "tiếng hoa", "hán ngữ"], ["mỗi ngày", "ngày nào", "hằng ngày", "hàng ngày"], ["luyện nói", "khẩu ngữ", "nói"]]),
  ]);

  add("3.0-4", [
    T("Thật ra vấn đề này không hề khó.", ["其实这个问题并不难", "这个问题其实并不难"], ["Qíshí zhège wèntí bìng bù nán."], ["其实", "这个问题", "并", "不难", "很"],
      [["并", "Nhấn mạnh “không hề”: 并不 (bìng bù)."]]),
    T("Anh ấy bận đến mức thậm chí không có thời gian ăn cơm.", ["他忙得甚至没有时间吃饭", "他忙得甚至没时间吃饭", "他很忙甚至没有时间吃饭", "他很忙甚至没时间吃饭"], ["Tā máng de shènzhì méiyǒu shíjiān chī fàn."], ["他", "忙得", "甚至", "没有时间", "吃饭", "而且"],
      [["甚至", "“Thậm chí” là 甚至 (shènzhì)."]]),
    T("Nhanh lên, nếu không sẽ lỡ tàu.", ["快点儿否则会赶不上火车", "快点儿否则赶不上火车了", "快点否则会赶不上火车", "快点儿否则就赶不上火车了"], ["Kuài diǎnr, fǒuzé huì gǎn bu shàng huǒchē."], ["快点儿", "否则", "会", "赶不上", "火车", "于是"],
      [["否则", "“Nếu không thì” là 否则 (fǒuzé)."]], [["于是", "于是 (yúshì) là “thế là”, kể việc đã xảy ra; câu này cần 否则 (fǒuzé)."]]),
    T("Việc này ai cũng biết.", ["这件事谁都知道", "谁都知道这件事"], ["Zhè jiàn shì shéi dōu zhīdào."], ["这件事", "谁", "都", "知道", "吗"],
      [["都", "“Ai cũng” là 谁都 (shéi dōu)."]], [["吗", "Câu trần thuật, không phải câu hỏi: không thêm 吗 (ma)."]]),
  ], [
    Z("无论遇到什么困难，他都不放弃。", "Wúlùn yùdào shénme kùnnan, tā dōu bú fàngqì.", "Bất kể gặp khó khăn gì, anh ấy cũng không bỏ cuộc.", [["bất kể", "dù", "cho dù", "không cần biết"], ["khó khăn"], ["không bỏ cuộc", "không từ bỏ", "không buông"]]),
    Z("他不是不想帮你，而是没有能力。", "Tā bú shì bù xiǎng bāng nǐ, ér shì méiyǒu nénglì.", "Anh ấy không phải không muốn giúp bạn, mà là không có khả năng.", [["không phải"], ["giúp"], ["mà là"], ["khả năng", "năng lực", "sức"]]),
    Z("关于这个问题，我们明天再讨论吧。", "Guānyú zhège wèntí, wǒmen míngtiān zài tǎolùn ba.", "Về vấn đề này, ngày mai chúng ta thảo luận tiếp nhé.", [["về", "liên quan"], ["vấn đề"], ["ngày mai", "mai"], ["thảo luận", "bàn"]]),
    Z("外面下雨了，于是我们决定在家看电影。", "Wàimiàn xià yǔ le, yúshì wǒmen juédìng zài jiā kàn diànyǐng.", "Bên ngoài mưa, thế là chúng tôi quyết định ở nhà xem phim.", [["mưa"], ["thế là", "nên", "vì vậy", "vậy là"], ["quyết định"], ["ở nhà"], ["xem phim"]]),
  ]);

  add("3.0-5", [
    T("Một khi đã quyết định thì đừng hối hận.", ["一旦决定了就不要后悔", "一旦决定了就别后悔", "一旦做了决定就不要后悔"], ["Yídàn juédìng le, jiù búyào hòuhuǐ."], ["一旦", "决定了", "就", "不要", "后悔", "如果"],
      [["一旦", "“Một khi” là 一旦 (yídàn), vế sau dùng 就 (jiù)."], ["后悔", "Hối hận: 后悔 (hòuhuǐ)."]], [["如果", "如果 (rúguǒ) là “nếu”; “một khi” nên dùng 一旦 (yídàn)."]]),
    T("Thà ở nhà ngủ còn hơn đi xem một bộ phim nhàm chán.", ["与其看一部无聊的电影不如在家睡觉", "与其看无聊的电影不如在家睡觉", "与其去看一部无聊的电影不如在家睡觉"], ["Yǔqí kàn yí bù wúliáo de diànyǐng, bùrú zài jiā shuìjiào."], ["与其", "看一部无聊的电影", "不如", "在家睡觉", "宁可"],
      [["与其", "So sánh chọn lựa: 与其 A (cái bỏ), 不如 B (cái chọn)."]], [["宁可", "Câu này cấu trúc 与其…不如…; 宁可 (nìngkě) đi với 也不."]]),
    T("Dù khó đến đâu tôi cũng sẽ không bỏ cuộc.", ["哪怕再难我也不会放弃", "即使再难我也不会放弃", "不管多难我都不会放弃", "无论多难我都不会放弃"], ["Nǎpà zài nán, wǒ yě bú huì fàngqì."], ["哪怕", "再难", "我", "也", "不会放弃", "所以"],
      [["放弃", "Bỏ cuộc: 放弃 (fàngqì)."]], [["所以", "Câu nhượng bộ (dù… cũng…) không dùng 所以 (suǒyǐ)."]]),
    T("Trừ phi bạn đi cùng tôi, nếu không tôi không đi.", ["除非你陪我去否则我不去", "除非你跟我一起去否则我不去", "除非你陪我去不然我不去"], ["Chúfēi nǐ péi wǒ qù, fǒuzé wǒ bú qù."], ["除非", "你陪我去", "否则", "我不去", "因为"],
      [["除非", "“Trừ phi” là 除非 (chúfēi), vế sau dùng 否则 / 不然."]]),
    T("Anh ấy không những không xin lỗi mà còn trách tôi.", ["他不但不道歉反而怪我", "他不但没道歉反而怪我", "他不但没有道歉反而怪我"], ["Tā búdàn bú dàoqiàn, fǎn'ér guài wǒ."], ["他", "不但不", "道歉", "反而", "怪我", "而且"],
      [["反而", "Kết quả trái mong đợi: 不但不…反而… (fǎn'ér)."]], [["而且", "而且 (érqiě) dùng cho hai ý cùng chiều; trái ngược phải dùng 反而 (fǎn'ér)."]]),
    T("Mang thêm ít tiền để đề phòng bất trắc.", ["多带点儿钱以防万一", "多带一点儿钱以防万一", "多带点钱以防万一"], ["Duō dài diǎnr qián, yǐ fáng wàn yī."], ["多带", "点儿钱", "以防万一", "以便"],
      [["万一", "“Đề phòng bất trắc” là thành ngữ 以防万一 (yǐ fáng wàn yī)."]], [["以便", "以便 (yǐbiàn) là “để tiện cho”, không mang nghĩa đề phòng."]]),
    T("Áp lực công việc ngày càng lớn.", ["工作压力越来越大", "工作压力越来越大了", "工作的压力越来越大"], ["Gōngzuò yālì yuè lái yuè dà."], ["工作", "压力", "越来越", "大", "很"],
      [["压力", "Áp lực: 压力 (yālì)."]], [["很", "Sau 越来越 (yuè lái yuè) không thêm 很 (hěn)."]]),
    T("Vì sức khoẻ, anh ấy đã bỏ thuốc lá.", ["为了健康他戒烟了", "为了健康他把烟戒了", "为了身体健康他戒烟了"], ["Wèile jiànkāng, tā jièyān le."], ["为了", "健康", "他", "戒烟了", "因为"],
      [["戒", "Bỏ (thói quen) thuốc lá: 戒烟 (jièyān)."], ["为了", "Nêu mục đích: 为了 (wèile)."]]),
    T("Dù sao anh ấy cũng là người mới, đừng quá khắt khe.", ["他毕竟是新人别太严格了", "他毕竟是新人别对他太严格了", "他毕竟是新来的别太严格了"], ["Tā bìjìng shì xīnrén, bié tài yángé le."], ["他", "毕竟", "是新人", "别太", "严格了", "竟然"],
      [["毕竟", "“Dù sao thì” là 毕竟 (bìjìng)."]], [["竟然", "竟然 (jìngrán) là “không ngờ”, sai nghĩa ở đây."]]),
    T("Hễ ai đến muộn đều phải xin lỗi mọi người.", ["凡是迟到的人都要向大家道歉", "凡是迟到的人都得向大家道歉"], ["Fánshì chídào de rén dōu yào xiàng dàjiā dàoqiàn."], ["凡是", "迟到的人", "都要", "向大家", "道歉"],
      [["凡是", "“Hễ là, phàm là” là 凡是 (fánshì), vế sau có 都 (dōu)."], ["向", "Xin lỗi ai: 向 + người + 道歉."]]),
  ], [
    Z("一旦养成了坏习惯，就很难改掉。", "Yídàn yǎngchéng le huài xíguàn, jiù hěn nán gǎi diào.", "Một khi đã hình thành thói quen xấu thì rất khó bỏ.", [["một khi", "khi đã"], ["thói quen xấu"], ["khó"], ["bỏ", "sửa", "thay đổi"]]),
    Z("与其抱怨，不如想办法解决问题。", "Yǔqí bàoyuàn, bùrú xiǎng bànfǎ jiějué wèntí.", "Thay vì than phiền, chi bằng nghĩ cách giải quyết vấn đề.", [["thay vì", "thà"], ["than", "phàn nàn", "kêu ca"], ["giải quyết"], ["vấn đề"]]),
    Z("哪怕只有一点儿希望，我们也不能放弃。", "Nǎpà zhǐyǒu yìdiǎnr xīwàng, wǒmen yě bù néng fàngqì.", "Dù chỉ có một chút hy vọng, chúng ta cũng không được bỏ cuộc.", [["dù", "cho dù", "dẫu", "kể cả"], ["hy vọng", "hi vọng"], ["bỏ cuộc", "từ bỏ", "buông"]]),
    Z("这家公司的产品质量越来越好了。", "Zhè jiā gōngsī de chǎnpǐn zhìliàng yuè lái yuè hǎo le.", "Chất lượng sản phẩm của công ty này ngày càng tốt.", [["chất lượng"], ["sản phẩm", "hàng"], ["công ty"], ["ngày càng", "càng ngày càng"], ["tốt"]]),
    Z("他把所有的精力都放在了工作上。", "Tā bǎ suǒyǒu de jīnglì dōu fàng zài le gōngzuò shang.", "Anh ấy dồn toàn bộ sức lực vào công việc.", [["toàn bộ", "tất cả", "hết"], ["sức", "tâm sức", "năng lượng", "tinh lực"], ["công việc"]]),
    Z("出门前最好看一下天气预报，以免淋雨。", "Chūmén qián zuìhǎo kàn yíxià tiānqì yùbào, yǐmiǎn lín yǔ.", "Trước khi ra ngoài nên xem dự báo thời tiết để tránh bị mưa.", [["ra ngoài", "ra khỏi nhà", "đi ra"], ["dự báo thời tiết"], ["tránh"], ["mưa", "ướt"]]),
    Z("随着经济的发展，人们的生活水平不断提高。", "Suízhe jīngjì de fāzhǎn, rénmen de shēnghuó shuǐpíng búduàn tígāo.", "Cùng với sự phát triển kinh tế, mức sống của người dân không ngừng nâng cao.", [["cùng với", "theo"], ["kinh tế"], ["mức sống", "đời sống"], ["không ngừng", "ngày càng", "liên tục"], ["nâng cao", "tăng", "cải thiện"]]),
    Z("这本小说的情节非常吸引人。", "Zhè běn xiǎoshuō de qíngjié fēicháng xīyǐn rén.", "Tình tiết của cuốn tiểu thuyết này rất cuốn hút.", [["tình tiết", "cốt truyện"], ["tiểu thuyết", "truyện"], ["cuốn hút", "hấp dẫn", "lôi cuốn"]]),
  ]);

  add("3.0-6", [
    T("Mặc dù gặp nhiều khó khăn, anh ấy vẫn kiên trì đến cùng.", ["尽管遇到了很多困难他还是坚持了下来", "尽管遇到了很多困难他还是坚持下来了", "尽管遇到了很多困难他仍然坚持了下来", "尽管遇到很多困难他仍然坚持下来了"], ["Jǐnguǎn yùdào le hěn duō kùnnan, tā háishi jiānchí le xiàlai."], ["尽管", "遇到了很多困难", "他", "还是", "坚持了下来", "所以"],
      [["尽管", "“Mặc dù” (trang trọng) là 尽管 (jǐnguǎn); vế sau dùng 还是 / 仍然."]], [["所以", "Câu nhượng bộ không dùng 所以 (suǒyǐ)."]]),
    T("Nói đó là may mắn, chi bằng nói đó là kết quả của nỗ lực.", ["与其说是运气不如说是努力的结果", "与其说这是运气不如说这是努力的结果"], ["Yǔqí shuō shì yùnqi, bùrú shuō shì nǔlì de jiéguǒ."], ["与其说", "是运气", "不如说", "是努力的结果"],
      [["与其说", "Cặp 与其说…不如说… (yǔqí shuō… bùrú shuō…): nói A chi bằng nói B."]]),
    T("Tin này khiến mọi người rất phấn khởi.", ["这个消息令大家非常兴奋", "这个消息使大家非常兴奋", "这个消息让大家非常兴奋", "这个消息令大家很兴奋", "这个消息让大家很兴奋", "这个消息使大家很兴奋"], ["Zhège xiāoxi lìng dàjiā fēicháng xīngfèn."], ["这个消息", "令", "大家", "非常", "兴奋", "被"],
      [["令", "Câu kiêm ngữ “khiến ai…”: 令 / 使 / 让 + người + tính từ."]], [["被", "被 (bèi) là bị động; “khiến cho” dùng 令 (lìng) / 使 (shǐ) / 让 (ràng)."]]),
    T("Một mặt phải học tập, mặt khác phải chú ý nghỉ ngơi.", ["一方面要学习另一方面要注意休息", "一方面要努力学习另一方面要注意休息"], ["Yì fāngmiàn yào xuéxí, lìng yì fāngmiàn yào zhùyì xiūxi."], ["一方面", "要学习", "另一方面", "要注意休息"],
      [["另一方面", "Cặp 一方面…另一方面… (mặt này… mặt khác…)."]]),
    T("Đồ đắt chưa chắc đã tốt.", ["贵的东西未必好", "贵的东西不见得好", "贵的东西不一定好"], ["Guì de dōngxi wèibì hǎo."], ["贵的东西", "未必", "好", "必然"],
      [["未必", "“Chưa chắc” là 未必 (wèibì) hoặc 不见得 (bú jiàndé)."]], [["必然", "必然 (bìrán) là “tất yếu”, ngược nghĩa."]]),
    T("Xét tình hình thời tiết, chuyến bay bị hoãn.", ["鉴于天气情况航班推迟了", "鉴于天气原因航班推迟了", "鉴于天气情况航班被推迟了", "鉴于天气情况航班延误了"], ["Jiànyú tiānqì qíngkuàng, hángbān tuīchí le."], ["鉴于", "天气情况", "航班", "推迟了"],
      [["鉴于", "“Xét thấy” (văn bản) là 鉴于 (jiànyú)."], ["航班", "Chuyến bay: 航班 (hángbān)."]]),
    T("Anh ấy mệt đến mức ngủ quên trên xe buýt.", ["他太累了以至于在公交车上睡着了", "他太累了以至于在公共汽车上睡着了"], ["Tā tài lèi le, yǐzhìyú zài gōngjiāochē shang shuìzháo le."], ["他太累了", "以至于", "在公交车上", "睡着了", "以便"],
      [["以至于", "“Đến mức” là 以至于 (yǐzhìyú)."]], [["以便", "以便 (yǐbiàn) là “để tiện cho”, không phải “đến mức”."]]),
    T("Cuộc sống chẳng qua là chuyện cơm áo gạo tiền.", ["生活无非就是柴米油盐", "生活无非是柴米油盐"], ["Shēnghuó wúfēi jiù shì chái mǐ yóu yán."], ["生活", "无非", "就是", "柴米油盐"],
      [["无非", "“Chẳng qua là” là 无非 (wúfēi)."], ["柴米油盐", "Cơm áo gạo tiền: thành ngữ 柴米油盐 (củi, gạo, dầu, muối)."]]),
  ], [
    Z("尽管他很努力，结果还是不太理想。", "Jǐnguǎn tā hěn nǔlì, jiéguǒ háishi bú tài lǐxiǎng.", "Mặc dù anh ấy rất cố gắng, kết quả vẫn chưa lý tưởng.", [["mặc dù", "dù", "tuy"], ["cố gắng", "nỗ lực", "chăm chỉ"], ["kết quả"], ["lý tưởng", "như ý", "tốt", "mong muốn"]]),
    Z("这一现象引起了社会各界的广泛关注。", "Zhè yí xiànxiàng yǐnqǐ le shèhuì gè jiè de guǎngfàn guānzhù.", "Hiện tượng này đã thu hút sự quan tâm rộng rãi của các giới trong xã hội.", [["hiện tượng"], ["quan tâm", "chú ý"], ["rộng rãi", "đông đảo"], ["xã hội"]]),
    Z("失败固然令人难过，但也是成长的机会。", "Shībài gùrán lìng rén nánguò, dàn yě shì chéngzhǎng de jīhuì.", "Thất bại đương nhiên khiến người ta buồn, nhưng cũng là cơ hội để trưởng thành.", [["thất bại"], ["buồn", "đau lòng", "khó chịu"], ["cơ hội"], ["trưởng thành", "lớn lên", "phát triển"]]),
    Z("与其说他聪明，不如说他勤奋。", "Yǔqí shuō tā cōngming, bùrú shuō tā qínfèn.", "Nói anh ấy thông minh, chẳng bằng nói anh ấy chăm chỉ.", [["thông minh"], ["chăm chỉ", "siêng năng", "cần cù"], ["chi bằng", "không bằng", "đúng hơn", "thà", "chẳng bằng"]]),
    Z("科技的进步为人类带来了便利，同时也带来了新的挑战。", "Kējì de jìnbù wèi rénlèi dài lái le biànlì, tóngshí yě dài lái le xīn de tiǎozhàn.", "Sự tiến bộ của khoa học công nghệ mang lại tiện lợi cho con người, đồng thời cũng mang đến thách thức mới.", [["khoa học", "công nghệ"], ["tiến bộ", "phát triển"], ["tiện lợi", "thuận tiện"], ["đồng thời", "cũng"], ["thách thức"]]),
    Z("我们应该尊重每个人的选择。", "Wǒmen yīnggāi zūnzhòng měi ge rén de xuǎnzé.", "Chúng ta nên tôn trọng lựa chọn của mỗi người.", [["nên", "cần"], ["tôn trọng"], ["lựa chọn", "sự chọn lựa"], ["mỗi người", "mọi người"]]),
    Z("倘若有任何疑问，请随时与我们联系。", "Tǎngruò yǒu rènhé yíwèn, qǐng suíshí yǔ wǒmen liánxì.", "Nếu có bất kỳ thắc mắc nào, xin liên hệ với chúng tôi bất cứ lúc nào.", [["nếu"], ["thắc mắc", "câu hỏi", "nghi vấn"], ["liên hệ", "liên lạc"], ["bất cứ lúc nào", "lúc nào", "bất kỳ lúc nào"]]),
    Z("保护环境是每个公民的责任。", "Bǎohù huánjìng shì měi ge gōngmín de zérèn.", "Bảo vệ môi trường là trách nhiệm của mỗi công dân.", [["bảo vệ"], ["môi trường"], ["trách nhiệm", "nghĩa vụ"], ["công dân", "người dân"]]),
  ]);
})();

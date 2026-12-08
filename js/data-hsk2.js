// ============================================================
// DỮ LIỆU HSK 2 — Hán Ngữ Hành Trình
// Muốn thêm HSK 3: tạo file data-hsk3.js giống hệt cấu trúc này,
// đổi HSK[2] thành HSK[3], rồi thêm 1 dòng <script> trong index.html.
// ============================================================
window.HSK = window.HSK || {};

HSK[2] = {
  name: "HSK 2 · chuẩn cũ",

  // ---------- TỪ VỰNG ----------
  // h = chữ Hán, p = pinyin, v = nghĩa tiếng Việt, t = chủ đề
  // ex = câu ví dụ { h, p, v }
  vocab: [
    { h: "哥哥", p: "gēge", v: "anh trai", t: "Con người", ex: { h: "我哥哥在公司上班。", p: "Wǒ gēge zài gōngsī shàngbān.", v: "Anh trai tôi đi làm ở công ty." } },
    { h: "姐姐", p: "jiějie", v: "chị gái", t: "Con người", ex: { h: "姐姐唱歌唱得很好。", p: "Jiějie chàng gē chàng de hěn hǎo.", v: "Chị tôi hát rất hay." } },
    { h: "弟弟", p: "dìdi", v: "em trai", t: "Con người", ex: { h: "弟弟比我高。", p: "Dìdi bǐ wǒ gāo.", v: "Em trai cao hơn tôi." } },
    { h: "妹妹", p: "mèimei", v: "em gái", t: "Con người", ex: { h: "妹妹今年八岁。", p: "Mèimei jīnnián bā suì.", v: "Em gái năm nay tám tuổi." } },
    { h: "孩子", p: "háizi", v: "đứa trẻ, con", t: "Con người", ex: { h: "孩子们在外面玩。", p: "Háizimen zài wàimiàn wán.", v: "Bọn trẻ đang chơi ở bên ngoài." } },
    { h: "妻子", p: "qīzi", v: "vợ", t: "Con người", ex: { h: "他妻子是医生。", p: "Tā qīzi shì yīshēng.", v: "Vợ anh ấy là bác sĩ." } },
    { h: "丈夫", p: "zhàngfu", v: "chồng", t: "Con người", ex: { h: "她丈夫每天跑步。", p: "Tā zhàngfu měi tiān pǎobù.", v: "Chồng cô ấy chạy bộ mỗi ngày." } },
    { h: "服务员", p: "fúwùyuán", v: "nhân viên phục vụ", t: "Con người", ex: { h: "服务员，请给我一杯咖啡。", p: "Fúwùyuán, qǐng gěi wǒ yì bēi kāfēi.", v: "Phục vụ ơi, cho tôi một ly cà phê." } },

    { h: "帮助", p: "bāngzhù", v: "giúp đỡ", t: "Hoạt động", ex: { h: "谢谢你帮助我。", p: "Xièxie nǐ bāngzhù wǒ.", v: "Cảm ơn bạn đã giúp tôi." } },
    { h: "准备", p: "zhǔnbèi", v: "chuẩn bị", t: "Hoạt động", ex: { h: "我在准备考试。", p: "Wǒ zài zhǔnbèi kǎoshì.", v: "Tôi đang chuẩn bị thi." } },
    { h: "介绍", p: "jièshào", v: "giới thiệu", t: "Hoạt động", ex: { h: "我来介绍一下。", p: "Wǒ lái jièshào yíxià.", v: "Để tôi giới thiệu một chút." } },
    { h: "告诉", p: "gàosu", v: "nói cho biết", t: "Hoạt động", ex: { h: "请告诉我你的手机号。", p: "Qǐng gàosu wǒ nǐ de shǒujī hào.", v: "Hãy cho tôi biết số điện thoại của bạn." } },
    { h: "希望", p: "xīwàng", v: "hy vọng", t: "Hoạt động", ex: { h: "我希望明天是晴天。", p: "Wǒ xīwàng míngtiān shì qíngtiān.", v: "Tôi hy vọng ngày mai trời nắng." } },
    { h: "觉得", p: "juéde", v: "cảm thấy, thấy rằng", t: "Hoạt động", ex: { h: "我觉得这件衣服很便宜。", p: "Wǒ juéde zhè jiàn yīfu hěn piányi.", v: "Tôi thấy bộ quần áo này rất rẻ." } },
    { h: "旅游", p: "lǚyóu", v: "du lịch", t: "Hoạt động", ex: { h: "我们去北京旅游吧。", p: "Wǒmen qù Běijīng lǚyóu ba.", v: "Chúng ta đi Bắc Kinh du lịch đi." } },
    { h: "跑步", p: "pǎobù", v: "chạy bộ", t: "Hoạt động", ex: { h: "他每天早上跑步。", p: "Tā měi tiān zǎoshang pǎobù.", v: "Sáng nào anh ấy cũng chạy bộ." } },
    { h: "游泳", p: "yóuyǒng", v: "bơi", t: "Hoạt động", ex: { h: "你会游泳吗？", p: "Nǐ huì yóuyǒng ma?", v: "Bạn biết bơi không?" } },
    { h: "唱歌", p: "chàng gē", v: "hát", t: "Hoạt động", ex: { h: "我喜欢唱歌。", p: "Wǒ xǐhuan chàng gē.", v: "Tôi thích hát." } },
    { h: "跳舞", p: "tiàowǔ", v: "nhảy, múa", t: "Hoạt động", ex: { h: "她跳舞跳得很好。", p: "Tā tiàowǔ tiào de hěn hǎo.", v: "Cô ấy nhảy rất giỏi." } },
    { h: "等", p: "děng", v: "đợi", t: "Hoạt động", ex: { h: "请等一下。", p: "Qǐng děng yíxià.", v: "Xin đợi một chút." } },
    { h: "找", p: "zhǎo", v: "tìm", t: "Hoạt động", ex: { h: "我在找我的手机。", p: "Wǒ zài zhǎo wǒ de shǒujī.", v: "Tôi đang tìm điện thoại của tôi." } },
    { h: "送", p: "sòng", v: "tặng; tiễn", t: "Hoạt động", ex: { h: "我送你一本书。", p: "Wǒ sòng nǐ yì běn shū.", v: "Tôi tặng bạn một quyển sách." } },
    { h: "卖", p: "mài", v: "bán", t: "Hoạt động", ex: { h: "这儿卖水果吗？", p: "Zhèr mài shuǐguǒ ma?", v: "Ở đây có bán hoa quả không?" } },
    { h: "穿", p: "chuān", v: "mặc", t: "Hoạt động", ex: { h: "今天很冷，多穿点儿衣服。", p: "Jīntiān hěn lěng, duō chuān diǎnr yīfu.", v: "Hôm nay lạnh, mặc thêm áo vào." } },
    { h: "懂", p: "dǒng", v: "hiểu", t: "Hoạt động", ex: { h: "你懂我的意思吗？", p: "Nǐ dǒng wǒ de yìsi ma?", v: "Bạn hiểu ý tôi không?" } },

    { h: "早上", p: "zǎoshang", v: "buổi sáng", t: "Thời gian", ex: { h: "我早上七点起床。", p: "Wǒ zǎoshang qī diǎn qǐchuáng.", v: "Tôi dậy lúc bảy giờ sáng." } },
    { h: "晚上", p: "wǎnshang", v: "buổi tối", t: "Thời gian", ex: { h: "晚上我们一起吃饭吧。", p: "Wǎnshang wǒmen yìqǐ chī fàn ba.", v: "Tối nay mình cùng ăn cơm nhé." } },
    { h: "时间", p: "shíjiān", v: "thời gian", t: "Thời gian", ex: { h: "你明天有时间吗？", p: "Nǐ míngtiān yǒu shíjiān ma?", v: "Ngày mai bạn có thời gian không?" } },
    { h: "去年", p: "qùnián", v: "năm ngoái", t: "Thời gian", ex: { h: "我去年去过中国。", p: "Wǒ qùnián qùguo Zhōngguó.", v: "Năm ngoái tôi đã đi Trung Quốc." } },
    { h: "已经", p: "yǐjīng", v: "đã (rồi)", t: "Thời gian", ex: { h: "我已经吃饭了。", p: "Wǒ yǐjīng chī fàn le.", v: "Tôi ăn cơm rồi." } },
    { h: "生日", p: "shēngrì", v: "sinh nhật", t: "Thời gian", ex: { h: "祝你生日快乐！", p: "Zhù nǐ shēngrì kuàilè!", v: "Chúc bạn sinh nhật vui vẻ!" } },

    { h: "便宜", p: "piányi", v: "rẻ", t: "Mô tả", ex: { h: "这个手机很便宜。", p: "Zhège shǒujī hěn piányi.", v: "Cái điện thoại này rất rẻ." } },
    { h: "贵", p: "guì", v: "đắt", t: "Mô tả", ex: { h: "太贵了！", p: "Tài guì le!", v: "Đắt quá!" } },
    { h: "累", p: "lèi", v: "mệt", t: "Mô tả", ex: { h: "我今天很累。", p: "Wǒ jīntiān hěn lèi.", v: "Hôm nay tôi rất mệt." } },
    { h: "忙", p: "máng", v: "bận", t: "Mô tả", ex: { h: "爸爸这几天很忙。", p: "Bàba zhè jǐ tiān hěn máng.", v: "Mấy hôm nay bố rất bận." } },
    { h: "快乐", p: "kuàilè", v: "vui vẻ", t: "Mô tả", ex: { h: "新年快乐！", p: "Xīnnián kuàilè!", v: "Chúc mừng năm mới!" } },
    { h: "远", p: "yuǎn", v: "xa", t: "Mô tả", ex: { h: "机场离这儿很远。", p: "Jīchǎng lí zhèr hěn yuǎn.", v: "Sân bay cách đây rất xa." } },
    { h: "近", p: "jìn", v: "gần", t: "Mô tả", ex: { h: "我家离学校很近。", p: "Wǒ jiā lí xuéxiào hěn jìn.", v: "Nhà tôi rất gần trường." } },
    { h: "长", p: "cháng", v: "dài", t: "Mô tả", ex: { h: "这条路很长。", p: "Zhè tiáo lù hěn cháng.", v: "Con đường này rất dài." } },

    { h: "公司", p: "gōngsī", v: "công ty", t: "Nơi chốn & đồ vật", ex: { h: "他在一家公司工作。", p: "Tā zài yì jiā gōngsī gōngzuò.", v: "Anh ấy làm việc ở một công ty." } },
    { h: "机场", p: "jīchǎng", v: "sân bay", t: "Nơi chốn & đồ vật", ex: { h: "我去机场送朋友。", p: "Wǒ qù jīchǎng sòng péngyou.", v: "Tôi ra sân bay tiễn bạn." } },
    { h: "教室", p: "jiàoshì", v: "phòng học", t: "Nơi chốn & đồ vật", ex: { h: "学生们在教室里。", p: "Xuéshengmen zài jiàoshì li.", v: "Các học sinh đang ở trong lớp." } },
    { h: "房间", p: "fángjiān", v: "căn phòng", t: "Nơi chốn & đồ vật", ex: { h: "我的房间不大。", p: "Wǒ de fángjiān bú dà.", v: "Phòng của tôi không lớn." } },
    { h: "手机", p: "shǒujī", v: "điện thoại di động", t: "Nơi chốn & đồ vật", ex: { h: "我的手机是新的。", p: "Wǒ de shǒujī shì xīn de.", v: "Điện thoại của tôi là đồ mới." } },
    { h: "自行车", p: "zìxíngchē", v: "xe đạp", t: "Nơi chốn & đồ vật", ex: { h: "我骑自行车上班。", p: "Wǒ qí zìxíngchē shàngbān.", v: "Tôi đi xe đạp đi làm." } },

    { h: "鸡蛋", p: "jīdàn", v: "trứng gà", t: "Đồ ăn", ex: { h: "早上我吃了两个鸡蛋。", p: "Zǎoshang wǒ chīle liǎng ge jīdàn.", v: "Sáng nay tôi ăn hai quả trứng." } },
    { h: "牛奶", p: "niúnǎi", v: "sữa bò", t: "Đồ ăn", ex: { h: "孩子每天喝牛奶。", p: "Háizi měi tiān hē niúnǎi.", v: "Con ngày nào cũng uống sữa." } },
    { h: "咖啡", p: "kāfēi", v: "cà phê", t: "Đồ ăn", ex: { h: "你要不要喝咖啡？", p: "Nǐ yào bu yào hē kāfēi?", v: "Bạn có muốn uống cà phê không?" } },
    { h: "西瓜", p: "xīguā", v: "dưa hấu", t: "Đồ ăn", ex: { h: "这个西瓜很好吃。", p: "Zhège xīguā hěn hǎochī.", v: "Quả dưa hấu này rất ngon." } },

    { h: "因为", p: "yīnwèi", v: "bởi vì", t: "Từ nối & phó từ", ex: { h: "因为下雨，所以我没去。", p: "Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.", v: "Vì trời mưa nên tôi không đi." } },
    { h: "所以", p: "suǒyǐ", v: "cho nên", t: "Từ nối & phó từ", ex: { h: "他病了，所以没来上课。", p: "Tā bìng le, suǒyǐ méi lái shàngkè.", v: "Anh ấy ốm nên không đến lớp." } },
    { h: "但是", p: "dànshì", v: "nhưng", t: "Từ nối & phó từ", ex: { h: "这件衣服很漂亮，但是太贵了。", p: "Zhè jiàn yīfu hěn piàoliang, dànshì tài guì le.", v: "Bộ đồ này rất đẹp nhưng đắt quá." } },
    { h: "非常", p: "fēicháng", v: "vô cùng, rất", t: "Từ nối & phó từ", ex: { h: "我非常喜欢中国菜。", p: "Wǒ fēicháng xǐhuan Zhōngguó cài.", v: "Tôi cực kỳ thích món Trung Quốc." } },
    { h: "一起", p: "yìqǐ", v: "cùng nhau", t: "Từ nối & phó từ", ex: { h: "我们一起去吧。", p: "Wǒmen yìqǐ qù ba.", v: "Chúng ta cùng đi nhé." } },
    { h: "最", p: "zuì", v: "nhất", t: "Từ nối & phó từ", ex: { h: "你最喜欢什么颜色？", p: "Nǐ zuì xǐhuan shénme yánsè?", v: "Bạn thích màu gì nhất?" } }
  ],

  // ---------- NGỮ PHÁP ----------
  // Mỗi điểm ngữ pháp có: công thức, giải thích, ví dụ và bài tập.
  // Bài tập type "choice": chọn câu đúng. type "order": sắp xếp từ.
  grammar: [
    {
      id: "bi", title: "So sánh với 比", pattern: "A + 比 + B + tính từ",
      explain: "Dùng 比 để nói A hơn B. Không đặt 很, 非常 trước tính từ trong câu so sánh. Muốn nói “hơn một chút” thì thêm 一点儿 sau tính từ.",
      examples: [
        { h: "弟弟比我高。", p: "Dìdi bǐ wǒ gāo.", v: "Em trai cao hơn tôi." },
        { h: "今天比昨天冷。", p: "Jīntiān bǐ zuótiān lěng.", v: "Hôm nay lạnh hơn hôm qua." },
        { h: "这个比那个便宜一点儿。", p: "Zhège bǐ nàge piányi yìdiǎnr.", v: "Cái này rẻ hơn cái kia một chút." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Hôm nay nóng hơn hôm qua”?", options: ["今天比昨天热。", "今天比昨天很热。", "今天热比昨天。"], py: "Jīntiān bǐ zuótiān rè.", answer: 0, why: "Câu so sánh với 比 không dùng 很 trước tính từ, và 比 + B phải đứng trước tính từ." },
        { type: "order", vi: "Chị gái cao hơn tôi.", words: ["我", "比", "姐姐", "高"], py: "Jiějie bǐ wǒ gāo.", answer: "姐姐比我高", why: "A (姐姐) + 比 + B (我) + tính từ (高)." }
      ]
    },
    {
      id: "guo", title: "Trải nghiệm với 过", pattern: "Động từ + 过 (phủ định: 没 + động từ + 过)",
      explain: "过 đứng ngay sau động từ để nói “đã từng” làm gì. Phủ định dùng 没, không dùng 不, và vẫn giữ 过.",
      examples: [
        { h: "我去过中国。", p: "Wǒ qùguo Zhōngguó.", v: "Tôi đã từng đi Trung Quốc." },
        { h: "我没吃过北京烤鸭。", p: "Wǒ méi chīguo Běijīng kǎoyā.", v: "Tôi chưa từng ăn vịt quay Bắc Kinh." },
        { h: "你看过这个电影吗？", p: "Nǐ kànguo zhège diànyǐng ma?", v: "Bạn xem phim này chưa?" }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Tôi chưa từng đi Bắc Kinh”?", options: ["我不去过北京。", "我没去过北京。", "我没去北京过。"], py: "Wǒ méi qùguo Běijīng.", answer: 1, why: "Phủ định của 过 là 没 + động từ + 过. 过 phải đứng ngay sau động từ." },
        { type: "order", vi: "Tôi từng học tiếng Trung.", words: ["汉语", "我", "过", "学"], py: "Wǒ xuéguo Hànyǔ.", answer: "我学过汉语", why: "Chủ ngữ + động từ + 过 + tân ngữ." }
      ]
    },
    {
      id: "zhengzai", title: "Đang làm: 正在…呢", pattern: "Chủ ngữ + 正在 / 在 + động từ (+ 呢)",
      explain: "Diễn tả hành động đang diễn ra. Có thể dùng 正在, 在, hoặc thêm 呢 ở cuối câu cho tự nhiên. Không dùng 了 trong cấu trúc này.",
      examples: [
        { h: "我正在吃饭呢。", p: "Wǒ zhèngzài chī fàn ne.", v: "Tôi đang ăn cơm." },
        { h: "他正在打电话。", p: "Tā zhèngzài dǎ diànhuà.", v: "Anh ấy đang gọi điện thoại." },
        { h: "妈妈在做饭呢。", p: "Māma zài zuò fàn ne.", v: "Mẹ đang nấu cơm." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Mẹ đang nấu cơm”?", options: ["妈妈做饭正在呢。", "妈妈正在做饭了。", "妈妈正在做饭呢。"], py: "Māma zhèngzài zuò fàn ne.", answer: 2, why: "正在 đứng trước động từ; cuối câu dùng 呢, không dùng 了." },
        { type: "order", vi: "Anh ấy đang đọc sách.", words: ["看", "他", "书", "正在"], py: "Tā zhèngzài kàn shū.", answer: "他正在看书", why: "Chủ ngữ + 正在 + động từ + tân ngữ." }
      ]
    },
    {
      id: "yaole", title: "Sắp xảy ra: 要…了", pattern: "(快) 要 + động từ / tính từ + 了",
      explain: "Diễn tả việc sắp xảy ra. Bắt buộc có 了 ở cuối câu. 快要 nhấn mạnh “rất sắp”.",
      examples: [
        { h: "火车要开了。", p: "Huǒchē yào kāi le.", v: "Tàu sắp chạy rồi." },
        { h: "快要下雨了。", p: "Kuài yào xià yǔ le.", v: "Trời sắp mưa rồi." },
        { h: "我们要考试了。", p: "Wǒmen yào kǎoshì le.", v: "Chúng tôi sắp thi rồi." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Sắp đến sinh nhật tôi rồi”?", options: ["我的生日快要到了。", "我的生日到快要了。", "我的生日快要到。"], py: "Wǒ de shēngrì kuài yào dào le.", answer: 0, why: "快要 đứng trước động từ 到, và cuối câu phải có 了." },
        { type: "order", vi: "Chúng tôi sắp thi rồi.", words: ["了", "要", "我们", "考试"], py: "Wǒmen yào kǎoshì le.", answer: "我们要考试了", why: "Chủ ngữ + 要 + động từ + 了." }
      ]
    },
    {
      id: "yinwei", title: "Nguyên nhân: 因为…所以…", pattern: "因为 + nguyên nhân，所以 + kết quả",
      explain: "因为 nêu lý do, 所以 nêu kết quả. Có thể bỏ một trong hai từ, nhưng người mới học nên dùng cả hai cho rõ.",
      examples: [
        { h: "因为下雨，所以我没去。", p: "Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.", v: "Vì trời mưa nên tôi không đi." },
        { h: "他病了，所以没来上课。", p: "Tā bìng le, suǒyǐ méi lái shàngkè.", v: "Anh ấy ốm nên không đến lớp." }
      ],
      exercises: [
        { type: "choice", q: "Điền từ: ___ 太累了，所以我想休息。", options: ["但是", "因为", "所以"], full: "因为太累了，所以我想休息。", py: "Yīnwèi tài lèi le, suǒyǐ wǒ xiǎng xiūxi.", answer: 1, why: "Vế đầu là nguyên nhân nên dùng 因为, vế sau đã có 所以." },
        { type: "order", vi: "Vì tôi rất bận nên không đến.", words: ["所以", "我很忙", "没来", "因为"], py: "Yīnwèi wǒ hěn máng, suǒyǐ méi lái.", answer: "因为我很忙所以没来", why: "因为 + nguyên nhân, 所以 + kết quả." }
      ]
    },
    {
      id: "suiran", title: "Tương phản: 虽然…但是…", pattern: "虽然 + A，但是 + B",
      explain: "“Tuy… nhưng…”. Khác tiếng Anh, tiếng Trung dùng cả hai từ 虽然 và 但是 trong cùng một câu.",
      examples: [
        { h: "虽然很贵，但是很好吃。", p: "Suīrán hěn guì, dànshì hěn hǎochī.", v: "Tuy đắt nhưng rất ngon." },
        { h: "虽然下雨了，但是我们还是去了。", p: "Suīrán xià yǔ le, dànshì wǒmen háishi qù le.", v: "Tuy trời mưa nhưng chúng tôi vẫn đi." }
      ],
      exercises: [
        { type: "choice", q: "Điền từ: 虽然汉语很难，___ 我很喜欢。", options: ["但是", "因为", "所以"], full: "虽然汉语很难，但是我很喜欢。", py: "Suīrán Hànyǔ hěn nán, dànshì wǒ hěn xǐhuan.", answer: 0, why: "虽然 đi cặp với 但是 để nói ý tương phản." },
        { type: "order", vi: "Tuy xa nhưng tôi muốn đi.", words: ["但是", "很远", "我想去", "虽然"], py: "Suīrán hěn yuǎn, dànshì wǒ xiǎng qù.", answer: "虽然很远但是我想去", why: "虽然 + A, 但是 + B." }
      ]
    },
    {
      id: "de", title: "Bổ ngữ trạng thái 得", pattern: "Động từ + 得 + (很) tính từ · (Động từ) + tân ngữ + động từ + 得 + tính từ",
      explain: "Dùng 得 để đánh giá một hành động làm thế nào. Nếu có tân ngữ, lặp lại động từ: 说汉语说得很好, hoặc bỏ động từ đầu: 汉语说得很好.",
      examples: [
        { h: "他说汉语说得很好。", p: "Tā shuō Hànyǔ shuō de hěn hǎo.", v: "Anh ấy nói tiếng Trung rất giỏi." },
        { h: "你跑得很快。", p: "Nǐ pǎo de hěn kuài.", v: "Bạn chạy rất nhanh." },
        { h: "她跳舞跳得很好。", p: "Tā tiàowǔ tiào de hěn hǎo.", v: "Cô ấy nhảy rất giỏi." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Cô ấy hát rất hay”?", options: ["她唱歌得很好。", "她唱得歌很好。", "她唱歌唱得很好。"], py: "Tā chàng gē chàng de hěn hǎo.", answer: 2, why: "Có tân ngữ 歌 nên phải lặp động từ: 唱歌 + 唱得很好." },
        { type: "order", vi: "Anh ấy viết chữ rất đẹp.", words: ["写得", "他", "很好看", "写字"], py: "Tā xiě zì xiě de hěn hǎokàn.", answer: "他写字写得很好看", why: "Chủ ngữ + động từ + tân ngữ + động từ + 得 + tính từ." }
      ]
    },
    {
      id: "shide", title: "Nhấn mạnh với 是…的", pattern: "Chủ ngữ + 是 + (thời gian / cách thức / nơi chốn) + động từ + 的",
      explain: "Dùng cho việc đã xảy ra, khi muốn nhấn mạnh “khi nào, bằng cách nào, ở đâu”. Phần được nhấn mạnh đứng ngay sau 是.",
      examples: [
        { h: "我是坐飞机来的。", p: "Wǒ shì zuò fēijī lái de.", v: "Tôi đến bằng máy bay." },
        { h: "你是什么时候来的？", p: "Nǐ shì shénme shíhou lái de?", v: "Bạn đến lúc nào vậy?" },
        { h: "我是昨天来的。", p: "Wǒ shì zuótiān lái de.", v: "Tôi đến hôm qua." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Tôi đến bằng xe đạp”?", options: ["我是骑自行车来的。", "我骑自行车来了是。", "我是骑自行车来。"], py: "Wǒ shì qí zìxíngchē lái de.", answer: 0, why: "Cấu trúc 是 + cách thức + động từ + 的, cuối câu không thể thiếu 的." },
        { type: "order", vi: "Tôi đến hôm qua.", words: ["是", "来的", "我", "昨天"], py: "Wǒ shì zuótiān lái de.", answer: "我是昨天来的", why: "Chủ ngữ + 是 + thời gian + động từ + 的." }
      ]
    }
  ],

  // ---------- LUYỆN DỊCH ----------
  // answers: các đáp án đúng được chấp nhận (không cần dấu câu)
  // words: các mảnh từ để bấm chọn (có cả từ gây nhiễu)
  // need: nếu đáp án có X mà bài làm thiếu → giải thích
  // avoid: nếu bài làm có X → giải thích lỗi
  translate: [
    // py = pinyin của từng đáp án (cùng thứ tự với answers)
    { vi: "Tôi đã từng đi Trung Quốc.", answers: ["我去过中国"], py: ["Wǒ qùguo Zhōngguó."], words: ["我", "去过", "中国", "了", "不"],
      need: [["过", "“Đã từng” dùng 过 (guo) ngay sau động từ: 去过 (qùguo)."]], avoid: [["不", "Câu này là khẳng định, không có 不 (bù)."]] },
    { vi: "Em trai tôi cao hơn tôi.", answers: ["我弟弟比我高", "弟弟比我高"], py: ["Wǒ dìdi bǐ wǒ gāo.", "Dìdi bǐ wǒ gāo."], words: ["我", "弟弟", "比", "我", "高", "很"],
      need: [["比", "So sánh hơn dùng: A + 比 (bǐ) + B + tính từ."]], avoid: [["很", "Câu so sánh với 比 (bǐ) không dùng 很 (hěn) trước tính từ: 比我高 (bǐ wǒ gāo)."]] },
    { vi: "Hôm nay tôi rất mệt.", answers: ["我今天很累", "今天我很累"], py: ["Wǒ jīntiān hěn lèi.", "Jīntiān wǒ hěn lèi."], words: ["我", "今天", "很", "累", "是"],
      need: [["很", "Tính từ làm vị ngữ thường có 很 (hěn) đứng trước: 很累 (hěn lèi)."]], avoid: [["是", "Không dùng 是 (shì) trước tính từ: nói 我很累 (wǒ hěn lèi), không nói 我是累."]] },
    { vi: "Ngày mai bạn có thời gian không?", answers: ["你明天有时间吗", "明天你有时间吗"], py: ["Nǐ míngtiān yǒu shíjiān ma?", "Míngtiān nǐ yǒu shíjiān ma?"], words: ["你", "明天", "有", "时间", "吗", "是"],
      need: [["吗", "Câu hỏi có/không thêm 吗 (ma) ở cuối câu."], ["有", "“Có thời gian” là 有时间 (yǒu shíjiān)."]], avoid: [] },
    { vi: "Tôi đang chuẩn bị thi.", answers: ["我正在准备考试", "我在准备考试", "我正在准备考试呢", "我在准备考试呢"], py: ["Wǒ zhèngzài zhǔnbèi kǎoshì.", "Wǒ zài zhǔnbèi kǎoshì.", "Wǒ zhèngzài zhǔnbèi kǎoshì ne.", "Wǒ zài zhǔnbèi kǎoshì ne."], words: ["我", "正在", "准备", "考试", "呢", "了"],
      need: [["在", "Hành động đang diễn ra dùng 正在 (zhèngzài) hoặc 在 (zài) trước động từ."]], avoid: [["了", "Cấu trúc 正在 (zhèngzài) không đi với 了 (le); nếu muốn, dùng 呢 (ne) ở cuối câu."]] },
    { vi: "Vì trời mưa nên tôi không đi.", answers: ["因为下雨所以我没去", "因为下雨了所以我没去", "因为下雨我没去"], py: ["Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.", "Yīnwèi xià yǔ le, suǒyǐ wǒ méi qù.", "Yīnwèi xià yǔ, wǒ méi qù."], words: ["因为", "下雨", "所以", "我", "没去", "不去"],
      need: [["因为", "Nêu nguyên nhân bằng 因为 (yīnwèi)."], ["没", "Việc đã không xảy ra trong quá khứ dùng 没 (méi)."]], avoid: [["不去", "Phủ định việc đã qua dùng 没去 (méi qù), không dùng 不去 (bú qù)."]] },
    { vi: "Anh ấy nói tiếng Trung rất giỏi.", answers: ["他说汉语说得很好", "他汉语说得很好", "他说中文说得很好", "他中文说得很好"], py: ["Tā shuō Hànyǔ shuō de hěn hǎo.", "Tā Hànyǔ shuō de hěn hǎo.", "Tā shuō Zhōngwén shuō de hěn hǎo.", "Tā Zhōngwén shuō de hěn hǎo."], words: ["他", "说汉语", "说得", "很好", "的", "地"],
      need: [["得", "Đánh giá hành động dùng bổ ngữ 得 (de): 说得很好 (shuō de hěn hǎo)."]], avoid: [["的", "Ở đây phải dùng 得 (de, trợ từ bổ ngữ), không phải 的 (de, “của”)."], ["地", "Ở đây phải dùng 得 (de); 地 (de) đứng trước động từ."]] },
    { vi: "Tàu sắp chạy rồi.", answers: ["火车要开了", "火车快要开了", "火车快开了"], py: ["Huǒchē yào kāi le.", "Huǒchē kuài yào kāi le.", "Huǒchē kuài kāi le."], words: ["火车", "快要", "开", "了", "过"],
      need: [["了", "Cấu trúc “sắp” 要…了 (yào…le) bắt buộc có 了 (le) ở cuối."]], avoid: [["过", "过 (guo) diễn tả trải nghiệm đã qua, không dùng cho việc sắp xảy ra."]] },
    { vi: "Cái này tuy đắt nhưng rất ngon.", answers: ["这个虽然很贵但是很好吃", "虽然这个很贵但是很好吃", "这个虽然贵但是很好吃", "这个虽然很贵但很好吃"], py: ["Zhège suīrán hěn guì, dànshì hěn hǎochī.", "Suīrán zhège hěn guì, dànshì hěn hǎochī.", "Zhège suīrán guì, dànshì hěn hǎochī.", "Zhège suīrán hěn guì, dàn hěn hǎochī."], words: ["这个", "虽然", "很贵", "但是", "很好吃", "所以"],
      need: [["但", "虽然 (suīrán) phải đi cặp với 但是 (dànshì)."]], avoid: [["所以", "Ý tương phản dùng 但是 (dànshì); 所以 (suǒyǐ) là “cho nên”."]] },
    { vi: "Tôi đến bằng máy bay.", answers: ["我是坐飞机来的"], py: ["Wǒ shì zuò fēijī lái de."], words: ["我", "是", "坐飞机", "来", "的", "了"],
      need: [["的", "Cấu trúc 是…的 (shì…de) nhấn mạnh cách thức; nhớ có 的 (de) ở cuối."], ["是", "Phần nhấn mạnh 坐飞机 (zuò fēijī) đứng sau 是 (shì)."]], avoid: [["了", "Cấu trúc 是…的 (shì…de) không dùng 了 (le)."]] },
    { vi: "Chúc bạn sinh nhật vui vẻ!", answers: ["祝你生日快乐"], py: ["Zhù nǐ shēngrì kuàilè!"], words: ["祝", "你", "生日", "快乐", "很"],
      need: [["祝", "Lời chúc bắt đầu bằng 祝 (zhù)."]], avoid: [["很", "Câu chúc cố định 祝你生日快乐 (zhù nǐ shēngrì kuàilè), không thêm 很 (hěn)."]] },
    { vi: "Nhà tôi rất gần trường học.", answers: ["我家离学校很近"], py: ["Wǒ jiā lí xuéxiào hěn jìn."], words: ["我家", "离", "学校", "很近", "从"],
      need: [["离", "Nói khoảng cách dùng: A + 离 (lí) + B + 很近 (hěn jìn) / 很远 (hěn yuǎn)."]], avoid: [["从", "Khoảng cách dùng 离 (lí), không dùng 从 (cóng, “từ” – điểm xuất phát)."]] }
  ]
};

// ---------- TỪ VỰNG BỔ SUNG (hoàn thiện danh sách HSK 2) ----------
// Viết gọn bằng hàm w2(chữ Hán, pinyin, nghĩa, chủ đề, ví dụ Hán, ví dụ pinyin, ví dụ Việt)
function w2(h, p, v, t, eh, ep, ev) { return { h, p, v, t, ex: { h: eh, p: ep, v: ev } }; }

HSK[2].vocab.push(
  // Con người
  w2("大家", "dàjiā", "mọi người", "Con người", "大家好！", "Dàjiā hǎo!", "Chào mọi người!"),
  w2("您", "nín", "ngài, ông, bà (kính trọng)", "Con người", "您贵姓？", "Nín guìxìng?", "Ông/bà họ gì ạ?"),
  w2("姓", "xìng", "họ; mang họ", "Con người", "我姓阮。", "Wǒ xìng Ruǎn.", "Tôi họ Nguyễn."),
  w2("男", "nán", "nam", "Con người", "他是男老师。", "Tā shì nán lǎoshī.", "Thầy ấy là giáo viên nam."),
  w2("女", "nǚ", "nữ", "Con người", "我们班女同学很多。", "Wǒmen bān nǚ tóngxué hěn duō.", "Lớp chúng tôi có nhiều bạn nữ."),
  w2("它", "tā", "nó (con vật, đồ vật)", "Con người", "我有一只猫，它很小。", "Wǒ yǒu yì zhī māo, tā hěn xiǎo.", "Tôi có một con mèo, nó rất nhỏ."),

  // Hoạt động
  w2("出", "chū", "ra", "Hoạt động", "我出去一下。", "Wǒ chūqu yíxià.", "Tôi ra ngoài một chút."),
  w2("进", "jìn", "vào", "Hoạt động", "请进！", "Qǐng jìn!", "Mời vào!"),
  w2("到", "dào", "đến, tới", "Hoạt động", "我到家了。", "Wǒ dào jiā le.", "Tôi về đến nhà rồi."),
  w2("给", "gěi", "cho, đưa", "Hoạt động", "请给我一杯水。", "Qǐng gěi wǒ yì bēi shuǐ.", "Cho tôi một cốc nước."),
  w2("让", "ràng", "để, bảo, cho phép", "Hoạt động", "妈妈让我早点儿睡觉。", "Māma ràng wǒ zǎo diǎnr shuìjiào.", "Mẹ bảo tôi ngủ sớm một chút."),
  w2("问", "wèn", "hỏi", "Hoạt động", "我可以问你一个问题吗？", "Wǒ kěyǐ wèn nǐ yí ge wèntí ma?", "Tôi hỏi bạn một câu được không?"),
  w2("回答", "huídá", "trả lời", "Hoạt động", "请回答我的问题。", "Qǐng huídá wǒ de wèntí.", "Hãy trả lời câu hỏi của tôi."),
  w2("说话", "shuōhuà", "nói chuyện", "Hoạt động", "别说话了。", "Bié shuōhuà le.", "Đừng nói chuyện nữa."),
  w2("笑", "xiào", "cười", "Hoạt động", "她笑了。", "Tā xiào le.", "Cô ấy cười rồi."),
  w2("走", "zǒu", "đi (bộ); rời đi", "Hoạt động", "我们走吧！", "Wǒmen zǒu ba!", "Chúng ta đi thôi!"),
  w2("玩", "wán", "chơi", "Hoạt động", "我们去公园玩吧。", "Wǒmen qù gōngyuán wán ba.", "Mình đi công viên chơi nhé."),
  w2("洗", "xǐ", "rửa, giặt", "Hoạt động", "吃饭前要洗手。", "Chī fàn qián yào xǐ shǒu.", "Trước khi ăn phải rửa tay."),
  w2("休息", "xiūxi", "nghỉ ngơi", "Hoạt động", "你累了，休息一下吧。", "Nǐ lèi le, xiūxi yíxià ba.", "Bạn mệt rồi, nghỉ một chút đi."),
  w2("起床", "qǐchuáng", "thức dậy", "Hoạt động", "你几点起床？", "Nǐ jǐ diǎn qǐchuáng?", "Bạn dậy lúc mấy giờ?"),
  w2("上班", "shàngbān", "đi làm", "Hoạt động", "我八点上班。", "Wǒ bā diǎn shàngbān.", "Tôi đi làm lúc tám giờ."),
  w2("开始", "kāishǐ", "bắt đầu", "Hoạt động", "我们开始上课吧。", "Wǒmen kāishǐ shàngkè ba.", "Chúng ta bắt đầu học nhé."),
  w2("完", "wán", "xong, hết", "Hoạt động", "我吃完了。", "Wǒ chīwán le.", "Tôi ăn xong rồi."),
  w2("欢迎", "huānyíng", "hoan nghênh, chào mừng", "Hoạt động", "欢迎你来越南！", "Huānyíng nǐ lái Yuènán!", "Chào mừng bạn đến Việt Nam!"),
  w2("知道", "zhīdào", "biết", "Hoạt động", "我不知道。", "Wǒ bù zhīdào.", "Tôi không biết."),
  w2("要", "yào", "muốn, cần; sẽ", "Hoạt động", "我要一杯茶。", "Wǒ yào yì bēi chá.", "Tôi muốn một cốc trà."),
  w2("运动", "yùndòng", "thể thao, vận động", "Hoạt động", "你喜欢什么运动？", "Nǐ xǐhuan shénme yùndòng?", "Bạn thích môn thể thao nào?"),
  w2("打篮球", "dǎ lánqiú", "chơi bóng rổ", "Hoạt động", "我们下午去打篮球。", "Wǒmen xiàwǔ qù dǎ lánqiú.", "Chiều nay chúng tôi đi chơi bóng rổ."),
  w2("踢足球", "tī zúqiú", "đá bóng", "Hoạt động", "他很喜欢踢足球。", "Tā hěn xǐhuan tī zúqiú.", "Anh ấy rất thích đá bóng."),
  w2("考试", "kǎoshì", "thi; kỳ thi", "Hoạt động", "明天有考试。", "Míngtiān yǒu kǎoshì.", "Ngày mai có bài thi."),

  // Thời gian
  w2("小时", "xiǎoshí", "giờ, tiếng (đồng hồ)", "Thời gian", "我每天学习两个小时。", "Wǒ měi tiān xuéxí liǎng ge xiǎoshí.", "Mỗi ngày tôi học hai tiếng."),
  w2("日", "rì", "ngày", "Thời gian", "十月一日", "shí yuè yī rì", "ngày 1 tháng 10"),
  w2("第一", "dì-yī", "thứ nhất, đầu tiên", "Thời gian", "这是我第一次来中国。", "Zhè shì wǒ dì-yī cì lái Zhōngguó.", "Đây là lần đầu tôi đến Trung Quốc."),
  w2("正在", "zhèngzài", "đang", "Thời gian", "我正在上课。", "Wǒ zhèngzài shàngkè.", "Tôi đang học trên lớp."),

  // Mô tả
  w2("高", "gāo", "cao", "Mô tả", "他很高。", "Tā hěn gāo.", "Anh ấy rất cao."),
  w2("新", "xīn", "mới", "Mô tả", "这是我的新手机。", "Zhè shì wǒ de xīn shǒujī.", "Đây là điện thoại mới của tôi."),
  w2("快", "kuài", "nhanh", "Mô tả", "他跑得很快。", "Tā pǎo de hěn kuài.", "Anh ấy chạy rất nhanh."),
  w2("慢", "màn", "chậm", "Mô tả", "请说慢一点儿。", "Qǐng shuō màn yìdiǎnr.", "Làm ơn nói chậm một chút."),
  w2("好吃", "hǎochī", "ngon", "Mô tả", "越南菜很好吃。", "Yuènán cài hěn hǎochī.", "Món Việt rất ngon."),
  w2("对", "duì", "đúng", "Mô tả", "你说得对。", "Nǐ shuō de duì.", "Bạn nói đúng."),
  w2("错", "cuò", "sai", "Mô tả", "对不起，我错了。", "Duìbuqǐ, wǒ cuò le.", "Xin lỗi, tôi sai rồi."),
  w2("真", "zhēn", "thật, thật là", "Mô tả", "你真好！", "Nǐ zhēn hǎo!", "Bạn tốt thật!"),

  // Màu sắc & thời tiết
  w2("颜色", "yánsè", "màu sắc", "Màu sắc & thời tiết", "这是什么颜色？", "Zhè shì shénme yánsè?", "Đây là màu gì?"),
  w2("白", "bái", "trắng", "Màu sắc & thời tiết", "我想买白色的衣服。", "Wǒ xiǎng mǎi báisè de yīfu.", "Tôi muốn mua áo màu trắng."),
  w2("黑", "hēi", "đen", "Màu sắc & thời tiết", "天黑了。", "Tiān hēi le.", "Trời tối rồi."),
  w2("红", "hóng", "đỏ", "Màu sắc & thời tiết", "红色是我最喜欢的颜色。", "Hóngsè shì wǒ zuì xǐhuan de yánsè.", "Màu đỏ là màu tôi thích nhất."),
  w2("晴", "qíng", "nắng, trời quang", "Màu sắc & thời tiết", "今天是晴天。", "Jīntiān shì qíngtiān.", "Hôm nay trời nắng."),
  w2("阴", "yīn", "âm u, nhiều mây", "Màu sắc & thời tiết", "今天阴天。", "Jīntiān yīntiān.", "Hôm nay trời âm u."),
  w2("雪", "xuě", "tuyết", "Màu sắc & thời tiết", "下雪了！", "Xià xuě le!", "Tuyết rơi rồi!"),

  // Sức khoẻ
  w2("身体", "shēntǐ", "cơ thể, sức khoẻ", "Sức khoẻ", "你身体好吗？", "Nǐ shēntǐ hǎo ma?", "Bạn có khoẻ không?"),
  w2("眼睛", "yǎnjing", "mắt", "Sức khoẻ", "她的眼睛很大。", "Tā de yǎnjing hěn dà.", "Mắt cô ấy rất to."),
  w2("生病", "shēngbìng", "bị ốm", "Sức khoẻ", "他生病了，没来上班。", "Tā shēngbìng le, méi lái shàngbān.", "Anh ấy bị ốm, không đi làm."),
  w2("药", "yào", "thuốc", "Sức khoẻ", "你吃药了吗？", "Nǐ chī yào le ma?", "Bạn uống thuốc chưa?"),

  // Đồ ăn
  w2("鱼", "yú", "cá", "Đồ ăn", "我喜欢吃鱼。", "Wǒ xǐhuan chī yú.", "Tôi thích ăn cá."),
  w2("羊肉", "yángròu", "thịt cừu", "Đồ ăn", "我不吃羊肉。", "Wǒ bù chī yángròu.", "Tôi không ăn thịt cừu."),
  w2("面条", "miàntiáo", "mì sợi", "Đồ ăn", "我要一碗面条。", "Wǒ yào yì wǎn miàntiáo.", "Cho tôi một bát mì."),

  // Nơi chốn & đồ vật
  w2("宾馆", "bīnguǎn", "khách sạn", "Nơi chốn & đồ vật", "宾馆在哪儿？", "Bīnguǎn zài nǎr?", "Khách sạn ở đâu?"),
  w2("路", "lù", "đường", "Nơi chốn & đồ vật", "我在路上，马上到。", "Wǒ zài lù shang, mǎshàng dào.", "Tôi đang trên đường, sắp tới rồi."),
  w2("门", "mén", "cửa", "Nơi chốn & đồ vật", "请开门。", "Qǐng kāi mén.", "Làm ơn mở cửa."),
  w2("旁边", "pángbiān", "bên cạnh", "Nơi chốn & đồ vật", "医院在学校旁边。", "Yīyuàn zài xuéxiào pángbiān.", "Bệnh viện ở cạnh trường học."),
  w2("左边", "zuǒbian", "bên trái", "Nơi chốn & đồ vật", "洗手间在左边。", "Xǐshǒujiān zài zuǒbian.", "Nhà vệ sinh ở bên trái."),
  w2("右边", "yòubian", "bên phải", "Nơi chốn & đồ vật", "我的房间在右边。", "Wǒ de fángjiān zài yòubian.", "Phòng của tôi ở bên phải."),
  w2("外", "wài", "ngoài", "Nơi chốn & đồ vật", "外面很冷。", "Wàimiàn hěn lěng.", "Bên ngoài rất lạnh."),
  w2("公共汽车", "gōnggòng qìchē", "xe buýt", "Nơi chốn & đồ vật", "我坐公共汽车上班。", "Wǒ zuò gōnggòng qìchē shàngbān.", "Tôi đi xe buýt đi làm."),
  w2("票", "piào", "vé", "Nơi chốn & đồ vật", "我买了两张票。", "Wǒ mǎile liǎng zhāng piào.", "Tôi đã mua hai vé."),
  w2("报纸", "bàozhǐ", "báo (giấy)", "Nơi chốn & đồ vật", "爸爸在看报纸。", "Bàba zài kàn bàozhǐ.", "Bố đang đọc báo."),
  w2("手表", "shǒubiǎo", "đồng hồ đeo tay", "Nơi chốn & đồ vật", "这块手表很贵。", "Zhè kuài shǒubiǎo hěn guì.", "Chiếc đồng hồ này rất đắt."),
  w2("铅笔", "qiānbǐ", "bút chì", "Nơi chốn & đồ vật", "我有两支铅笔。", "Wǒ yǒu liǎng zhī qiānbǐ.", "Tôi có hai cây bút chì."),
  w2("课", "kè", "bài học, tiết học", "Nơi chốn & đồ vật", "我们下午没有课。", "Wǒmen xiàwǔ méiyǒu kè.", "Chiều nay chúng tôi không có tiết."),
  w2("问题", "wèntí", "câu hỏi; vấn đề", "Nơi chốn & đồ vật", "没问题！", "Méi wèntí!", "Không vấn đề gì!"),
  w2("题", "tí", "câu hỏi (bài tập, bài thi)", "Nơi chốn & đồ vật", "这个题很难。", "Zhège tí hěn nán.", "Câu này rất khó."),
  w2("事情", "shìqing", "việc, chuyện", "Nơi chốn & đồ vật", "我有事情，先走了。", "Wǒ yǒu shìqing, xiān zǒu le.", "Tôi có việc, đi trước nhé."),
  w2("意思", "yìsi", "ý nghĩa, ý", "Nơi chốn & đồ vật", "这是什么意思？", "Zhè shì shénme yìsi?", "Cái này nghĩa là gì?"),

  // Số & lượng từ
  w2("两", "liǎng", "hai (khi đếm)", "Số & lượng từ", "两个人", "liǎng ge rén", "hai người"),
  w2("零", "líng", "số không", "Số & lượng từ", "二零二六年", "èr líng èr liù nián", "năm 2026"),
  w2("百", "bǎi", "trăm", "Số & lượng từ", "一百块", "yìbǎi kuài", "một trăm đồng"),
  w2("千", "qiān", "nghìn", "Số & lượng từ", "三千块", "sānqiān kuài", "ba nghìn đồng"),
  w2("公斤", "gōngjīn", "ki-lô-gam", "Số & lượng từ", "我五十公斤。", "Wǒ wǔshí gōngjīn.", "Tôi nặng năm mươi cân."),
  w2("件", "jiàn", "chiếc, việc (lượng từ áo, việc)", "Số & lượng từ", "一件衣服", "yí jiàn yīfu", "một chiếc áo"),
  w2("次", "cì", "lần", "Số & lượng từ", "我去过两次。", "Wǒ qùguo liǎng cì.", "Tôi đã đi hai lần."),
  w2("每", "měi", "mỗi", "Số & lượng từ", "我每天都学汉语。", "Wǒ měi tiān dōu xué Hànyǔ.", "Ngày nào tôi cũng học tiếng Trung."),

  // Từ nối & phó từ
  w2("虽然", "suīrán", "tuy, mặc dù", "Từ nối & phó từ", "虽然很累，但是很快乐。", "Suīrán hěn lèi, dànshì hěn kuàilè.", "Tuy mệt nhưng rất vui."),
  w2("还", "hái", "còn, vẫn", "Từ nối & phó từ", "你还要什么？", "Nǐ hái yào shénme?", "Bạn còn cần gì nữa không?"),
  w2("就", "jiù", "thì; ngay", "Từ nối & phó từ", "我家就在这儿。", "Wǒ jiā jiù zài zhèr.", "Nhà tôi ở ngay đây."),
  w2("再", "zài", "lại, nữa", "Từ nối & phó từ", "请再说一遍。", "Qǐng zài shuō yí biàn.", "Làm ơn nói lại lần nữa."),
  w2("也", "yě", "cũng", "Từ nối & phó từ", "我也是越南人。", "Wǒ yě shì Yuènán rén.", "Tôi cũng là người Việt Nam."),
  w2("别", "bié", "đừng", "Từ nối & phó từ", "别走！", "Bié zǒu!", "Đừng đi!"),
  w2("从", "cóng", "từ", "Từ nối & phó từ", "我从越南来。", "Wǒ cóng Yuènán lái.", "Tôi đến từ Việt Nam."),
  w2("离", "lí", "cách (khoảng cách)", "Từ nối & phó từ", "离这儿远吗？", "Lí zhèr yuǎn ma?", "Có xa đây không?"),
  w2("往", "wǎng", "về phía", "Từ nối & phó từ", "往前走。", "Wǎng qián zǒu.", "Đi thẳng về phía trước."),
  w2("比", "bǐ", "so với, hơn", "Từ nối & phó từ", "我比他大。", "Wǒ bǐ tā dà.", "Tôi lớn tuổi hơn anh ấy."),
  w2("为什么", "wèishénme", "tại sao", "Từ nối & phó từ", "你为什么不来？", "Nǐ wèishénme bù lái?", "Sao bạn không đến?"),
  w2("可以", "kěyǐ", "có thể, được phép", "Từ nối & phó từ", "这儿可以坐吗？", "Zhèr kěyǐ zuò ma?", "Ngồi ở đây được không?"),
  w2("可能", "kěnéng", "có lẽ, có thể", "Từ nối & phó từ", "明天可能下雪。", "Míngtiān kěnéng xià xuě.", "Ngày mai có thể có tuyết."),
  w2("吧", "ba", "nhé, chứ (gợi ý, đoán)", "Từ nối & phó từ", "你是老师吧？", "Nǐ shì lǎoshī ba?", "Bạn là giáo viên phải không?"),
  w2("着", "zhe", "đang (trạng thái kéo dài)", "Từ nối & phó từ", "门开着。", "Mén kāizhe.", "Cửa đang mở."),
  w2("过", "guo", "đã từng", "Từ nối & phó từ", "你去过上海吗？", "Nǐ qùguo Shànghǎi ma?", "Bạn đi Thượng Hải bao giờ chưa?"),
  w2("得", "de", "(trợ từ bổ ngữ: …một cách…)", "Từ nối & phó từ", "你说得很好。", "Nǐ shuō de hěn hǎo.", "Bạn nói rất giỏi."),
  w2("一下", "yíxià", "một chút, thử", "Từ nối & phó từ", "你看一下。", "Nǐ kàn yíxià.", "Bạn xem thử đi.")
);

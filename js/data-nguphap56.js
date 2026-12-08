// ============================================================
// NGỮ PHÁP HSK 5 và HSK 6 (chuẩn 3.0) — cấu trúc giống data-nguphap34.js
// ============================================================
window.HSK = window.HSK || {};

window.GRAMMAR56 = {
  "3.0-5": [
    {
      id: "h5-yidan", title: "Một khi… thì: 一旦…就…", pattern: "一旦 + điều kiện (chưa xảy ra)，就 + kết quả",
      explain: "一旦 = một khi. Dùng cho tình huống giả định, thường nói về kết quả quan trọng hoặc khó thay đổi. Khác 一…就… (hai việc nối tiếp, thường đã xảy ra).",
      examples: [
        { h: "一旦决定了，就不要轻易改变。", p: "Yídàn juédìng le, jiù búyào qīngyì gǎibiàn.", v: "Một khi đã quyết định thì đừng dễ dàng thay đổi." },
        { h: "一旦发现问题，请马上告诉我。", p: "Yídàn fāxiàn wèntí, qǐng mǎshàng gàosu wǒ.", v: "Một khi phát hiện vấn đề, hãy báo tôi ngay." },
        { h: "习惯一旦养成，就很难改掉。", p: "Xíguàn yídàn yǎngchéng, jiù hěn nán gǎidiào.", v: "Thói quen một khi đã hình thành thì rất khó bỏ." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Một khi mất cơ hội này thì sẽ không có lần sau”?", options: ["一旦失去这个机会，就不会再有了。", "一旦失去这个机会，才不会再有了。", "失去一旦这个机会，就不会再有了。"], answer: 0, py: "Yídàn shīqù zhège jīhuì, jiù bú huì zài yǒu le.", why: "一旦 đứng đầu vế điều kiện, vế sau dùng 就." },
        { type: "order", vi: "Một khi trời mưa, trận đấu sẽ bị huỷ.", words: ["一旦", "下雨", "比赛", "就", "会取消"], answer: "一旦下雨比赛就会取消", py: "Yídàn xià yǔ, bǐsài jiù huì qǔxiāo.", why: "一旦 + điều kiện, chủ ngữ + 就 + kết quả." }
      ]
    },
    {
      id: "h5-yuqi", title: "Thà… còn hơn: 与其…不如…", pattern: "与其 + A，不如 + B",
      explain: "So sánh hai lựa chọn và cho rằng B tốt hơn A: “thay vì A, chẳng bằng B”. Lựa chọn được khuyên luôn đứng sau 不如.",
      examples: [
        { h: "与其在家看电视，不如出去走走。", p: "Yǔqí zài jiā kàn diànshì, bùrú chūqu zǒuzou.", v: "Thay vì ở nhà xem tivi, chẳng bằng ra ngoài đi dạo." },
        { h: "与其坐车，不如走路去，更快。", p: "Yǔqí zuò chē, bùrú zǒulù qù, gèng kuài.", v: "Thay vì đi xe, đi bộ còn nhanh hơn." },
        { h: "与其抱怨，不如想办法解决。", p: "Yǔqí bàoyuàn, bùrú xiǎng bànfǎ jiějué.", v: "Thay vì phàn nàn, chẳng bằng nghĩ cách giải quyết." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Thay vì chờ đợi, chẳng bằng tự mình làm”?", options: ["与其等待，而且自己去做。", "与其等待，不如自己去做。", "不如等待，与其自己去做。"], answer: 1, py: "Yǔqí děngdài, bùrú zìjǐ qù zuò.", why: "与其 đi cặp với 不如; lựa chọn tốt hơn đứng sau 不如." },
        { type: "order", vi: "Thay vì mua cái mới, chẳng bằng sửa cái cũ.", words: ["与其", "买新的", "不如", "修旧的"], answer: "与其买新的不如修旧的", py: "Yǔqí mǎi xīn de, bùrú xiū jiù de.", why: "与其 + A + 不如 + B." }
      ]
    },
    {
      id: "h5-naipa", title: "Cho dù… cũng: 哪怕…也…", pattern: "哪怕 + giả thiết (thường rất cực đoan)，(chủ ngữ) 也/都 + kết quả",
      explain: "Giống 即使…也… nhưng mang tính khẩu ngữ, nhấn mạnh quyết tâm: “dù cho có… thì vẫn…”.",
      examples: [
        { h: "哪怕再累，我也要坚持下去。", p: "Nǎpà zài lèi, wǒ yě yào jiānchí xiàqu.", v: "Dù có mệt hơn nữa, tôi cũng phải kiên trì tiếp." },
        { h: "哪怕只有一点儿希望，我们也不放弃。", p: "Nǎpà zhǐ yǒu yìdiǎnr xīwàng, wǒmen yě bú fàngqì.", v: "Dù chỉ còn chút hi vọng, chúng tôi cũng không bỏ cuộc." },
        { h: "哪怕下大雪，他也每天跑步。", p: "Nǎpà xià dà xuě, tā yě měi tiān pǎobù.", v: "Dù tuyết rơi dày, ngày nào anh ấy cũng chạy bộ." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Dù chỉ một phút, tôi cũng muốn gặp bạn”?", options: ["哪怕只有一分钟，我就想见你。", "哪怕只有一分钟，我也想见你。", "只有哪怕一分钟，我也想见你。"], answer: 1, py: "Nǎpà zhǐ yǒu yì fēnzhōng, wǒ yě xiǎng jiàn nǐ.", why: "哪怕 đi cặp với 也." },
        { type: "order", vi: "Dù đắt hơn nữa, tôi cũng mua.", words: ["哪怕", "再贵", "我", "也", "买"], answer: "哪怕再贵我也买", py: "Nǎpà zài guì, wǒ yě mǎi.", why: "哪怕 + giả thiết, chủ ngữ + 也 + hành động." }
      ]
    },
    {
      id: "h5-chufei", title: "Trừ phi… nếu không: 除非…否则/不然…", pattern: "除非 + điều kiện duy nhất，否则/不然 + kết quả xấu",
      explain: "除非 nêu điều kiện bắt buộc duy nhất: “trừ phi A, nếu không thì B”. Cũng dùng 除非…才…: “chỉ khi… mới…”.",
      examples: [
        { h: "除非你亲自去，否则他不会同意。", p: "Chúfēi nǐ qīnzì qù, fǒuzé tā bú huì tóngyì.", v: "Trừ phi bạn đích thân đi, nếu không anh ấy sẽ không đồng ý." },
        { h: "除非下大雨，不然比赛照常进行。", p: "Chúfēi xià dà yǔ, bùrán bǐsài zhàocháng jìnxíng.", v: "Trừ phi mưa to, nếu không trận đấu vẫn diễn ra bình thường." },
        { h: "除非你努力，才能通过考试。", p: "Chúfēi nǐ nǔlì, cái néng tōngguò kǎoshì.", v: "Chỉ khi bạn cố gắng mới thi đỗ được." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Trừ phi có việc gấp, nếu không tôi nhất định đến”?", options: ["除非有急事，否则我一定来。", "除非有急事，所以我一定来。", "否则有急事，除非我一定来。"], answer: 0, py: "Chúfēi yǒu jíshì, fǒuzé wǒ yídìng lái.", why: "除非 đi cặp với 否则/不然." },
        { type: "order", vi: "Trừ phi bạn xin lỗi, nếu không cô ấy sẽ không tha thứ.", words: ["除非", "你道歉", "否则", "她不会原谅你"], answer: "除非你道歉否则她不会原谅你", py: "Chúfēi nǐ dàoqiàn, fǒuzé tā bú huì yuánliàng nǐ.", why: "除非 + điều kiện, 否则 + kết quả." }
      ]
    },
    {
      id: "h5-fanzheng", title: "Không những không… ngược lại: 不但不…反而…", pattern: "不但不/没 + A，反而 + B (trái với mong đợi)",
      explain: "Diễn tả kết quả trái với dự đoán: “chẳng những không A, mà ngược lại còn B”. 反而 = trái lại.",
      examples: [
        { h: "吃了药，病不但没好，反而更重了。", p: "Chīle yào, bìng búdàn méi hǎo, fǎn'ér gèng zhòng le.", v: "Uống thuốc rồi, bệnh chẳng những không khỏi mà còn nặng hơn." },
        { h: "我帮了他，他不但不感谢，反而生气了。", p: "Wǒ bāngle tā, tā búdàn bù gǎnxiè, fǎn'ér shēngqì le.", v: "Tôi giúp anh ấy, anh ấy chẳng những không cảm ơn mà còn giận." },
        { h: "雨不但没停，反而越下越大。", p: "Yǔ búdàn méi tíng, fǎn'ér yuè xià yuè dà.", v: "Mưa chẳng những không tạnh mà còn càng lúc càng to." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Anh ấy chẳng những không giận mà ngược lại còn cười”?", options: ["他不但不生气，而且笑了。", "他不但不生气，反而笑了。", "他反而不生气，不但笑了。"], answer: 1, py: "Tā búdàn bù shēngqì, fǎn'ér xiào le.", why: "Kết quả trái mong đợi dùng 反而; 而且 chỉ thêm ý cùng chiều." },
        { type: "order", vi: "Giá chẳng những không giảm mà còn tăng.", words: ["价格", "不但没降", "反而", "涨了"], answer: "价格不但没降反而涨了", py: "Jiàgé búdàn méi jiàng, fǎn'ér zhǎng le.", why: "不但没 + A + 反而 + B." }
      ]
    },
    {
      id: "h5-wanyi", title: "Lỡ như: 万一 · Đề phòng: 以免", pattern: "万一 + tình huống xấu，(就)… · …，以免 + điều không muốn",
      explain: "万一 = lỡ như (khả năng nhỏ nhưng nên tính đến). 以免 = để tránh, đặt ở đầu vế sau.",
      examples: [
        { h: "带上伞吧，万一下雨呢？", p: "Dàishang sǎn ba, wànyī xià yǔ ne?", v: "Mang ô theo đi, lỡ trời mưa thì sao?" },
        { h: "万一迷路了，就给我打电话。", p: "Wànyī mílù le, jiù gěi wǒ dǎ diànhuà.", v: "Lỡ bị lạc đường thì gọi cho tôi." },
        { h: "出门前检查一下，以免忘带东西。", p: "Chūmén qián jiǎnchá yíxià, yǐmiǎn wàng dài dōngxi.", v: "Trước khi ra ngoài kiểm tra một chút để khỏi quên đồ." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Đi sớm một chút để tránh bị muộn”?", options: ["早点儿出发，万一迟到。", "早点儿出发，以免迟到。", "以免早点儿出发，迟到。"], answer: 1, py: "Zǎo diǎnr chūfā, yǐmiǎn chídào.", why: "“Để tránh” dùng 以免, đặt đầu vế sau." },
        { type: "order", vi: "Lỡ anh ấy không đến thì làm sao?", words: ["万一", "他", "不来", "怎么办"], answer: "万一他不来怎么办", py: "Wànyī tā bù lái zěnme bàn?", why: "万一 + tình huống + 怎么办." }
      ]
    },
    {
      id: "h5-ji", title: "Đã… lại…: 既…又/也… · Vừa… vừa…", pattern: "既 + A + 又/也 + B (hai tính chất cùng lúc)",
      explain: "既…又… nối hai tính chất hoặc hành động cùng tồn tại, trang trọng hơn 又…又…. Hai vế thường cùng loại từ.",
      examples: [
        { h: "这本书既有趣又有用。", p: "Zhè běn shū jì yǒuqù yòu yǒuyòng.", v: "Cuốn sách này vừa thú vị vừa hữu ích." },
        { h: "他既是我的老师，也是我的朋友。", p: "Tā jì shì wǒ de lǎoshī, yě shì wǒ de péngyou.", v: "Ông ấy vừa là thầy vừa là bạn của tôi." },
        { h: "这样做既省钱又省时间。", p: "Zhèyàng zuò jì shěng qián yòu shěng shíjiān.", v: "Làm thế này vừa tiết kiệm tiền vừa tiết kiệm thời gian." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Cô ấy vừa xinh đẹp vừa giỏi giang”?", options: ["她既漂亮又能干。", "她既漂亮而能干。", "她又漂亮既能干。"], answer: 0, py: "Tā jì piàoliang yòu nénggàn.", why: "既 đứng trước vế đầu, 又 đứng trước vế sau." },
        { type: "order", vi: "Món này vừa rẻ vừa ngon.", words: ["这个菜", "既", "便宜", "又", "好吃"], answer: "这个菜既便宜又好吃", py: "Zhège cài jì piányi yòu hǎochī.", why: "Chủ ngữ + 既 + A + 又 + B." }
      ]
    },
    {
      id: "h5-quxiang", title: "Bổ ngữ xu hướng mở rộng: 起来 · 下去 · 出来", pattern: "V + 起来 (bắt đầu / nhận xét) · V + 下去 (tiếp tục) · V + 出来 (nhận ra, tạo ra)",
      explain: "起来: bắt đầu (笑起来) hoặc “khi… thì thấy” (看起来). 下去: tiếp tục làm (说下去). 出来: làm cho xuất hiện / nhận ra (听出来).",
      examples: [
        { h: "他看起来很累。", p: "Tā kàn qǐlai hěn lèi.", v: "Trông anh ấy rất mệt." },
        { h: "别停，你说下去。", p: "Bié tíng, nǐ shuō xiàqu.", v: "Đừng dừng lại, bạn nói tiếp đi." },
        { h: "我听出来了，这是小王的声音。", p: "Wǒ tīng chūlai le, zhè shì Xiǎo Wáng de shēngyīn.", v: "Tôi nghe ra rồi, đây là giọng Tiểu Vương." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Món này ăn thấy rất ngon”?", options: ["这个菜吃下去很好吃。", "这个菜吃起来很好吃。", "这个菜吃出来很好吃。"], answer: 1, py: "Zhège cài chī qǐlai hěn hǎochī.", why: "Đánh giá cảm nhận khi làm gì đó dùng V + 起来." },
        { type: "order", vi: "Dù khó, chúng ta cũng phải học tiếp.", words: ["虽然很难", "我们", "也要", "学下去"], answer: "虽然很难我们也要学下去", py: "Suīrán hěn nán, wǒmen yě yào xué xiàqu.", why: "V + 下去 = tiếp tục làm." }
      ]
    }
  ],
  "3.0-6": [
    {
      id: "h6-jinguan", title: "Mặc dù… nhưng vẫn: 尽管…还是/仍然…", pattern: "尽管 + sự thật，(chủ ngữ) 还是/仍然/却 + kết quả",
      explain: "尽管 = mặc dù (sự thật đã có), trang trọng hơn 虽然. Vế sau hay dùng 还是, 仍然, 却.",
      examples: [
        { h: "尽管工作很忙，他仍然坚持学习。", p: "Jǐnguǎn gōngzuò hěn máng, tā réngrán jiānchí xuéxí.", v: "Mặc dù công việc bận, anh ấy vẫn kiên trì học." },
        { h: "尽管下着雨，球迷们还是来了。", p: "Jǐnguǎn xiàzhe yǔ, qiúmímen háishi lái le.", v: "Mặc dù trời đang mưa, người hâm mộ vẫn đến." },
        { h: "尽管失败了很多次，她却从不放弃。", p: "Jǐnguǎn shībàile hěn duō cì, tā què cóng bù fàngqì.", v: "Mặc dù thất bại nhiều lần, cô ấy chưa bao giờ bỏ cuộc." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Mặc dù rất mệt, anh ấy vẫn làm xong”?", options: ["尽管很累，他所以做完了。", "尽管很累，他还是做完了。", "还是很累，尽管他做完了。"], answer: 1, py: "Jǐnguǎn hěn lèi, tā háishi zuòwán le.", why: "尽管 đi với 还是/仍然, không đi với 所以." },
        { type: "order", vi: "Mặc dù giá đắt, nhiều người vẫn mua.", words: ["尽管", "价格很贵", "很多人", "仍然", "买"], answer: "尽管价格很贵很多人仍然买", py: "Jǐnguǎn jiàgé hěn guì, hěn duō rén réngrán mǎi.", why: "尽管 + sự thật, chủ ngữ + 仍然 + hành động." }
      ]
    },
    {
      id: "h6-yiwei", title: "Một mặt… mặt khác: 一方面…另一方面…", pattern: "一方面 + A，另一方面 + B",
      explain: "Trình bày hai khía cạnh của một vấn đề, hay dùng khi viết bài nghị luận. Có thể thêm 也 ở vế sau.",
      examples: [
        { h: "一方面我想出国，另一方面又舍不得家人。", p: "Yì fāngmiàn wǒ xiǎng chūguó, lìng yì fāngmiàn yòu shěbude jiārén.", v: "Một mặt tôi muốn ra nước ngoài, mặt khác lại không nỡ xa gia đình." },
        { h: "网络一方面方便了生活，另一方面也带来了问题。", p: "Wǎngluò yì fāngmiàn fāngbiànle shēnghuó, lìng yì fāngmiàn yě dàiláile wèntí.", v: "Internet một mặt làm cuộc sống tiện lợi, mặt khác cũng mang lại vấn đề." },
        { h: "学外语一方面要多听，另一方面要多说。", p: "Xué wàiyǔ yì fāngmiàn yào duō tīng, lìng yì fāngmiàn yào duō shuō.", v: "Học ngoại ngữ một mặt phải nghe nhiều, mặt khác phải nói nhiều." }
      ],
      exercises: [
        { type: "choice", q: "Chọn câu đúng:", options: ["一方面工作，另一方面学习。", "一方面工作，一边方面学习。", "另一方面工作，一方面学习。"], answer: 0, py: "Yì fāngmiàn gōngzuò, lìng yì fāngmiàn xuéxí.", why: "Cặp cố định: 一方面 … 另一方面." },
        { type: "order", vi: "Một mặt tiết kiệm tiền, mặt khác bảo vệ môi trường.", words: ["一方面", "省钱", "另一方面", "保护环境"], answer: "一方面省钱另一方面保护环境", py: "Yì fāngmiàn shěng qián, lìng yì fāngmiàn bǎohù huánjìng.", why: "一方面 + A + 另一方面 + B." }
      ]
    },
    {
      id: "h6-shide", title: "Khiến cho: 使 · 令 · 让 (câu kiêm ngữ)", pattern: "Nguyên nhân + 使/令/让 + người + cảm xúc/kết quả",
      explain: "Ba từ đều là “khiến”. 让 dùng trong khẩu ngữ; 使 và 令 trang trọng, hay đi với từ chỉ cảm xúc: 令人感动, 使人满意.",
      examples: [
        { h: "这个消息令人非常兴奋。", p: "Zhège xiāoxi lìng rén fēicháng xīngfèn.", v: "Tin này khiến người ta vô cùng phấn khởi." },
        { h: "他的话使我很感动。", p: "Tā de huà shǐ wǒ hěn gǎndòng.", v: "Lời anh ấy khiến tôi rất cảm động." },
        { h: "这次旅行让我学到了很多。", p: "Zhè cì lǚxíng ràng wǒ xuédàole hěn duō.", v: "Chuyến đi này giúp tôi học được rất nhiều." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Kết quả này khiến mọi người rất hài lòng”?", options: ["这个结果使大家很满意。", "这个结果大家使很满意。", "使这个结果大家很满意。"], answer: 0, py: "Zhège jiéguǒ shǐ dàjiā hěn mǎnyì.", why: "Nguyên nhân + 使 + người + cảm xúc." },
        { type: "order", vi: "Bộ phim này khiến người ta khó quên.", words: ["这部电影", "令人", "难忘"], answer: "这部电影令人难忘", py: "Zhè bù diànyǐng lìng rén nánwàng.", why: "Chủ ngữ + 令人 + tính từ cảm xúc." }
      ]
    },
    {
      id: "h6-yiwei2", title: "Tưởng là / cho rằng: 以为 và 认为", pattern: "以为 + điều đã nghĩ (thường là sai) · 认为 + nhận định",
      explain: "以为 thường dùng khi suy nghĩ hoá ra sai: “cứ tưởng”. 认为 là “cho rằng”, đưa ra nhận định nghiêm túc.",
      examples: [
        { h: "我以为你回国了，原来你还在这儿。", p: "Wǒ yǐwéi nǐ huí guó le, yuánlái nǐ hái zài zhèr.", v: "Tôi cứ tưởng bạn về nước rồi, hoá ra vẫn ở đây." },
        { h: "我认为这个办法很好。", p: "Wǒ rènwéi zhège bànfǎ hěn hǎo.", v: "Tôi cho rằng cách này rất hay." },
        { h: "大家都以为他不会来。", p: "Dàjiā dōu yǐwéi tā bú huì lái.", v: "Mọi người đều tưởng anh ấy sẽ không đến." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào hợp lý: “Tôi cứ tưởng hôm nay thứ Bảy, hoá ra là thứ Sáu”?", options: ["我认为今天是星期六，原来是星期五。", "我以为今天是星期六，原来是星期五。", "我以为今天是星期六，所以是星期五。"], answer: 1, py: "Wǒ yǐwéi jīntiān shì xīngqīliù, yuánlái shì xīngqīwǔ.", why: "Suy nghĩ hoá ra sai dùng 以为, hay đi với 原来." },
        { type: "order", vi: "Tôi cho rằng học tiếng Trung rất có ích.", words: ["我", "认为", "学汉语", "很有用"], answer: "我认为学汉语很有用", py: "Wǒ rènwéi xué Hànyǔ hěn yǒuyòng.", why: "Chủ ngữ + 认为 + nhận định." }
      ]
    },
    {
      id: "h6-yu", title: "Giới từ văn viết: 于 · 以 · 为", pattern: "V/Adj + 于 + nơi/thời gian/đối tượng · 以 + phương thức · 为 + mục đích",
      explain: "Trong văn viết: 于 = ở/vào/hơn (位于, 成立于, 高于); 以 = bằng, lấy (以…为…); 为 = vì, cho (为人民服务).",
      examples: [
        { h: "这所大学成立于1898年。", p: "Zhè suǒ dàxué chénglì yú yī bā jiǔ bā nián.", v: "Trường đại học này thành lập năm 1898." },
        { h: "他以第一名的成绩毕业了。", p: "Tā yǐ dì-yī míng de chéngjì bìyè le.", v: "Anh ấy tốt nghiệp với thành tích đứng đầu." },
        { h: "这家公司以质量为第一。", p: "Zhè jiā gōngsī yǐ zhìliàng wéi dì-yī.", v: "Công ty này lấy chất lượng làm hàng đầu." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào đúng cho “Hà Nội nằm ở miền Bắc Việt Nam”?", options: ["河内位于越南北部。", "河内位以越南北部。", "河内于位越南北部。"], answer: 0, py: "Hénèi wèiyú Yuènán běibù.", why: "位于 = nằm ở; 于 đứng sau động từ." },
        { type: "order", vi: "Chúng tôi lấy học sinh làm trung tâm.", words: ["我们", "以", "学生", "为中心"], answer: "我们以学生为中心", py: "Wǒmen yǐ xuésheng wéi zhōngxīn.", why: "以 A 为 B = lấy A làm B." }
      ]
    },
    {
      id: "h6-ji-shi", title: "Nhấn mạnh hai lần phủ định: 不得不 · 非…不可 · 没有…不", pattern: "非 + V + 不可 · 没有 + N + 不 + V · 不是不…",
      explain: "Phủ định hai lần = khẳng định mạnh. 非…不可: nhất định phải. 没有人不…: ai cũng…. 不是不…: không phải là không… (nói giảm).",
      examples: [
        { h: "这件事非你去不可。", p: "Zhè jiàn shì fēi nǐ qù bùkě.", v: "Việc này nhất định phải là bạn đi." },
        { h: "没有人不喜欢他。", p: "Méiyǒu rén bù xǐhuan tā.", v: "Không ai là không thích anh ấy." },
        { h: "我不是不想去，是真的没时间。", p: "Wǒ bú shì bù xiǎng qù, shì zhēn de méi shíjiān.", v: "Không phải tôi không muốn đi, mà thật sự không có thời gian." }
      ],
      exercises: [
        { type: "choice", q: "Câu nào có nghĩa “Ai cũng biết chuyện này”?", options: ["没有人不知道这件事。", "没有人知道这件事。", "有人不知道这件事。"], answer: 0, py: "Méiyǒu rén bù zhīdào zhè jiàn shì.", why: "没有人 + 不 + V = ai cũng V (phủ định kép)." },
        { type: "order", vi: "Hôm nay tôi nhất định phải làm xong.", words: ["今天", "我", "非", "做完", "不可"], answer: "今天我非做完不可", py: "Jīntiān wǒ fēi zuòwán bùkě.", why: "非 + V + 不可." }
      ]
    },
    {
      id: "h6-yuqishuo", title: "Nói đúng hơn là: 与其说…不如说…", pattern: "与其说 + A，不如说 + B",
      explain: "Đánh giá lại một nhận định: “nói là A, chi bằng nói là B (thì đúng hơn)”. Dùng để chính xác hoá ý.",
      examples: [
        { h: "与其说他是老师，不如说他是朋友。", p: "Yǔqí shuō tā shì lǎoshī, bùrú shuō tā shì péngyou.", v: "Nói ông ấy là thầy, chi bằng nói là bạn thì đúng hơn." },
        { h: "与其说这是运气，不如说是努力的结果。", p: "Yǔqí shuō zhè shì yùnqi, bùrú shuō shì nǔlì de jiéguǒ.", v: "Nói đây là may mắn, đúng hơn là kết quả của nỗ lực." },
        { h: "与其说我喜欢城市，不如说我喜欢这里的人。", p: "Yǔqí shuō wǒ xǐhuan chéngshì, bùrú shuō wǒ xǐhuan zhèli de rén.", v: "Nói tôi thích thành phố, đúng hơn là tôi thích con người ở đây." }
      ],
      exercises: [
        { type: "choice", q: "Chọn câu đúng:", options: ["与其说他聪明，不如说他努力。", "与其说他聪明，而是说他努力。", "不如说他聪明，与其说他努力。"], answer: 0, py: "Yǔqí shuō tā cōngmíng, bùrú shuō tā nǔlì.", why: "Cặp cố định 与其说 … 不如说; ý đúng hơn đứng sau 不如说." },
        { type: "order", vi: "Nói là đi du lịch, đúng hơn là đi học tập.", words: ["与其说", "是旅游", "不如说", "是学习"], answer: "与其说是旅游不如说是学习", py: "Yǔqí shuō shì lǚyóu, bùrú shuō shì xuéxí.", why: "与其说 + A + 不如说 + B." }
      ]
    },
    {
      id: "h6-dengdeng", title: "Liệt kê và tổng kết: 以及 · 等等 · 总之 · 可见", pattern: "A、B 以及 C · A、B 等等 · 总之，… · 由此可见，…",
      explain: "以及 = cùng với (nối thành phần cuối khi liệt kê). 等等 = vân vân. 总之 = tóm lại. 由此可见 = từ đó có thể thấy — hay dùng để kết luận bài viết.",
      examples: [
        { h: "老师、学生以及家长都参加了活动。", p: "Lǎoshī, xuésheng yǐjí jiāzhǎng dōu cānjiāle huódòng.", v: "Thầy cô, học sinh cùng phụ huynh đều tham gia hoạt động." },
        { h: "我喜欢运动，比如跑步、游泳等等。", p: "Wǒ xǐhuan yùndòng, bǐrú pǎobù, yóuyǒng děngděng.", v: "Tôi thích thể thao, ví dụ chạy bộ, bơi lội, v.v." },
        { h: "他每天练习，由此可见他很努力。", p: "Tā měi tiān liànxí, yóucǐ kějiàn tā hěn nǔlì.", v: "Ngày nào anh ấy cũng luyện tập, từ đó có thể thấy anh ấy rất chăm chỉ." }
      ],
      exercises: [
        { type: "choice", q: "Từ nào điền đúng: “___，学习要有好方法。” (Tóm lại, học phải có phương pháp tốt)", options: ["以及", "总之", "等等"], answer: 1, py: "Zǒngzhī, xuéxí yào yǒu hǎo fāngfǎ.", why: "总之 = tóm lại, đứng đầu câu kết luận." },
        { type: "order", vi: "Siêu thị bán rau, hoa quả cùng đồ dùng hằng ngày.", words: ["超市", "卖蔬菜、水果", "以及", "日用品"], answer: "超市卖蔬菜、水果以及日用品", py: "Chāoshì mài shūcài, shuǐguǒ yǐjí rìyòngpǐn.", why: "以及 nối thành phần cuối trong phép liệt kê." }
      ]
    }
  ]
};
for (const k of ["3.0-5", "3.0-6"]) if (HSK[k]) HSK[k].grammar = window.GRAMMAR56[k];

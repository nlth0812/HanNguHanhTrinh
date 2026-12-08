// ============================================================
// NGỮ PHÁP HSK 3 và HSK 4 (chuẩn 3.0) — cấu trúc giống grammar trong data-hsk2.js
// id phải khác nhau giữa mọi cấp (tiến độ "đã hoàn thành" lưu theo id).
// ============================================================
window.HSK = window.HSK || {};

if (HSK["3.0-3"]) HSK["3.0-3"].grammar = [
  {
    id: "h3-ba", title: "Câu chữ 把", pattern: "Chủ ngữ + 把 + tân ngữ + động từ + thành phần khác",
    explain: "Dùng 把 khi muốn nói ai đó xử lý một vật cụ thể và vật đó thay đổi ra sao. Động từ sau 把 không đứng một mình mà phải có thêm kết quả, nơi chốn hoặc 了.",
    examples: [
      { h: "我把作业做完了。", p: "Wǒ bǎ zuòyè zuòwán le.", v: "Tôi làm xong bài tập rồi." },
      { h: "请把门关上。", p: "Qǐng bǎ mén guānshang.", v: "Làm ơn đóng cửa lại." },
      { h: "他把书放在桌子上了。", p: "Tā bǎ shū fàng zài zhuōzi shang le.", v: "Anh ấy đặt sách lên bàn rồi." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Tôi uống hết sữa rồi”?", options: ["我把牛奶喝。", "我把牛奶喝完了。", "我喝完把牛奶了。"], answer: 1, py: "Wǒ bǎ niúnǎi hēwán le.", why: "Sau 把 + tân ngữ, động từ phải có thêm kết quả (完) hoặc 了, không đứng một mình." },
      { type: "order", vi: "Tôi để quên chìa khoá ở nhà.", words: ["把", "我", "钥匙", "忘在家里了"], answer: "我把钥匙忘在家里了", py: "Wǒ bǎ yàoshi wàng zài jiā li le.", why: "Chủ ngữ + 把 + vật + động từ + nơi chốn." }
    ]
  },
  {
    id: "h3-bei", title: "Câu bị động với 被", pattern: "Vật/người bị tác động + 被 + (người gây ra) + động từ + thành phần khác",
    explain: "Dùng 被 khi muốn nhấn mạnh ai/cái gì bị tác động, thường là việc không mong muốn. Người gây ra có thể lược bỏ: 我的钱包被偷了.",
    examples: [
      { h: "我的自行车被人骑走了。", p: "Wǒ de zìxíngchē bèi rén qízǒu le.", v: "Xe đạp của tôi bị người ta đạp đi mất rồi." },
      { h: "蛋糕被弟弟吃完了。", p: "Dàngāo bèi dìdi chīwán le.", v: "Bánh kem bị em trai ăn hết rồi." },
      { h: "我的手机被妹妹拿走了。", p: "Wǒ de shǒujī bèi mèimei názǒu le.", v: "Điện thoại của tôi bị em gái cầm đi rồi." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Cái bánh bị em gái ăn mất rồi”?", options: ["蛋糕把妹妹吃了。", "妹妹被蛋糕吃了。", "蛋糕被妹妹吃了。"], answer: 2, py: "Dàngāo bèi mèimei chī le.", why: "Vật bị tác động (蛋糕) đứng đầu câu, sau đó 被 + người gây ra (妹妹) + động từ." },
      { type: "order", vi: "Sách của tôi bị bạn học mượn đi rồi.", words: ["被", "我的书", "同学", "借走了"], answer: "我的书被同学借走了", py: "Wǒ de shū bèi tóngxué jièzǒu le.", why: "Vật bị tác động + 被 + người + động từ + kết quả." }
    ]
  },
  {
    id: "h3-yue", title: "Ngày càng: 越来越 / 越…越…", pattern: "越来越 + tính từ · 越 + A + 越 + B",
    explain: "越来越 diễn tả mức độ tăng dần theo thời gian. 越 A 越 B nghĩa là “càng A càng B”. Không thêm 很 sau 越来越.",
    examples: [
      { h: "天气越来越冷了。", p: "Tiānqì yuè lái yuè lěng le.", v: "Thời tiết ngày càng lạnh." },
      { h: "他的汉语越来越好。", p: "Tā de Hànyǔ yuè lái yuè hǎo.", v: "Tiếng Trung của anh ấy ngày càng giỏi." },
      { h: "雨越下越大。", p: "Yǔ yuè xià yuè dà.", v: "Mưa càng lúc càng to." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Ngày càng nhiều người học tiếng Trung”?", options: ["学汉语的人越来越多了。", "学汉语的人越来越很多。", "越来越学汉语的人多。"], answer: 0, py: "Xué Hànyǔ de rén yuè lái yuè duō le.", why: "Sau 越来越 là tính từ, không thêm 很." },
      { type: "order", vi: "Anh ấy càng chạy càng nhanh.", words: ["越", "他", "跑", "越快"], answer: "他越跑越快", py: "Tā yuè pǎo yuè kuài.", why: "Chủ ngữ + 越 + động từ + 越 + tính từ." }
    ]
  },
  {
    id: "h3-yibian", title: "Vừa… vừa…: 一边…一边…", pattern: "Chủ ngữ + 一边 + động từ 1 + 一边 + động từ 2",
    explain: "Hai hành động diễn ra cùng lúc. Mỗi 一边 đứng trước một động từ. Hai tính chất cùng lúc thì dùng 又…又… (又便宜又好吃).",
    examples: [
      { h: "他一边吃饭一边看电视。", p: "Tā yìbiān chī fàn yìbiān kàn diànshì.", v: "Anh ấy vừa ăn cơm vừa xem tivi." },
      { h: "我们一边走一边聊天儿。", p: "Wǒmen yìbiān zǒu yìbiān liáotiānr.", v: "Chúng tôi vừa đi vừa trò chuyện." },
      { h: "妈妈一边做饭一边听音乐。", p: "Māma yìbiān zuò fàn yìbiān tīng yīnyuè.", v: "Mẹ vừa nấu cơm vừa nghe nhạc." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Cô ấy vừa hát vừa nhảy”?", options: ["她唱歌一边跳舞。", "她一边唱歌一边跳舞。", "她一边唱歌跳舞一边。"], answer: 1, py: "Tā yìbiān chàng gē yìbiān tiàowǔ.", why: "Mỗi 一边 đứng trước một động từ." },
      { type: "order", vi: "Anh ấy vừa uống cà phê vừa đọc sách.", words: ["一边", "他", "喝咖啡", "一边", "看书"], answer: "他一边喝咖啡一边看书", py: "Tā yìbiān hē kāfēi yìbiān kàn shū.", why: "Chủ ngữ + 一边 + V1 + 一边 + V2." }
    ]
  },
  {
    id: "h3-chule", title: "Ngoài… ra: 除了…以外", pattern: "除了 A (以外)，还… (bao gồm) · 除了 A (以外)，都… (loại trừ)",
    explain: "Đi với 还/也: “ngoài A ra còn…” (tính cả A). Đi với 都: “trừ A ra thì đều…” (không tính A). 以外 có thể lược bỏ.",
    examples: [
      { h: "除了汉语以外，我还学英语。", p: "Chúle Hànyǔ yǐwài, wǒ hái xué Yīngyǔ.", v: "Ngoài tiếng Trung, tôi còn học tiếng Anh." },
      { h: "除了小王，大家都来了。", p: "Chúle Xiǎo Wáng, dàjiā dōu lái le.", v: "Trừ Tiểu Vương ra, mọi người đều đến rồi." },
      { h: "除了周末，他每天都上班。", p: "Chúle zhōumò, tā měi tiān dōu shàngbān.", v: "Trừ cuối tuần, ngày nào anh ấy cũng đi làm." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Ngoài trà ra, tôi còn thích uống cà phê”?", options: ["除了茶以外，我都喜欢喝咖啡。", "除了茶，我不喜欢喝咖啡。", "除了茶以外，我还喜欢喝咖啡。"], answer: 2, py: "Chúle chá yǐwài, wǒ hái xǐhuan hē kāfēi.", why: "Ý “còn thêm” dùng 还; 都 mang nghĩa loại trừ." },
      { type: "order", vi: "Trừ anh ấy ra, mọi người đều đến rồi.", words: ["除了", "他", "大家", "都", "来了"], answer: "除了他大家都来了", py: "Chúle tā, dàjiā dōu lái le.", why: "除了 + người bị loại trừ, vế sau dùng 都." }
    ]
  },
  {
    id: "h3-ruguo", title: "Điều kiện: 如果…就… / 只要…就…", pattern: "如果 + giả thiết，(chủ ngữ) 就 + kết quả · 只要 + điều kiện，就 + kết quả",
    explain: "如果 = nếu. 只要 = chỉ cần (điều kiện đủ). Cả hai thường đi với 就 ở vế sau, 就 đứng sau chủ ngữ của vế sau.",
    examples: [
      { h: "如果明天下雨，我们就不去了。", p: "Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le.", v: "Nếu mai mưa thì chúng ta không đi nữa." },
      { h: "只要你努力，就一定能学好。", p: "Zhǐyào nǐ nǔlì, jiù yídìng néng xué hǎo.", v: "Chỉ cần bạn cố gắng thì nhất định sẽ học tốt." },
      { h: "如果你有时间，就来我家玩儿吧。", p: "Rúguǒ nǐ yǒu shíjiān, jiù lái wǒ jiā wánr ba.", v: "Nếu bạn rảnh thì đến nhà tôi chơi nhé." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Chỉ cần có thời gian là tôi đi du lịch”?", options: ["只要有时间，我就去旅游。", "只要有时间，我才去旅游。", "只有有时间，我就去旅游。"], answer: 0, py: "Zhǐyào yǒu shíjiān, wǒ jiù qù lǚyóu.", why: "只要 đi cặp với 就." },
      { type: "order", vi: "Nếu bạn không khoẻ thì nghỉ đi.", words: ["如果", "你", "不舒服", "就", "休息吧"], answer: "如果你不舒服就休息吧", py: "Rúguǒ nǐ bù shūfu, jiù xiūxi ba.", why: "如果 + giả thiết, 就 + kết quả." }
    ]
  },
  {
    id: "h3-shiliang", title: "Bổ ngữ thời lượng", pattern: "Động từ + 了 + khoảng thời gian (+ tân ngữ) (+ 了)",
    explain: "Khoảng thời gian (bao lâu) đứng SAU động từ, khác tiếng Việt. Thêm 了 ở cuối câu nghĩa là việc vẫn đang tiếp diễn: 我学了两年了 = đã học được hai năm (và vẫn đang học).",
    examples: [
      { h: "我学了两年汉语。", p: "Wǒ xuéle liǎng nián Hànyǔ.", v: "Tôi đã học tiếng Trung hai năm." },
      { h: "他等了你半个小时。", p: "Tā děngle nǐ bàn ge xiǎoshí.", v: "Anh ấy đã đợi bạn nửa tiếng." },
      { h: "我在北京住了三年了。", p: "Wǒ zài Běijīng zhùle sān nián le.", v: "Tôi sống ở Bắc Kinh được ba năm rồi." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Tôi đã đợi một tiếng”?", options: ["我一个小时等了。", "我等了一个小时。", "我等一个小时了了。"], answer: 1, py: "Wǒ děngle yí ge xiǎoshí.", why: "Khoảng thời gian đứng SAU động từ: 等了一个小时." },
      { type: "order", vi: "Tôi đã học tiếng Trung ba năm.", words: ["我", "学了", "三年", "汉语"], answer: "我学了三年汉语", py: "Wǒ xuéle sān nián Hànyǔ.", why: "Động từ + 了 + thời lượng + tân ngữ." }
    ]
  },
  {
    id: "h3-caijiu", title: "Sớm hay muộn: 就 và 才", pattern: "Thời gian + 就 + động từ + 了 (sớm) · Thời gian + 才 + động từ (muộn) · 一…就… (vừa… là…)",
    explain: "就 cho thấy việc xảy ra sớm, nhanh; 才 cho thấy việc xảy ra muộn, chậm. Câu có 才 không dùng 了 ở cuối.",
    examples: [
      { h: "他八点就来了。", p: "Tā bā diǎn jiù lái le.", v: "Mới tám giờ anh ấy đã đến." },
      { h: "他十点才来。", p: "Tā shí diǎn cái lái.", v: "Mười giờ anh ấy mới đến." },
      { h: "我一下课就回家了。", p: "Wǒ yí xiàkè jiù huí jiā le.", v: "Vừa tan học là tôi về nhà ngay." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Mãi 11 giờ đêm anh ấy mới về nhà”?", options: ["他晚上十一点就回家了。", "他晚上十一点才回家了。", "他晚上十一点才回家。"], answer: 2, py: "Tā wǎnshang shíyī diǎn cái huí jiā.", why: "Ý “muộn” dùng 才, và không có 了 ở cuối." },
      { type: "order", vi: "Tôi vừa về đến nhà là gọi cho bạn ngay.", words: ["一", "我", "到家", "就", "给你打电话"], answer: "我一到家就给你打电话", py: "Wǒ yí dào jiā jiù gěi nǐ dǎ diànhuà.", why: "Chủ ngữ + 一 + V1 + 就 + V2." }
    ]
  }
];

if (HSK["3.0-4"]) HSK["3.0-4"].grammar = [
  {
    id: "h4-budan", title: "Không những… mà còn: 不但…而且…", pattern: "(Chủ ngữ) 不但 + A，而且 + B",
    explain: "Ý tăng tiến. Hai vế cùng chủ ngữ thì chủ ngữ đứng TRƯỚC 不但; hai vế khác chủ ngữ thì chủ ngữ đứng SAU 不但. Có thể thay 不但 bằng 不仅.",
    examples: [
      { h: "他不但会说汉语，而且说得很流利。", p: "Tā búdàn huì shuō Hànyǔ, érqiě shuō de hěn liúlì.", v: "Anh ấy không những biết nói tiếng Trung mà còn nói rất lưu loát." },
      { h: "这家饭馆不但便宜，而且好吃。", p: "Zhè jiā fànguǎn búdàn piányi, érqiě hǎochī.", v: "Quán này không những rẻ mà còn ngon." },
      { h: "不但我喜欢，而且我的朋友也喜欢。", p: "Búdàn wǒ xǐhuan, érqiě wǒ de péngyou yě xǐhuan.", v: "Không chỉ tôi thích mà bạn tôi cũng thích." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Cô ấy không những xinh đẹp mà còn thông minh”?", options: ["她不但漂亮，所以很聪明。", "她不但漂亮，而且很聪明。", "不但她漂亮，但是很聪明。"], answer: 1, py: "Tā búdàn piàoliang, érqiě hěn cōngmíng.", why: "不但 đi cặp với 而且; cùng chủ ngữ nên 她 đứng trước 不但." },
      { type: "order", vi: "Quyển sách này không những thú vị mà còn rẻ.", words: ["不但", "这本书", "有意思", "而且", "很便宜"], answer: "这本书不但有意思而且很便宜", py: "Zhè běn shū búdàn yǒu yìsi, érqiě hěn piányi.", why: "Chủ ngữ + 不但 + A + 而且 + B." }
    ]
  },
  {
    id: "h4-jishi", title: "Cho dù… cũng…: 即使…也…", pattern: "即使 + giả thiết，(chủ ngữ) 也 + kết quả",
    explain: "Đưa ra một giả thiết (có thể chưa xảy ra) và kết quả không thay đổi. Khác 虽然: 虽然 nói sự thật đã có.",
    examples: [
      { h: "即使下雨，我们也会去。", p: "Jíshǐ xià yǔ, wǒmen yě huì qù.", v: "Cho dù trời mưa, chúng tôi cũng sẽ đi." },
      { h: "即使很累，他也每天锻炼。", p: "Jíshǐ hěn lèi, tā yě měi tiān duànliàn.", v: "Dù mệt, ngày nào anh ấy cũng tập luyện." },
      { h: "即使你不说，我也知道。", p: "Jíshǐ nǐ bù shuō, wǒ yě zhīdào.", v: "Cho dù bạn không nói, tôi cũng biết." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Cho dù đắt, tôi cũng muốn mua”?", options: ["即使很贵，我就想买。", "即使很贵，但是我想买。", "即使很贵，我也想买。"], answer: 2, py: "Jíshǐ hěn guì, wǒ yě xiǎng mǎi.", why: "即使 đi cặp với 也." },
      { type: "order", vi: "Cho dù mai có tuyết, tôi cũng đi làm.", words: ["即使", "明天", "下雪", "我", "也", "去上班"], answer: "即使明天下雪我也去上班", py: "Jíshǐ míngtiān xià xuě, wǒ yě qù shàngbān.", why: "即使 + giả thiết, chủ ngữ + 也 + kết quả." }
    ]
  },
  {
    id: "h4-wulun", title: "Bất kể… đều: 无论 / 不管…都…", pattern: "无论/不管 + từ để hỏi (什么, 谁, 哪儿, 多…) ，(chủ ngữ) 都 + kết quả",
    explain: "Trong mọi trường hợp kết quả không đổi. Sau 无论/不管 phải có từ để hỏi hoặc 是…还是…; vế sau dùng 都 (hoặc 也).",
    examples: [
      { h: "无论遇到什么困难，我们都要坚持。", p: "Wúlùn yùdào shénme kùnnan, wǒmen dōu yào jiānchí.", v: "Bất kể gặp khó khăn gì, chúng ta đều phải kiên trì." },
      { h: "不管天气怎么样，他都去跑步。", p: "Bùguǎn tiānqì zěnmeyàng, tā dōu qù pǎobù.", v: "Dù thời tiết thế nào, anh ấy cũng đi chạy bộ." },
      { h: "无论谁来，我都欢迎。", p: "Wúlùn shéi lái, wǒ dōu huānyíng.", v: "Bất kể ai đến, tôi đều hoan nghênh." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Bất kể bạn đi đâu, tôi cũng đi cùng bạn”?", options: ["无论你去哪儿，我都跟你一起去。", "无论你去北京，我都跟你一起去。", "无论你去哪儿，我就跟你一起去。"], answer: 0, py: "Wúlùn nǐ qù nǎr, wǒ dōu gēn nǐ yìqǐ qù.", why: "Sau 无论 phải có từ để hỏi (哪儿), vế sau dùng 都." },
      { type: "order", vi: "Dù bận đến đâu, anh ấy cũng gọi điện cho mẹ.", words: ["不管", "多忙", "他", "都", "给妈妈打电话"], answer: "不管多忙他都给妈妈打电话", py: "Bùguǎn duō máng, tā dōu gěi māma dǎ diànhuà.", why: "不管 + 多 + tính từ, chủ ngữ + 都 + hành động." }
    ]
  },
  {
    id: "h4-jiran", title: "Đã… thì…: 既然…就…", pattern: "既然 + sự thật đã biết，(chủ ngữ) 就 + kết luận / lời khuyên",
    explain: "Dựa vào một sự thật cả hai bên đều biết để đưa ra kết luận hoặc lời khuyên. Vế sau thường có 就, hay đi với 吧.",
    examples: [
      { h: "既然你已经决定了，我就支持你。", p: "Jìrán nǐ yǐjīng juédìng le, wǒ jiù zhīchí nǐ.", v: "Bạn đã quyết định rồi thì tôi ủng hộ bạn." },
      { h: "既然累了，就休息一下吧。", p: "Jìrán lèi le, jiù xiūxi yíxià ba.", v: "Đã mệt rồi thì nghỉ một chút đi." },
      { h: "既然来了，就多住几天吧。", p: "Jìrán lái le, jiù duō zhù jǐ tiān ba.", v: "Đã đến rồi thì ở thêm vài ngày nhé." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Đã không thích thì đừng mua”?", options: ["既然不喜欢，也别买了。", "既然不喜欢，就别买了。", "既然不喜欢，所以别买了。"], answer: 1, py: "Jìrán bù xǐhuan, jiù bié mǎi le.", why: "既然 đi cặp với 就." },
      { type: "order", vi: "Bạn đã ốm thì ở nhà nghỉ đi.", words: ["既然", "你", "生病了", "就", "在家休息吧"], answer: "既然你生病了就在家休息吧", py: "Jìrán nǐ shēngbìng le, jiù zài jiā xiūxi ba.", why: "既然 + sự thật, 就 + lời khuyên." }
    ]
  },
  {
    id: "h4-lian", title: "Ngay cả… cũng: 连…都/也…", pattern: "连 + phần nhấn mạnh + 都/也 + động từ",
    explain: "Nhấn mạnh một trường hợp cực đoan để làm nổi bật ý: “ngay cả cái đó cũng…” thì những cái khác càng không cần nói.",
    examples: [
      { h: "这件事连孩子都知道。", p: "Zhè jiàn shì lián háizi dōu zhīdào.", v: "Chuyện này ngay cả trẻ con cũng biết." },
      { h: "他忙得连饭都没时间吃。", p: "Tā máng de lián fàn dōu méi shíjiān chī.", v: "Anh ấy bận đến mức không có cả thời gian ăn cơm." },
      { h: "我连一个字也没看懂。", p: "Wǒ lián yí ge zì yě méi kàndǒng.", v: "Tôi không đọc hiểu nổi một chữ nào." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Câu hỏi này ngay cả thầy giáo cũng không biết”?", options: ["这个问题连老师都不知道。", "这个问题连老师不知道。", "连这个问题老师都不知道都。"], answer: 0, py: "Zhège wèntí lián lǎoshī dōu bù zhīdào.", why: "连 + phần nhấn mạnh + 都 + động từ; không bỏ 都/也." },
      { type: "order", vi: "Anh ấy ngay cả bữa sáng cũng chưa ăn.", words: ["他", "连", "早饭", "都", "没吃"], answer: "他连早饭都没吃", py: "Tā lián zǎofàn dōu méi chī.", why: "Chủ ngữ + 连 + tân ngữ + 都 + phủ định + động từ." }
    ]
  },
  {
    id: "h4-chadian", title: "Suýt / đành phải: 差点儿 · 只好 · 不得不", pattern: "差点儿 + động từ (suýt) · 只好 / 不得不 + động từ (đành phải, buộc phải)",
    explain: "差点儿 = suýt nữa (việc gần xảy ra nhưng không xảy ra). 只好 = đành phải (không còn cách khác). 不得不 = buộc phải (mạnh hơn).",
    examples: [
      { h: "我差点儿迟到了。", p: "Wǒ chàdiǎnr chídào le.", v: "Tôi suýt nữa thì đến muộn." },
      { h: "没有车了，我只好走回家。", p: "Méiyǒu chē le, wǒ zhǐhǎo zǒu huí jiā.", v: "Hết xe rồi, tôi đành đi bộ về nhà." },
      { h: "下大雨了，比赛不得不取消。", p: "Xià dà yǔ le, bǐsài bùdébù qǔxiāo.", v: "Mưa to, trận đấu buộc phải huỷ." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Tôi suýt nữa quên mang hộ chiếu”?", options: ["我只好忘了带护照。", "我不得不忘了带护照。", "我差点儿忘了带护照。"], answer: 2, py: "Wǒ chàdiǎnr wàngle dài hùzhào.", why: "“Suýt nữa” là 差点儿; 只好/不得不 là “đành phải”." },
      { type: "order", vi: "Cửa hàng đóng cửa rồi, chúng tôi đành mai quay lại.", words: ["商店", "关门了", "我们", "只好", "明天再来"], answer: "商店关门了我们只好明天再来", py: "Shāngdiàn guān mén le, wǒmen zhǐhǎo míngtiān zài lái.", why: "Lý do + chủ ngữ + 只好 + hành động." }
    ]
  },
  {
    id: "h4-youyu", title: "Do… nên: 由于…因此…", pattern: "由于 + nguyên nhân，(因此) + kết quả",
    explain: "Giống 因为…所以… nhưng trang trọng hơn, hay dùng trong văn viết và tin tức. 因此 = vì vậy.",
    examples: [
      { h: "由于天气不好，航班推迟了。", p: "Yóuyú tiānqì bù hǎo, hángbān tuīchí le.", v: "Do thời tiết xấu, chuyến bay bị hoãn." },
      { h: "由于他工作很努力，因此得到了经理的表扬。", p: "Yóuyú tā gōngzuò hěn nǔlì, yīncǐ dédàole jīnglǐ de biǎoyáng.", v: "Do làm việc rất chăm chỉ nên anh ấy được giám đốc khen." },
      { h: "他每天练习口语，因此说得很流利。", p: "Tā měi tiān liànxí kǒuyǔ, yīncǐ shuō de hěn liúlì.", v: "Ngày nào anh ấy cũng luyện nói, vì vậy nói rất lưu loát." }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Do trời mưa to, trận đấu bị hoãn”?", options: ["由于下大雨，比赛推迟了。", "由于下大雨，但是比赛推迟了。", "因此下大雨，由于比赛推迟了。"], answer: 0, py: "Yóuyú xià dà yǔ, bǐsài tuīchí le.", why: "由于 nêu nguyên nhân, vế sau là kết quả; không dùng 但是." },
      { type: "order", vi: "Do tắc đường nên anh ấy đến muộn.", words: ["由于", "堵车", "他", "迟到了"], answer: "由于堵车他迟到了", py: "Yóuyú dǔchē, tā chídào le.", why: "由于 + nguyên nhân + kết quả." }
    ]
  },
  {
    id: "h4-nandao", title: "Câu hỏi tu từ: 难道…吗？", pattern: "难道 + (phủ định) + động từ … + 吗？",
    explain: "Hỏi để khẳng định điều ngược lại, kèm thái độ ngạc nhiên hoặc trách: 难道你不知道吗？ = Lẽ nào bạn không biết? (ý: bạn phải biết chứ).",
    examples: [
      { h: "难道你不知道这件事吗？", p: "Nándào nǐ bù zhīdào zhè jiàn shì ma?", v: "Lẽ nào bạn không biết chuyện này?" },
      { h: "这么简单的问题，难道你不会吗？", p: "Zhème jiǎndān de wèntí, nándào nǐ bú huì ma?", v: "Câu hỏi đơn giản thế này, lẽ nào bạn không biết làm?" },
      { h: "难道他没告诉你吗？", p: "Nándào tā méi gàosu nǐ ma?", v: "Lẽ nào anh ấy chưa nói với bạn?" }
    ],
    exercises: [
      { type: "choice", q: "Câu nào đúng cho “Lẽ nào bạn quên rồi sao?”", options: ["难道你忘了呢？", "难道你忘了吗？", "你难道忘了不吗？"], answer: 1, py: "Nándào nǐ wàng le ma?", why: "难道 thường kết thúc bằng 吗." },
      { type: "order", vi: "Lẽ nào bạn không muốn về nhà?", words: ["难道", "你", "不想", "回家", "吗"], answer: "难道你不想回家吗", py: "Nándào nǐ bù xiǎng huí jiā ma?", why: "难道 + chủ ngữ + phủ định + động từ + 吗." }
    ]
  }
];

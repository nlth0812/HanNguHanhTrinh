// ===== Bài luyện SHADOWING (nghe – nhại theo) theo cấp HSK 1–6 =====
// Mỗi bài: id, level (1–6), title (chữ Hán), vi (tên tiếng Việt), lines: [chữ Hán, pinyin, nghĩa].
// Muốn thêm bài: chép một khối { ... } rồi sửa nội dung, giữ id không trùng.
window.SHADOWING = [
  { id: "sh1-intro", level: 1, title: "自我介绍", vi: "Tự giới thiệu", lines: [
    ["你好，我叫王明。", "Nǐ hǎo, wǒ jiào Wáng Míng.", "Xin chào, tôi tên là Vương Minh."],
    ["我是中国人，今年二十岁。", "Wǒ shì Zhōngguó rén, jīnnián èrshí suì.", "Tôi là người Trung Quốc, năm nay 20 tuổi."],
    ["我是学生，在北京学习。", "Wǒ shì xuésheng, zài Běijīng xuéxí.", "Tôi là sinh viên, học ở Bắc Kinh."],
    ["我家有四口人。", "Wǒ jiā yǒu sì kǒu rén.", "Nhà tôi có bốn người."],
    ["爸爸是医生，妈妈是老师。", "Bàba shì yīshēng, māma shì lǎoshī.", "Bố là bác sĩ, mẹ là giáo viên."],
    ["我喜欢喝茶，也喜欢看书。", "Wǒ xǐhuan hē chá, yě xǐhuan kàn shū.", "Tôi thích uống trà, cũng thích đọc sách."],
    ["认识你很高兴！", "Rènshi nǐ hěn gāoxìng!", "Rất vui được quen bạn!"]] },
  { id: "sh1-today", level: 1, title: "今天", vi: "Hôm nay", lines: [
    ["今天是星期六。", "Jīntiān shì xīngqīliù.", "Hôm nay là thứ Bảy."],
    ["天气很好，不冷也不热。", "Tiānqì hěn hǎo, bù lěng yě bú rè.", "Thời tiết rất đẹp, không lạnh cũng không nóng."],
    ["我和朋友去商店买东西。", "Wǒ hé péngyou qù shāngdiàn mǎi dōngxi.", "Tôi và bạn đi cửa hàng mua đồ."],
    ["我买了一些水果。", "Wǒ mǎi le yìxiē shuǐguǒ.", "Tôi đã mua một ít hoa quả."],
    ["中午我们在饭店吃饭。", "Zhōngwǔ wǒmen zài fàndiàn chī fàn.", "Buổi trưa chúng tôi ăn cơm ở nhà hàng."],
    ["下午我回家睡觉。", "Xiàwǔ wǒ huí jiā shuìjiào.", "Buổi chiều tôi về nhà ngủ."],
    ["今天我很高兴。", "Jīntiān wǒ hěn gāoxìng.", "Hôm nay tôi rất vui."]] },

  { id: "sh2-morning", level: 2, title: "我的早上", vi: "Buổi sáng của tôi", lines: [
    ["我每天早上六点起床。", "Wǒ měitiān zǎoshang liù diǎn qǐchuáng.", "Mỗi sáng tôi dậy lúc sáu giờ."],
    ["起床以后，我先去跑步。", "Qǐchuáng yǐhòu, wǒ xiān qù pǎobù.", "Dậy xong, tôi đi chạy bộ trước."],
    ["跑步半个小时，身体很好。", "Pǎobù bàn ge xiǎoshí, shēntǐ hěn hǎo.", "Chạy bộ nửa tiếng, cơ thể rất khoẻ."],
    ["然后我吃早饭，喝一杯牛奶。", "Ránhòu wǒ chī zǎofàn, hē yì bēi niúnǎi.", "Sau đó tôi ăn sáng, uống một cốc sữa."],
    ["七点半我坐公共汽车去公司。", "Qī diǎn bàn wǒ zuò gōnggòng qìchē qù gōngsī.", "Bảy rưỡi tôi đi xe buýt đến công ty."],
    ["路上要四十分钟。", "Lùshang yào sìshí fēnzhōng.", "Đi đường mất bốn mươi phút."],
    ["我觉得早上的时间最重要。", "Wǒ juéde zǎoshang de shíjiān zuì zhòngyào.", "Tôi thấy thời gian buổi sáng là quan trọng nhất."]] },
  { id: "sh2-shopping", level: 2, title: "去买衣服", vi: "Đi mua quần áo", lines: [
    ["昨天我和姐姐去买衣服了。", "Zuótiān wǒ hé jiějie qù mǎi yīfu le.", "Hôm qua tôi và chị gái đi mua quần áo."],
    ["那家商店的衣服又好看又便宜。", "Nà jiā shāngdiàn de yīfu yòu hǎokàn yòu piányi.", "Quần áo ở cửa hàng đó vừa đẹp vừa rẻ."],
    ["姐姐找了一件红色的。", "Jiějie zhǎo le yí jiàn hóngsè de.", "Chị tôi tìm được một chiếc màu đỏ."],
    ["她问服务员：“这件多少钱？”", "Tā wèn fúwùyuán: “Zhè jiàn duōshao qián?”", "Chị hỏi nhân viên: “Chiếc này bao nhiêu tiền?”"],
    ["服务员说：“两百块，可以便宜一点儿。”", "Fúwùyuán shuō: “Liǎng bǎi kuài, kěyǐ piányi yìdiǎnr.”", "Nhân viên nói: “Hai trăm tệ, có thể bớt một chút.”"],
    ["最后姐姐买了两件。", "Zuìhòu jiějie mǎi le liǎng jiàn.", "Cuối cùng chị tôi mua hai chiếc."],
    ["我们都非常开心。", "Wǒmen dōu fēicháng kāixīn.", "Chúng tôi đều rất vui."]] },

  { id: "sh3-chinese", level: 3, title: "学汉语", vi: "Học tiếng Trung", lines: [
    ["我学汉语已经一年多了。", "Wǒ xué Hànyǔ yǐjīng yì nián duō le.", "Tôi học tiếng Trung đã hơn một năm rồi."],
    ["刚开始的时候，我觉得声调特别难。", "Gāng kāishǐ de shíhou, wǒ juéde shēngdiào tèbié nán.", "Lúc mới bắt đầu, tôi thấy thanh điệu đặc biệt khó."],
    ["后来老师让我每天跟着录音读课文。", "Hòulái lǎoshī ràng wǒ měitiān gēnzhe lùyīn dú kèwén.", "Sau đó cô giáo bảo tôi mỗi ngày đọc bài khoá theo băng ghi âm."],
    ["我一边听，一边模仿，慢慢地就习惯了。", "Wǒ yìbiān tīng, yìbiān mófǎng, mànmàn de jiù xíguàn le.", "Tôi vừa nghe vừa bắt chước, dần dần cũng quen."],
    ["现在我可以用汉语跟朋友聊天。", "Xiànzài wǒ kěyǐ yòng Hànyǔ gēn péngyou liáotiān.", "Bây giờ tôi có thể nói chuyện với bạn bè bằng tiếng Trung."],
    ["虽然还有很多问题，但是我越来越有信心了。", "Suīrán hái yǒu hěn duō wèntí, dànshì wǒ yuè lái yuè yǒu xìnxīn le.", "Tuy vẫn còn nhiều vấn đề, nhưng tôi ngày càng tự tin hơn."],
    ["我相信只要坚持，就一定能学好。", "Wǒ xiāngxìn zhǐyào jiānchí, jiù yídìng néng xué hǎo.", "Tôi tin chỉ cần kiên trì thì nhất định sẽ học tốt."]] },
  { id: "sh3-weekend", level: 3, title: "周末的天气", vi: "Thời tiết cuối tuần", lines: [
    ["这个周末我本来打算去爬山。", "Zhège zhōumò wǒ běnlái dǎsuàn qù pá shān.", "Cuối tuần này tôi vốn định đi leo núi."],
    ["可是星期六突然下起了大雨。", "Kěshì xīngqīliù tūrán xià qǐ le dà yǔ.", "Nhưng thứ Bảy đột nhiên đổ mưa to."],
    ["我只好留在家里看电视。", "Wǒ zhǐhǎo liú zài jiā li kàn diànshì.", "Tôi đành ở nhà xem ti vi."],
    ["下午雨停了，太阳也出来了。", "Xiàwǔ yǔ tíng le, tàiyang yě chūlai le.", "Buổi chiều tạnh mưa, mặt trời cũng ló ra."],
    ["我马上给朋友打电话，约他去公园散步。", "Wǒ mǎshàng gěi péngyou dǎ diànhuà, yuē tā qù gōngyuán sànbù.", "Tôi lập tức gọi cho bạn, hẹn cậu ấy đi dạo công viên."],
    ["公园里的空气特别新鲜。", "Gōngyuán li de kōngqì tèbié xīnxiān.", "Không khí trong công viên đặc biệt trong lành."],
    ["虽然没去成爬山，但是我们玩得很开心。", "Suīrán méi qù chéng pá shān, dànshì wǒmen wán de hěn kāixīn.", "Tuy không đi leo núi được, nhưng chúng tôi chơi rất vui."]] },

  { id: "sh4-interview", level: 4, title: "第一次面试", vi: "Lần phỏng vấn đầu tiên", lines: [
    ["上个月我参加了人生中第一次面试。", "Shàng ge yuè wǒ cānjiā le rénshēng zhōng dì yī cì miànshì.", "Tháng trước tôi tham gia buổi phỏng vấn đầu tiên trong đời."],
    ["面试之前，我紧张得一晚上没睡好。", "Miànshì zhīqián, wǒ jǐnzhāng de yì wǎnshang méi shuì hǎo.", "Trước buổi phỏng vấn, tôi căng thẳng đến mức cả đêm ngủ không ngon."],
    ["经理先让我简单介绍一下自己。", "Jīnglǐ xiān ràng wǒ jiǎndān jièshào yíxià zìjǐ.", "Giám đốc trước tiên bảo tôi giới thiệu ngắn gọn về bản thân."],
    ["然后他问我为什么想来这家公司工作。", "Ránhòu tā wèn wǒ wèishénme xiǎng lái zhè jiā gōngsī gōngzuò.", "Sau đó ông ấy hỏi vì sao tôi muốn làm việc ở công ty này."],
    ["我把准备好的回答说得很流利。", "Wǒ bǎ zhǔnbèi hǎo de huídá shuō de hěn liúlì.", "Tôi nói câu trả lời đã chuẩn bị rất trôi chảy."],
    ["没想到，三天以后我就收到了通知。", "Méi xiǎngdào, sān tiān yǐhòu wǒ jiù shōudào le tōngzhī.", "Không ngờ ba ngày sau tôi đã nhận được thông báo."],
    ["这次经历让我明白，机会总是留给有准备的人。", "Zhè cì jīnglì ràng wǒ míngbai, jīhuì zǒngshì liú gěi yǒu zhǔnbèi de rén.", "Lần trải nghiệm này giúp tôi hiểu: cơ hội luôn dành cho người có chuẩn bị."]] },
  { id: "sh4-travel", level: 4, title: "一次难忘的旅行", vi: "Chuyến đi khó quên", lines: [
    ["去年夏天，我和父母一起去了云南旅游。", "Qùnián xiàtiān, wǒ hé fùmǔ yìqǐ qù le Yúnnán lǚyóu.", "Mùa hè năm ngoái, tôi cùng bố mẹ đi du lịch Vân Nam."],
    ["那里的景色非常美，空气也很干净。", "Nàli de jǐngsè fēicháng měi, kōngqì yě hěn gānjìng.", "Phong cảnh ở đó rất đẹp, không khí cũng rất sạch."],
    ["我们不但参观了古城，而且尝了很多当地的小吃。", "Wǒmen búdàn cānguān le gǔchéng, érqiě cháng le hěn duō dāngdì de xiǎochī.", "Chúng tôi không những tham quan cổ trấn mà còn nếm nhiều món ăn vặt địa phương."],
    ["有一天，我们在山上迷路了。", "Yǒu yì tiān, wǒmen zài shān shang mílù le.", "Có một hôm, chúng tôi bị lạc đường trên núi."],
    ["幸好一位热情的老人给我们指了路。", "Xìnghǎo yí wèi rèqíng de lǎorén gěi wǒmen zhǐ le lù.", "May mà có một cụ già nhiệt tình chỉ đường cho chúng tôi."],
    ["虽然那天很累，可是大家都觉得很有意思。", "Suīrán nà tiān hěn lèi, kěshì dàjiā dōu juéde hěn yǒu yìsi.", "Tuy hôm đó rất mệt, nhưng mọi người đều thấy rất thú vị."],
    ["这次旅行给我留下了很深的印象。", "Zhè cì lǚxíng gěi wǒ liú xià le hěn shēn de yìnxiàng.", "Chuyến đi này để lại cho tôi ấn tượng rất sâu sắc."]] },

  { id: "sh5-reading", level: 5, title: "阅读的习惯", vi: "Thói quen đọc sách", lines: [
    ["在这个信息爆炸的时代，很多人已经很少读完一本书了。", "Zài zhège xìnxī bàozhà de shídài, hěn duō rén yǐjīng hěn shǎo dú wán yì běn shū le.", "Trong thời đại bùng nổ thông tin này, nhiều người hiếm khi đọc hết một cuốn sách."],
    ["大家习惯在手机上浏览各种新闻和短视频。", "Dàjiā xíguàn zài shǒujī shang liúlǎn gè zhǒng xīnwén hé duǎn shìpín.", "Mọi người quen lướt đủ loại tin tức và video ngắn trên điện thoại."],
    ["这种阅读方式虽然方便，却很难让人深入思考。", "Zhè zhǒng yuèdú fāngshì suīrán fāngbiàn, què hěn nán ràng rén shēnrù sīkǎo.", "Cách đọc này tuy tiện lợi nhưng khó khiến người ta suy nghĩ sâu."],
    ["我从去年开始给自己定了一个目标：每个月读两本书。", "Wǒ cóng qùnián kāishǐ gěi zìjǐ dìng le yí ge mùbiāo: měi ge yuè dú liǎng běn shū.", "Từ năm ngoái tôi đặt cho mình một mục tiêu: mỗi tháng đọc hai cuốn sách."],
    ["一开始很难坚持，后来却慢慢养成了习惯。", "Yì kāishǐ hěn nán jiānchí, hòulái què mànmàn yǎngchéng le xíguàn.", "Lúc đầu rất khó duy trì, nhưng về sau dần thành thói quen."],
    ["读书不仅丰富了我的知识，还让我的心情变得更平静。", "Dúshū bùjǐn fēngfù le wǒ de zhīshi, hái ràng wǒ de xīnqíng biàn de gèng píngjìng.", "Đọc sách không chỉ làm giàu kiến thức mà còn giúp tâm trạng tôi bình yên hơn."],
    ["我想，阅读的意义也许就在于此。", "Wǒ xiǎng, yuèdú de yìyì yěxǔ jiù zàiyú cǐ.", "Tôi nghĩ ý nghĩa của việc đọc có lẽ nằm ở đó."]] },
  { id: "sh5-balance", level: 5, title: "工作与生活", vi: "Công việc và cuộc sống", lines: [
    ["现代人的生活节奏越来越快，压力也越来越大。", "Xiàndài rén de shēnghuó jiézòu yuè lái yuè kuài, yālì yě yuè lái yuè dà.", "Nhịp sống của người hiện đại ngày càng nhanh, áp lực cũng ngày càng lớn."],
    ["不少年轻人为了事业，常常忽略了自己的健康。", "Bù shǎo niánqīng rén wèile shìyè, chángcháng hūlüè le zìjǐ de jiànkāng.", "Không ít người trẻ vì sự nghiệp mà thường bỏ quên sức khoẻ của mình."],
    ["一旦身体出了问题，再多的钱也没有意义。", "Yídàn shēntǐ chū le wèntí, zài duō de qián yě méiyǒu yìyì.", "Một khi sức khoẻ có vấn đề, nhiều tiền mấy cũng vô nghĩa."],
    ["因此，学会平衡工作和生活非常重要。", "Yīncǐ, xuéhuì pínghéng gōngzuò hé shēnghuó fēicháng zhòngyào.", "Vì vậy, học cách cân bằng công việc và cuộc sống là rất quan trọng."],
    ["比如，下班后可以适当运动，或者陪家人聊聊天。", "Bǐrú, xiàbān hòu kěyǐ shìdàng yùndòng, huòzhě péi jiārén liáoliao tiān.", "Ví dụ, tan làm có thể vận động vừa phải, hoặc trò chuyện cùng gia đình."],
    ["周末不妨关掉手机，去大自然中放松一下。", "Zhōumò bùfáng guān diào shǒujī, qù dà zìrán zhōng fàngsōng yíxià.", "Cuối tuần chẳng ngại gì tắt điện thoại, ra thiên nhiên thư giãn một chút."],
    ["只有照顾好自己，才能更好地面对挑战。", "Zhǐyǒu zhàogù hǎo zìjǐ, cái néng gèng hǎo de miànduì tiǎozhàn.", "Chỉ khi chăm sóc tốt bản thân mới có thể đối mặt thử thách tốt hơn."]] },

  { id: "sh6-failure", level: 6, title: "谈失败", vi: "Bàn về thất bại", lines: [
    ["人们往往只看到成功者头上的光环，却忽视了他们背后的付出。", "Rénmen wǎngwǎng zhǐ kàndào chénggōng zhě tóu shang de guānghuán, què hūshì le tāmen bèihòu de fùchū.", "Người ta thường chỉ thấy hào quang trên đầu người thành công mà xem nhẹ sự hy sinh phía sau họ."],
    ["事实上，几乎每一个成功的人都经历过无数次失败。", "Shìshí shang, jīhū měi yí ge chénggōng de rén dōu jīnglì guo wúshù cì shībài.", "Thực tế, hầu như mỗi người thành công đều đã trải qua vô số lần thất bại."],
    ["失败本身并不可怕，可怕的是因此失去了继续尝试的勇气。", "Shībài běnshēn bìng bù kěpà, kěpà de shì yīncǐ shīqù le jìxù chángshì de yǒngqì.", "Bản thân thất bại không đáng sợ, đáng sợ là vì thế mà mất đi dũng khí thử tiếp."],
    ["与其抱怨命运不公，不如冷静地分析失败的原因。", "Yǔqí bàoyuàn mìngyùn bù gōng, bùrú lěngjìng de fēnxī shībài de yuányīn.", "Thay vì than số phận bất công, chi bằng bình tĩnh phân tích nguyên nhân thất bại."],
    ["每一次跌倒，都是一次重新认识自己的机会。", "Měi yí cì diēdǎo, dōu shì yí cì chóngxīn rènshi zìjǐ de jīhuì.", "Mỗi lần vấp ngã đều là một cơ hội để hiểu lại chính mình."],
    ["正所谓“失败是成功之母”，关键在于能否从中吸取教训。", "Zhèng suǒwèi “shībài shì chénggōng zhī mǔ”, guānjiàn zàiyú néng fǒu cóng zhōng xīqǔ jiàoxùn.", "Đúng như câu “thất bại là mẹ thành công”, mấu chốt là có rút ra được bài học hay không."],
    ["唯有如此，我们才能在一次次挫折中不断成长。", "Wéiyǒu rúcǐ, wǒmen cái néng zài yí cì cì cuòzhé zhōng búduàn chéngzhǎng.", "Chỉ có như vậy, chúng ta mới không ngừng trưởng thành qua từng lần vấp váp."]] },
  { id: "sh6-tech", level: 6, title: "科技与人", vi: "Công nghệ và con người", lines: [
    ["随着人工智能的迅速发展，我们的生活方式正在发生深刻的变化。", "Suízhe réngōng zhìnéng de xùnsù fāzhǎn, wǒmen de shēnghuó fāngshì zhèngzài fāshēng shēnkè de biànhuà.", "Cùng với sự phát triển nhanh chóng của trí tuệ nhân tạo, lối sống của chúng ta đang thay đổi sâu sắc."],
    ["许多过去需要人工完成的工作，如今都可以交给机器。", "Xǔduō guòqù xūyào réngōng wánchéng de gōngzuò, rújīn dōu kěyǐ jiāo gěi jīqì.", "Nhiều công việc trước đây cần con người làm, nay đều có thể giao cho máy móc."],
    ["这无疑大大提高了效率，但也引发了不少争议。", "Zhè wúyí dàdà tígāo le xiàolǜ, dàn yě yǐnfā le bù shǎo zhēngyì.", "Điều này chắc chắn nâng cao hiệu suất rất nhiều, nhưng cũng gây ra không ít tranh cãi."],
    ["有人担心，机器终将取代人类，导致大量失业。", "Yǒu rén dānxīn, jīqì zhōng jiāng qǔdài rénlèi, dǎozhì dàliàng shīyè.", "Có người lo rằng máy móc cuối cùng sẽ thay thế con người, gây thất nghiệp hàng loạt."],
    ["也有人认为，技术只是工具，关键在于人如何使用它。", "Yě yǒu rén rènwéi, jìshù zhǐshì gōngjù, guānjiàn zàiyú rén rúhé shǐyòng tā.", "Cũng có người cho rằng công nghệ chỉ là công cụ, mấu chốt là con người dùng nó thế nào."],
    ["在我看来，与其恐惧变化，不如主动学习，提升自身的竞争力。", "Zài wǒ kàn lái, yǔqí kǒngjù biànhuà, bùrú zhǔdòng xuéxí, tíshēng zìshēn de jìngzhēng lì.", "Theo tôi, thay vì sợ thay đổi, chi bằng chủ động học hỏi, nâng cao năng lực cạnh tranh của bản thân."],
    ["毕竟，能够不断适应变化的人，才不会被时代淘汰。", "Bìjìng, nénggòu búduàn shìyìng biànhuà de rén, cái bú huì bèi shídài táotài.", "Suy cho cùng, người không ngừng thích nghi với thay đổi mới không bị thời đại đào thải."]] },
];

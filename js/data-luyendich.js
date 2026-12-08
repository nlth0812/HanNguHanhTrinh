// ============================================================
// BÀI LUYỆN DỊCH BỔ SUNG — Việt → Trung (translate) và Trung → Việt (zhvi)
// Nạp SAU data-hsk2.js và data-hsk30.js (xem index.html).
//
// Việt → Trung: { vi, answers, py, words, need, avoid }   (giống data-hsk2.js)
// Trung → Việt: { zh, py, vi: [các bản dịch mẫu], keys: [[ý 1 + cách nói khác], [ý 2…]] }
//   App chấm câu Trung → Việt theo "ý chính": mỗi nhóm trong keys là một ý,
//   bài làm chứa một trong các cách nói của nhóm đó là đạt ý. Gõ không dấu vẫn được chấm.
// ============================================================
window.HSK = window.HSK || {};

// ---------- HSK 2: thêm 20 câu Việt → Trung ----------
HSK[2].translate.push(
  { vi: "Tôi muốn mua một cốc cà phê.", answers: ["我想买一杯咖啡", "我要买一杯咖啡"], py: ["Wǒ xiǎng mǎi yì bēi kāfēi.", "Wǒ yào mǎi yì bēi kāfēi."], words: ["我", "想", "买", "一杯", "咖啡", "个"],
    need: [["杯", "Lượng từ cho cốc/ly là 杯 (bēi): 一杯咖啡 (yì bēi kāfēi)."]], avoid: [["个", "Đồ uống trong cốc dùng lượng từ 杯 (bēi), không dùng 个 (ge)."]] },
  { vi: "Bạn đã ăn cơm chưa?", answers: ["你吃饭了吗", "你吃饭了没有"], py: ["Nǐ chī fàn le ma?", "Nǐ chī fàn le méiyǒu?"], words: ["你", "吃饭", "了", "吗", "过"],
    need: [["了", "Hỏi việc đã làm chưa: động từ + 了 (le) + 吗 (ma)?"]], avoid: [["过", "过 (guo) là “đã từng”; hỏi “ăn chưa” dùng 了 (le)."]] },
  { vi: "Hôm qua tôi không đi làm.", answers: ["我昨天没上班", "昨天我没上班", "我昨天没去上班", "昨天我没去上班"], py: ["Wǒ zuótiān méi shàngbān.", "Zuótiān wǒ méi shàngbān.", "Wǒ zuótiān méi qù shàngbān.", "Zuótiān wǒ méi qù shàngbān."], words: ["我", "昨天", "没", "上班", "不"],
    need: [["没", "Phủ định việc trong quá khứ dùng 没 (méi)."]], avoid: [["不", "Việc đã qua (hôm qua) phủ định bằng 没 (méi), không dùng 不 (bù)."]] },
  { vi: "Sân bay cách đây rất xa.", answers: ["机场离这儿很远", "机场离这里很远"], py: ["Jīchǎng lí zhèr hěn yuǎn.", "Jīchǎng lí zhèli hěn yuǎn."], words: ["机场", "离", "这儿", "很远", "从"],
    need: [["离", "Khoảng cách: A + 离 (lí) + B + 很远 (hěn yuǎn)."]], avoid: [["从", "Nói khoảng cách dùng 离 (lí), không dùng 从 (cóng)."]] },
  { vi: "Bạn thích màu gì nhất?", answers: ["你最喜欢什么颜色"], py: ["Nǐ zuì xǐhuan shénme yánsè?"], words: ["你", "最", "喜欢", "什么", "颜色", "吗"],
    need: [["最", "“Nhất” là 最 (zuì), đứng trước động từ: 最喜欢 (zuì xǐhuan)."]], avoid: [["吗", "Câu đã có từ để hỏi 什么 (shénme) thì không thêm 吗 (ma)."]] },
  { vi: "Tôi đợi bạn ở cổng trường.", answers: ["我在学校门口等你"], py: ["Wǒ zài xuéxiào ménkǒu děng nǐ."], words: ["我", "在", "学校门口", "等", "你"],
    need: [["在", "Nơi chốn đứng TRƯỚC động từ: 在 (zài) + nơi chốn + động từ."]], avoid: [] },
  { vi: "Hãy cho tôi biết số điện thoại của bạn.", answers: ["请告诉我你的手机号", "请告诉我你的电话号码"], py: ["Qǐng gàosu wǒ nǐ de shǒujī hào.", "Qǐng gàosu wǒ nǐ de diànhuà hàomǎ."], words: ["请", "告诉", "我", "你的", "手机号", "说"],
    need: [["告诉", "“Cho ai biết” dùng 告诉 (gàosu) + người."]], avoid: [["说", "说 (shuō) là “nói”; “cho tôi biết” dùng 告诉我 (gàosu wǒ)."]] },
  { vi: "Tôi thấy bộ quần áo này hơi đắt.", answers: ["我觉得这件衣服有点儿贵", "我觉得这件衣服有点贵"], py: ["Wǒ juéde zhè jiàn yīfu yǒudiǎnr guì.", "Wǒ juéde zhè jiàn yīfu yǒudiǎn guì."], words: ["我觉得", "这件", "衣服", "有点儿", "贵", "个"],
    need: [["件", "Lượng từ cho quần áo là 件 (jiàn)."], ["有点", "“Hơi + tính từ” (ý chê) dùng 有点儿 (yǒudiǎnr) đứng trước tính từ."]],
    avoid: [["个", "Quần áo dùng lượng từ 件 (jiàn), không dùng 个 (ge)."], ["一点", "“Hơi đắt” là 有点儿贵 (yǒudiǎnr guì); 一点儿 (yìdiǎnr) đứng SAU tính từ."]] },
  { vi: "Mẹ bảo tôi mặc thêm áo.", answers: ["妈妈让我多穿衣服", "妈妈让我多穿点儿衣服", "妈妈让我多穿一点儿衣服"], py: ["Māma ràng wǒ duō chuān yīfu.", "Māma ràng wǒ duō chuān diǎnr yīfu.", "Māma ràng wǒ duō chuān yìdiǎnr yīfu."], words: ["妈妈", "让", "我", "多穿", "衣服", "给"],
    need: [["让", "“Bảo/để ai làm gì” dùng 让 (ràng) + người + động từ."]], avoid: [["给", "Ở đây dùng 让 (ràng), không dùng 给 (gěi)."]] },
  { vi: "Quyển sách này tôi đã đọc hai lần.", answers: ["这本书我看过两次", "我看过两次这本书", "这本书我读过两次", "我读过两次这本书"], py: ["Zhè běn shū wǒ kànguo liǎng cì.", "Wǒ kànguo liǎng cì zhè běn shū.", "Zhè běn shū wǒ dúguo liǎng cì.", "Wǒ dúguo liǎng cì zhè běn shū."], words: ["这本书", "我", "看过", "两次", "二次"],
    need: [["次", "Số lần: động từ + 过 (guo) + số + 次 (cì)."]], avoid: [["二", "Đếm số lượng dùng 两 (liǎng), không dùng 二 (èr)."]] },
  { vi: "Ngày mai có thể sẽ mưa.", answers: ["明天可能下雨", "明天可能会下雨"], py: ["Míngtiān kěnéng xià yǔ.", "Míngtiān kěnéng huì xià yǔ."], words: ["明天", "可能", "下雨", "会", "是"],
    need: [["可能", "“Có thể, có lẽ” dùng 可能 (kěnéng)."]], avoid: [["是", "Không cần 是 (shì) trước động từ 下雨 (xià yǔ)."]] },
  { vi: "Em gái tôi hát hay hơn tôi.", answers: ["我妹妹唱歌比我唱得好", "我妹妹唱歌唱得比我好", "妹妹唱歌比我唱得好", "妹妹唱歌唱得比我好"], py: ["Wǒ mèimei chàng gē bǐ wǒ chàng de hǎo.", "Wǒ mèimei chàng gē chàng de bǐ wǒ hǎo.", "Mèimei chàng gē bǐ wǒ chàng de hǎo.", "Mèimei chàng gē chàng de bǐ wǒ hǎo."], words: ["我妹妹", "唱歌", "比我", "唱得", "好", "很"],
    need: [["比", "So sánh dùng 比 (bǐ)."], ["得", "Đánh giá hành động dùng 得 (de): 唱得好 (chàng de hǎo)."]], avoid: [["很", "Câu so sánh với 比 (bǐ) không dùng 很 (hěn)."]] },
  { vi: "Bạn đến Việt Nam lúc nào?", answers: ["你是什么时候来越南的"], py: ["Nǐ shì shénme shíhou lái Yuènán de?"], words: ["你", "是", "什么时候", "来越南", "的", "了"],
    need: [["的", "Hỏi thời điểm của việc đã xảy ra dùng 是…的 (shì…de)."], ["是", "Phần hỏi 什么时候 (shénme shíhou) đứng sau 是 (shì)."]], avoid: [["了", "Cấu trúc 是…的 (shì…de) không dùng 了 (le)."]] },
  { vi: "Tôi không biết bơi.", answers: ["我不会游泳"], py: ["Wǒ bú huì yóuyǒng."], words: ["我", "不会", "游泳", "没", "能"],
    need: [["会", "“Biết (làm gì nhờ học)” dùng 会 (huì): 不会游泳 (bú huì yóuyǒng)."]], avoid: [["没", "Phủ định 会 (huì) dùng 不 (bù): 不会, không dùng 没 (méi)."]] },
  { vi: "Sáng nào anh ấy cũng chạy bộ.", answers: ["他每天早上都跑步", "他每天早上跑步"], py: ["Tā měi tiān zǎoshang dōu pǎobù.", "Tā měi tiān zǎoshang pǎobù."], words: ["他", "每天早上", "都", "跑步", "在"],
    need: [["每", "“Mỗi” dùng 每 (měi), thường đi với 都 (dōu)."]], avoid: [] },
  { vi: "Đừng nói chuyện nữa, sắp thi rồi.", answers: ["别说话了要考试了", "别说话了快要考试了", "别说话了快考试了"], py: ["Bié shuōhuà le, yào kǎoshì le.", "Bié shuōhuà le, kuài yào kǎoshì le.", "Bié shuōhuà le, kuài kǎoshì le."], words: ["别", "说话", "了", "快要", "考试", "了"],
    need: [["别", "“Đừng” dùng 别 (bié)."], ["要", "“Sắp” dùng (快)要…了 ((kuài) yào…le)."]], avoid: [] },
  { vi: "Cái này bao nhiêu tiền?", answers: ["这个多少钱"], py: ["Zhège duōshao qián?"], words: ["这个", "多少", "钱", "几", "吗"],
    need: [["多少", "Hỏi giá dùng 多少钱 (duōshao qián)."]], avoid: [["吗", "Câu có từ để hỏi 多少 (duōshao) thì không thêm 吗 (ma)."], ["几", "几 (jǐ) dùng cho số nhỏ; hỏi giá dùng 多少 (duōshao)."]] },
  { vi: "Xin lỗi, tôi đến muộn.", answers: ["对不起我来晚了", "不好意思我来晚了"], py: ["Duìbuqǐ, wǒ lái wǎn le.", "Bù hǎoyìsi, wǒ lái wǎn le."], words: ["对不起", "我", "来", "晚", "了", "很"],
    need: [["了", "Thêm 了 (le) ở cuối: việc đã xảy ra."]], avoid: [] },
  { vi: "Bạn có thể nói chậm một chút không?", answers: ["你可以说慢一点儿吗", "你能说慢一点儿吗", "你可以说慢一点吗", "你能说慢一点吗"], py: ["Nǐ kěyǐ shuō màn yìdiǎnr ma?", "Nǐ néng shuō màn yìdiǎnr ma?", "Nǐ kěyǐ shuō màn yìdiǎn ma?", "Nǐ néng shuō màn yìdiǎn ma?"], words: ["你", "可以", "说", "慢", "一点儿", "吗"],
    need: [["一点", "“…một chút” đặt SAU tính từ: 慢一点儿 (màn yìdiǎnr)."]], avoid: [["有点", "Yêu cầu “chậm một chút” dùng 慢一点儿; 有点儿慢 (yǒudiǎnr màn) nghĩa là “hơi chậm” (ý chê)."]] },
  { vi: "Tôi ở tầng ba.", answers: ["我住在三楼", "我住三楼"], py: ["Wǒ zhù zài sān lóu.", "Wǒ zhù sān lóu."], words: ["我", "住在", "三楼", "在"],
    need: [["楼", "Tầng là 楼 (lóu): 三楼 (sān lóu)."]], avoid: [] }
);

// ---------- HSK 2: 25 câu Trung → Việt ----------
HSK[2].zhvi = [
  { zh: "我去过北京。", py: "Wǒ qùguo Běijīng.", vi: ["Tôi đã từng đi Bắc Kinh.", "Tôi từng đến Bắc Kinh."], keys: [["tôi"], ["từng", "đã đến", "đã đi"], ["bắc kinh"]] },
  { zh: "今天比昨天冷。", py: "Jīntiān bǐ zuótiān lěng.", vi: ["Hôm nay lạnh hơn hôm qua."], keys: [["hôm nay"], ["lạnh"], ["hơn"], ["hôm qua"]] },
  { zh: "他正在打电话。", py: "Tā zhèngzài dǎ diànhuà.", vi: ["Anh ấy đang gọi điện thoại."], keys: [["anh ấy", "cậu ấy", "ông ấy", "anh ta", "nó"], ["đang"], ["điện thoại"]] },
  { zh: "火车快要开了。", py: "Huǒchē kuài yào kāi le.", vi: ["Tàu sắp chạy rồi.", "Tàu hoả sắp khởi hành rồi."], keys: [["tàu"], ["sắp"], ["chạy", "khởi hành", "xuất phát", "đi"]] },
  { zh: "因为下雨，所以我没去。", py: "Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.", vi: ["Vì trời mưa nên tôi không đi."], keys: [["vì"], ["mưa"], ["nên"], ["không đi", "chưa đi", "đã không đi"]] },
  { zh: "虽然很贵，但是很好吃。", py: "Suīrán hěn guì, dànshì hěn hǎochī.", vi: ["Tuy đắt nhưng rất ngon.", "Mặc dù đắt nhưng ngon lắm."], keys: [["tuy", "mặc dù", "dù"], ["đắt"], ["nhưng"], ["ngon"]] },
  { zh: "她唱歌唱得很好。", py: "Tā chàng gē chàng de hěn hǎo.", vi: ["Cô ấy hát rất hay."], keys: [["cô ấy", "chị ấy", "bà ấy", "cô ta"], ["hát"], ["hay", "giỏi"]] },
  { zh: "你是怎么来的？", py: "Nǐ shì zěnme lái de?", vi: ["Bạn đến bằng cách nào?", "Bạn đến đây bằng gì?"], keys: [["bạn"], ["đến", "tới"], ["bằng gì", "bằng cách nào", "như thế nào", "thế nào", "bằng phương tiện gì"]] },
  { zh: "我家离学校很近。", py: "Wǒ jiā lí xuéxiào hěn jìn.", vi: ["Nhà tôi rất gần trường."], keys: [["nhà tôi", "nhà mình"], ["gần"], ["trường"]] },
  { zh: "请再说一遍。", py: "Qǐng zài shuō yí biàn.", vi: ["Làm ơn nói lại lần nữa.", "Xin hãy nói lại một lần nữa."], keys: [["nói"], ["lại", "lần nữa"]] },
  { zh: "别担心，没问题。", py: "Bié dānxīn, méi wèntí.", vi: ["Đừng lo, không vấn đề gì.", "Đừng lo, không sao đâu."], keys: [["đừng"], ["lo"], ["không vấn đề", "không sao", "không có vấn đề"]] },
  { zh: "你最喜欢什么运动？", py: "Nǐ zuì xǐhuan shénme yùndòng?", vi: ["Bạn thích môn thể thao nào nhất?"], keys: [["bạn"], ["thích"], ["thể thao"], ["nhất"]] },
  { zh: "我已经吃饭了。", py: "Wǒ yǐjīng chī fàn le.", vi: ["Tôi ăn cơm rồi.", "Tôi đã ăn cơm rồi."], keys: [["tôi"], ["ăn"], ["rồi", "đã"]] },
  { zh: "这件衣服有点儿贵。", py: "Zhè jiàn yīfu yǒudiǎnr guì.", vi: ["Bộ quần áo này hơi đắt.", "Cái áo này hơi đắt."], keys: [["áo", "quần áo", "đồ"], ["này"], ["hơi"], ["đắt"]] },
  { zh: "妈妈让我早点儿睡觉。", py: "Māma ràng wǒ zǎo diǎnr shuìjiào.", vi: ["Mẹ bảo tôi ngủ sớm một chút."], keys: [["mẹ"], ["bảo", "bắt", "kêu", "dặn"], ["ngủ"], ["sớm"]] },
  { zh: "他每天走路上班。", py: "Tā měi tiān zǒulù shàngbān.", vi: ["Ngày nào anh ấy cũng đi bộ đi làm."], keys: [["mỗi ngày", "ngày nào", "hằng ngày", "hàng ngày"], ["đi bộ"], ["đi làm"]] },
  { zh: "你明天有时间吗？", py: "Nǐ míngtiān yǒu shíjiān ma?", vi: ["Ngày mai bạn có thời gian không?", "Mai bạn có rảnh không?"], keys: [["mai"], ["thời gian", "rảnh"], ["không"]] },
  { zh: "我们一起去旅游吧。", py: "Wǒmen yìqǐ qù lǚyóu ba.", vi: ["Chúng ta cùng đi du lịch nhé."], keys: [["chúng ta", "chúng mình", "mình", "bọn mình"], ["cùng"], ["du lịch"]] },
  { zh: "洗手间在左边。", py: "Xǐshǒujiān zài zuǒbian.", vi: ["Nhà vệ sinh ở bên trái."], keys: [["nhà vệ sinh", "toilet", "phòng vệ sinh"], ["trái"]] },
  { zh: "你还记得我吗？", py: "Nǐ hái jìde wǒ ma?", vi: ["Bạn còn nhớ tôi không?"], keys: [["bạn"], ["còn"], ["nhớ"], ["tôi", "mình"]] },
  { zh: "我的手机坏了。", py: "Wǒ de shǒujī huài le.", vi: ["Điện thoại của tôi hỏng rồi."], keys: [["điện thoại"], ["hỏng", "hư"]] },
  { zh: "我想喝一杯奶茶。", py: "Wǒ xiǎng hē yì bēi nǎichá.", vi: ["Tôi muốn uống một cốc trà sữa.", "Tôi muốn uống một ly trà sữa."], keys: [["muốn"], ["uống"], ["trà sữa"]] },
  { zh: "我从小就喜欢唱歌。", py: "Wǒ cóngxiǎo jiù xǐhuan chàng gē.", vi: ["Từ nhỏ tôi đã thích hát."], keys: [["từ nhỏ", "từ bé", "hồi nhỏ"], ["thích"], ["hát"]] },
  { zh: "门票多少钱？", py: "Ménpiào duōshao qián?", vi: ["Vé vào cửa bao nhiêu tiền?"], keys: [["vé"], ["bao nhiêu"]] },
  { zh: "不好意思，我忘了。", py: "Bù hǎoyìsi, wǒ wàng le.", vi: ["Ngại quá, tôi quên mất.", "Xin lỗi, tôi quên rồi."], keys: [["xin lỗi", "ngại quá", "thật ngại", "ngại"], ["quên"]] }
];

// ---------- HSK 1: 10 câu mỗi chiều (dùng chung cho chuẩn cũ và chuẩn 3.0) ----------
const HSK1_VIZH = [
  { vi: "Tôi là người Việt Nam.", answers: ["我是越南人"], py: ["Wǒ shì Yuènán rén."], words: ["我", "是", "越南", "人", "的"],
    need: [["是", "“Là” dùng 是 (shì)."]], avoid: [["的", "Câu này không cần 的 (de)."]] },
  { vi: "Bạn tên là gì?", answers: ["你叫什么名字"], py: ["Nǐ jiào shénme míngzi?"], words: ["你", "叫", "什么", "名字", "吗"],
    need: [["什么", "“Gì” là 什么 (shénme)."]], avoid: [["吗", "Câu có 什么 (shénme) thì không thêm 吗 (ma)."]] },
  { vi: "Tôi rất thích uống trà.", answers: ["我很喜欢喝茶", "我非常喜欢喝茶"], py: ["Wǒ hěn xǐhuan hē chá.", "Wǒ fēicháng xǐhuan hē chá."], words: ["我", "很", "喜欢", "喝", "茶", "吃"],
    need: [["喝", "“Uống” là 喝 (hē)."]], avoid: [["吃", "吃 (chī) là “ăn”; uống trà dùng 喝茶 (hē chá)."]] },
  { vi: "Bây giờ là mấy giờ?", answers: ["现在几点", "现在几点了"], py: ["Xiànzài jǐ diǎn?", "Xiànzài jǐ diǎn le?"], words: ["现在", "几", "点", "多少", "吗"],
    need: [["几点", "Hỏi giờ dùng 几点 (jǐ diǎn)."]], avoid: [["吗", "Câu có từ để hỏi 几 (jǐ) thì không thêm 吗 (ma)."], ["多少", "Hỏi giờ dùng 几点 (jǐ diǎn), không dùng 多少 (duōshao)."]] },
  { vi: "Nhà vệ sinh ở đâu?", answers: ["洗手间在哪儿", "洗手间在哪里"], py: ["Xǐshǒujiān zài nǎr?", "Xǐshǒujiān zài nǎli?"], words: ["洗手间", "在", "哪儿", "是", "吗"],
    need: [["在", "“Ở đâu” = 在 (zài) + 哪儿 (nǎr)."]], avoid: [["吗", "Câu có 哪儿 (nǎr) thì không thêm 吗 (ma)."]] },
  { vi: "Hôm nay trời rất nóng.", answers: ["今天很热", "今天天气很热"], py: ["Jīntiān hěn rè.", "Jīntiān tiānqì hěn rè."], words: ["今天", "天气", "很", "热", "是"],
    need: [["很", "Tính từ làm vị ngữ thường có 很 (hěn) đứng trước."]], avoid: [["是", "Không dùng 是 (shì) trước tính từ."]] },
  { vi: "Tôi có hai anh trai.", answers: ["我有两个哥哥"], py: ["Wǒ yǒu liǎng ge gēge."], words: ["我", "有", "两个", "哥哥", "二个"],
    need: [["两", "Đếm “hai” cái/người dùng 两 (liǎng)."], ["个", "Giữa số và danh từ cần lượng từ 个 (ge)."]], avoid: [["二", "Trước lượng từ dùng 两 (liǎng), không dùng 二 (èr)."]] },
  { vi: "Bạn muốn ăn gì?", answers: ["你想吃什么", "你要吃什么"], py: ["Nǐ xiǎng chī shénme?", "Nǐ yào chī shénme?"], words: ["你", "想", "吃", "什么", "吗"],
    need: [["什么", "“Gì” là 什么 (shénme), đặt ở vị trí của thứ được hỏi."]], avoid: [["吗", "Câu có 什么 (shénme) thì không thêm 吗 (ma)."]] },
  { vi: "Ngày mai tôi đi Bắc Kinh.", answers: ["我明天去北京", "明天我去北京"], py: ["Wǒ míngtiān qù Běijīng.", "Míngtiān wǒ qù Běijīng."], words: ["我", "明天", "去", "北京", "了"],
    need: [["去", "“Đi đến” dùng 去 (qù) + nơi chốn."]], avoid: [["了", "Việc chưa xảy ra (ngày mai) không dùng 了 (le)."]] },
  { vi: "Cảm ơn, tạm biệt!", answers: ["谢谢再见"], py: ["Xièxie, zàijiàn!"], words: ["谢谢", "再见", "你好"],
    need: [["再见", "“Tạm biệt” là 再见 (zàijiàn)."]], avoid: [] }
];
const HSK1_ZHVI = [
  { zh: "你好吗？", py: "Nǐ hǎo ma?", vi: ["Bạn khoẻ không?", "Bạn có khoẻ không?"], keys: [["bạn"], ["khoẻ", "khỏe"]] },
  { zh: "我是学生。", py: "Wǒ shì xuésheng.", vi: ["Tôi là học sinh."], keys: [["tôi"], ["là"], ["học sinh", "sinh viên"]] },
  { zh: "你叫什么名字？", py: "Nǐ jiào shénme míngzi?", vi: ["Bạn tên là gì?"], keys: [["bạn"], ["tên"], ["gì"]] },
  { zh: "我有一个妹妹。", py: "Wǒ yǒu yí ge mèimei.", vi: ["Tôi có một em gái."], keys: [["tôi"], ["có"], ["một"], ["em gái"]] },
  { zh: "今天星期几？", py: "Jīntiān xīngqī jǐ?", vi: ["Hôm nay thứ mấy?"], keys: [["hôm nay"], ["thứ mấy", "thứ bao nhiêu"]] },
  { zh: "这个多少钱？", py: "Zhège duōshao qián?", vi: ["Cái này bao nhiêu tiền?"], keys: [["này"], ["bao nhiêu"]] },
  { zh: "我不喜欢喝咖啡。", py: "Wǒ bù xǐhuan hē kāfēi.", vi: ["Tôi không thích uống cà phê."], keys: [["không"], ["thích"], ["uống"], ["cà phê"]] },
  { zh: "他在医院工作。", py: "Tā zài yīyuàn gōngzuò.", vi: ["Anh ấy làm việc ở bệnh viện."], keys: [["anh ấy", "ông ấy", "cậu ấy", "anh ta"], ["làm"], ["bệnh viện"]] },
  { zh: "明天见！", py: "Míngtiān jiàn!", vi: ["Mai gặp nhé!", "Hẹn gặp ngày mai!"], keys: [["mai"], ["gặp"]] },
  { zh: "我会说一点儿汉语。", py: "Wǒ huì shuō yìdiǎnr Hànyǔ.", vi: ["Tôi biết nói một chút tiếng Trung."], keys: [["biết", "được"], ["nói"], ["một chút", "một ít", "chút ít", "chút"], ["tiếng trung", "tiếng hán", "tiếng hoa", "trung văn"]] }
];
for (const k of [1, "3.0-1"]) if (HSK[k]) { HSK[k].translate = HSK1_VIZH; HSK[k].zhvi = HSK1_ZHVI; }
// HSK 2 chuẩn 3.0 dùng chung bài với HSK 2 (translate đã là cùng một mảng)
if (HSK["3.0-2"]) { HSK["3.0-2"].translate = HSK[2].translate; HSK["3.0-2"].zhvi = HSK[2].zhvi; }

// ---------- HSK 3 (chuẩn 3.0): 15 câu mỗi chiều ----------
if (HSK["3.0-3"]) {
  HSK["3.0-3"].translate = [
    { vi: "Tôi đã làm xong bài tập rồi.", answers: ["我把作业做完了", "我作业做完了", "我做完作业了"], py: ["Wǒ bǎ zuòyè zuòwán le.", "Wǒ zuòyè zuòwán le.", "Wǒ zuòwán zuòyè le."], words: ["我", "把", "作业", "做完", "了", "被"],
      need: [["完", "Kết quả “xong” dùng bổ ngữ 完 (wán) sau động từ: 做完 (zuòwán)."], ["了", "Việc đã hoàn thành: thêm 了 (le)."]], avoid: [["被", "被 (bèi) dùng cho câu bị động; câu này chủ động nên dùng 把 (bǎ) hoặc câu thường."]] },
    { vi: "Điện thoại của tôi bị em trai làm hỏng rồi.", answers: ["我的手机被弟弟弄坏了", "我的手机被弟弟摔坏了", "我的手机被弟弟用坏了"], py: ["Wǒ de shǒujī bèi dìdi nònghuài le.", "Wǒ de shǒujī bèi dìdi shuāihuài le.", "Wǒ de shǒujī bèi dìdi yònghuài le."], words: ["我的手机", "被", "弟弟", "弄坏", "了", "把"],
      need: [["被", "Câu bị động: vật bị tác động + 被 (bèi) + người gây ra + động từ."]], avoid: [["把", "把 (bǎ) dùng khi người làm đứng đầu câu; câu này cần 被 (bèi)."]] },
    { vi: "Thời tiết ngày càng lạnh.", answers: ["天气越来越冷了", "天气越来越冷"], py: ["Tiānqì yuè lái yuè lěng le.", "Tiānqì yuè lái yuè lěng."], words: ["天气", "越来越", "冷", "了", "很"],
      need: [["越来越", "“Ngày càng” là 越来越 (yuè lái yuè) + tính từ."]], avoid: [["很", "Sau 越来越 (yuè lái yuè) không thêm 很 (hěn)."]] },
    { vi: "Anh ấy vừa ăn cơm vừa xem tivi.", answers: ["他一边吃饭一边看电视"], py: ["Tā yìbiān chī fàn yìbiān kàn diànshì."], words: ["他", "一边", "吃饭", "一边", "看电视", "又"],
      need: [["一边", "Hai hành động cùng lúc dùng 一边…一边… (yìbiān…yìbiān…)."]], avoid: [["又", "又…又… (yòu…yòu…) dùng cho hai tính chất; hai hành động cùng lúc dùng 一边…一边…"]] },
    { vi: "Ngoài tiếng Trung ra, tôi còn học tiếng Anh.", answers: ["除了汉语以外我还学英语", "除了汉语我还学英语", "除了中文以外我还学英语"], py: ["Chúle Hànyǔ yǐwài, wǒ hái xué Yīngyǔ.", "Chúle Hànyǔ, wǒ hái xué Yīngyǔ.", "Chúle Zhōngwén yǐwài, wǒ hái xué Yīngyǔ."], words: ["除了", "汉语", "以外", "我", "还", "学英语", "也"],
      need: [["除了", "“Ngoài… ra” dùng 除了…以外 (chúle…yǐwài)."], ["还", "“Còn (học thêm)” dùng 还 (hái)."]], avoid: [] },
    { vi: "Nếu ngày mai mưa thì chúng ta không đi nữa.", answers: ["如果明天下雨我们就不去了", "要是明天下雨我们就不去了"], py: ["Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le.", "Yàoshi míngtiān xià yǔ, wǒmen jiù bú qù le."], words: ["如果", "明天", "下雨", "我们", "就", "不去了", "没"],
      need: [["就", "Vế kết quả sau 如果 (rúguǒ) thường dùng 就 (jiù)."]], avoid: [["没", "Việc chưa xảy ra (ngày mai) phủ định bằng 不 (bù), không dùng 没 (méi)."]] },
    { vi: "Chỉ cần bạn cố gắng thì nhất định sẽ học tốt.", answers: ["只要你努力就一定能学好", "只要你努力就一定会学好"], py: ["Zhǐyào nǐ nǔlì, jiù yídìng néng xué hǎo.", "Zhǐyào nǐ nǔlì, jiù yídìng huì xué hǎo."], words: ["只要", "你", "努力", "就", "一定", "能", "学好"],
      need: [["只要", "“Chỉ cần… thì…” dùng 只要…就… (zhǐyào…jiù…)."]], avoid: [["只有", "只有 (zhǐyǒu) là “chỉ khi”; ý “chỉ cần” dùng 只要 (zhǐyào)."]] },
    { vi: "Tôi học tiếng Trung được hai năm rồi.", answers: ["我学汉语学了两年了", "我学了两年汉语了", "我学了两年的汉语了"], py: ["Wǒ xué Hànyǔ xuéle liǎng nián le.", "Wǒ xuéle liǎng nián Hànyǔ le.", "Wǒ xuéle liǎng nián de Hànyǔ le."], words: ["我", "学了", "两年", "汉语", "了", "二"],
      need: [["两年", "Thời lượng đứng sau động từ: 学了两年 (xuéle liǎng nián)."]], avoid: [["二", "Đếm số lượng dùng 两 (liǎng), không dùng 二 (èr)."]] },
    { vi: "Chín giờ anh ấy mới đến.", answers: ["他九点才来", "他九点才到"], py: ["Tā jiǔ diǎn cái lái.", "Tā jiǔ diǎn cái dào."], words: ["他", "九点", "才", "来", "就", "了"],
      need: [["才", "“Mới (muộn hơn mong đợi)” dùng 才 (cái)."]], avoid: [["了", "Câu có 才 (cái) không dùng 了 (le) ở cuối."], ["就", "就 (jiù) mang ý “sớm, ngay”; ý “muộn” dùng 才 (cái)."]] },
    { vi: "Bạn hãy đặt sách lên bàn.", answers: ["你把书放在桌子上", "请你把书放在桌子上", "请把书放在桌子上"], py: ["Nǐ bǎ shū fàng zài zhuōzi shang.", "Qǐng nǐ bǎ shū fàng zài zhuōzi shang.", "Qǐng bǎ shū fàng zài zhuōzi shang."], words: ["你", "把", "书", "放在", "桌子上", "被"],
      need: [["把", "Xử lý một vật cụ thể: 把 (bǎ) + vật + động từ + kết quả."], ["在", "Đặt vào đâu: 放在 (fàng zài) + nơi chốn."]], avoid: [["被", "Câu chủ động dùng 把 (bǎ), không dùng 被 (bèi)."]] },
    { vi: "Cái áo này vừa rẻ vừa đẹp.", answers: ["这件衣服又便宜又好看", "这件衣服又便宜又漂亮"], py: ["Zhè jiàn yīfu yòu piányi yòu hǎokàn.", "Zhè jiàn yīfu yòu piányi yòu piàoliang."], words: ["这件", "衣服", "又", "便宜", "又", "好看", "很"],
      need: [["又", "Hai tính chất cùng lúc: 又…又… (yòu…yòu…)."]], avoid: [["一边", "一边…一边… dùng cho hai hành động; hai tính chất dùng 又…又…"], ["很", "Trong 又…又… không thêm 很 (hěn)."]] },
    { vi: "Vừa tan học là tôi về nhà ngay.", answers: ["我一下课就回家了", "我一下课就回家", "一下课我就回家了"], py: ["Wǒ yí xiàkè jiù huí jiā le.", "Wǒ yí xiàkè jiù huí jiā.", "Yí xiàkè wǒ jiù huí jiā le."], words: ["我", "一", "下课", "就", "回家", "了", "才"],
      need: [["就", "“Vừa… là…” dùng 一…就… (yī…jiù…)."]], avoid: [["才", "才 (cái) là “mới (muộn)”; ở đây dùng 就 (jiù)."]] },
    { vi: "Anh ấy chạy nhanh hơn tôi nhiều.", answers: ["他跑得比我快多了", "他比我跑得快多了", "他跑得比我快得多", "他比我跑得快得多"], py: ["Tā pǎo de bǐ wǒ kuài duō le.", "Tā bǐ wǒ pǎo de kuài duō le.", "Tā pǎo de bǐ wǒ kuài de duō.", "Tā bǐ wǒ pǎo de kuài de duō."], words: ["他", "跑得", "比我", "快", "多了", "很"],
      need: [["比", "So sánh dùng 比 (bǐ)."], ["多", "“Hơn nhiều” thêm 多了 (duō le) sau tính từ."]], avoid: [["很", "Câu so sánh với 比 (bǐ) không dùng 很 (hěn)."]] },
    { vi: "Đừng lo, tôi sẽ chăm sóc mẹ thật tốt.", answers: ["别担心我会好好照顾妈妈的", "别担心我会好好照顾妈妈"], py: ["Bié dānxīn, wǒ huì hǎohǎo zhàogù māma de.", "Bié dānxīn, wǒ huì hǎohǎo zhàogù māma."], words: ["别", "担心", "我会", "好好", "照顾", "妈妈", "的"],
      need: [["照顾", "“Chăm sóc” là 照顾 (zhàogù)."], ["担心", "“Lo lắng” là 担心 (dānxīn)."]], avoid: [] },
    { vi: "Tôi quyết định sang năm đi du học.", answers: ["我决定明年去留学", "明年我决定去留学"], py: ["Wǒ juédìng míngnián qù liúxué.", "Míngnián wǒ juédìng qù liúxué."], words: ["我", "决定", "明年", "去", "留学", "了"],
      need: [["决定", "“Quyết định” là 决定 (juédìng)."], ["留学", "“Du học” là 留学 (liúxué)."]], avoid: [] }
  ];
  HSK["3.0-3"].zhvi = [
    { zh: "我把钥匙忘在家里了。", py: "Wǒ bǎ yàoshi wàng zài jiā li le.", vi: ["Tôi để quên chìa khoá ở nhà rồi."], keys: [["quên"], ["chìa khoá", "chìa khóa"], ["nhà"]] },
    { zh: "我的自行车被人骑走了。", py: "Wǒ de zìxíngchē bèi rén qízǒu le.", vi: ["Xe đạp của tôi bị người ta đạp đi mất rồi."], keys: [["xe đạp"], ["bị"], ["mất", "lấy", "dắt"]] },
    { zh: "天气越来越热了。", py: "Tiānqì yuè lái yuè rè le.", vi: ["Thời tiết ngày càng nóng."], keys: [["thời tiết", "trời"], ["ngày càng", "càng ngày càng", "càng lúc càng"], ["nóng"]] },
    { zh: "除了小王，大家都来了。", py: "Chúle Xiǎo Wáng, dàjiā dōu lái le.", vi: ["Ngoài Tiểu Vương ra, mọi người đều đến rồi."], keys: [["ngoài", "trừ"], ["vương"], ["mọi người", "tất cả"], ["đến", "tới"]] },
    { zh: "如果你有时间，就来我家玩儿吧。", py: "Rúguǒ nǐ yǒu shíjiān, jiù lái wǒ jiā wánr ba.", vi: ["Nếu bạn có thời gian thì đến nhà tôi chơi nhé."], keys: [["nếu"], ["thời gian", "rảnh"], ["nhà tôi", "nhà mình"], ["chơi"]] },
    { zh: "他一边听音乐一边做作业。", py: "Tā yìbiān tīng yīnyuè yìbiān zuò zuòyè.", vi: ["Anh ấy vừa nghe nhạc vừa làm bài tập."], keys: [["vừa"], ["nghe"], ["bài tập"]] },
    { zh: "这个问题很简单，我一看就明白了。", py: "Zhège wèntí hěn jiǎndān, wǒ yí kàn jiù míngbai le.", vi: ["Câu hỏi này rất đơn giản, tôi vừa nhìn là hiểu ngay."], keys: [["đơn giản", "dễ"], ["vừa", "mới"], ["hiểu"]] },
    { zh: "我已经习惯这里的生活了。", py: "Wǒ yǐjīng xíguàn zhèli de shēnghuó le.", vi: ["Tôi đã quen với cuộc sống ở đây rồi."], keys: [["quen"], ["cuộc sống", "sinh hoạt"], ["ở đây", "nơi này"]] },
    { zh: "你应该多锻炼身体。", py: "Nǐ yīnggāi duō duànliàn shēntǐ.", vi: ["Bạn nên tập thể dục nhiều hơn."], keys: [["nên"], ["tập", "rèn luyện"], ["nhiều"]] },
    { zh: "这家饭馆的菜又便宜又好吃。", py: "Zhè jiā fànguǎn de cài yòu piányi yòu hǎochī.", vi: ["Món ăn ở quán này vừa rẻ vừa ngon."], keys: [["quán", "nhà hàng"], ["rẻ"], ["ngon"]] },
    { zh: "我觉得这次考试比上次难多了。", py: "Wǒ juéde zhè cì kǎoshì bǐ shàng cì nán duō le.", vi: ["Tôi thấy kỳ thi lần này khó hơn lần trước nhiều."], keys: [["thi"], ["lần này"], ["khó hơn"], ["lần trước"]] },
    { zh: "他终于找到了满意的工作。", py: "Tā zhōngyú zhǎodàole mǎnyì de gōngzuò.", vi: ["Cuối cùng anh ấy đã tìm được công việc ưng ý."], keys: [["cuối cùng"], ["tìm"], ["công việc", "việc làm"], ["ưng ý", "hài lòng", "vừa ý"]] },
    { zh: "请把门关上。", py: "Qǐng bǎ mén guānshang.", vi: ["Làm ơn đóng cửa lại."], keys: [["đóng"], ["cửa"]] },
    { zh: "只要多练习，你的汉语就会越来越好。", py: "Zhǐyào duō liànxí, nǐ de Hànyǔ jiù huì yuè lái yuè hǎo.", vi: ["Chỉ cần luyện tập nhiều, tiếng Trung của bạn sẽ ngày càng tốt."], keys: [["chỉ cần"], ["luyện"], ["tiếng trung", "tiếng hán", "tiếng hoa"], ["ngày càng", "càng ngày càng"]] },
    { zh: "我打算周末去爬山。", py: "Wǒ dǎsuàn zhōumò qù pá shān.", vi: ["Tôi định cuối tuần đi leo núi."], keys: [["định", "dự định"], ["cuối tuần"], ["leo núi"]] }
  ];
}

// ---------- HSK 4 (chuẩn 3.0): 15 câu mỗi chiều ----------
if (HSK["3.0-4"]) {
  HSK["3.0-4"].translate = [
    { vi: "Anh ấy không những thông minh mà còn rất chăm chỉ.", answers: ["他不但聪明而且很努力", "他不但很聪明而且很努力", "他不仅聪明而且很努力", "他不仅很聪明而且很努力"], py: ["Tā búdàn cōngmíng, érqiě hěn nǔlì.", "Tā búdàn hěn cōngmíng, érqiě hěn nǔlì.", "Tā bùjǐn cōngmíng, érqiě hěn nǔlì.", "Tā bùjǐn hěn cōngmíng, érqiě hěn nǔlì."], words: ["他", "不但", "聪明", "而且", "很努力", "但是"],
      need: [["而且", "“Không những… mà còn…” dùng 不但…而且… (búdàn…érqiě…)."]], avoid: [["但是", "Ý tăng tiến dùng 而且 (érqiě), không dùng 但是 (dànshì)."]] },
    { vi: "Cho dù trời mưa, chúng tôi cũng sẽ đi.", answers: ["即使下雨我们也会去", "即使下雨我们也去"], py: ["Jíshǐ xià yǔ, wǒmen yě huì qù.", "Jíshǐ xià yǔ, wǒmen yě qù."], words: ["即使", "下雨", "我们", "也", "会去", "都"],
      need: [["即使", "“Cho dù… cũng…” dùng 即使…也… (jíshǐ…yě…)."], ["也", "Vế sau dùng 也 (yě)."]], avoid: [] },
    { vi: "Bất kể khó thế nào, tôi cũng không bỏ cuộc.", answers: ["无论多难我都不会放弃", "不管多难我都不会放弃", "无论多么难我都不会放弃", "不管多么难我都不会放弃"], py: ["Wúlùn duō nán, wǒ dōu bú huì fàngqì.", "Bùguǎn duō nán, wǒ dōu bú huì fàngqì.", "Wúlùn duōme nán, wǒ dōu bú huì fàngqì.", "Bùguǎn duōme nán, wǒ dōu bú huì fàngqì."], words: ["无论", "多难", "我", "都", "不会", "放弃", "也"],
      need: [["都", "Sau 无论/不管 (wúlùn/bùguǎn), vế sau dùng 都 (dōu)."], ["放弃", "“Bỏ cuộc” là 放弃 (fàngqì)."]], avoid: [] },
    { vi: "Đã mệt rồi thì nghỉ một chút đi.", answers: ["既然累了就休息一下吧", "你既然累了就休息一下吧", "既然你累了就休息一下吧"], py: ["Jìrán lèi le, jiù xiūxi yíxià ba.", "Nǐ jìrán lèi le, jiù xiūxi yíxià ba.", "Jìrán nǐ lèi le, jiù xiūxi yíxià ba."], words: ["既然", "累了", "就", "休息", "一下", "吧"],
      need: [["既然", "“Đã… thì…” dùng 既然…就… (jìrán…jiù…)."]], avoid: [] },
    { vi: "Ngay cả trẻ con cũng biết việc này.", answers: ["连孩子都知道这件事", "这件事连孩子都知道", "连孩子也知道这件事", "这件事连孩子也知道"], py: ["Lián háizi dōu zhīdào zhè jiàn shì.", "Zhè jiàn shì lián háizi dōu zhīdào.", "Lián háizi yě zhīdào zhè jiàn shì.", "Zhè jiàn shì lián háizi yě zhīdào."], words: ["连", "孩子", "都", "知道", "这件事", "甚至"],
      need: [["连", "“Ngay cả… cũng…” dùng 连…都/也… (lián…dōu/yě…)."]], avoid: [] },
    { vi: "Tôi suýt nữa thì đến muộn.", answers: ["我差点儿迟到了", "我差点迟到了", "我差点儿迟到", "我差点迟到"], py: ["Wǒ chàdiǎnr chídào le.", "Wǒ chàdiǎn chídào le.", "Wǒ chàdiǎnr chídào.", "Wǒ chàdiǎn chídào."], words: ["我", "差点儿", "迟到", "了", "一点儿"],
      need: [["差点", "“Suýt nữa” là 差点儿 (chàdiǎnr)."]], avoid: [["一点", "“Suýt” dùng 差点儿 (chàdiǎnr), không phải 一点儿 (yìdiǎnr)."]] },
    { vi: "Vì tắc đường nên anh ấy đến muộn.", answers: ["由于堵车他来晚了", "因为堵车所以他来晚了", "因为堵车他迟到了", "由于堵车他迟到了"], py: ["Yóuyú dǔchē, tā lái wǎn le.", "Yīnwèi dǔchē, suǒyǐ tā lái wǎn le.", "Yīnwèi dǔchē, tā chídào le.", "Yóuyú dǔchē, tā chídào le."], words: ["由于", "堵车", "他", "来晚了", "但是"],
      need: [["堵车", "“Tắc đường” là 堵车 (dǔchē)."]], avoid: [["但是", "Quan hệ nguyên nhân – kết quả, không dùng 但是 (dànshì)."]] },
    { vi: "Bộ phim này rất đáng xem.", answers: ["这部电影很值得看", "这部电影非常值得看", "这个电影很值得看"], py: ["Zhè bù diànyǐng hěn zhídé kàn.", "Zhè bù diànyǐng fēicháng zhídé kàn.", "Zhège diànyǐng hěn zhídé kàn."], words: ["这部", "电影", "很", "值得", "看", "值"],
      need: [["值得", "“Đáng (làm gì)” là 值得 (zhídé) + động từ."]], avoid: [] },
    { vi: "Không còn cách nào, tôi đành phải đi bộ về nhà.", answers: ["没有办法我只好走路回家", "没办法我只好走回家", "没办法我只好走路回家"], py: ["Méiyǒu bànfǎ, wǒ zhǐhǎo zǒulù huí jiā.", "Méi bànfǎ, wǒ zhǐhǎo zǒu huí jiā.", "Méi bànfǎ, wǒ zhǐhǎo zǒulù huí jiā."], words: ["没办法", "我", "只好", "走路", "回家", "只要"],
      need: [["只好", "“Đành phải” là 只好 (zhǐhǎo)."]], avoid: [["只要", "只要 (zhǐyào) là “chỉ cần”; “đành phải” là 只好 (zhǐhǎo)."]] },
    { vi: "Hoá ra anh ấy là bác sĩ.", answers: ["原来他是医生", "他原来是医生"], py: ["Yuánlái tā shì yīshēng.", "Tā yuánlái shì yīshēng."], words: ["原来", "他", "是", "医生", "本来"],
      need: [["原来", "“Hoá ra” là 原来 (yuánlái)."]], avoid: [["本来", "本来 (běnlái) là “vốn dĩ”; “hoá ra” dùng 原来 (yuánlái)."]] },
    { vi: "Bây giờ đi vẫn còn kịp.", answers: ["现在去还来得及", "现在走还来得及"], py: ["Xiànzài qù hái láidejí.", "Xiànzài zǒu hái láidejí."], words: ["现在", "去", "还", "来得及", "来不及"],
      need: [["来得及", "“Còn kịp” là 来得及 (láidejí)."]], avoid: [["来不及", "来不及 (láibují) là “không kịp”, ngược nghĩa."]] },
    { vi: "Tôi càng học càng thấy tiếng Trung thú vị.", answers: ["我越学越觉得汉语有意思", "我越学越觉得汉语有趣", "我越学越觉得中文有意思"], py: ["Wǒ yuè xué yuè juéde Hànyǔ yǒu yìsi.", "Wǒ yuè xué yuè juéde Hànyǔ yǒuqù.", "Wǒ yuè xué yuè juéde Zhōngwén yǒu yìsi."], words: ["我", "越学", "越", "觉得", "汉语", "有意思", "越来越"],
      need: [["越", "“Càng… càng…” dùng 越…越… (yuè…yuè…)."]], avoid: [] },
    { vi: "Mặc dù rất mệt nhưng anh ấy vẫn tiếp tục làm việc.", answers: ["尽管很累但是他还是继续工作", "尽管很累他还是继续工作", "虽然很累但是他还是继续工作", "尽管很累他仍然继续工作"], py: ["Jǐnguǎn hěn lèi, dànshì tā háishi jìxù gōngzuò.", "Jǐnguǎn hěn lèi, tā háishi jìxù gōngzuò.", "Suīrán hěn lèi, dànshì tā háishi jìxù gōngzuò.", "Jǐnguǎn hěn lèi, tā réngrán jìxù gōngzuò."], words: ["尽管", "很累", "但是", "他", "还是", "继续", "工作"],
      need: [["继续", "“Tiếp tục” là 继续 (jìxù)."]], avoid: [] },
    { vi: "Hãy nhắc tôi mang hộ chiếu.", answers: ["请提醒我带护照", "你提醒我带护照"], py: ["Qǐng tíxǐng wǒ dài hùzhào.", "Nǐ tíxǐng wǒ dài hùzhào."], words: ["请", "提醒", "我", "带", "护照", "告诉"],
      need: [["提醒", "“Nhắc nhở” là 提醒 (tíxǐng)."], ["护照", "“Hộ chiếu” là 护照 (hùzhào)."]], avoid: [] },
    { vi: "Lẽ nào bạn không biết việc này?", answers: ["难道你不知道这件事吗", "难道你不知道这件事", "这件事难道你不知道吗"], py: ["Nándào nǐ bù zhīdào zhè jiàn shì ma?", "Nándào nǐ bù zhīdào zhè jiàn shì?", "Zhè jiàn shì nándào nǐ bù zhīdào ma?"], words: ["难道", "你", "不知道", "这件事", "吗"],
      need: [["难道", "“Lẽ nào…?” dùng 难道 (nándào), thường kết thúc bằng 吗 (ma)."]], avoid: [] }
  ];
  HSK["3.0-4"].zhvi = [
    { zh: "他不但会说汉语，而且说得很流利。", py: "Tā búdàn huì shuō Hànyǔ, érqiě shuō de hěn liúlì.", vi: ["Anh ấy không những biết nói tiếng Trung mà còn nói rất lưu loát."], keys: [["không những", "không chỉ"], ["mà còn"], ["tiếng trung", "tiếng hán", "tiếng hoa"], ["lưu loát", "trôi chảy"]] },
    { zh: "即使工作再忙，他也每天锻炼身体。", py: "Jíshǐ gōngzuò zài máng, tā yě měi tiān duànliàn shēntǐ.", vi: ["Cho dù công việc bận đến đâu, ngày nào anh ấy cũng tập thể dục."], keys: [["cho dù", "dù", "kể cả"], ["bận"], ["mỗi ngày", "ngày nào", "hằng ngày", "hàng ngày"], ["tập", "rèn luyện"]] },
    { zh: "无论遇到什么困难，我们都要坚持下去。", py: "Wúlùn yùdào shénme kùnnan, wǒmen dōu yào jiānchí xiàqu.", vi: ["Bất kể gặp khó khăn gì, chúng ta đều phải kiên trì."], keys: [["bất kể", "dù"], ["khó khăn"], ["kiên trì"]] },
    { zh: "既然你已经决定了，我就支持你。", py: "Jìrán nǐ yǐjīng juédìng le, wǒ jiù zhīchí nǐ.", vi: ["Bạn đã quyết định rồi thì tôi ủng hộ bạn."], keys: [["đã"], ["quyết định"], ["ủng hộ"]] },
    { zh: "这个问题连老师都回答不了。", py: "Zhège wèntí lián lǎoshī dōu huídá bù liǎo.", vi: ["Câu hỏi này ngay cả thầy giáo cũng không trả lời được."], keys: [["ngay cả", "đến cả", "kể cả"], ["thầy", "cô", "giáo viên"], ["không trả lời được", "không trả lời nổi", "không thể trả lời"]] },
    { zh: "我差点儿忘了今天是你的生日。", py: "Wǒ chàdiǎnr wàngle jīntiān shì nǐ de shēngrì.", vi: ["Tôi suýt nữa quên hôm nay là sinh nhật bạn."], keys: [["suýt"], ["quên"], ["sinh nhật"]] },
    { zh: "由于天气不好，航班推迟了。", py: "Yóuyú tiānqì bù hǎo, hángbān tuīchí le.", vi: ["Do thời tiết xấu nên chuyến bay bị hoãn."], keys: [["do", "vì"], ["thời tiết"], ["chuyến bay"], ["hoãn", "trễ", "chậm"]] },
    { zh: "这个地方的风景很美，值得一去。", py: "Zhège dìfang de fēngjǐng hěn měi, zhídé yí qù.", vi: ["Phong cảnh nơi này rất đẹp, đáng để đi một lần."], keys: [["phong cảnh", "cảnh"], ["đẹp"], ["đáng"]] },
    { zh: "原来你们早就认识了！", py: "Yuánlái nǐmen zǎo jiù rènshi le!", vi: ["Hoá ra các bạn đã quen nhau từ lâu rồi!"], keys: [["hoá ra", "hóa ra", "thì ra"], ["quen"], ["từ lâu", "lâu rồi", "từ trước"]] },
    { zh: "我们得快点儿，否则就来不及了。", py: "Wǒmen děi kuài diǎnr, fǒuzé jiù láibují le.", vi: ["Chúng ta phải nhanh lên, nếu không sẽ không kịp."], keys: [["nhanh"], ["nếu không", "không thì"], ["không kịp"]] },
    { zh: "尽管他很努力，可是成绩还是不太好。", py: "Jǐnguǎn tā hěn nǔlì, kěshì chéngjì háishi bú tài hǎo.", vi: ["Mặc dù anh ấy rất cố gắng nhưng thành tích vẫn chưa tốt lắm."], keys: [["mặc dù", "tuy", "dù"], ["cố gắng", "chăm chỉ", "nỗ lực"], ["thành tích", "điểm"], ["không tốt", "chưa tốt", "không được tốt", "kém"]] },
    { zh: "随着经济的发展，人们的生活越来越好了。", py: "Suízhe jīngjì de fāzhǎn, rénmen de shēnghuó yuè lái yuè hǎo le.", vi: ["Cùng với sự phát triển kinh tế, cuộc sống của mọi người ngày càng tốt hơn."], keys: [["cùng với", "theo", "nhờ"], ["kinh tế"], ["phát triển"], ["cuộc sống", "đời sống"], ["ngày càng", "càng ngày càng"]] },
    { zh: "你千万别把这件事告诉别人。", py: "Nǐ qiānwàn bié bǎ zhè jiàn shì gàosu biérén.", vi: ["Bạn nhất định đừng nói chuyện này cho người khác."], keys: [["đừng", "không được"], ["chuyện này", "việc này"], ["người khác", "ai"]] },
    { zh: "他的话让我很感动。", py: "Tā de huà ràng wǒ hěn gǎndòng.", vi: ["Lời nói của anh ấy làm tôi rất cảm động."], keys: [["lời", "câu nói"], ["cảm động", "xúc động"]] },
    { zh: "我们应该节约用水。", py: "Wǒmen yīnggāi jiéyuē yòng shuǐ.", vi: ["Chúng ta nên tiết kiệm nước."], keys: [["nên", "cần"], ["tiết kiệm"], ["nước"]] }
  ];
}

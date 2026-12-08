// ============================================================
// BÀI LUYỆN ĐỌC BỔ SUNG — thêm cho HSK 1–4, tạo mới cho HSK 5–6
// Cấu trúc giống data-luyendoc.js. Nạp SAU data-luyendoc.js.
// ============================================================
window.READINGS = window.READINGS || [];
window.READINGS.push(
  // ---------- HSK 1 ----------
  { id: "r1-pengyou", lv: "3.0-1", title: "我的好朋友", vi: "Bạn thân của tôi",
    lines: [
      ["我有一个好朋友，她叫小月。", "Tôi có một người bạn thân, cô ấy tên là Tiểu Nguyệt."],
      ["小月是中国人，今年十九岁。", "Tiểu Nguyệt là người Trung Quốc, năm nay mười chín tuổi."],
      ["她会说汉语，也会说一点儿越南语。", "Cô ấy biết nói tiếng Trung, cũng biết nói một chút tiếng Việt."],
      ["我们每天在学校一起吃午饭。", "Mỗi ngày chúng tôi cùng ăn trưa ở trường."],
      ["她喜欢喝茶，我喜欢喝咖啡。", "Cô ấy thích uống trà, tôi thích uống cà phê."],
      ["星期天我们常常一起去看电影。", "Chủ nhật chúng tôi thường cùng đi xem phim."]
    ],
    qs: [
      { q: "Tiểu Nguyệt bao nhiêu tuổi?", o: ["Mười tám", "Mười chín", "Hai mươi"], a: 1 },
      { q: "Tiểu Nguyệt thích uống gì?", o: ["Cà phê", "Sữa", "Trà"], a: 2 },
      { q: "Chủ nhật họ thường làm gì?", o: ["Xem phim", "Đi mua sắm", "Học bài"], a: 0 }
    ] },
  { id: "r1-shangdian", lv: "3.0-1", title: "在商店", vi: "Ở cửa hàng",
    lines: [
      ["今天下午，我去商店买东西。", "Chiều nay tôi đi cửa hàng mua đồ."],
      ["我想买一个杯子和一些水果。", "Tôi muốn mua một cái cốc và một ít hoa quả."],
      ["这个杯子很漂亮，二十块钱。", "Cái cốc này rất đẹp, hai mươi tệ."],
      ["苹果三块钱一斤，我买了两斤。", "Táo ba tệ một cân, tôi mua hai cân."],
      ["我一共花了二十六块钱。", "Tôi tiêu tổng cộng hai mươi sáu tệ."],
      ["商店里的人很多，东西也很多。", "Trong cửa hàng rất đông người, đồ cũng rất nhiều."]
    ],
    qs: [
      { q: "Cái cốc giá bao nhiêu?", o: ["Hai mươi tệ", "Ba tệ", "Hai mươi sáu tệ"], a: 0 },
      { q: "Người viết mua mấy cân táo?", o: ["Một cân", "Hai cân", "Ba cân"], a: 1 },
      { q: "Người viết đi cửa hàng lúc nào?", o: ["Buổi sáng", "Buổi tối", "Buổi chiều"], a: 2 }
    ] },

  // ---------- HSK 2 ----------
  { id: "r2-shengri", lv: "3.0-2", title: "妈妈的生日", vi: "Sinh nhật mẹ",
    lines: [
      ["下个星期三是妈妈的生日。", "Thứ Tư tuần sau là sinh nhật mẹ."],
      ["我和哥哥想送她一个特别的礼物。", "Tôi và anh trai muốn tặng mẹ một món quà đặc biệt."],
      ["哥哥说妈妈喜欢花，可以送她一些红色的花。", "Anh trai nói mẹ thích hoa, có thể tặng mẹ ít hoa màu đỏ."],
      ["我觉得妈妈最近工作很累，想带她去吃一顿好吃的。", "Tôi thấy dạo này mẹ làm việc rất mệt, muốn đưa mẹ đi ăn một bữa ngon."],
      ["最后我们决定花和饭都要。", "Cuối cùng chúng tôi quyết định cả hoa lẫn bữa ăn."],
      ["那天晚上，妈妈笑得非常开心。", "Tối hôm đó, mẹ cười rất vui."]
    ],
    qs: [
      { q: "Sinh nhật mẹ vào thứ mấy?", o: ["Thứ Ba", "Thứ Tư", "Thứ Năm"], a: 1 },
      { q: "Vì sao người viết muốn mời mẹ đi ăn?", o: ["Mẹ dạo này làm việc mệt", "Mẹ không thích hoa", "Mẹ muốn đi ăn"], a: 0 },
      { q: "Cuối cùng họ tặng gì?", o: ["Chỉ có hoa", "Chỉ có bữa ăn", "Cả hoa và bữa ăn"], a: 2 }
    ] },
  { id: "r2-shengbing", lv: "3.0-2", title: "我生病了", vi: "Tôi bị ốm",
    lines: [
      ["昨天晚上我觉得很冷，头也很疼。", "Tối qua tôi thấy rất lạnh, đầu cũng rất đau."],
      ["今天早上起床的时候，我发烧了。", "Sáng nay lúc thức dậy, tôi bị sốt."],
      ["我给老师打电话，说今天不能去上课了。", "Tôi gọi điện cho thầy, nói hôm nay không đi học được."],
      ["然后我去医院看病，医生让我多喝水，多休息。", "Sau đó tôi đi bệnh viện khám, bác sĩ bảo tôi uống nhiều nước, nghỉ ngơi nhiều."],
      ["他还给了我一些药，一天吃三次。", "Bác sĩ còn cho tôi ít thuốc, mỗi ngày uống ba lần."],
      ["吃了药以后，我睡了一个下午，现在好多了。", "Uống thuốc xong, tôi ngủ cả buổi chiều, bây giờ đỡ nhiều rồi."]
    ],
    qs: [
      { q: "Sáng nay người viết bị làm sao?", o: ["Đau bụng", "Bị sốt", "Đau chân"], a: 1 },
      { q: "Bác sĩ dặn gì?", o: ["Uống nhiều nước, nghỉ ngơi nhiều", "Đi học bình thường", "Tập thể dục"], a: 0 },
      { q: "Thuốc uống mấy lần một ngày?", o: ["Một lần", "Hai lần", "Ba lần"], a: 2 }
    ] },

  // ---------- HSK 3 ----------
  { id: "r3-banjia", lv: "3.0-3", title: "搬家", vi: "Chuyển nhà",
    lines: [
      ["上个月我搬家了，新家离公司比较近。", "Tháng trước tôi chuyển nhà, nhà mới khá gần công ty."],
      ["以前我每天要坐一个多小时的地铁，现在骑自行车十五分钟就到了。", "Trước đây mỗi ngày tôi phải đi tàu điện ngầm hơn một tiếng, giờ đạp xe mười lăm phút là tới."],
      ["新家不太大，但是很干净，阳光也很好。", "Nhà mới không lớn lắm nhưng rất sạch, ánh nắng cũng tốt."],
      ["搬家那天，几个同事来帮我把东西搬上楼。", "Hôm chuyển nhà, mấy đồng nghiệp đến giúp tôi chuyển đồ lên lầu."],
      ["为了感谢他们，我请大家吃了一顿饭。", "Để cảm ơn họ, tôi mời mọi người một bữa cơm."],
      ["虽然搬家很累，但是我对新生活很满意。", "Tuy chuyển nhà rất mệt, nhưng tôi rất hài lòng với cuộc sống mới."]
    ],
    qs: [
      { q: "Bây giờ người viết đi làm bằng gì?", o: ["Tàu điện ngầm", "Xe đạp", "Xe buýt"], a: 1 },
      { q: "Nhà mới có đặc điểm gì?", o: ["Rất lớn nhưng tối", "Không lớn lắm nhưng sạch, nhiều nắng", "Xa công ty"], a: 1 },
      { q: "Người viết cảm ơn đồng nghiệp bằng cách nào?", o: ["Tặng quà", "Mời ăn cơm", "Viết thư"], a: 1 }
    ] },
  { id: "r3-xiguan", lv: "3.0-3", title: "好习惯", vi: "Thói quen tốt",
    lines: [
      ["我的爷爷今年八十岁了，身体还非常健康。", "Ông tôi năm nay tám mươi tuổi, sức khoẻ vẫn rất tốt."],
      ["很多人问他有什么好办法。", "Nhiều người hỏi ông có cách gì hay."],
      ["爷爷说，他每天早上六点起床，先在公园里走半个小时。", "Ông nói mỗi sáng ông dậy lúc sáu giờ, đi bộ trong công viên nửa tiếng trước."],
      ["他吃饭只吃七分饱，而且很少吃甜的东西。", "Ông ăn chỉ no bảy phần, hơn nữa rất ít ăn đồ ngọt."],
      ["晚上他不看手机，十点以前一定睡觉。", "Buổi tối ông không xem điện thoại, nhất định đi ngủ trước mười giờ."],
      ["爷爷常说：“好习惯比什么药都有用。”", "Ông thường nói: “Thói quen tốt hữu ích hơn mọi loại thuốc.”"]
    ],
    qs: [
      { q: "Mỗi sáng ông làm gì đầu tiên?", o: ["Ăn sáng", "Đi bộ trong công viên", "Đọc báo"], a: 1 },
      { q: "Thói quen ăn uống của ông là gì?", o: ["Ăn thật no", "Ăn nhiều đồ ngọt", "Ăn no bảy phần, ít đồ ngọt"], a: 2 },
      { q: "Ông đi ngủ lúc nào?", o: ["Trước 10 giờ", "Sau 11 giờ", "Lúc 12 giờ"], a: 0 }
    ] },

  // ---------- HSK 4 ----------
  { id: "r4-wangluo", lv: "3.0-4", title: "网上购物", vi: "Mua sắm trên mạng",
    lines: [
      ["现在，越来越多的人习惯在网上购物。", "Ngày nay, ngày càng nhiều người quen mua sắm trên mạng."],
      ["网上购物不但方便，而且价格往往比商店便宜。", "Mua sắm online không những tiện lợi mà giá thường rẻ hơn cửa hàng."],
      ["只要动动手指，东西第二天就能送到家门口。", "Chỉ cần động ngón tay, hôm sau đồ đã được giao tận cửa."],
      ["不过，网上购物也有一些问题。", "Tuy nhiên, mua sắm online cũng có một số vấn đề."],
      ["有时候收到的东西跟图片上的不一样，退货也比较麻烦。", "Đôi khi đồ nhận được khác với ảnh, trả hàng cũng khá phiền."],
      ["所以，买东西之前最好先看看别人的评价。", "Vì vậy, trước khi mua tốt nhất nên xem đánh giá của người khác."]
    ],
    qs: [
      { q: "Ưu điểm của mua sắm online được nhắc đến là gì?", o: ["Tiện lợi và thường rẻ hơn", "Chất lượng luôn tốt hơn", "Không bao giờ phải trả hàng"], a: 0 },
      { q: "Vấn đề nào của mua sắm online được nhắc đến?", o: ["Giao hàng quá chậm", "Hàng nhận được có khi khác ảnh", "Giá quá đắt"], a: 1 },
      { q: "Tác giả khuyên điều gì?", o: ["Không nên mua online", "Mua ở cửa hàng", "Xem đánh giá trước khi mua"], a: 2 }
    ] },
  { id: "r4-xuexi", lv: "3.0-4", title: "怎样学好外语", vi: "Làm sao học tốt ngoại ngữ",
    lines: [
      ["很多人觉得学外语很难，其实并不是这样。", "Nhiều người thấy học ngoại ngữ rất khó, thật ra không phải vậy."],
      ["学外语最重要的是坚持，每天学一点儿比一个星期学一次效果好得多。", "Điều quan trọng nhất khi học ngoại ngữ là kiên trì; mỗi ngày học một chút hiệu quả hơn nhiều so với một tuần học một lần."],
      ["另外，要多听多说，不要害怕说错。", "Ngoài ra, phải nghe nhiều nói nhiều, đừng sợ nói sai."],
      ["说错了也没关系，别人一般都能理解你的意思。", "Nói sai cũng không sao, người khác thường vẫn hiểu ý bạn."],
      ["你还可以看外国电影、听外国歌，这样学习会更有意思。", "Bạn còn có thể xem phim, nghe nhạc nước ngoài, như vậy việc học sẽ thú vị hơn."],
      ["总之，只要方法对，谁都能学好外语。", "Tóm lại, chỉ cần phương pháp đúng, ai cũng có thể học tốt ngoại ngữ."]
    ],
    qs: [
      { q: "Theo bài, điều quan trọng nhất khi học ngoại ngữ là gì?", o: ["Năng khiếu", "Kiên trì", "Học thật nhiều trong một lần"], a: 1 },
      { q: "Tác giả nghĩ gì về việc nói sai?", o: ["Nên tránh tuyệt đối", "Không sao, đừng sợ", "Phải luyện viết trước"], a: 1 },
      { q: "Cách nào giúp học thú vị hơn?", o: ["Xem phim, nghe nhạc nước ngoài", "Học thuộc từ điển", "Làm thật nhiều đề"], a: 0 }
    ] },

  // ---------- HSK 5 ----------
  { id: "r5-shouji", lv: "3.0-5", title: "手机与睡眠", vi: "Điện thoại và giấc ngủ",
    lines: [
      ["调查显示，超过一半的年轻人有睡前玩手机的习惯。", "Khảo sát cho thấy hơn một nửa người trẻ có thói quen dùng điện thoại trước khi ngủ."],
      ["他们往往打算只看几分钟，结果一看就是一两个小时。", "Họ thường định chỉ xem vài phút, kết quả là xem một mạch một hai tiếng."],
      ["专家指出，手机屏幕发出的光会影响大脑分泌帮助睡眠的物质。", "Chuyên gia chỉ ra rằng ánh sáng màn hình điện thoại ảnh hưởng đến việc não tiết ra chất giúp ngủ."],
      ["长期下去，不仅会导致失眠，还可能影响第二天的工作效率。", "Kéo dài lâu, không chỉ gây mất ngủ mà còn có thể ảnh hưởng hiệu suất làm việc hôm sau."],
      ["因此，专家建议睡前一个小时尽量不要使用电子产品。", "Vì vậy, chuyên gia khuyên một tiếng trước khi ngủ hạn chế dùng thiết bị điện tử."],
      ["与其躺在床上刷手机，不如读几页书或者听听轻音乐。", "Thay vì nằm trên giường lướt điện thoại, chi bằng đọc vài trang sách hoặc nghe nhạc nhẹ."]
    ],
    qs: [
      { q: "Theo khảo sát, bao nhiêu người trẻ dùng điện thoại trước khi ngủ?", o: ["Khoảng một phần ba", "Hơn một nửa", "Gần như tất cả"], a: 1 },
      { q: "Ánh sáng màn hình gây ra điều gì?", o: ["Ảnh hưởng chất giúp ngủ trong não", "Làm hỏng mắt ngay lập tức", "Giúp ngủ ngon hơn"], a: 0 },
      { q: "Chuyên gia khuyên gì?", o: ["Tắt điện thoại cả ngày", "Một tiếng trước khi ngủ hạn chế thiết bị điện tử", "Chỉ dùng điện thoại trên giường"], a: 1 }
    ] },
  { id: "r5-laojia", lv: "3.0-5", title: "回老家", vi: "Về quê",
    lines: [
      ["大学毕业以后，我留在大城市工作，已经三年没回老家了。", "Tốt nghiệp đại học xong, tôi ở lại thành phố lớn làm việc, đã ba năm chưa về quê."],
      ["今年春节，我终于请了假，坐了十个小时的火车回到了家乡。", "Tết năm nay, cuối cùng tôi xin nghỉ, đi mười tiếng tàu hoả về quê."],
      ["让我吃惊的是，村子的变化非常大。", "Điều khiến tôi ngạc nhiên là ngôi làng thay đổi rất nhiều."],
      ["原来的土路变成了宽阔的水泥路，很多人家还盖起了新房子。", "Con đường đất ngày xưa thành đường xi măng rộng, nhiều nhà còn xây nhà mới."],
      ["然而，年轻人大多去城市打工了，村里只剩下老人和孩子。", "Tuy nhiên, phần lớn người trẻ đã lên thành phố làm việc, trong làng chỉ còn người già và trẻ em."],
      ["看着父母日渐增多的白发，我心里很不是滋味。", "Nhìn tóc bạc của bố mẹ ngày một nhiều, lòng tôi chẳng dễ chịu chút nào."],
      ["我暗暗下了决心，以后一定要常回家看看。", "Tôi thầm quyết tâm, sau này nhất định phải thường xuyên về thăm nhà."]
    ],
    qs: [
      { q: "Người viết đã bao lâu không về quê?", o: ["Một năm", "Ba năm", "Mười năm"], a: 1 },
      { q: "Thay đổi nào của làng được nhắc đến?", o: ["Đường đất thành đường xi măng", "Làng có sân bay", "Người trẻ quay về làng"], a: 0 },
      { q: "Cuối bài, người viết quyết tâm điều gì?", o: ["Chuyển về quê sống", "Đưa bố mẹ lên thành phố", "Thường xuyên về thăm nhà"], a: 2 }
    ] },
  { id: "r5-gongxiang", lv: "3.0-5", title: "共享单车", vi: "Xe đạp công cộng",
    lines: [
      ["几年前，共享单车突然出现在中国各大城市的街头。", "Vài năm trước, xe đạp chia sẻ đột nhiên xuất hiện trên phố khắp các thành phố lớn ở Trung Quốc."],
      ["用户只要用手机扫一下二维码，就能把车骑走，到了目的地随时可以停下。", "Người dùng chỉ cần quét mã QR bằng điện thoại là có thể lấy xe đi, đến nơi có thể dừng bất cứ lúc nào."],
      ["这种方式既方便又环保，很快受到了大家的欢迎。", "Cách này vừa tiện lợi vừa thân thiện môi trường, nhanh chóng được mọi người ưa chuộng."],
      ["但是，随着车辆越来越多，乱停乱放的问题也越来越严重。", "Nhưng khi xe ngày càng nhiều, vấn đề đỗ bừa bãi cũng ngày càng nghiêm trọng."],
      ["为此，很多城市划出了专门的停车区域，并对违规停车的用户进行处罚。", "Vì thế, nhiều thành phố vạch khu vực đỗ xe riêng và phạt người dùng đỗ sai quy định."],
      ["可见，一项新事物要健康发展，离不开每个人的自觉。", "Có thể thấy, một điều mới muốn phát triển lành mạnh không thể thiếu ý thức của mỗi người."]
    ],
    qs: [
      { q: "Làm sao để dùng xe đạp chia sẻ?", o: ["Mua thẻ ở trạm", "Quét mã QR bằng điện thoại", "Gọi điện đặt trước"], a: 1 },
      { q: "Vấn đề nào xuất hiện khi xe nhiều lên?", o: ["Đỗ xe bừa bãi", "Giá thuê tăng cao", "Thiếu xe"], a: 0 },
      { q: "Ý chính câu cuối là gì?", o: ["Nên cấm xe đạp chia sẻ", "Điều mới cần ý thức của mọi người để phát triển tốt", "Chính phủ phải quản lý tất cả"], a: 1 }
    ] },

  // ---------- HSK 6 ----------
  { id: "r6-manshenghuo", lv: "3.0-6", title: "慢生活", vi: "Sống chậm",
    lines: [
      ["在快节奏的现代社会中，“慢生活”这一理念正逐渐受到人们的青睐。", "Trong xã hội hiện đại nhịp độ nhanh, quan niệm “sống chậm” đang dần được mọi người ưa chuộng."],
      ["所谓慢生活，并不是提倡懒惰或者拖延，而是主张放慢脚步，用心感受生活。", "Cái gọi là sống chậm không phải cổ vũ lười biếng hay trì hoãn, mà là chủ trương chậm bước lại, dùng tâm cảm nhận cuộc sống."],
      ["许多人整天忙于工作，却忽略了身边的家人和朋友，甚至连自己的情绪都无暇顾及。", "Nhiều người cả ngày bận công việc mà bỏ quên gia đình, bạn bè bên cạnh, thậm chí chẳng có thời gian để ý đến cảm xúc của chính mình."],
      ["慢生活的倡导者认为，与其盲目追求效率，不如学会享受过程。", "Những người ủng hộ sống chậm cho rằng thay vì mù quáng chạy theo hiệu suất, chi bằng học cách tận hưởng quá trình."],
      ["比如，亲手做一顿饭、陪孩子散一次步、认真读完一本书。", "Ví dụ, tự tay nấu một bữa cơm, đi dạo cùng con một lần, chăm chú đọc hết một quyển sách."],
      ["当然，慢生活并非适合每一个人，关键在于找到适合自己的节奏。", "Tất nhiên sống chậm không phù hợp với mọi người; mấu chốt là tìm ra nhịp sống hợp với bản thân."]
    ],
    qs: [
      { q: "Theo bài, “sống chậm” là gì?", o: ["Lười biếng, trì hoãn công việc", "Chậm bước lại, dùng tâm cảm nhận cuộc sống", "Bỏ việc về quê"], a: 1 },
      { q: "Người ủng hộ sống chậm cho rằng nên làm gì?", o: ["Theo đuổi hiệu suất tối đa", "Học cách tận hưởng quá trình", "Làm việc nhiều hơn"], a: 1 },
      { q: "Câu cuối nhấn mạnh điều gì?", o: ["Ai cũng phải sống chậm", "Tìm nhịp sống phù hợp với bản thân", "Sống chậm là sai"], a: 1 }
    ] },
  { id: "r6-yuedu", lv: "3.0-6", title: "碎片化阅读", vi: "Đọc phân mảnh",
    lines: [
      ["随着智能手机的普及，碎片化阅读已成为许多人获取信息的主要方式。", "Cùng với sự phổ biến của điện thoại thông minh, đọc phân mảnh đã trở thành cách tiếp nhận thông tin chủ yếu của nhiều người."],
      ["人们利用等车、排队的零碎时间浏览新闻和短文，看似充分利用了时间。", "Người ta tận dụng thời gian vụn vặt lúc chờ xe, xếp hàng để lướt tin tức và bài ngắn, tưởng như đã tận dụng tốt thời gian."],
      ["然而，有学者指出，这种阅读方式获得的知识往往零散而浅显，难以形成完整的体系。", "Tuy nhiên, có học giả chỉ ra rằng kiến thức thu được theo cách này thường rời rạc và nông cạn, khó hình thành hệ thống hoàn chỉnh."],
      ["更值得警惕的是，长期依赖碎片化阅读，可能会削弱人的专注力和深度思考能力。", "Đáng cảnh giác hơn là, phụ thuộc lâu dài vào đọc phân mảnh có thể làm suy giảm khả năng tập trung và tư duy sâu."],
      ["当然，碎片化阅读也并非一无是处，它能帮助人们迅速了解时事。", "Tất nhiên, đọc phân mảnh cũng không phải vô dụng; nó giúp người ta nhanh chóng nắm bắt thời sự."],
      ["关键在于把握好分寸，将碎片化阅读与系统性阅读结合起来。", "Mấu chốt là giữ chừng mực, kết hợp đọc phân mảnh với đọc có hệ thống."]
    ],
    qs: [
      { q: "Học giả lo ngại điều gì ở đọc phân mảnh?", o: ["Tốn quá nhiều tiền", "Kiến thức rời rạc, nông cạn", "Không đọc được tin tức"], a: 1 },
      { q: "Tác hại lâu dài được nhắc đến là gì?", o: ["Suy giảm khả năng tập trung và tư duy sâu", "Hỏng điện thoại", "Mất ngủ"], a: 0 },
      { q: "Quan điểm cuối cùng của tác giả là gì?", o: ["Phải bỏ hẳn đọc phân mảnh", "Chỉ nên đọc phân mảnh", "Kết hợp đọc phân mảnh và đọc hệ thống"], a: 2 }
    ] },
  { id: "r6-chengshi", lv: "3.0-6", title: "城市里的绿色", vi: "Màu xanh trong thành phố",
    lines: [
      ["过去几十年里，城市规模不断扩大，高楼大厦拔地而起。", "Mấy chục năm qua, quy mô đô thị không ngừng mở rộng, nhà cao tầng mọc lên san sát."],
      ["与此同时，城市中的绿地却在逐年减少，热岛效应日益明显。", "Đồng thời, diện tích cây xanh trong thành phố lại giảm dần qua từng năm, hiệu ứng đảo nhiệt ngày càng rõ rệt."],
      ["为了改善居住环境，不少城市开始推行“屋顶花园”和“垂直绿化”。", "Để cải thiện môi trường sống, nhiều thành phố bắt đầu triển khai “vườn trên mái” và “phủ xanh thẳng đứng”."],
      ["这些措施不仅能够降低室内温度，还能吸收噪音、净化空气。", "Những biện pháp này không chỉ hạ nhiệt độ trong nhà mà còn hấp thụ tiếng ồn, làm sạch không khí."],
      ["尽管前期投入较大，但从长远来看，其经济效益和社会效益都十分可观。", "Mặc dù đầu tư ban đầu khá lớn, nhưng về lâu dài, hiệu quả kinh tế và xã hội đều rất đáng kể."],
      ["可见，城市发展与环境保护并非对立，二者完全可以兼顾。", "Có thể thấy, phát triển đô thị và bảo vệ môi trường không hề đối lập, hoàn toàn có thể dung hoà cả hai."]
    ],
    qs: [
      { q: "Vấn đề nào xuất hiện khi thành phố mở rộng?", o: ["Diện tích cây xanh giảm, hiệu ứng đảo nhiệt rõ hơn", "Dân số giảm", "Nhà cao tầng bị phá"], a: 0 },
      { q: "“Vườn trên mái” mang lại lợi ích gì?", o: ["Chỉ để trang trí", "Hạ nhiệt, giảm ồn, làm sạch không khí", "Tăng giá nhà"], a: 1 },
      { q: "Kết luận của bài là gì?", o: ["Phát triển đô thị và bảo vệ môi trường có thể dung hoà", "Nên ngừng xây nhà cao tầng", "Bảo vệ môi trường quá tốn kém"], a: 0 }
    ] }
);

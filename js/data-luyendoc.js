// ============================================================
// BÀI LUYỆN ĐỌC HSK 1–4 (chuẩn 3.0)
// Mỗi bài: id, lv (cấp độ), title (tiếng Trung), vi (tên tiếng Việt),
//          lines: [[câu tiếng Trung, bản dịch], …], qs: câu hỏi đọc hiểu { q, o: [lựa chọn], a: số thứ tự đáp án đúng }
// Pinyin được tạo tự động khi đọc (thư viện pinyin-pro), nên không cần gõ tay.
// Thêm bài mới: copy một bài, đổi id (không trùng) và nội dung.
// ============================================================
window.READINGS = [
  // ---------- HSK 1 ----------
  { id: "r1-jia", lv: "3.0-1", title: "我的家", vi: "Gia đình tôi",
    lines: [
      ["我叫李明，我是学生。", "Tôi tên là Lý Minh, tôi là học sinh."],
      ["我家有四口人：爸爸、妈妈、姐姐和我。", "Nhà tôi có bốn người: bố, mẹ, chị gái và tôi."],
      ["爸爸是医生，他在医院工作。", "Bố là bác sĩ, bố làm việc ở bệnh viện."],
      ["妈妈是老师，她很喜欢她的学生。", "Mẹ là giáo viên, mẹ rất quý học sinh của mình."],
      ["姐姐是大学生，她在北京上大学。", "Chị gái là sinh viên, chị học đại học ở Bắc Kinh."],
      ["我很爱我的家。", "Tôi rất yêu gia đình mình."]
    ],
    qs: [
      { q: "Bố của Lý Minh làm nghề gì?", o: ["Giáo viên", "Bác sĩ", "Sinh viên"], a: 1 },
      { q: "Chị gái học đại học ở đâu?", o: ["Bắc Kinh", "Thượng Hải", "Hà Nội"], a: 0 },
      { q: "Nhà Lý Minh có mấy người?", o: ["Ba người", "Năm người", "Bốn người"], a: 2 }
    ] },
  { id: "r1-xingqitian", lv: "3.0-1", title: "今天是星期天", vi: "Hôm nay là Chủ nhật",
    lines: [
      ["今天是星期天，天气很好。", "Hôm nay là Chủ nhật, thời tiết rất đẹp."],
      ["上午，我和朋友去商店买东西。", "Buổi sáng, tôi và bạn đi cửa hàng mua đồ."],
      ["我买了一件衣服，朋友买了一些水果。", "Tôi mua một bộ quần áo, bạn tôi mua ít hoa quả."],
      ["中午，我们在饭馆吃饭。", "Buổi trưa, chúng tôi ăn cơm ở quán."],
      ["下午，我回家看电视。", "Buổi chiều, tôi về nhà xem tivi."],
      ["晚上，我给妈妈打电话。", "Buổi tối, tôi gọi điện cho mẹ."]
    ],
    qs: [
      { q: "Buổi sáng họ đi đâu?", o: ["Quán ăn", "Cửa hàng", "Trường học"], a: 1 },
      { q: "Người bạn mua gì?", o: ["Hoa quả", "Quần áo", "Sách"], a: 0 },
      { q: "Buổi tối nhân vật “tôi” làm gì?", o: ["Xem tivi", "Đi ngủ", "Gọi điện cho mẹ"], a: 2 }
    ] },
  { id: "r1-pengyou", lv: "3.0-1", title: "我的朋友", vi: "Bạn của tôi",
    lines: [
      ["这是我的朋友，她叫王小月。", "Đây là bạn tôi, cô ấy tên là Vương Tiểu Nguyệt."],
      ["她是中国人，今年二十岁。", "Cô ấy là người Trung Quốc, năm nay hai mươi tuổi."],
      ["她喜欢喝茶，不喜欢喝咖啡。", "Cô ấy thích uống trà, không thích uống cà phê."],
      ["我们都是学生，我们一起学习。", "Chúng tôi đều là sinh viên, chúng tôi học cùng nhau."],
      ["她的汉字写得很好看。", "Chữ Hán cô ấy viết rất đẹp."],
      ["明天她来我家吃饭。", "Ngày mai cô ấy đến nhà tôi ăn cơm."]
    ],
    qs: [
      { q: "Vương Tiểu Nguyệt bao nhiêu tuổi?", o: ["18 tuổi", "20 tuổi", "22 tuổi"], a: 1 },
      { q: "Cô ấy thích uống gì?", o: ["Cà phê", "Nước hoa quả", "Trà"], a: 2 },
      { q: "Ngày mai cô ấy sẽ làm gì?", o: ["Đến nhà “tôi” ăn cơm", "Đi Bắc Kinh", "Đi làm"], a: 0 }
    ] },

  // ---------- HSK 2 ----------
  { id: "r2-jichang", lv: "3.0-2", title: "去机场", vi: "Ra sân bay",
    lines: [
      ["明天我要去北京旅游。", "Ngày mai tôi sẽ đi du lịch Bắc Kinh."],
      ["我的飞机是早上九点的，所以我要早点儿出门。", "Máy bay của tôi lúc chín giờ sáng, nên tôi phải ra khỏi nhà sớm."],
      ["我家离机场有点儿远，坐地铁要一个小时。", "Nhà tôi hơi xa sân bay, đi tàu điện ngầm mất một tiếng."],
      ["我想七点打车去，这样快一点儿。", "Tôi muốn bảy giờ bắt taxi đi, như vậy nhanh hơn một chút."],
      ["机票我已经买好了。", "Vé máy bay tôi đã mua xong rồi."],
      ["希望明天是晴天！", "Hy vọng ngày mai trời nắng!"]
    ],
    qs: [
      { q: "Máy bay cất cánh lúc mấy giờ?", o: ["7 giờ sáng", "9 giờ sáng", "10 giờ sáng"], a: 1 },
      { q: "Nhân vật định ra sân bay bằng gì?", o: ["Taxi", "Tàu điện ngầm", "Xe buýt"], a: 0 },
      { q: "Đi tàu điện ngầm ra sân bay mất bao lâu?", o: ["Nửa tiếng", "Hai tiếng", "Một tiếng"], a: 2 }
    ] },
  { id: "r2-shengbing", lv: "3.0-2", title: "我生病了", vi: "Tôi bị ốm",
    lines: [
      ["昨天晚上我觉得很不舒服，头很疼。", "Tối hôm qua tôi thấy rất khó chịu, đầu rất đau."],
      ["今天早上我没去上班。", "Sáng nay tôi không đi làm."],
      ["妈妈让我去医院看医生。", "Mẹ bảo tôi đi bệnh viện khám bác sĩ."],
      ["医生说我生病了，要多喝水，多休息。", "Bác sĩ nói tôi bị ốm, phải uống nhiều nước, nghỉ ngơi nhiều."],
      ["我在医院旁边的药店买了药。", "Tôi mua thuốc ở hiệu thuốc cạnh bệnh viện."],
      ["吃完药，我睡了一个下午，现在好多了。", "Uống thuốc xong, tôi ngủ cả buổi chiều, bây giờ đỡ nhiều rồi."]
    ],
    qs: [
      { q: "Tối qua nhân vật bị làm sao?", o: ["Đau chân", "Đau đầu", "Đau bụng"], a: 1 },
      { q: "Ai bảo nhân vật đi bệnh viện?", o: ["Mẹ", "Bố", "Đồng nghiệp"], a: 0 },
      { q: "Nhân vật mua thuốc ở đâu?", o: ["Siêu thị", "Trong bệnh viện", "Hiệu thuốc cạnh bệnh viện"], a: 2 }
    ] },
  { id: "r2-aihao", lv: "3.0-2", title: "我的爱好", vi: "Sở thích của tôi",
    lines: [
      ["我有很多爱好，我最喜欢的是踢足球。", "Tôi có nhiều sở thích, thích nhất là đá bóng."],
      ["每个星期六下午，我都和同学去学校踢球。", "Chiều thứ Bảy nào tôi cũng cùng bạn học đến trường đá bóng."],
      ["我妹妹不喜欢运动，她的爱好是画画儿。", "Em gái tôi không thích thể thao, sở thích của em là vẽ tranh."],
      ["她画得很好，老师说她的画很好看。", "Em vẽ rất giỏi, cô giáo nói tranh của em rất đẹp."],
      ["晚上我们有时一起上网看电影。", "Buổi tối thỉnh thoảng chúng tôi cùng lên mạng xem phim."]
    ],
    qs: [
      { q: "Nhân vật thích gì nhất?", o: ["Vẽ tranh", "Đá bóng", "Bơi"], a: 1 },
      { q: "Họ đá bóng khi nào?", o: ["Chiều thứ Bảy", "Sáng Chủ nhật", "Tối thứ Sáu"], a: 0 },
      { q: "Sở thích của em gái là gì?", o: ["Hát", "Chạy bộ", "Vẽ tranh"], a: 2 }
    ] },

  // ---------- HSK 3 ----------
  { id: "r3-banjia", lv: "3.0-3", title: "搬家", vi: "Chuyển nhà",
    lines: [
      ["上个月我搬家了，新房子离公司很近。", "Tháng trước tôi chuyển nhà, nhà mới rất gần công ty."],
      ["以前我每天要坐一个多小时的地铁，现在走路十分钟就到了。", "Trước đây mỗi ngày tôi phải đi tàu điện ngầm hơn một tiếng, bây giờ đi bộ mười phút là đến."],
      ["新房子不大，但是很干净，也很安静。", "Nhà mới không rộng nhưng rất sạch sẽ và yên tĩnh."],
      ["小区里有一个小公园，周末很多老人在那儿锻炼身体。", "Trong khu nhà có một công viên nhỏ, cuối tuần nhiều người già tập thể dục ở đó."],
      ["我的邻居是一对年轻的夫妻，他们很热情，还帮我搬了东西。", "Hàng xóm của tôi là một đôi vợ chồng trẻ, họ rất nhiệt tình, còn giúp tôi chuyển đồ."],
      ["我对新的生活非常满意。", "Tôi rất hài lòng với cuộc sống mới."]
    ],
    qs: [
      { q: "Vì sao nhân vật hài lòng với nhà mới?", o: ["Nhà rất rộng", "Gần công ty, sạch sẽ và yên tĩnh", "Giá thuê rẻ"], a: 1 },
      { q: "Bây giờ nhân vật đi làm mất bao lâu?", o: ["10 phút đi bộ", "Hơn 1 tiếng đi tàu điện", "30 phút đi xe buýt"], a: 0 },
      { q: "Hàng xóm của nhân vật là ai?", o: ["Một ông lão", "Một sinh viên", "Một đôi vợ chồng trẻ"], a: 2 }
    ] },
  { id: "r3-laoshi", lv: "3.0-3", title: "我的汉语老师", vi: "Cô giáo tiếng Trung của tôi",
    lines: [
      ["我的汉语老师姓张，她是北方人。", "Cô giáo tiếng Trung của tôi họ Trương, cô là người miền Bắc (Trung Quốc)."],
      ["张老师上课非常认真，讲得也很清楚。", "Cô Trương dạy rất nghiêm túc, giảng cũng rất rõ ràng."],
      ["她常常给我们讲中国的文化和历史。", "Cô thường kể cho chúng tôi về văn hoá và lịch sử Trung Quốc."],
      ["刚开始学汉语的时候，我觉得汉字特别难。", "Lúc mới bắt đầu học tiếng Trung, tôi thấy chữ Hán đặc biệt khó."],
      ["张老师告诉我，只要每天练习，就一定能学好。", "Cô Trương bảo tôi, chỉ cần luyện tập mỗi ngày thì nhất định sẽ học tốt."],
      ["现在我的汉语水平越来越高了，我非常感谢她。", "Bây giờ trình độ tiếng Trung của tôi ngày càng cao, tôi rất biết ơn cô."]
    ],
    qs: [
      { q: "Cô Trương là người vùng nào?", o: ["Miền Nam Trung Quốc", "Miền Bắc Trung Quốc", "Việt Nam"], a: 1 },
      { q: "Lúc mới học, nhân vật thấy phần nào khó?", o: ["Chữ Hán", "Ngữ pháp", "Phát âm"], a: 0 },
      { q: "Cô Trương khuyên điều gì?", o: ["Xem nhiều phim", "Đi du học", "Luyện tập mỗi ngày"], a: 2 }
    ] },
  { id: "r3-pashan", lv: "3.0-3", title: "周末去爬山", vi: "Cuối tuần đi leo núi",
    lines: [
      ["这个周末天气不错，我和同事打算去爬山。", "Cuối tuần này thời tiết đẹp, tôi và đồng nghiệp định đi leo núi."],
      ["我们早上七点在公司门口见面，然后一起坐车出发。", "Bảy giờ sáng chúng tôi gặp nhau trước cổng công ty, sau đó cùng đi xe xuất phát."],
      ["山不太高，爬到山上大概需要两个小时。", "Núi không cao lắm, leo lên đỉnh mất khoảng hai tiếng."],
      ["山上很凉快，还能看见远处的城市。", "Trên núi rất mát mẻ, còn có thể nhìn thấy thành phố ở xa."],
      ["我们要带一些面包和水，中午在山上吃饭。", "Chúng tôi sẽ mang theo ít bánh mì và nước, buổi trưa ăn trên núi."],
      ["如果下雨的话，我们就去看电影。", "Nếu trời mưa thì chúng tôi sẽ đi xem phim."]
    ],
    qs: [
      { q: "Họ hẹn gặp nhau ở đâu?", o: ["Trước cổng công ty", "Dưới chân núi", "Ga tàu"], a: 0 },
      { q: "Leo lên núi mất khoảng bao lâu?", o: ["Một tiếng", "Hai tiếng", "Ba tiếng"], a: 1 },
      { q: "Nếu trời mưa họ sẽ làm gì?", o: ["Vẫn đi leo núi", "Ở nhà", "Đi xem phim"], a: 2 }
    ] },

  // ---------- HSK 4 ----------
  { id: "r4-wanggou", lv: "3.0-4", title: "网上购物", vi: "Mua sắm trên mạng",
    lines: [
      ["随着互联网的发展，越来越多的人喜欢在网上购物。", "Cùng với sự phát triển của internet, ngày càng nhiều người thích mua sắm trên mạng."],
      ["网购的好处很多：不用出门，价格往往比商店便宜，而且商品的种类非常丰富。", "Mua hàng trên mạng có nhiều lợi ích: không phải ra khỏi nhà, giá thường rẻ hơn cửa hàng, hơn nữa chủng loại hàng rất phong phú."],
      ["现在快递也很方便，一般两三天就能收到。", "Bây giờ chuyển phát nhanh cũng rất tiện, thường hai ba ngày là nhận được."],
      ["但是网购也有坏处。", "Nhưng mua hàng trên mạng cũng có mặt hại."],
      ["有时候收到的商品和图片上的不一样，质量也不太好。", "Có lúc hàng nhận được không giống trong ảnh, chất lượng cũng không tốt lắm."],
      ["所以买东西之前，最好先仔细了解一下商品的情况。", "Vì vậy trước khi mua đồ, tốt nhất nên tìm hiểu kỹ về sản phẩm."]
    ],
    qs: [
      { q: "Điều nào KHÔNG phải là lợi ích của mua hàng trên mạng theo bài?", o: ["Không cần ra khỏi nhà", "Giá thường rẻ hơn", "Chất lượng luôn tốt hơn"], a: 2 },
      { q: "Thường bao lâu thì nhận được hàng?", o: ["Hai ba ngày", "Một tuần", "Ngay trong ngày"], a: 0 },
      { q: "Bài khuyên nên làm gì trước khi mua?", o: ["Hỏi bạn bè", "Tìm hiểu kỹ sản phẩm", "Chỉ mua ở cửa hàng"], a: 1 }
    ] },
  { id: "r4-mianshi", lv: "3.0-4", title: "我的第一次面试", vi: "Buổi phỏng vấn đầu tiên",
    lines: [
      ["大学毕业以后，我参加了第一次面试。", "Sau khi tốt nghiệp đại học, tôi tham gia buổi phỏng vấn đầu tiên."],
      ["那天我特别紧张，提前半个小时就到了公司。", "Hôm đó tôi đặc biệt căng thẳng, đến công ty sớm trước nửa tiếng."],
      ["面试的时候，经理问了我很多问题，比如我的专业、经验和以后的打算。", "Lúc phỏng vấn, giám đốc hỏi tôi rất nhiều câu, ví dụ chuyên ngành, kinh nghiệm và dự định sau này."],
      ["虽然我没有什么工作经验，但是我把自己的想法都说得很清楚。", "Tuy tôi gần như không có kinh nghiệm làm việc, nhưng tôi đã trình bày rõ ràng mọi suy nghĩ của mình."],
      ["一个星期以后，我收到了公司的通知，他们决定让我去上班。", "Một tuần sau, tôi nhận được thông báo của công ty, họ quyết định nhận tôi vào làm."],
      ["这次经历让我明白：只要认真准备，就没有什么好怕的。", "Lần trải nghiệm này giúp tôi hiểu: chỉ cần chuẩn bị nghiêm túc thì chẳng có gì phải sợ."]
    ],
    qs: [
      { q: "Nhân vật đến công ty sớm bao lâu?", o: ["Mười phút", "Nửa tiếng", "Một tiếng"], a: 1 },
      { q: "Nhân vật có nhiều kinh nghiệm làm việc không?", o: ["Gần như không có", "Có rất nhiều", "Có ba năm"], a: 0 },
      { q: "Kết quả buổi phỏng vấn thế nào?", o: ["Bị từ chối", "Chưa có kết quả", "Được nhận vào làm"], a: 2 }
    ] },
  { id: "r4-huanjing", lv: "3.0-4", title: "保护环境", vi: "Bảo vệ môi trường",
    lines: [
      ["现在，环境污染已经成为一个严重的问题。", "Hiện nay, ô nhiễm môi trường đã trở thành một vấn đề nghiêm trọng."],
      ["很多城市的空气质量越来越差，河里的水也不干净了。", "Chất lượng không khí ở nhiều thành phố ngày càng kém, nước sông cũng không còn sạch."],
      ["保护环境不只是别人的事，也是我们每个人的责任。", "Bảo vệ môi trường không chỉ là việc của người khác mà còn là trách nhiệm của mỗi chúng ta."],
      ["在日常生活中，我们可以做很多事情，比如少用塑料袋、节约用水、出门坐公交车。", "Trong cuộc sống hằng ngày, chúng ta có thể làm nhiều việc, ví dụ dùng ít túi nhựa, tiết kiệm nước, ra ngoài thì đi xe buýt."],
      ["虽然这些都是小事，但是如果大家都这样做，就能起到很大的作用。", "Tuy đều là việc nhỏ, nhưng nếu mọi người đều làm như vậy thì sẽ có tác dụng rất lớn."]
    ],
    qs: [
      { q: "Theo bài, bảo vệ môi trường là trách nhiệm của ai?", o: ["Chỉ của nhà nước", "Của mỗi người", "Của các nhà khoa học"], a: 1 },
      { q: "Việc nào KHÔNG được nhắc tới trong bài?", o: ["Dùng ít túi nhựa", "Tiết kiệm nước", "Trồng thêm cây"], a: 2 },
      { q: "Ý chính của câu cuối là gì?", o: ["Việc nhỏ cũng có tác dụng lớn nếu ai cũng làm", "Ô nhiễm không thể giải quyết", "Chỉ cần đi xe buýt là đủ"], a: 0 }
    ] }
];

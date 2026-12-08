// ============================================================
// BOT TRÒ CHUYỆN THEO CHỦ ĐỀ — kịch bản soạn sẵn (không phải AI)
// Mỗi chủ đề là một chuỗi lượt. Mỗi lượt:
//   bot:     [câu tiếng Trung, nghĩa tiếng Việt] — bot nói
//   replies: các câu trả lời gợi ý [tiếng Trung, tiếng Việt]
//   keys:    nếu học viên tự gõ, câu có chứa MỘT trong các từ này là được chấp nhận
// end: lời chào kết thúc chủ đề.
// Muốn thêm chủ đề: copy một khối { id, title, ... } rồi sửa nội dung.
// ============================================================
window.CHATBOT = {
  1: [
    {
      id: "c1-intro", title: "Tự giới thiệu", icon: "👋",
      steps: [
        { bot: ["你好！我叫小月。你叫什么名字？", "Chào bạn! Mình tên Tiểu Nguyệt. Bạn tên gì?"],
          replies: [["你好！我叫阿明。", "Chào bạn! Mình tên A Minh."], ["你好，我叫小兰。", "Chào bạn, mình tên Tiểu Lan."]], keys: ["我叫", "名字"] },
        { bot: ["认识你很高兴！你是哪国人？", "Rất vui được quen bạn! Bạn là người nước nào?"],
          replies: [["我是越南人。", "Mình là người Việt Nam."], ["我是中国人。", "Mình là người Trung Quốc."]], keys: ["人", "越南", "中国"] },
        { bot: ["你今年多大？", "Năm nay bạn bao nhiêu tuổi?"],
          replies: [["我今年二十岁。", "Năm nay mình hai mươi tuổi."], ["我十八岁。", "Mình mười tám tuổi."]], keys: ["岁"] },
        { bot: ["你家有几口人？", "Nhà bạn có mấy người?"],
          replies: [["我家有四口人。", "Nhà mình có bốn người."], ["我家有三口人：爸爸、妈妈和我。", "Nhà mình có ba người: bố, mẹ và mình."]], keys: ["口人", "有"] },
        { bot: ["你喜欢做什么？", "Bạn thích làm gì?"],
          replies: [["我喜欢看书。", "Mình thích đọc sách."], ["我喜欢听音乐。", "Mình thích nghe nhạc."]], keys: ["喜欢"] }
      ],
      end: ["我也很喜欢！很高兴认识你，再见！", "Mình cũng rất thích! Rất vui được quen bạn, tạm biệt!"]
    },
    {
      id: "c1-shop", title: "Đi mua đồ", icon: "🛒",
      steps: [
        { bot: ["你好！你想买什么？", "Xin chào! Bạn muốn mua gì?"],
          replies: [["我想买苹果。", "Tôi muốn mua táo."], ["我想买一个杯子。", "Tôi muốn mua một cái cốc."]], keys: ["买", "要"] },
        { bot: ["好的。你要几个？", "Được. Bạn lấy mấy cái?"],
          replies: [["我要三个。", "Tôi lấy ba cái."], ["一个。", "Một cái."]], keys: ["个", "一", "两", "三", "四", "五"] },
        { bot: ["一共十五块。", "Tổng cộng mười lăm đồng."],
          replies: [["太贵了！十块，可以吗？", "Đắt quá! Mười đồng được không?"], ["好的，给你钱。", "Được, gửi bạn tiền."]], keys: ["贵", "好", "钱", "块", "可以"] },
        { bot: ["好吧，十二块。你还要别的吗？", "Thôi được, mười hai đồng. Bạn còn cần gì nữa không?"],
          replies: [["不要了，谢谢。", "Không cần nữa, cảm ơn."], ["我还想买一杯茶。", "Tôi còn muốn mua một cốc trà."]], keys: ["不要", "还", "谢谢", "要"] }
      ],
      end: ["谢谢你！再见！", "Cảm ơn bạn! Tạm biệt!"]
    }
  ],
  2: [
    {
      id: "c2-food", title: "Gọi món ở nhà hàng", icon: "🍜",
      steps: [
        { bot: ["欢迎光临！请问几位？", "Hoan nghênh quý khách! Xin hỏi mấy người ạ?"],
          replies: [["两位。", "Hai người."], ["就我一个人。", "Chỉ mình tôi thôi."]], keys: ["位", "个人", "一", "两", "三"] },
        { bot: ["这是菜单。您想吃点儿什么？", "Đây là thực đơn. Quý khách muốn ăn gì?"],
          replies: [["我要一碗牛肉面。", "Tôi muốn một bát mì bò."], ["有什么好吃的菜？", "Có món nào ngon không?"]], keys: ["要", "吃", "面", "菜", "米饭", "饺子"] },
        { bot: ["我们的饺子很有名，要不要试试？", "Sủi cảo của chúng tôi rất nổi tiếng, có muốn thử không?"],
          replies: [["好啊，来一盘饺子。", "Được, cho một đĩa sủi cảo."], ["不用了，我不太饿。", "Thôi, tôi không đói lắm."]], keys: ["好", "要", "不用", "不"] },
        { bot: ["您喝点儿什么？", "Quý khách uống gì ạ?"],
          replies: [["给我一杯茶吧。", "Cho tôi một cốc trà."], ["一瓶啤酒。", "Một chai bia."]], keys: ["茶", "水", "咖啡", "啤酒", "喝", "果汁"] },
        { bot: ["菜来了，请慢用！味道怎么样？", "Món ăn đây, chúc ngon miệng! Mùi vị thế nào?"],
          replies: [["非常好吃！", "Rất ngon!"], ["有点儿辣，但是很好吃。", "Hơi cay nhưng rất ngon."]], keys: ["好吃", "辣", "不错", "好"] },
        { bot: ["您还需要别的吗？", "Quý khách cần thêm gì nữa không?"],
          replies: [["不要了，服务员，买单！", "Không cần nữa, phục vụ ơi, tính tiền!"], ["可以用手机付钱吗？", "Có thể trả bằng điện thoại không?"]], keys: ["买单", "付", "结账", "不要", "钱"] }
      ],
      end: ["一共八十五块。谢谢，欢迎下次再来！", "Tổng cộng tám mươi lăm đồng. Cảm ơn, hẹn gặp lại lần sau!"]
    },
    {
      id: "c2-road", title: "Hỏi đường", icon: "🧭",
      steps: [
        { bot: ["你好！你需要帮忙吗？", "Chào bạn! Bạn cần giúp gì không?"],
          replies: [["请问，火车站怎么走？", "Xin hỏi, đến ga tàu đi thế nào?"], ["请问，附近有医院吗？", "Xin hỏi, gần đây có bệnh viện không?"]], keys: ["怎么走", "在哪儿", "请问", "有"] },
        { bot: ["往前走，到第二个路口往右拐。", "Đi thẳng, đến ngã tư thứ hai thì rẽ phải."],
          replies: [["离这儿远吗？", "Cách đây có xa không?"], ["是往右拐吗？", "Là rẽ phải à?"]], keys: ["远", "右", "左", "吗"] },
        { bot: ["不太远，走路大概十分钟。", "Không xa lắm, đi bộ khoảng mười phút."],
          replies: [["可以坐公共汽车吗？", "Có thể đi xe buýt không?"], ["好的，我走过去。", "Được, tôi đi bộ qua."]], keys: ["坐", "车", "走", "打车"] },
        { bot: ["可以坐三路公共汽车，坐两站就到了。", "Có thể đi xe buýt số 3, đi hai bến là đến."],
          replies: [["太好了，谢谢你！", "Tốt quá, cảm ơn bạn!"], ["车站在哪儿？", "Bến xe ở đâu?"]], keys: ["谢谢", "哪儿", "好"] }
      ],
      end: ["不客气！路上小心！", "Không có gì! Đi đường cẩn thận nhé!"]
    }
  ],
  3: [
    {
      id: "c3-weekend", title: "Kế hoạch cuối tuần", icon: "📅",
      steps: [
        { bot: ["这个周末你打算做什么？", "Cuối tuần này bạn định làm gì?"],
          replies: [["我打算去爬山。", "Mình định đi leo núi."], ["我还没想好，你呢？", "Mình chưa nghĩ ra, còn bạn?"]], keys: ["打算", "想", "去", "你呢"] },
        { bot: ["我想去公园骑自行车。你想一起去吗？", "Mình muốn đi công viên đạp xe. Bạn muốn đi cùng không?"],
          replies: [["好啊！我们几点见面？", "Được đấy! Mấy giờ mình gặp nhau?"], ["我很想去，可是周六我要复习。", "Mình rất muốn đi nhưng thứ Bảy mình phải ôn bài."]], keys: ["好", "想", "可是", "一起", "几点"] },
        { bot: ["那我们周日上午九点在公园门口见面，怎么样？", "Vậy chủ nhật chín giờ sáng mình gặp ở cổng công viên, được không?"],
          replies: [["没问题！", "Không vấn đề gì!"], ["九点有点儿早，十点吧。", "Chín giờ hơi sớm, mười giờ nhé."]], keys: ["问题", "好", "点", "行", "可以"] },
        { bot: ["听说周日可能会下雨，如果下雨怎么办？", "Nghe nói chủ nhật có thể mưa, nếu mưa thì làm sao?"],
          replies: [["如果下雨，我们就去看电影吧。", "Nếu mưa thì mình đi xem phim nhé."], ["下雨的话，就在家休息。", "Mưa thì ở nhà nghỉ ngơi."]], keys: ["如果", "的话", "就", "电影", "下雨"] },
        { bot: ["好主意！要不要叫上小王？", "Ý hay! Có muốn rủ cả Tiểu Vương không?"],
          replies: [["当然！人多更热闹。", "Tất nhiên! Đông người càng vui."], ["他最近很忙，我们两个人去吧。", "Dạo này cậu ấy bận lắm, hai đứa mình đi thôi."]], keys: ["当然", "好", "忙", "吧", "叫"] }
      ],
      end: ["那就这么定了，周末见！", "Vậy quyết định thế nhé, cuối tuần gặp!"]
    },
    {
      id: "c3-doctor", title: "Đi khám bệnh", icon: "🏥",
      steps: [
        { bot: ["你好，你哪儿不舒服？", "Chào bạn, bạn khó chịu ở đâu?"],
          replies: [["医生，我头疼，还有点儿发烧。", "Bác sĩ ơi, tôi đau đầu, còn hơi sốt."], ["我肚子很疼。", "Tôi đau bụng lắm."]], keys: ["疼", "发烧", "感冒", "不舒服", "咳嗽"] },
        { bot: ["这样多长时间了？", "Bị như vậy bao lâu rồi?"],
          replies: [["从昨天晚上开始的。", "Bắt đầu từ tối hôm qua."], ["已经两天了。", "Đã hai ngày rồi."]], keys: ["天", "昨天", "开始", "小时", "晚上"] },
        { bot: ["我给你检查一下。……你感冒了，不太严重。", "Để tôi khám một chút… Bạn bị cảm, không nghiêm trọng lắm."],
          replies: [["需要打针吗？", "Có cần tiêm không?"], ["我要吃药吗？", "Tôi có phải uống thuốc không?"]], keys: ["打针", "吃药", "药", "需要", "吗"] },
        { bot: ["不用打针。这个药一天吃三次，饭后吃。", "Không cần tiêm. Thuốc này ngày uống ba lần, uống sau bữa ăn."],
          replies: [["好的，我记住了。", "Vâng, tôi nhớ rồi."], ["我还要注意什么？", "Tôi còn phải chú ý gì nữa?"]], keys: ["好", "记", "注意", "什么"] },
        { bot: ["多喝水，多休息，别吃太辣的东西。", "Uống nhiều nước, nghỉ ngơi nhiều, đừng ăn đồ quá cay."],
          replies: [["谢谢医生！", "Cảm ơn bác sĩ!"], ["明天我可以去上班吗？", "Mai tôi đi làm được không?"]], keys: ["谢谢", "上班", "上课", "可以"] }
      ],
      end: ["好好休息，过几天就会好的。", "Nghỉ ngơi cho tốt, vài hôm là khỏi."]
    }
  ],
  4: [
    {
      id: "c4-job", title: "Phỏng vấn xin việc", icon: "💼",
      steps: [
        { bot: ["你好，请先简单介绍一下你自己。", "Chào bạn, trước tiên hãy giới thiệu ngắn gọn về bản thân."],
          replies: [["您好，我叫阿明，今年大学毕业，专业是国际贸易。", "Chào anh/chị, tôi tên A Minh, năm nay tốt nghiệp đại học, chuyên ngành thương mại quốc tế."], ["您好，我叫小兰，在一家公司做过两年翻译。", "Chào anh/chị, tôi tên Tiểu Lan, đã làm phiên dịch hai năm ở một công ty."]], keys: ["我叫", "毕业", "专业", "工作", "经验"] },
        { bot: ["你为什么想来我们公司工作？", "Vì sao bạn muốn đến công ty chúng tôi làm việc?"],
          replies: [["因为贵公司很有名，而且这个职位很适合我。", "Vì quý công ty rất nổi tiếng, hơn nữa vị trí này rất hợp với tôi."], ["我对这个行业很感兴趣，希望能积累经验。", "Tôi rất hứng thú với ngành này, mong tích luỹ được kinh nghiệm."]], keys: ["因为", "感兴趣", "适合", "希望", "喜欢"] },
        { bot: ["你觉得自己有什么优点和缺点？", "Bạn thấy bản thân có ưu điểm và khuyết điểm gì?"],
          replies: [["我的优点是认真负责，缺点是有时候太着急。", "Ưu điểm của tôi là nghiêm túc, có trách nhiệm; khuyết điểm là đôi khi quá nóng vội."], ["我做事很细心，但是口语还需要提高。", "Tôi làm việc tỉ mỉ, nhưng khả năng nói còn cần nâng cao."]], keys: ["优点", "缺点", "认真", "但是", "细心"] },
        { bot: ["如果工作压力很大，你会怎么办？", "Nếu áp lực công việc rất lớn, bạn sẽ làm thế nào?"],
          replies: [["我会先把任务安排好，然后一件一件地完成。", "Tôi sẽ sắp xếp nhiệm vụ trước, rồi hoàn thành từng việc một."], ["我会运动放松一下，同时和同事多交流。", "Tôi sẽ vận động thư giãn, đồng thời trao đổi nhiều với đồng nghiệp."]], keys: ["会", "安排", "放松", "交流", "压力"] },
        { bot: ["你对工资有什么要求？", "Bạn có yêu cầu gì về lương?"],
          replies: [["我希望能按照公司的规定。", "Tôi mong được theo quy định của công ty."], ["我希望每个月八千块左右。", "Tôi mong khoảng tám nghìn đồng mỗi tháng."]], keys: ["希望", "规定", "左右", "块", "工资"] },
        { bot: ["好的。你还有什么问题想问我们吗？", "Được rồi. Bạn còn câu hỏi gì muốn hỏi chúng tôi không?"],
          replies: [["请问什么时候能知道面试结果？", "Xin hỏi khi nào biết kết quả phỏng vấn?"], ["公司有培训的机会吗？", "Công ty có cơ hội đào tạo không?"]], keys: ["请问", "什么时候", "吗", "结果", "机会"] }
      ],
      end: ["我们下周会通知你。谢谢你今天来面试！", "Tuần sau chúng tôi sẽ thông báo cho bạn. Cảm ơn bạn hôm nay đã đến phỏng vấn!"]
    },
    {
      id: "c4-travel", title: "Lên kế hoạch du lịch", icon: "✈️",
      steps: [
        { bot: ["寒假快到了，你有什么旅行计划吗？", "Sắp nghỉ đông rồi, bạn có kế hoạch du lịch gì không?"],
          replies: [["我打算去云南旅游，听说那儿的风景很美。", "Mình định đi Vân Nam, nghe nói phong cảnh ở đó rất đẹp."], ["还没决定，你有什么建议吗？", "Chưa quyết định, bạn có gợi ý gì không?"]], keys: ["打算", "计划", "去", "决定", "建议"] },
        { bot: ["云南不错！不过冬天去的人特别多，你得提前订酒店。", "Vân Nam hay đấy! Có điều mùa đông người đi rất đông, bạn phải đặt khách sạn trước."],
          replies: [["是吗？那我今天就在网上订。", "Thế à? Vậy hôm nay mình đặt trên mạng luôn."], ["即使人多，我也想去看看。", "Cho dù đông người mình cũng muốn đi xem."]], keys: ["订", "即使", "网上", "提前", "也"] },
        { bot: ["你打算坐飞机还是坐高铁？", "Bạn định đi máy bay hay tàu cao tốc?"],
          replies: [["坐飞机，虽然贵一点儿，但是快多了。", "Đi máy bay, tuy đắt hơn chút nhưng nhanh hơn nhiều."], ["坐高铁，可以一边看风景一边休息。", "Đi tàu cao tốc, có thể vừa ngắm cảnh vừa nghỉ ngơi."]], keys: ["飞机", "高铁", "火车", "坐"] },
        { bot: ["你一个人去吗？一个人旅行要注意安全。", "Bạn đi một mình à? Đi du lịch một mình phải chú ý an toàn."],
          replies: [["不是，我跟两个朋友一起去。", "Không, mình đi cùng hai người bạn."], ["是的，我会小心的，每天都会给家里打电话。", "Đúng vậy, mình sẽ cẩn thận, ngày nào cũng gọi điện về nhà."]], keys: ["一起", "一个人", "小心", "朋友", "安全"] },
        { bot: ["无论去哪儿，都别忘了带身份证和充电器。", "Dù đi đâu cũng đừng quên mang căn cước và sạc điện thoại."],
          replies: [["谢谢提醒！我差点儿忘了。", "Cảm ơn đã nhắc! Mình suýt quên mất."], ["放心吧，我已经准备好了。", "Yên tâm đi, mình chuẩn bị xong rồi."]], keys: ["谢谢", "放心", "准备", "忘", "提醒"] }
      ],
      end: ["祝你旅途愉快！回来给我看看照片吧。", "Chúc bạn chuyến đi vui vẻ! Về nhớ cho mình xem ảnh nhé."]
    }
  ]
};

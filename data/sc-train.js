// Scenarios of group "train". Checked content: change wording only on purpose.
export default [
  {
    id: 'train', group: 'train', title: 'Lỡ tàu cao tốc hoặc không qua được cổng soát vé', icon: '🚄', kind: 'trouble',
    signs: 'Cổng soát vé đóng khoảng 5 phút trước giờ tàu chạy (停止检票). Cổng tự động không đọc được hộ chiếu.',
    steps: [
      'Có mặt ở ga trước 60 phút: phải qua kiểm tra hộ chiếu và an ninh.',
      'Cổng tự động ở nhiều ga đã đọc được hộ chiếu; nếu không qua được thì đi lối có nhân viên (人工通道).',
      'Lỡ tàu: ra ngay quầy đổi vé (改签) ở ga để đổi sang chuyến sau trong cùng ngày, nếu còn chỗ.',
    ],
    phrases: [
      { zh: '我错过了火车，可以改签吗？', py: 'Wǒ cuòguò le huǒchē, kěyǐ gǎiqiān ma?', vi: 'Tôi lỡ tàu rồi, đổi vé được không?', en: 'I missed the train. Can I change my ticket?' },
      { zh: '我是外国人，用护照。人工通道在哪里？', py: 'Wǒ shì wàiguórén, yòng hùzhào. Réngōng tōngdào zài nǎlǐ?', vi: 'Tôi là người nước ngoài, dùng hộ chiếu. Lối có nhân viên ở đâu?', en: 'I\'m a foreigner, I\'m using my passport. Where is the staffed lane?' },
      { zh: '这趟车在哪个检票口？', py: 'Zhè tàng chē zài nǎge jiǎnpiàokǒu?', vi: 'Chuyến tàu này soát vé ở cổng nào?', en: 'Which ticket gate is this train boarding at?' },
      { zh: '还有今天的票吗？', py: 'Hái yǒu jīntiān de piào ma?', vi: 'Còn vé trong hôm nay không?', en: 'Are there still tickets for today?' },
    ],
  },
  {
    id: 'train-enter-station', group: 'train', title: 'Vào ga bằng hộ chiếu, đi lối có nhân viên', icon: '🚉', kind: 'daily',
    phrases: [
      { zh: '我是外国人，用护照。', py: 'Wǒ shì wàiguórén, yòng hùzhào.', vi: 'Tôi là người nước ngoài, dùng hộ chiếu.', en: 'I\'m a foreigner, I\'m using my passport.' },
      { zh: '人工通道在哪里？', py: 'Réngōng tōngdào zài nǎlǐ?', vi: 'Lối có nhân viên ở đâu?', en: 'Where is the staffed lane?' },
      { zh: '我的票是电子票，要打印吗？', py: 'Wǒ de piào shì diànzǐpiào, yào dǎyìn ma?', vi: 'Vé của tôi là vé điện tử, có cần in không?', en: 'My ticket is an e-ticket, do I need to print it?',
        r: [ { zh: '不用打印，用护照进站。', py: 'Bú yòng dǎyìn, yòng hùzhào jìnzhàn.', vi: 'Không cần in, dùng hộ chiếu vào ga.', en: 'No need to print it, enter the station with your passport.' } ] },
      { zh: '安检在哪里？', py: 'Ānjiǎn zài nǎlǐ?', vi: 'Kiểm tra an ninh ở đâu?', en: 'Where is the security check?' },
    ],
  },
  {
    id: 'train-buy-ticket', group: 'train', title: 'Mua vé ở quầy', icon: '🎟️', kind: 'daily',
    phrases: [
      { zh: '我要买到大理的票。', py: 'Wǒ yào mǎi dào Dàlǐ de piào.', vi: 'Tôi muốn mua vé đi Đại Lý.', en: 'I want to buy a ticket to Dali.' },
      { zh: '还有票吗？', py: 'Hái yǒu piào ma?', vi: 'Còn vé không?', en: 'Are there any tickets left?',
        r: [ { zh: '还有票。', py: 'Hái yǒu piào.', vi: 'Còn vé.', en: 'There are still tickets.' },
             { zh: '没有了，只有一等座。', py: 'Méiyǒu le, zhǐ yǒu yīděngzuò.', vi: 'Hết rồi, chỉ còn ghế hạng nhất.', en: 'None left, only first-class seats.' } ] },
      { zh: '我要一张二等座。', py: 'Wǒ yào yì zhāng èrděngzuò.', vi: 'Tôi muốn một vé ghế hạng hai.', en: 'I\'d like one second-class ticket.' },
      { zh: '今天下午的票还有吗？', py: 'Jīntiān xiàwǔ de piào hái yǒu ma?', vi: 'Còn vé chiều nay không?', en: 'Are there any tickets left for this afternoon?' },
      { zh: '可以用支付宝付款吗？', py: 'Kěyǐ yòng Zhīfùbǎo fùkuǎn ma?', vi: 'Trả bằng Alipay được không?', en: 'Can I pay with Alipay?' },
    ],
  },
  {
    id: 'train-find-gate', group: 'train', title: 'Tìm cửa soát vé, sân ga, toa', icon: '🗺️', kind: 'daily',
    phrases: [
      { zh: '检票口在哪里？', py: 'Jiǎnpiàokǒu zài nǎlǐ?', vi: 'Cửa soát vé ở đâu?', en: 'Where is the ticket gate?',
        r: [ { zh: '在二楼，往左走。', py: 'Zài èr lóu, wǎng zuǒ zǒu.', vi: 'Ở tầng hai, đi về bên trái.', en: 'On the second floor, go left.' } ] },
      { zh: '去几号站台？', py: 'Qù jǐ hào zhàntái?', vi: 'Đi sân ga số mấy?', en: 'Which platform do I go to?',
        r: [ { zh: '七号站台。', py: 'Qī hào zhàntái.', vi: 'Sân ga số 7.', en: 'Platform 7.' } ] },
      { zh: '我的车厢在哪里？', py: 'Wǒ de chēxiāng zài nǎlǐ?', vi: 'Toa của tôi ở đâu?', en: 'Where is my carriage?',
        r: [ { zh: '往前走，在第五车厢。', py: 'Wǎng qián zǒu, zài dì wǔ chēxiāng.', vi: 'Đi về phía trước, toa số 5.', en: 'Keep going, it\'s carriage 5.' } ] },
      { zh: '还有多久检票？', py: 'Hái yǒu duōjiǔ jiǎnpiào?', vi: 'Còn bao lâu nữa thì soát vé?', en: 'How long until ticket checking starts?' },
    ],
  },
  {
    id: 'train-seat-taken', group: 'train', title: 'Có người ngồi ghế của mình', icon: '💺', kind: 'trouble',
    signs: 'Trên vé ghi 车厢 (toa) và 座位号 (số ghế). Người đang ngồi có thể không biết mình ngồi nhầm.',
    steps: [
      'Xem lại số toa và số ghế trên vé điện tử (车厢, 座位号).',
      'Lịch sự đưa vé cho người đó xem, nói ghế này là của mình.',
      'Nếu họ không đi, gọi nhân viên toa tàu 乘务员 (chéngwùyuán) đến giúp.',
    ],
    phrases: [
      { zh: '这是我的座位。', py: 'Zhè shì wǒ de zuòwèi.', vi: 'Đây là chỗ ngồi của tôi.', en: 'This is my seat.',
        r: [ { zh: '对不起，我坐错了。', py: 'Duìbuqǐ, wǒ zuò cuò le.', vi: 'Xin lỗi, tôi ngồi nhầm.', en: 'Sorry, I sat in the wrong seat.' } ] },
      { zh: '请看一下我的票。', py: 'Qǐng kàn yíxià wǒ de piào.', vi: 'Xin xem vé của tôi.', en: 'Please look at my ticket.' },
      { zh: '我的座位号是这个。', py: 'Wǒ de zuòwèihào shì zhège.', vi: 'Số ghế của tôi là số này.', en: 'My seat number is this one.' },
      { zh: '请叫乘务员来。', py: 'Qǐng jiào chéngwùyuán lái.', vi: 'Xin gọi nhân viên toa tàu đến.', en: 'Please call the train attendant.' },
      { zh: '您坐的是几号座位？', py: 'Nín zuò de shì jǐ hào zuòwèi?', vi: 'Ông/bà ngồi ghế số mấy?', en: 'Which seat number are you in?' },
    ],
  },
  {
    id: 'train-onboard', group: 'train', title: 'Trên tàu: nước nóng, nhà vệ sinh, chỗ để vali', icon: '♨️', kind: 'daily',
    phrases: [
      { zh: '哪里有热水？', py: 'Nǎlǐ yǒu rèshuǐ?', vi: 'Nước nóng ở đâu?', en: 'Where is the hot water?',
        r: [ { zh: '在车厢的尽头。', py: 'Zài chēxiāng de jìntóu.', vi: 'Ở cuối toa.', en: 'At the end of the carriage.' } ] },
      { zh: '厕所在哪里？', py: 'Cèsuǒ zài nǎlǐ?', vi: 'Nhà vệ sinh ở đâu?', en: 'Where is the toilet?',
        r: [ { zh: '在车厢两头。', py: 'Zài chēxiāng liǎng tóu.', vi: 'Ở hai đầu toa.', en: 'At both ends of the carriage.' } ] },
      { zh: '我的行李箱可以放在这里吗？', py: 'Wǒ de xínglixiāng kěyǐ fàng zài zhèlǐ ma?', vi: 'Vali của tôi để ở đây được không?', en: 'Can I put my suitcase here?',
        r: [ { zh: '可以，放在上面。', py: 'Kěyǐ, fàng zài shàngmiàn.', vi: 'Được, để trên giá.', en: 'Yes, put it up there.' } ] },
      { zh: '请问，车上有充电插座吗？', py: 'Qǐngwèn, chē shang yǒu chōngdiàn chāzuò ma?', vi: 'Trên tàu có ổ sạc không?', en: 'Excuse me, is there a charging socket on the train?',
        r: [ { zh: '有，在座位下面。', py: 'Yǒu, zài zuòwèi xiàmiàn.', vi: 'Có, ở dưới ghế.', en: 'Yes, under the seat.' } ] },
    ],
  },
  {
    id: 'train-get-off', group: 'train', title: 'Hỏi ga sắp tới, còn bao lâu', icon: '🔔', kind: 'daily',
    phrases: [
      { zh: '下一站是哪里？', py: 'Xià yí zhàn shì nǎlǐ?', vi: 'Ga kế tiếp là ga nào?', en: 'What is the next station?',
        r: [ { zh: '下一站是大理。', py: 'Xià yí zhàn shì Dàlǐ.', vi: 'Ga kế tiếp là Đại Lý.', en: 'The next station is Dali.' } ] },
      { zh: '还有多久到大理？', py: 'Hái yǒu duōjiǔ dào Dàlǐ?', vi: 'Còn bao lâu nữa đến Đại Lý?', en: 'How long until we reach Dali?' },
      { zh: '我在这站下车。', py: 'Wǒ zài zhè zhàn xiàchē.', vi: 'Tôi xuống ở ga này.', en: 'I\'m getting off at this station.' },
      { zh: '到了请叫我一下。', py: 'Dào le qǐng jiào wǒ yíxià.', vi: 'Đến nơi xin gọi tôi.', en: 'Please call me when we arrive.' },
    ],
  },
  {
    id: 'train-change-ticket', group: 'train', title: 'Đổi vé hoặc hoàn vé', icon: '🔁', kind: 'trouble',
    signs: 'Đã mua vé nhưng cần đổi giờ hoặc không đi nữa. Trên app và quầy có chữ 改签 (đổi vé) và 退票 (hoàn vé).',
    steps: [
      'Đổi vé (改签) trước giờ tàu chạy, trên app hoặc ở quầy, nếu chuyến mới còn chỗ.',
      'Hoàn vé (退票) trước giờ tàu chạy; càng sát giờ phí càng cao (khoảng 5–20%).',
      'Ra quầy chỉ cần mang hộ chiếu đã dùng để mua vé.',
    ],
    phrases: [
      { zh: '我想改签到明天的车。', py: 'Wǒ xiǎng gǎiqiān dào míngtiān de chē.', vi: 'Tôi muốn đổi sang chuyến tàu ngày mai.', en: 'I\'d like to change to tomorrow\'s train.' },
      { zh: '我想退票。', py: 'Wǒ xiǎng tuìpiào.', vi: 'Tôi muốn hoàn vé.', en: 'I\'d like to refund my ticket.',
        r: [ { zh: '要收手续费。', py: 'Yào shōu shǒuxùfèi.', vi: 'Phải thu phí thủ tục.', en: 'There is a handling fee.' } ] },
      { zh: '我的车票是电子票。', py: 'Wǒ de chēpiào shì diànzǐpiào.', vi: 'Vé của tôi là vé điện tử.', en: 'My ticket is an e-ticket.' },
      { zh: '还有今天下午的车吗？', py: 'Hái yǒu jīntiān xiàwǔ de chē ma?', vi: 'Còn chuyến chiều nay không?', en: 'Are there any trains left this afternoon?' },
      { zh: '钱怎么退？', py: 'Qián zěnme tuì?', vi: 'Tiền hoàn lại thế nào?', en: 'How do I get my money back?',
        r: [ { zh: '原路退回。', py: 'Yuánlù tuìhuí.', vi: 'Hoàn về đúng nơi đã trả tiền.', en: 'Refunded to the original payment method.' } ] },
    ],
  },
  {
    id: 'train-luggage-storage', group: 'train', title: 'Gửi hành lý ở ga', icon: '🧳', kind: 'daily',
    phrases: [
      { zh: '寄存处在哪里？', py: 'Jìcúnchù zài nǎlǐ?', vi: 'Quầy gửi hành lý ở đâu?', en: 'Where is the luggage storage?',
        r: [ { zh: '在一楼。', py: 'Zài yī lóu.', vi: 'Ở tầng một.', en: 'On the first floor.' } ] },
      { zh: '这里可以寄存行李吗？', py: 'Zhèlǐ kěyǐ jìcún xíngli ma?', vi: 'Ở đây gửi hành lý được không?', en: 'Can I store luggage here?' },
      { zh: '寄存一个行李箱要多少钱？', py: 'Jìcún yí ge xínglixiāng yào duōshao qián?', vi: 'Gửi một vali bao nhiêu tiền?', en: 'How much to store a suitcase?',
        r: [ { zh: '每件十块。', py: 'Měi jiàn shí kuài.', vi: 'Mỗi kiện 10 tệ.', en: '10 yuan per item.' } ] },
      { zh: '我什么时候可以取行李？', py: 'Wǒ shénme shíhou kěyǐ qǔ xíngli?', vi: 'Khi nào tôi lấy được hành lý?', en: 'When can I collect my luggage?' },
    ],
  },
  {
    id: 'train-exit', group: 'train', title: 'Ra ga, tìm taxi hoặc Didi', icon: '🚕', kind: 'daily',
    phrases: [
      { zh: '出口在哪里？', py: 'Chūkǒu zài nǎlǐ?', vi: 'Cửa ra ở đâu?', en: 'Where is the exit?',
        r: [ { zh: '一直走，看指示牌。', py: 'Yìzhí zǒu, kàn zhǐshìpái.', vi: 'Đi thẳng, nhìn biển chỉ dẫn.', en: 'Go straight, follow the signs.' } ] },
      { zh: '出租车在哪里？', py: 'Chūzūchē zài nǎlǐ?', vi: 'Taxi ở đâu?', en: 'Where are the taxis?' },
      { zh: '我用滴滴叫车，去哪里等？', py: 'Wǒ yòng Dīdī jiàochē, qù nǎlǐ děng?', vi: 'Tôi gọi Didi, đợi ở đâu?', en: 'I booked a Didi, where do I wait?' },
      { zh: '请去这个酒店。', py: 'Qǐng qù zhège jiǔdiàn.', vi: 'Xin đi khách sạn này.', en: 'Please take me to this hotel.' },
      { zh: '请打表。', py: 'Qǐng dǎbiǎo.', vi: 'Xin bật đồng hồ tính tiền.', en: 'Please turn on the meter.' },
    ],
  },
];

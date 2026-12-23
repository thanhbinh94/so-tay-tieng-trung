// Scenarios of group "sight". Checked content: change wording only on purpose.
export default [
  {
    id: 'sight-buy-ticket', group: 'sight', title: 'Mua vé, hai người lớn', icon: '🎫', kind: 'daily',
    phrases: [
      { zh: '我要两张成人票。', py: 'Wǒ yào liǎng zhāng chéngrén piào.', vi: 'Tôi mua hai vé người lớn.', en: 'I\'d like two adult tickets.' },
      { zh: '请问门票多少钱？', py: 'Qǐngwèn ménpiào duōshao qián?', vi: 'Xin hỏi vé vào cửa bao nhiêu tiền?', en: 'How much are the tickets?',
        r: [ { zh: '两百四十块。', py: 'Liǎngbǎi sìshí kuài.', vi: 'Hai trăm bốn mươi tệ.', en: '240 yuan.' } ] },
      { zh: '我们是两个人。', py: 'Wǒmen shì liǎng ge rén.', vi: 'Chúng tôi là hai người.', en: 'There are two of us.' },
      { zh: '可以用支付宝买票吗？', py: 'Kěyǐ yòng Zhīfùbǎo mǎi piào ma?', vi: 'Mua vé bằng Alipay được không?', en: 'Can I buy tickets with Alipay?' },
    ],
  },
  {
    id: 'sight-booked-online', group: 'sight', title: 'Đã đặt vé trên mạng, vào bằng hộ chiếu', icon: '📱', kind: 'daily',
    phrases: [
      { zh: '我在网上订了票。', py: 'Wǒ zài wǎngshàng dìng le piào.', vi: 'Tôi đã đặt vé trên mạng.', en: 'I booked the tickets online.' },
      { zh: '这是我的订单。', py: 'Zhè shì wǒ de dìngdān.', vi: 'Đây là đơn đặt vé của tôi.', en: 'This is my booking.' },
      { zh: '我用护照可以进吗？', py: 'Wǒ yòng hùzhào kěyǐ jìn ma?', vi: 'Tôi dùng hộ chiếu vào được không?', en: 'Can I get in with my passport?',
        r: [ { zh: '可以，刷护照就行。', py: 'Kěyǐ, shuā hùzhào jiù xíng.', vi: 'Được, quẹt hộ chiếu là được.', en: 'Yes, just scan your passport.' },
             { zh: '请走人工通道。', py: 'Qǐng zǒu réngōng tōngdào.', vi: 'Xin đi lối có nhân viên kiểm tra.', en: 'Please use the staffed lane.' } ] },
      { zh: '需要取票吗？', py: 'Xūyào qǔ piào ma?', vi: 'Có cần lấy vé giấy không?', en: 'Do I need to collect the tickets?',
        r: [ { zh: '不用，直接进。', py: 'Búyòng, zhíjiē jìn.', vi: 'Không cần, vào thẳng.', en: 'No, just go straight in.' } ] },
    ],
  },
  {
    id: 'sight-hours', group: 'sight', title: 'Hỏi giờ mở cửa, giờ đóng cửa, chuyến cuối', icon: '🕗', kind: 'daily',
    phrases: [
      { zh: '几点开门？', py: 'Jǐ diǎn kāimén?', vi: 'Mấy giờ mở cửa?', en: 'What time do you open?',
        r: [ { zh: '早上八点。', py: 'Zǎoshang bā diǎn.', vi: '8 giờ sáng.', en: 'At 8 am.' } ] },
      { zh: '几点关门？', py: 'Jǐ diǎn guānmén?', vi: 'Mấy giờ đóng cửa?', en: 'What time do you close?',
        r: [ { zh: '下午五点半。', py: 'Xiàwǔ wǔ diǎn bàn.', vi: '5 giờ rưỡi chiều.', en: 'At 5:30 pm.' } ] },
      { zh: '冬天几点关门？', py: 'Dōngtiān jǐ diǎn guānmén?', vi: 'Mùa đông mấy giờ đóng cửa?', en: 'What time do you close in winter?' },
      { zh: '最后一班缆车几点？', py: 'Zuìhòu yì bān lǎnchē jǐ diǎn?', vi: 'Chuyến cáp treo cuối cùng mấy giờ?', en: 'What time is the last cable car?',
        r: [ { zh: '下午四点。', py: 'Xiàwǔ sì diǎn.', vi: '4 giờ chiều.', en: 'At 4 pm.' } ] },
    ],
  },
  {
    id: 'sight-rent-gear', group: 'sight', title: 'Thuê áo ấm, mua bình oxy trên núi tuyết', icon: '🧥', kind: 'daily',
    phrases: [
      { zh: '哪里可以租大衣？', py: 'Nǎlǐ kěyǐ zū dàyī?', vi: 'Thuê áo khoác dày ở đâu?', en: 'Where can I rent a coat?' },
      { zh: '租一件羽绒服，多少钱？', py: 'Zū yí jiàn yǔróngfú, duōshao qián?', vi: 'Thuê một chiếc áo lông vũ, bao nhiêu tiền?', en: 'How much to rent a down jacket?',
        r: [ { zh: '一天一百块。', py: 'Yì tiān yìbǎi kuài.', vi: 'Một ngày một trăm tệ.', en: '100 yuan a day.' } ] },
      { zh: '要押金吗？', py: 'Yào yājīn ma?', vi: 'Có phải đặt cọc không?', en: 'Is there a deposit?',
        r: [ { zh: '要的，还的时候退。', py: 'Yào de, huán de shíhou tuì.', vi: 'Phải, trả đồ thì hoàn lại tiền cọc.', en: 'Yes, you get it back when you return it.' } ] },
      { zh: '手套和帽子也有吗？', py: 'Shǒutào hé màozi yě yǒu ma?', vi: 'Có găng tay và mũ không?', en: 'Do you have gloves and hats too?' },
      { zh: '哪里可以买氧气瓶？', py: 'Nǎlǐ kěyǐ mǎi yǎngqìpíng?', vi: 'Mua bình oxy ở đâu?', en: 'Where can I buy an oxygen canister?' },
    ],
  },
  {
    id: 'sight-photo', group: 'sight', title: 'Nhờ chụp ảnh, xin chụp ảnh cùng, hỏi có được chụp không', icon: '📷', kind: 'daily',
    phrases: [
      { zh: '可以帮我们拍张照吗？', py: 'Kěyǐ bāng wǒmen pāi zhāng zhào ma?', vi: 'Chụp giúp chúng tôi một tấm ảnh được không?', en: 'Could you take a photo of us?' },
      { zh: '我们可以一起拍张照吗？', py: 'Wǒmen kěyǐ yìqǐ pāi zhāng zhào ma?', vi: 'Chúng ta chụp chung một tấm được không?', en: 'Can we take a photo together?' },
      { zh: '这里可以拍照吗？', py: 'Zhèlǐ kěyǐ pāizhào ma?', vi: 'Chỗ này được chụp ảnh không?', en: 'Can I take photos here?',
        r: [ { zh: '可以。', py: 'Kěyǐ.', vi: 'Được.', en: 'Yes, you can.' },
             { zh: '不可以，这里禁止拍照。', py: 'Bù kěyǐ, zhèlǐ jìnzhǐ pāizhào.', vi: 'Không được, chỗ này cấm chụp ảnh.', en: 'No, photos aren\'t allowed here.' } ] },
      { zh: '请再拍一张。', py: 'Qǐng zài pāi yì zhāng.', vi: 'Xin chụp thêm một tấm.', en: 'Please take one more.' },
      { zh: '谢谢，你拍得很好看。', py: 'Xièxie, nǐ pāi de hěn hǎokàn.', vi: 'Cảm ơn, bạn chụp đẹp lắm.', en: 'Thanks, you took a nice photo.' },
    ],
  },
  {
    id: 'sight-shuttle', group: 'sight', title: 'Xe trung chuyển, xe điện trong khu', icon: '🚌', kind: 'daily',
    phrases: [
      { zh: '观光车在哪里坐？', py: 'Guānguāngchē zài nǎlǐ zuò?', vi: 'Xe tham quan đón ở đâu?', en: 'Where do I catch the sightseeing bus?' },
      { zh: '景区里面要坐电瓶车吗？', py: 'Jǐngqū lǐmiàn yào zuò diànpíngchē ma?', vi: 'Trong khu có phải đi xe điện không?', en: 'Do I need to take the electric shuttle inside the scenic area?',
        r: [ { zh: '要坐，在这里上车。', py: 'Yào zuò, zài zhèlǐ shàngchē.', vi: 'Phải đi, lên xe ở đây.', en: 'Yes, get on here.' } ] },
      { zh: '下一班车什么时候来？', py: 'Xià yì bān chē shénme shíhou lái?', vi: 'Chuyến xe tiếp theo khi nào đến?', en: 'When is the next bus coming?' },
      { zh: '到缆车站要坐多久？', py: 'Dào lǎnchēzhàn yào zuò duōjiǔ?', vi: 'Đến ga cáp treo mất bao lâu?', en: 'How long to the cable car station?',
        r: [ { zh: '十分钟。', py: 'Shí fēnzhōng.', vi: '10 phút.', en: '10 minutes.' } ] },
      { zh: '我要下车。', py: 'Wǒ yào xiàchē.', vi: 'Tôi xuống xe.', en: 'I want to get off.' },
    ],
  },
  {
    id: 'sight-queue', group: 'sight', title: 'Xếp hàng ở đâu, có người chen hàng', icon: '🚶', kind: 'daily',
    phrases: [
      { zh: '请问在哪里排队？', py: 'Qǐngwèn zài nǎlǐ páiduì?', vi: 'Xin hỏi xếp hàng ở đâu?', en: 'Where is the queue?' },
      { zh: '请问这里是队尾吗？', py: 'Qǐngwèn zhèlǐ shì duìwěi ma?', vi: 'Xin hỏi đây là cuối hàng phải không?', en: 'Is this the end of the line?',
        r: [ { zh: '对，你排我后面。', py: 'Duì, nǐ pái wǒ hòumiàn.', vi: 'Đúng, bạn xếp sau tôi.', en: 'Yes, join the line behind me.' } ] },
      { zh: '还要排多久？', py: 'Hái yào pái duōjiǔ?', vi: 'Còn phải xếp bao lâu?', en: 'How much longer is the wait?',
        r: [ { zh: '大概半个小时。', py: 'Dàgài bàn ge xiǎoshí.', vi: 'Khoảng nửa tiếng.', en: 'About half an hour.' } ] },
      { zh: '请不要插队。', py: 'Qǐng búyào chāduì.', vi: 'Xin đừng chen hàng.', en: 'Please don\'t cut in line.' },
    ],
  },
  {
    id: 'sight-closed-weather', group: 'sight', title: 'Đóng cửa vì thời tiết, hoàn vé', icon: '❄️', kind: 'trouble',
    signs: 'Thông báo ở cổng hoặc trên app: 因天气原因暂停开放 (tạm ngừng mở cửa do thời tiết), 大风 (gió lớn), 暴雪 (bão tuyết).',
    steps: [
      'Hỏi nhân viên hoặc xem app khu du lịch trước khi đi: giờ mở có thể đổi đột ngột.',
      'Vé mua trước thường được hoàn khi khu đóng vì thời tiết: hỏi tại quầy vé hoặc hoàn trên nơi đã mua.',
      'Đổi sang ngày khác, hoặc đi điểm tham quan gần đó; mặc đủ ấm khi đi bộ.',
    ],
    phrases: [
      { zh: '今天景区开放吗？', py: 'Jīntiān jǐngqū kāifàng ma?', vi: 'Hôm nay khu du lịch có mở cửa không?', en: 'Is the scenic area open today?',
        r: [ { zh: '天气不好，今天不开放。', py: 'Tiānqì bù hǎo, jīntiān bù kāifàng.', vi: 'Thời tiết xấu, hôm nay không mở cửa.', en: 'The weather is bad, it\'s closed today.' } ] },
      { zh: '可以退票吗？', py: 'Kěyǐ tuìpiào ma?', vi: 'Có hoàn vé được không?', en: 'Can I get a refund on my tickets?',
        r: [ { zh: '可以，去售票处退。', py: 'Kěyǐ, qù shòupiàochù tuì.', vi: 'Được, đến quầy vé để hoàn.', en: 'Yes, go to the ticket office for a refund.' } ] },
      { zh: '明天开门吗？', py: 'Míngtiān kāimén ma?', vi: 'Ngày mai có mở cửa không?', en: 'Are you open tomorrow?' },
      { zh: '我的票可以换日期吗？', py: 'Wǒ de piào kěyǐ huàn rìqī ma?', vi: 'Vé của tôi đổi ngày được không?', en: 'Can I change the date on my ticket?' },
    ],
  },
  {
    id: 'sight-locker', group: 'sight', title: 'Gửi đồ, tủ khóa', icon: '🔒', kind: 'daily',
    phrases: [
      { zh: '哪里可以寄存行李？', py: 'Nǎlǐ kěyǐ jìcún xíngli?', vi: 'Gửi hành lý ở đâu?', en: 'Where can I leave my luggage?',
        r: [ { zh: '在大厅旁边。', py: 'Zài dàtīng pángbiān.', vi: 'Ở bên cạnh sảnh.', en: 'Next to the lobby.' } ] },
      { zh: '有储物柜吗？', py: 'Yǒu chǔwùguì ma?', vi: 'Có tủ khóa đồ không?', en: 'Do you have lockers?' },
      { zh: '寄存一件行李多少钱？', py: 'Jìcún yí jiàn xíngli duōshao qián?', vi: 'Gửi một món hành lý bao nhiêu tiền?', en: 'How much to leave one bag?',
        r: [ { zh: '一件二十块。', py: 'Yí jiàn èrshí kuài.', vi: 'Một món hai mươi tệ.', en: '20 yuan per bag.' } ] },
      { zh: '钥匙丢了怎么办？', py: 'Yàoshi diū le zěnme bàn?', vi: 'Mất chìa khóa thì làm sao?', en: 'I lost my key, what do I do?' },
    ],
  },
  {
    id: 'cablecar', group: 'sight', title: 'Cáp treo núi tuyết đóng vì gió hoặc tuyết', icon: '🚡', kind: 'trouble',
    signs: 'Thông báo ở cổng hoặc trên app khu du lịch: 索道停运 (cáp treo ngừng chạy).',
    steps: [
      'Hỏi ở cổng trước khi lên xe buýt sinh thái.',
      'Vé cáp treo bị hủy do thời tiết thường được hoàn: hỏi tại quầy hoặc trên nơi đã mua.',
      'Phương án khác: cáp treo Vân Sam Bình (云杉坪) thấp hơn, hoặc dành thêm thời gian cho Lam Nguyệt cốc.',
    ],
    phrases: [
      { zh: '今天冰川公园索道开吗？', py: 'Jīntiān Bīngchuān Gōngyuán suǒdào kāi ma?', vi: 'Hôm nay cáp treo Công viên Sông băng có chạy không?', en: 'Is the glacier park cable car running today?',
        r: [ { zh: '今天停运了。', py: 'Jīntiān tíngyùn le.', vi: 'Hôm nay ngừng chạy rồi.', en: 'It\'s not running today.' } ] },
      { zh: '索道停了，可以退票吗？', py: 'Suǒdào tíng le, kěyǐ tuìpiào ma?', vi: 'Cáp treo ngừng rồi, hoàn vé được không?', en: 'The cable car has stopped, can I get a refund?' },
      { zh: '云杉坪索道开吗？', py: 'Yúnshānpíng suǒdào kāi ma?', vi: 'Cáp treo Vân Sam Bình có chạy không?', en: 'Is the Yunshanping cable car running?' },
      { zh: '什么时候能开？', py: 'Shénme shíhou néng kāi?', vi: 'Khi nào chạy lại?', en: 'When will it run again?',
        r: [ { zh: '不知道，要看天气。', py: 'Bù zhīdào, yào kàn tiānqì.', vi: 'Không biết, phải xem thời tiết.', en: 'I don\'t know, it depends on the weather.' } ] },
    ],
  },
  {
    id: 'sight-shilin', group: 'sight', title: 'Đi Thạch Lâm: xe buýt 99, đường về', icon: '🪨', kind: 'daily',
    phrases: [
      { zh: '去石林景区坐九十九路吗？', py: 'Qù Shílín jǐngqū zuò jiǔshíjiǔ lù ma?', vi: 'Đi khu thắng cảnh Thạch Lâm thì ngồi xe số 99 phải không?', en: 'Is it bus 99 to the Stone Forest?' },
      { zh: '九十九路公交车在哪里坐？', py: 'Jiǔshíjiǔ lù gōngjiāochē zài nǎlǐ zuò?', vi: 'Xe buýt số 99 bắt ở đâu?', en: 'Where do I catch bus 99?' },
      { zh: '两张石林门票，谢谢。', py: 'Liǎng zhāng Shílín ménpiào, xièxie.', vi: 'Cho tôi hai vé vào Thạch Lâm, cảm ơn.', en: 'Two tickets to the Stone Forest, please.' },
      { zh: '回石林西站的车在哪里坐？', py: 'Huí Shílín Xī Zhàn de chē zài nǎlǐ zuò?', vi: 'Xe về ga Thạch Lâm Tây bắt ở đâu?', en: 'Where is the bus back to Shilin West station?' },
      { zh: '回程末班车是几点？', py: 'Huíchéng mòbānchē shì jǐ diǎn?', vi: 'Chuyến xe về cuối cùng là mấy giờ?', en: 'What time is the last bus back?' },
    ],
  },
];

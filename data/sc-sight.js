// Scenarios of group "sight". Checked content: change wording only on purpose.
export default [
  {
    id: 'sight-buy-ticket', group: 'sight', title: 'Mua vé, hai người lớn', icon: '🎫', kind: 'daily',
    phrases: [
      { zh: '我要两张成人票。', py: 'Wǒ yào liǎng zhāng chéngrén piào.', vi: 'Tôi mua hai vé người lớn.' },
      { zh: '请问门票多少钱？', py: 'Qǐngwèn ménpiào duōshao qián?', vi: 'Xin hỏi vé vào cửa bao nhiêu tiền?',
        r: [ { zh: '两百四十块。', py: 'Liǎngbǎi sìshí kuài.', vi: 'Hai trăm bốn mươi tệ.' } ] },
      { zh: '我们是两个人。', py: 'Wǒmen shì liǎng ge rén.', vi: 'Chúng tôi là hai người.' },
      { zh: '可以用支付宝买票吗？', py: 'Kěyǐ yòng Zhīfùbǎo mǎi piào ma?', vi: 'Mua vé bằng Alipay được không?' },
    ],
  },
  {
    id: 'sight-booked-online', group: 'sight', title: 'Đã đặt vé trên mạng, vào bằng hộ chiếu', icon: '📱', kind: 'daily',
    phrases: [
      { zh: '我在网上订了票。', py: 'Wǒ zài wǎngshàng dìng le piào.', vi: 'Tôi đã đặt vé trên mạng.' },
      { zh: '这是我的订单。', py: 'Zhè shì wǒ de dìngdān.', vi: 'Đây là đơn đặt vé của tôi.' },
      { zh: '我用护照可以进吗？', py: 'Wǒ yòng hùzhào kěyǐ jìn ma?', vi: 'Tôi dùng hộ chiếu vào được không?',
        r: [ { zh: '可以，刷护照就行。', py: 'Kěyǐ, shuā hùzhào jiù xíng.', vi: 'Được, quẹt hộ chiếu là được.' },
             { zh: '请走人工通道。', py: 'Qǐng zǒu réngōng tōngdào.', vi: 'Xin đi lối có nhân viên kiểm tra.' } ] },
      { zh: '需要取票吗？', py: 'Xūyào qǔ piào ma?', vi: 'Có cần lấy vé giấy không?',
        r: [ { zh: '不用，直接进。', py: 'Búyòng, zhíjiē jìn.', vi: 'Không cần, vào thẳng.' } ] },
    ],
  },
  {
    id: 'sight-hours', group: 'sight', title: 'Hỏi giờ mở cửa, giờ đóng cửa, chuyến cuối', icon: '🕗', kind: 'daily',
    phrases: [
      { zh: '几点开门？', py: 'Jǐ diǎn kāimén?', vi: 'Mấy giờ mở cửa?',
        r: [ { zh: '早上八点。', py: 'Zǎoshang bā diǎn.', vi: '8 giờ sáng.' } ] },
      { zh: '几点关门？', py: 'Jǐ diǎn guānmén?', vi: 'Mấy giờ đóng cửa?',
        r: [ { zh: '下午五点半。', py: 'Xiàwǔ wǔ diǎn bàn.', vi: '5 giờ rưỡi chiều.' } ] },
      { zh: '冬天几点关门？', py: 'Dōngtiān jǐ diǎn guānmén?', vi: 'Mùa đông mấy giờ đóng cửa?' },
      { zh: '最后一班缆车几点？', py: 'Zuìhòu yì bān lǎnchē jǐ diǎn?', vi: 'Chuyến cáp treo cuối cùng mấy giờ?',
        r: [ { zh: '下午四点。', py: 'Xiàwǔ sì diǎn.', vi: '4 giờ chiều.' } ] },
    ],
  },
  {
    id: 'sight-rent-gear', group: 'sight', title: 'Thuê áo ấm, mua bình oxy trên núi tuyết', icon: '🧥', kind: 'daily',
    phrases: [
      { zh: '哪里可以租大衣？', py: 'Nǎlǐ kěyǐ zū dàyī?', vi: 'Thuê áo khoác dày ở đâu?' },
      { zh: '租一件羽绒服，多少钱？', py: 'Zū yí jiàn yǔróngfú, duōshao qián?', vi: 'Thuê một chiếc áo lông vũ, bao nhiêu tiền?',
        r: [ { zh: '一天一百块。', py: 'Yì tiān yìbǎi kuài.', vi: 'Một ngày một trăm tệ.' } ] },
      { zh: '要押金吗？', py: 'Yào yājīn ma?', vi: 'Có phải đặt cọc không?',
        r: [ { zh: '要的，还的时候退。', py: 'Yào de, huán de shíhou tuì.', vi: 'Phải, trả đồ thì hoàn lại tiền cọc.' } ] },
      { zh: '手套和帽子也有吗？', py: 'Shǒutào hé màozi yě yǒu ma?', vi: 'Có găng tay và mũ không?' },
      { zh: '哪里可以买氧气瓶？', py: 'Nǎlǐ kěyǐ mǎi yǎngqìpíng?', vi: 'Mua bình oxy ở đâu?' },
    ],
  },
  {
    id: 'sight-photo', group: 'sight', title: 'Nhờ chụp ảnh, xin chụp ảnh cùng, hỏi có được chụp không', icon: '📷', kind: 'daily',
    phrases: [
      { zh: '可以帮我们拍张照吗？', py: 'Kěyǐ bāng wǒmen pāi zhāng zhào ma?', vi: 'Chụp giúp chúng tôi một tấm ảnh được không?' },
      { zh: '我们可以一起拍张照吗？', py: 'Wǒmen kěyǐ yìqǐ pāi zhāng zhào ma?', vi: 'Chúng ta chụp chung một tấm được không?' },
      { zh: '这里可以拍照吗？', py: 'Zhèlǐ kěyǐ pāizhào ma?', vi: 'Chỗ này được chụp ảnh không?',
        r: [ { zh: '可以。', py: 'Kěyǐ.', vi: 'Được.' },
             { zh: '不可以，这里禁止拍照。', py: 'Bù kěyǐ, zhèlǐ jìnzhǐ pāizhào.', vi: 'Không được, chỗ này cấm chụp ảnh.' } ] },
      { zh: '请再拍一张。', py: 'Qǐng zài pāi yì zhāng.', vi: 'Xin chụp thêm một tấm.' },
      { zh: '谢谢，你拍得很好看。', py: 'Xièxie, nǐ pāi de hěn hǎokàn.', vi: 'Cảm ơn, bạn chụp đẹp lắm.' },
    ],
  },
  {
    id: 'sight-shuttle', group: 'sight', title: 'Xe trung chuyển, xe điện trong khu', icon: '🚌', kind: 'daily',
    phrases: [
      { zh: '观光车在哪里坐？', py: 'Guānguāngchē zài nǎlǐ zuò?', vi: 'Xe tham quan đón ở đâu?' },
      { zh: '景区里面要坐电瓶车吗？', py: 'Jǐngqū lǐmiàn yào zuò diànpíngchē ma?', vi: 'Trong khu có phải đi xe điện không?',
        r: [ { zh: '要坐，在这里上车。', py: 'Yào zuò, zài zhèlǐ shàngchē.', vi: 'Phải đi, lên xe ở đây.' } ] },
      { zh: '下一班车什么时候来？', py: 'Xià yì bān chē shénme shíhou lái?', vi: 'Chuyến xe tiếp theo khi nào đến?' },
      { zh: '到缆车站要坐多久？', py: 'Dào lǎnchēzhàn yào zuò duōjiǔ?', vi: 'Đến ga cáp treo mất bao lâu?',
        r: [ { zh: '十分钟。', py: 'Shí fēnzhōng.', vi: '10 phút.' } ] },
      { zh: '我要下车。', py: 'Wǒ yào xiàchē.', vi: 'Tôi xuống xe.' },
    ],
  },
  {
    id: 'sight-queue', group: 'sight', title: 'Xếp hàng ở đâu, có người chen hàng', icon: '🚶', kind: 'daily',
    phrases: [
      { zh: '请问在哪里排队？', py: 'Qǐngwèn zài nǎlǐ páiduì?', vi: 'Xin hỏi xếp hàng ở đâu?' },
      { zh: '请问这里是队尾吗？', py: 'Qǐngwèn zhèlǐ shì duìwěi ma?', vi: 'Xin hỏi đây là cuối hàng phải không?',
        r: [ { zh: '对，你排我后面。', py: 'Duì, nǐ pái wǒ hòumiàn.', vi: 'Đúng, bạn xếp sau tôi.' } ] },
      { zh: '还要排多久？', py: 'Hái yào pái duōjiǔ?', vi: 'Còn phải xếp bao lâu?',
        r: [ { zh: '大概半个小时。', py: 'Dàgài bàn ge xiǎoshí.', vi: 'Khoảng nửa tiếng.' } ] },
      { zh: '请不要插队。', py: 'Qǐng búyào chāduì.', vi: 'Xin đừng chen hàng.' },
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
      { zh: '今天景区开放吗？', py: 'Jīntiān jǐngqū kāifàng ma?', vi: 'Hôm nay khu du lịch có mở cửa không?',
        r: [ { zh: '天气不好，今天不开放。', py: 'Tiānqì bù hǎo, jīntiān bù kāifàng.', vi: 'Thời tiết xấu, hôm nay không mở cửa.' } ] },
      { zh: '可以退票吗？', py: 'Kěyǐ tuìpiào ma?', vi: 'Có hoàn vé được không?',
        r: [ { zh: '可以，去售票处退。', py: 'Kěyǐ, qù shòupiàochù tuì.', vi: 'Được, đến quầy vé để hoàn.' } ] },
      { zh: '明天开门吗？', py: 'Míngtiān kāimén ma?', vi: 'Ngày mai có mở cửa không?' },
      { zh: '我的票可以换日期吗？', py: 'Wǒ de piào kěyǐ huàn rìqī ma?', vi: 'Vé của tôi đổi ngày được không?' },
    ],
  },
  {
    id: 'sight-locker', group: 'sight', title: 'Gửi đồ, tủ khóa', icon: '🔒', kind: 'daily',
    phrases: [
      { zh: '哪里可以寄存行李？', py: 'Nǎlǐ kěyǐ jìcún xíngli?', vi: 'Gửi hành lý ở đâu?',
        r: [ { zh: '在大厅旁边。', py: 'Zài dàtīng pángbiān.', vi: 'Ở bên cạnh sảnh.' } ] },
      { zh: '有储物柜吗？', py: 'Yǒu chǔwùguì ma?', vi: 'Có tủ khóa đồ không?' },
      { zh: '寄存一件行李多少钱？', py: 'Jìcún yí jiàn xíngli duōshao qián?', vi: 'Gửi một món hành lý bao nhiêu tiền?',
        r: [ { zh: '一件二十块。', py: 'Yí jiàn èrshí kuài.', vi: 'Một món hai mươi tệ.' } ] },
      { zh: '钥匙丢了怎么办？', py: 'Yàoshi diū le zěnme bàn?', vi: 'Mất chìa khóa thì làm sao?' },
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
      { zh: '今天冰川公园索道开吗？', py: 'Jīntiān Bīngchuān Gōngyuán suǒdào kāi ma?', vi: 'Hôm nay cáp treo Công viên Sông băng có chạy không?',
        r: [ { zh: '今天停运了。', py: 'Jīntiān tíngyùn le.', vi: 'Hôm nay ngừng chạy rồi.' } ] },
      { zh: '索道停了，可以退票吗？', py: 'Suǒdào tíng le, kěyǐ tuìpiào ma?', vi: 'Cáp treo ngừng rồi, hoàn vé được không?' },
      { zh: '云杉坪索道开吗？', py: 'Yúnshānpíng suǒdào kāi ma?', vi: 'Cáp treo Vân Sam Bình có chạy không?' },
      { zh: '什么时候能开？', py: 'Shénme shíhou néng kāi?', vi: 'Khi nào chạy lại?',
        r: [ { zh: '不知道，要看天气。', py: 'Bù zhīdào, yào kàn tiānqì.', vi: 'Không biết, phải xem thời tiết.' } ] },
    ],
  },
];

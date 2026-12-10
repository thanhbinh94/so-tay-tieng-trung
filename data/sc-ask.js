// Scenarios of group "ask". Checked content: change wording only on purpose.
export default [
  {
    id: 'oldtown', group: 'ask', title: 'Lạc trong phố cổ, không tìm ra khách sạn', icon: '🏮', kind: 'trouble',
    signs: 'Phố cổ Đại Lý, Lệ Giang ngõ nhỏ, xe không vào được, bản đồ chạy sai.',
    steps: [
      'Dùng bản đồ Amap (高德地图) hoặc Apple Maps; Google Maps ở Trung Quốc lệch vị trí.',
      'Chụp sẵn ảnh cổng khách sạn và tên chữ Hán. Hẹn trước một điểm gặp nhau nếu lạc nhau.',
      'Hỏi cửa hàng gần đó hoặc nhờ gọi điện cho khách sạn để người ra đón.',
    ],
    phrases: [
      { zh: '请问，这家酒店怎么走？', py: 'Qǐngwèn, zhè jiā jiǔdiàn zěnme zǒu?', vi: 'Xin hỏi, đi đến khách sạn này thế nào?', en: 'Excuse me, how do I get to this hotel?' },
      { zh: '我迷路了。', py: 'Wǒ mílù le.', vi: 'Tôi bị lạc đường.', en: 'I\'m lost.' },
      { zh: '可以帮我给酒店打个电话吗？', py: 'Kěyǐ bāng wǒ gěi jiǔdiàn dǎ ge diànhuà ma?', vi: 'Gọi điện giúp tôi cho khách sạn được không?', en: 'Could you call the hotel for me?' },
      { zh: '离这里远吗？', py: 'Lí zhèlǐ yuǎn ma?', vi: 'Có xa đây không?', en: 'Is it far from here?' },
    ],
  },
  {
    id: 'ask-toilet', group: 'ask', title: 'Nhà vệ sinh ở đâu, có giấy không', icon: '🚻', kind: 'daily',
    phrases: [
      { zh: '请问厕所在哪里？', py: 'Qǐngwèn cèsuǒ zài nǎlǐ?', vi: 'Xin hỏi nhà vệ sinh ở đâu?', en: 'Excuse me, where is the toilet?',
        r: [ { zh: '往前走，左边。', py: 'Wǎng qián zǒu, zuǒbian.', vi: 'Đi thẳng về phía trước, bên trái.', en: 'Go straight ahead, on the left.' } ] },
      { zh: '这是男厕所还是女厕所？', py: 'Zhè shì nán cèsuǒ háishi nǚ cèsuǒ?', vi: 'Đây là nhà vệ sinh nam hay nữ?', en: 'Is this the men\'s or women\'s toilet?' },
      { zh: '这里有卫生纸吗？', py: 'Zhèlǐ yǒu wèishēngzhǐ ma?', vi: 'Ở đây có giấy vệ sinh không?', en: 'Is there toilet paper here?',
        r: [ { zh: '没有，要自己带纸。', py: 'Méiyǒu, yào zìjǐ dài zhǐ.', vi: 'Không có, phải tự mang giấy.', en: 'No, you have to bring your own paper.' } ] },
      { zh: '要付钱吗？', py: 'Yào fù qián ma?', vi: 'Có phải trả tiền không?', en: 'Do I have to pay?',
        r: [ { zh: '不用，免费的。', py: 'Búyòng, miǎnfèi de.', vi: 'Không cần, miễn phí.', en: 'No, it\'s free.' },
             { zh: '要，一块钱。', py: 'Yào, yí kuài qián.', vi: 'Phải, một tệ.', en: 'Yes, one yuan.' } ] },
    ],
  },
  {
    id: 'ask-directions', group: 'ask', title: 'Hỏi đường: đi đường nào, rẽ trái, rẽ phải, đi thẳng', icon: '🧭', kind: 'daily',
    phrases: [
      { zh: '请问，去这里怎么走？', py: 'Qǐngwèn, qù zhèlǐ zěnme zǒu?', vi: 'Xin hỏi, đi đến đây thế nào?', en: 'Excuse me, how do I get here?',
        r: [
          { zh: '直走，然后右转。', py: 'Zhí zǒu, ránhòu yòu zhuǎn.', vi: 'Đi thẳng, rồi rẽ phải.', en: 'Go straight, then turn right.' },
          { zh: '过马路，在对面。', py: 'Guò mǎlù, zài duìmiàn.', vi: 'Qua đường, ở đối diện.', en: 'Cross the road, it\'s opposite.' },
        ] },
      { zh: '往左拐还是往右拐？', py: 'Wǎng zuǒ guǎi háishi wǎng yòu guǎi?', vi: 'Rẽ trái hay rẽ phải?', en: 'Do I turn left or right?',
        r: [
          { zh: '左边。', py: 'Zuǒbian.', vi: 'Bên trái.', en: 'On the left.' },
          { zh: '右边。', py: 'Yòubian.', vi: 'Bên phải.', en: 'On the right.' },
        ] },
      { zh: '是直走吗？', py: 'Shì zhí zǒu ma?', vi: 'Đi thẳng phải không?', en: 'Do I go straight?',
        r: [ { zh: '对，一直走。', py: 'Duì, yìzhí zǒu.', vi: 'Đúng, cứ đi thẳng.', en: 'Yes, keep going straight.' } ] },
      { zh: '你能画给我看吗？', py: 'Nǐ néng huà gěi wǒ kàn ma?', vi: 'Bạn vẽ cho tôi xem được không?', en: 'Can you draw it for me?' },
    ],
  },
  {
    id: 'ask-how-far', group: 'ask', title: 'Còn bao xa, đi bộ được không', icon: '📏', kind: 'daily',
    phrases: [
      { zh: '离这里远吗？', py: 'Lí zhèlǐ yuǎn ma?', vi: 'Có xa đây không?', en: 'Is it far from here?',
        r: [ { zh: '不远，五分钟。', py: 'Bù yuǎn, wǔ fēnzhōng.', vi: 'Không xa, năm phút.', en: 'Not far, five minutes.' } ] },
      { zh: '走路去要多久？', py: 'Zǒulù qù yào duōjiǔ?', vi: 'Đi bộ đi mất bao lâu?', en: 'How long does it take to walk there?',
        r: [ { zh: '十五分钟左右。', py: 'Shíwǔ fēnzhōng zuǒyòu.', vi: 'Khoảng 15 phút.', en: 'About 15 minutes.' },
             { zh: '太远了，坐车吧。', py: 'Tài yuǎn le, zuò chē ba.', vi: 'Xa lắm, đi xe đi.', en: 'It\'s too far, take a taxi.' } ] },
      { zh: '还有多远？', py: 'Hái yǒu duō yuǎn?', vi: 'Còn bao xa?', en: 'How much farther is it?',
        r: [ { zh: '还有两公里。', py: 'Hái yǒu liǎng gōnglǐ.', vi: 'Còn hai ki-lô-mét.', en: 'Two more kilometers.' } ] },
      { zh: '打车要多少钱？', py: 'Dǎchē yào duōshao qián?', vi: 'Đi taxi hết bao nhiêu tiền?', en: 'How much is a taxi?',
        r: [ { zh: '大概二十块。', py: 'Dàgài èrshí kuài.', vi: 'Khoảng hai mươi tệ.', en: 'About 20 yuan.' } ] },
    ],
  },
  {
    id: 'ask-lost', group: 'ask', title: 'Bị lạc, đưa địa chỉ nhờ chỉ đường', icon: '🗺️', kind: 'trouble',
    signs: 'Ngõ nhỏ na ná nhau, bản đồ chấm sai vị trí, biển tên đường chỉ có chữ Hán. Nghe thấy: 迷路了 (lạc đường), 找不到 (không tìm thấy).',
    steps: [
      'Dừng ở chỗ rộng, đừng đi lòng vòng trong ngõ.',
      'Mở vị trí hiện tại trên Amap (高德地图) và đưa màn hình cho người đi đường xem.',
      'Đưa địa chỉ khách sạn bằng chữ Hán cho họ xem, nhờ chỉ hoặc gọi điện giúp.',
      'Nếu không liên lạc được, nhờ cảnh sát (110) giúp.',
    ],
    phrases: [
      { zh: '我迷路了。', py: 'Wǒ mílù le.', vi: 'Tôi bị lạc đường.', en: 'I\'m lost.' },
      { zh: '请帮我看一下这个地址。', py: 'Qǐng bāng wǒ kàn yíxià zhège dìzhǐ.', vi: 'Xin giúp tôi xem địa chỉ này.', en: 'Could you look at this address for me?' },
      { zh: '你能帮我叫车吗？', py: 'Nǐ néng bāng wǒ jiào chē ma?', vi: 'Bạn giúp tôi gọi xe được không?', en: 'Can you call a car for me?' },
      { zh: '我的手机没电了。', py: 'Wǒ de shǒujī méi diàn le.', vi: 'Điện thoại tôi hết pin rồi.', en: 'My phone battery is dead.' },
      { zh: '请帮我打个电话。', py: 'Qǐng bāng wǒ dǎ ge diànhuà.', vi: 'Xin gọi điện giúp tôi.', en: 'Could you make a call for me?' },
    ],
  },
  {
    id: 'ask-find-place', group: 'ask', title: 'Tìm cây ATM, hiệu thuốc, siêu thị, ga tàu điện gần nhất', icon: '🏧', kind: 'daily',
    phrases: [
      { zh: '附近有取款机吗？', py: 'Fùjìn yǒu qǔkuǎnjī ma?', vi: 'Gần đây có cây ATM không?', en: 'Is there an ATM nearby?',
        r: [ { zh: '前面路口有一个。', py: 'Qiánmiàn lùkǒu yǒu yí ge.', vi: 'Ở ngã tư phía trước có một cái.', en: 'There\'s one at the intersection ahead.' } ] },
      { zh: '附近有药店吗？', py: 'Fùjìn yǒu yàodiàn ma?', vi: 'Gần đây có hiệu thuốc không?', en: 'Is there a pharmacy nearby?' },
      { zh: '附近有超市吗？', py: 'Fùjìn yǒu chāoshì ma?', vi: 'Gần đây có siêu thị không?', en: 'Is there a supermarket nearby?' },
      { zh: '最近的地铁站在哪里？', py: 'Zuìjìn de dìtiězhàn zài nǎlǐ?', vi: 'Ga tàu điện gần nhất ở đâu?', en: 'Where is the nearest metro station?',
        r: [ { zh: '一直走，过两个路口。', py: 'Yìzhí zǒu, guò liǎng ge lùkǒu.', vi: 'Đi thẳng, qua hai ngã tư.', en: 'Keep going, pass two intersections.' } ] },
    ],
  },
  {
    id: 'ask-which-exit', group: 'ask', title: 'Ra cửa nào: cửa Đông, Tây, Nam, Bắc', icon: '🚪', kind: 'daily',
    phrases: [
      { zh: '出口在哪里？', py: 'Chūkǒu zài nǎlǐ?', vi: 'Cửa ra ở đâu?', en: 'Where is the exit?',
        r: [
          { zh: '东出口。', py: 'Dōng chūkǒu.', vi: 'Cửa ra phía Đông.', en: 'The east exit.' },
          { zh: '北出口，在对面。', py: 'Běi chūkǒu, zài duìmiàn.', vi: 'Cửa ra phía Bắc, ở đối diện.', en: 'The north exit, opposite.' },
        ] },
      { zh: '去火车站走哪个出口？', py: 'Qù huǒchēzhàn zǒu nǎge chūkǒu?', vi: 'Đi ga tàu thì ra cửa nào?', en: 'Which exit do I take to the train station?',
        r: [ { zh: '北出口。', py: 'Běi chūkǒu.', vi: 'Cửa ra phía Bắc.', en: 'The north exit.' } ] },
      { zh: '是这个出口吗？', py: 'Shì zhège chūkǒu ma?', vi: 'Có phải cửa ra này không?', en: 'Is it this exit?',
        r: [ { zh: '对，就是这个。', py: 'Duì, jiùshì zhège.', vi: 'Đúng, chính là cửa này.', en: 'Yes, this one.' } ] },
      { zh: '西出口在哪里？', py: 'Xī chūkǒu zài nǎlǐ?', vi: 'Cửa ra phía Tây ở đâu?', en: 'Where is the west exit?' },
    ],
  },
  {
    id: 'ask-write-down', group: 'ask', title: 'Xin viết ra giấy, nói chậm, nói vào điện thoại', icon: '📝', kind: 'daily',
    phrases: [
      { zh: '请你写下来，好吗？', py: 'Qǐng nǐ xiě xiàlái, hǎo ma?', vi: 'Xin bạn viết ra giấy, được không?', en: 'Could you write it down, please?',
        r: [ { zh: '好的。', py: 'Hǎo de.', vi: 'Được.', en: 'OK.' } ] },
      { zh: '请说慢一点。', py: 'Qǐng shuō màn yìdiǎn.', vi: 'Xin nói chậm một chút.', en: 'Please speak more slowly.' },
      { zh: '我听不懂。', py: 'Wǒ tīng bu dǒng.', vi: 'Tôi không hiểu.', en: 'I don\'t understand.' },
      { zh: '请对着手机说。', py: 'Qǐng duìzhe shǒujī shuō.', vi: 'Xin nói vào điện thoại.', en: 'Please speak into the phone.' },
    ],
  },
  {
    id: 'ask-meeting-point', group: 'ask', title: 'Hẹn gặp ở đâu, tôi đang ở đây', icon: '📍', kind: 'daily',
    phrases: [
      { zh: '我们在哪里见面？', py: 'Wǒmen zài nǎlǐ jiànmiàn?', vi: 'Chúng ta gặp nhau ở đâu?', en: 'Where shall we meet?',
        r: [ { zh: '在门口见。', py: 'Zài ménkǒu jiàn.', vi: 'Gặp ở cửa.', en: 'Meet at the entrance.' } ] },
      { zh: '我在这里，你在哪里？', py: 'Wǒ zài zhèlǐ, nǐ zài nǎlǐ?', vi: 'Tôi ở đây, bạn ở đâu?', en: 'I\'m here, where are you?' },
      { zh: '请把位置发给我。', py: 'Qǐng bǎ wèizhì fā gěi wǒ.', vi: 'Xin gửi vị trí cho tôi.', en: 'Please send me your location.' },
      { zh: '我在大门口。', py: 'Wǒ zài dàménkǒu.', vi: 'Tôi ở cổng lớn.', en: 'I\'m at the main gate.' },
      { zh: '我在这个路口等你。', py: 'Wǒ zài zhège lùkǒu děng nǐ.', vi: 'Tôi đợi bạn ở ngã tư này.', en: 'I\'ll wait for you at this intersection.' },
    ],
  },
  {
    id: 'ask-help-read', group: 'ask', title: 'Nhờ đọc giúp biển, tin nhắn, thực đơn', icon: '🔤', kind: 'daily',
    phrases: [
      { zh: '请帮我看一下这个牌子。', py: 'Qǐng bāng wǒ kàn yíxià zhège páizi.', vi: 'Xin giúp tôi xem biển này.', en: 'Could you look at this sign for me?' },
      { zh: '这上面写的是什么？', py: 'Zhè shàngmiàn xiě de shì shénme?', vi: 'Trên này viết gì?', en: 'What does this say?' },
      { zh: '这条消息是什么意思？', py: 'Zhè tiáo xiāoxi shì shénme yìsi?', vi: 'Tin nhắn này nghĩa là gì?', en: 'What does this message mean?' },
      { zh: '请给我念一下菜单。', py: 'Qǐng gěi wǒ niàn yíxià càidān.', vi: 'Xin đọc giúp tôi thực đơn.', en: 'Could you read the menu to me?' },
    ],
  },
];

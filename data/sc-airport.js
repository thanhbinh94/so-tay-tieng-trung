// Scenarios of group "airport". Checked content: change wording only on purpose.
export default [
  {
    id: 'flight', group: 'airport', title: 'Chuyến bay trễ, hủy hoặc lỡ chuyến nối', icon: '✈️', kind: 'trouble',
    signs: 'App đặt vé hoặc thông báo của hãng báo trễ; bảng điện tử ở sân bay ghi 延误 (trễ) hoặc 取消 (hủy).',
    steps: [
      'Xem thông báo trên app đặt vé và app của hãng, bật thông báo trước ngày bay.',
      'Ra quầy của hãng trong sân bay để đổi sang chuyến sau. Lỗi do hãng thì hãng đổi miễn phí.',
      'Vé nhiều chặng chung một vé: nếu một chặng trễ làm lỡ chuyến sau, hãng phải xếp chuyến tiếp theo. Đừng tự mua vé mới.',
      'Giữ thẻ lên máy bay và hóa đơn ăn ở để đòi bảo hiểm du lịch.',
    ],
    phrases: [
      { zh: '我的航班延误了。', py: 'Wǒ de hángbān yánwù le.', vi: 'Chuyến bay của tôi bị trễ.' },
      { zh: '我的航班取消了，请帮我改签下一班。', py: 'Wǒ de hángbān qǔxiāo le, qǐng bāng wǒ gǎiqiān xià yì bān.', vi: 'Chuyến bay của tôi bị hủy, xin đổi giúp tôi sang chuyến sau.' },
      { zh: '我要转机，会赶不上。', py: 'Wǒ yào zhuǎnjī, huì gǎn bú shàng.', vi: 'Tôi phải nối chuyến, sẽ không kịp.' },
      { zh: '下一班飞机几点起飞？', py: 'Xià yì bān fēijī jǐ diǎn qǐfēi?', vi: 'Chuyến sau mấy giờ cất cánh?' },
      { zh: '航空公司会安排酒店吗？', py: 'Hángkōng gōngsī huì ānpái jiǔdiàn ma?', vi: 'Hãng có sắp xếp khách sạn không?' },
    ],
  },
  {
    id: 'immigration', group: 'airport', title: 'Bị hỏi khi nhập cảnh', icon: '🛃', kind: 'trouble',
    signs: 'Nhân viên cửa khẩu hỏi mục đích, số ngày ở, nơi ở.',
    steps: [
      'Để sẵn trong một túi: hộ chiếu có visa, bản in lịch trình, xác nhận khách sạn, vé chiều về.',
      'Trả lời ngắn: đi du lịch, ở mấy ngày, ngày về. Đưa giấy tờ thay vì giải thích dài.',
      'Lấy dấu vân tay ở máy tự động trước khi xếp hàng nếu có biển hướng dẫn.',
    ],
    phrases: [
      { zh: '我来旅游。', py: 'Wǒ lái lǚyóu.', vi: 'Tôi đến du lịch.' },
      { zh: '这是我的行程单和酒店预订。', py: 'Zhè shì wǒ de xíngchéngdān hé jiǔdiàn yùdìng.', vi: 'Đây là lịch trình và đặt phòng khách sạn của tôi.' },
      { zh: '这是我的回程机票。', py: 'Zhè shì wǒ de huíchéng jīpiào.', vi: 'Đây là vé máy bay chiều về của tôi.' },
      { zh: '对不起，我听不懂中文。', py: 'Duìbuqǐ, wǒ tīng bù dǒng Zhōngwén.', vi: 'Xin lỗi, tôi không nghe hiểu tiếng Trung.' },
    ],
  },
  {
    id: 'luggage', group: 'airport', title: 'Hành lý không ra hoặc bị hỏng', icon: '🧳', kind: 'trouble',
    signs: 'Băng chuyền dừng mà không thấy vali.',
    steps: [
      'Chưa ra khỏi khu nhận hành lý. Tìm quầy 行李查询 (tra cứu hành lý).',
      'Đưa thẻ hành lý (tem dán sau thẻ lên máy bay hoặc hộ chiếu) và lập biên bản, chụp lại biên bản.',
      'Ghi tên khách sạn các đêm tới để hãng gửi vali đến.',
    ],
    phrases: [
      { zh: '我的行李没有到。', py: 'Wǒ de xíngli méiyǒu dào.', vi: 'Hành lý của tôi chưa ra.' },
      { zh: '这是我的行李牌。', py: 'Zhè shì wǒ de xínglipái.', vi: 'Đây là thẻ hành lý của tôi.' },
      { zh: '我的行李箱坏了。', py: 'Wǒ de xínglixiāng huài le.', vi: 'Vali của tôi bị hỏng.' },
      { zh: '请把行李送到这家酒店。', py: 'Qǐng bǎ xíngli sòng dào zhè jiā jiǔdiàn.', vi: 'Xin gửi hành lý đến khách sạn này.' },
    ],
  },
  {
    id: 'airport-checkin', group: 'airport', title: 'Làm thủ tục, chọn ghế, gửi hành lý', icon: '🎫', kind: 'daily',
    phrases: [
      { zh: '我要办理值机手续。', py: 'Wǒ yào bànlǐ zhíjī shǒuxù.', vi: 'Tôi muốn làm thủ tục lên máy bay.' },
      { zh: '这是我的护照。', py: 'Zhè shì wǒ de hùzhào.', vi: 'Đây là hộ chiếu của tôi.' },
      { zh: '我要靠窗的座位。', py: 'Wǒ yào kàochuāng de zuòwèi.', vi: 'Tôi muốn ghế cạnh cửa sổ.',
        r: [ { zh: '不好意思，靠窗的座位满了。', py: 'Bù hǎoyìsi, kàochuāng de zuòwèi mǎn le.', vi: 'Xin lỗi, ghế cạnh cửa sổ hết rồi.' } ] },
      { zh: '我有一个行李箱要托运。', py: 'Wǒ yǒu yí ge xínglixiāng yào tuōyùn.', vi: 'Tôi có một vali cần ký gửi.' },
      { zh: '请问几点开始登机？', py: 'Qǐngwèn jǐ diǎn kāishǐ dēngjī?', vi: 'Mấy giờ bắt đầu lên máy bay?',
        r: [ { zh: '十点开始登机。', py: 'Shí diǎn kāishǐ dēngjī.', vi: 'Mười giờ bắt đầu lên máy bay.' } ] },
    ],
  },
  {
    id: 'airport-overweight', group: 'airport', title: 'Hành lý quá cân hoặc quá kích thước', icon: '⚖️', kind: 'trouble',
    signs: 'Nhân viên cân vali và báo 超重 (quá cân) hoặc 超大 (quá khổ).',
    steps: [
      'Mở vali ngay trước quầy, lấy đồ nặng sang túi xách tay nếu được.',
      'Hỏi phụ phí bao nhiêu. Trả bằng Alipay, WeChat hoặc tiền mặt tại quầy.',
      'Sạc dự phòng và bật lửa không được để trong vali ký gửi, phải mang theo người. Sạc dự phòng phải có dấu 3C mới được mang lên máy bay nội địa.',
    ],
    phrases: [
      { zh: '我的行李超重了。', py: 'Wǒ de xíngli chāozhòng le.', vi: 'Hành lý của tôi bị quá cân.' },
      { zh: '超重费多少钱？', py: 'Chāozhòngfèi duōshao qián?', vi: 'Phụ phí quá cân bao nhiêu tiền?',
        r: [ { zh: '一共两百块。', py: 'Yígòng liǎng bǎi kuài.', vi: 'Tổng cộng hai trăm tệ.' } ] },
      { zh: '我可以把东西拿出来吗？', py: 'Wǒ kěyǐ bǎ dōngxi ná chūlái ma?', vi: 'Tôi lấy đồ ra được không?' },
      { zh: '我能重新整理一下行李吗？', py: 'Wǒ néng chóngxīn zhěnglǐ yíxià xíngli ma?', vi: 'Tôi sắp xếp lại hành lý được không?' },
      { zh: '可以用支付宝付吗？', py: 'Kěyǐ yòng Zhīfùbǎo fù ma?', vi: 'Trả bằng Alipay được không?' },
    ],
  },
  {
    id: 'airport-security', group: 'airport', title: 'Qua an ninh: sạc dự phòng, chất lỏng', icon: '🔋', kind: 'daily',
    phrases: [
      { zh: '这里是安检吗？', py: 'Zhèlǐ shì ānjiǎn ma?', vi: 'Đây có phải khu kiểm tra an ninh không?' },
      { zh: '我的充电宝可以带上飞机吗？', py: 'Wǒ de chōngdiànbǎo kěyǐ dài shàng fēijī ma?', vi: 'Sạc dự phòng có mang lên máy bay được không?',
        r: [ { zh: '可以，但不能托运。', py: 'Kěyǐ, dàn bù néng tuōyùn.', vi: 'Được, nhưng không được ký gửi.' },
             { zh: '没有3C标志的不能带。', py: 'Méiyǒu 3C biāozhì de bù néng dài.', vi: 'Không có dấu 3C thì không được mang.' } ] },
      { zh: '这个液体可以带吗？', py: 'Zhège yètǐ kěyǐ dài ma?', vi: 'Chất lỏng này mang được không?',
        r: [ { zh: '超过一百毫升不可以。', py: 'Chāoguò yìbǎi háoshēng bù kěyǐ.', vi: 'Quá 100 ml thì không được.' } ] },
      { zh: '电脑要拿出来吗？', py: 'Diànnǎo yào ná chūlái ma?', vi: 'Có phải lấy laptop ra không?',
        r: [ { zh: '要，放在筐里。', py: 'Yào, fàng zài kuāng lǐ.', vi: 'Có, để vào khay.' } ] },
      { zh: '我的水要扔掉吗？', py: 'Wǒ de shuǐ yào rēngdiào ma?', vi: 'Nước của tôi có phải bỏ đi không?' },
    ],
  },
  {
    id: 'airport-gate', group: 'airport', title: 'Đổi cổng lên máy bay, không tìm thấy cổng', icon: '🚪', kind: 'trouble',
    signs: 'Bảng điện tử ghi 登机口变更 (đổi cổng lên máy bay), hoặc giờ 登机 (lên máy bay) đã thay đổi.',
    steps: [
      'Nhìn lại bảng điện tử hoặc app đặt vé để xem cổng mới.',
      'Hỏi nhân viên gần nhất hoặc quầy hướng dẫn 问询处 (hỏi đáp).',
      'Đi sớm: sân bay lớn có thể mất 15–30 phút để sang cổng khác.',
    ],
    phrases: [
      { zh: '我的登机口在哪里？', py: 'Wǒ de dēngjīkǒu zài nǎlǐ?', vi: 'Cổng lên máy bay của tôi ở đâu?',
        r: [ { zh: '在三号登机口。', py: 'Zài sān hào dēngjīkǒu.', vi: 'Ở cổng số 3.' } ] },
      { zh: '登机口改了吗？', py: 'Dēngjīkǒu gǎi le ma?', vi: 'Cổng lên máy bay đã đổi chưa?' },
      { zh: '去这个登机口怎么走？', py: 'Qù zhège dēngjīkǒu zěnme zǒu?', vi: 'Đi cổng này thế nào?' },
      { zh: '还有多久开始登机？', py: 'Hái yǒu duōjiǔ kāishǐ dēngjī?', vi: 'Còn bao lâu nữa thì bắt đầu lên máy bay?' },
    ],
  },
  {
    id: 'airport-arrival-card', group: 'airport', title: 'Tờ khai nhập cảnh, lấy vân tay', icon: '📝', kind: 'daily',
    phrases: [
      { zh: '请给我一张入境卡。', py: 'Qǐng gěi wǒ yì zhāng rùjìngkǎ.', vi: 'Xin cho tôi một tờ khai nhập cảnh.' },
      { zh: '我怎么填？', py: 'Wǒ zěnme tián?', vi: 'Tôi điền thế nào?' },
      { zh: '我可以用英文填吗？', py: 'Wǒ kěyǐ yòng Yīngwén tián ma?', vi: 'Tôi điền bằng tiếng Anh được không?' },
      { zh: '我已经在网上填了入境卡。', py: 'Wǒ yǐjīng zài wǎngshàng tián le rùjìngkǎ.', vi: 'Tôi đã khai tờ nhập cảnh trên mạng rồi.' },
      { zh: '在哪里按指纹？', py: 'Zài nǎlǐ àn zhǐwén?', vi: 'Lấy dấu vân tay ở đâu?' },
    ],
  },
  {
    id: 'airport-transfer', group: 'airport', title: 'Nối chuyến ở Côn Minh: có phải lấy lại hành lý không', icon: '🔄', kind: 'daily',
    phrases: [
      { zh: '转机怎么走？', py: 'Zhuǎnjī zěnme zǒu?', vi: 'Nối chuyến đi lối nào?' },
      { zh: '行李要在这里取吗？', py: 'Xíngli yào zài zhèlǐ qǔ ma?', vi: 'Hành lý có phải lấy ở đây không?',
        r: [ { zh: '在这里取，然后再托运。', py: 'Zài zhèlǐ qǔ, ránhòu zài tuōyùn.', vi: 'Lấy ở đây rồi ký gửi lại.' },
             { zh: '不用取，直接托运。', py: 'Bú yòng qǔ, zhíjiē tuōyùn.', vi: 'Không cần lấy, ký gửi thẳng.' } ] },
      { zh: '行李可以直接托运到目的地吗？', py: 'Xíngli kěyǐ zhíjiē tuōyùn dào mùdìdì ma?', vi: 'Hành lý ký thẳng đến điểm cuối được không?' },
      { zh: '转机还要再过一次安检吗？', py: 'Zhuǎnjī hái yào zài guò yí cì ānjiǎn ma?', vi: 'Nối chuyến có phải qua an ninh thêm lần nữa không?' },
    ],
  },
  {
    id: 'airport-to-city', group: 'airport', title: 'Từ sân bay vào thành phố: tàu điện, xe buýt, taxi', icon: '🚇', kind: 'daily',
    phrases: [
      { zh: '去市中心怎么走？', py: 'Qù shìzhōngxīn zěnme zǒu?', vi: 'Đi trung tâm thành phố thế nào?',
        r: [ { zh: '坐地铁或者机场大巴。', py: 'Zuò dìtiě huòzhě jīchǎng dàbā.', vi: 'Đi tàu điện ngầm hoặc xe buýt sân bay.' } ] },
      { zh: '地铁站在哪里？', py: 'Dìtiězhàn zài nǎlǐ?', vi: 'Ga tàu điện ngầm ở đâu?' },
      { zh: '去这个地址要多少钱？', py: 'Qù zhège dìzhǐ yào duōshao qián?', vi: 'Đi địa chỉ này bao nhiêu tiền?' },
      { zh: '请打表。', py: 'Qǐng dǎbiǎo.', vi: 'Xin bật đồng hồ tính tiền.' },
      { zh: '我用滴滴叫车，在哪里上车？', py: 'Wǒ yòng Dīdī jiàochē, zài nǎlǐ shàngchē?', vi: 'Tôi gọi Didi, lên xe ở đâu?' },
    ],
  },
];

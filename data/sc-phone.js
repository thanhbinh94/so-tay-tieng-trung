// Scenarios of group "phone". Checked content: change wording only on purpose.
export default [
  {
    id: 'phone', group: 'phone', title: 'Mất mạng, điện thoại hết pin, lạc nhau', icon: '📵', kind: 'trouble',
    signs: 'eSIM không vào mạng, VPN không chạy, hết pin giữa đường.',
    steps: [
      'Mang sạc dự phòng. Nhiều quán có trạm thuê sạc dự phòng quét mã.',
      'Chụp màn hình sẵn: đặt phòng, vé, địa chỉ khách sạn chữ Hán, để xem khi không có mạng.',
      'Hẹn trước điểm gặp nhau mỗi ngày (cổng khách sạn) nếu lạc nhau.',
    ],
    phrases: [
      { zh: '有Wi-Fi吗？密码是多少？', py: 'Yǒu Wi-Fi ma? Mìmǎ shì duōshao?', vi: 'Có Wi-Fi không? Mật khẩu là gì?' },
      { zh: '我可以在这里充电吗？', py: 'Wǒ kěyǐ zài zhèlǐ chōngdiàn ma?', vi: 'Tôi sạc điện thoại ở đây được không?' },
      { zh: '我找不到我的朋友，可以借用一下手机吗？', py: 'Wǒ zhǎo bu dào wǒ de péngyou, kěyǐ jièyòng yíxià shǒujī ma?', vi: 'Tôi lạc bạn, cho tôi mượn điện thoại một chút được không?' },
      { zh: '附近有共享充电宝吗？', py: 'Fùjìn yǒu gòngxiǎng chōngdiànbǎo ma?', vi: 'Gần đây có chỗ thuê sạc dự phòng không?' },
    ],
  },
  {
    id: 'phone-wifi', group: 'phone', title: 'Hỏi Wi-Fi và mật khẩu', icon: '📶', kind: 'daily',
    phrases: [
      { zh: '这里有Wi-Fi吗？', py: 'Zhèlǐ yǒu Wi-Fi ma?', vi: 'Ở đây có Wi-Fi không?',
        r: [ { zh: '有的。', py: 'Yǒu de.', vi: 'Có.' },
             { zh: '没有Wi-Fi。', py: 'Méiyǒu Wi-Fi.', vi: 'Không có Wi-Fi.' } ] },
      { zh: '密码是多少？', py: 'Mìmǎ shì duōshao?', vi: 'Mật khẩu là bao nhiêu?',
        r: [ { zh: '密码在墙上。', py: 'Mìmǎ zài qiángshàng.', vi: 'Mật khẩu ở trên tường.' } ] },
      { zh: '请再说一遍。', py: 'Qǐng zài shuō yí biàn.', vi: 'Xin nói lại một lần nữa.' },
      { zh: '可以帮我连接吗？', py: 'Kěyǐ bāng wǒ liánjiē ma?', vi: 'Giúp tôi kết nối được không?' },
    ],
  },
  {
    id: 'phone-charge', group: 'phone', title: 'Xin sạc điện thoại nhờ, mượn dây sạc', icon: '🔌', kind: 'daily',
    phrases: [
      { zh: '可以借我充电线吗？', py: 'Kěyǐ jiè wǒ chōngdiànxiàn ma?', vi: 'Cho tôi mượn dây sạc được không?',
        r: [ { zh: '可以。', py: 'Kěyǐ.', vi: 'Được.' },
             { zh: '没有，你可以租充电宝。', py: 'Méiyǒu, nǐ kěyǐ zū chōngdiànbǎo.', vi: 'Không có, anh/chị thuê sạc dự phòng nhé.' } ] },
      { zh: '我的手机没电了。', py: 'Wǒ de shǒujī méi diàn le.', vi: 'Điện thoại tôi hết pin rồi.' },
      { zh: '有Type-C的线吗？', py: 'Yǒu Type-C de xiàn ma?', vi: 'Có dây sạc Type-C không?' },
      { zh: '用完我就还给你。', py: 'Yòngwán wǒ jiù huán gěi nǐ.', vi: 'Dùng xong tôi trả lại anh/chị ngay.' },
    ],
  },
  {
    id: 'phone-power-bank', group: 'phone', title: 'Thuê sạc dự phòng dùng chung, trả lại', icon: '🔋', kind: 'daily',
    phrases: [
      { zh: '哪里可以租共享充电宝？', py: 'Nǎlǐ kěyǐ zū gòngxiǎng chōngdiànbǎo?', vi: 'Thuê sạc dự phòng dùng chung ở đâu?' },
      { zh: '我想租一个充电宝。', py: 'Wǒ xiǎng zū yí ge chōngdiànbǎo.', vi: 'Tôi muốn thuê một sạc dự phòng.' },
      { zh: '怎么付钱？', py: 'Zěnme fù qián?', vi: 'Trả tiền thế nào?',
        r: [ { zh: '扫码就可以。', py: 'Sǎomǎ jiù kěyǐ.', vi: 'Quét mã là được.' },
             { zh: '押金五十块。', py: 'Yājīn wǔshí kuài.', vi: 'Tiền cọc năm mươi tệ.' } ] },
      { zh: '充电宝在哪里还？', py: 'Chōngdiànbǎo zài nǎlǐ huán?', vi: 'Trả sạc dự phòng ở đâu?' },
      { zh: '押金什么时候退？', py: 'Yājīn shénme shíhou tuì?', vi: 'Khi nào hoàn lại tiền cọc?',
        r: [ { zh: '还了充电宝就退。', py: 'Huán le chōngdiànbǎo jiù tuì.', vi: 'Trả sạc rồi thì hoàn tiền.' } ] },
    ],
  },
  {
    id: 'phone-sim', group: 'phone', title: 'Mua SIM bằng hộ chiếu', icon: '📇', kind: 'daily',
    phrases: [
      { zh: '我想买一张电话卡。', py: 'Wǒ xiǎng mǎi yì zhāng diànhuàkǎ.', vi: 'Tôi muốn mua một thẻ SIM.' },
      { zh: '我是外国人，可以用护照办吗？', py: 'Wǒ shì wàiguórén, kěyǐ yòng hùzhào bàn ma?', vi: 'Tôi là người nước ngoài, làm bằng hộ chiếu được không?',
        r: [ { zh: '可以，请出示护照。', py: 'Kěyǐ, qǐng chūshì hùzhào.', vi: 'Được, xin xuất trình hộ chiếu.' } ] },
      { zh: '一个月多少钱？', py: 'Yí ge yuè duōshao qián?', vi: 'Một tháng bao nhiêu tiền?' },
      { zh: '有多少流量？', py: 'Yǒu duōshao liúliàng?', vi: 'Được bao nhiêu dung lượng?' },
      { zh: '可以用支付宝充值吗？', py: 'Kěyǐ yòng Zhīfùbǎo chōngzhí ma?', vi: 'Nạp tiền bằng Alipay được không?' },
    ],
  },
  {
    id: 'phone-no-internet', group: 'phone', title: 'Không vào được mạng, hết dung lượng', icon: '📡', kind: 'trouble',
    signs: 'Góc màn hình không có vạch sóng, hiện 无服务 (không có dịch vụ) hoặc 流量用完 (hết dung lượng). Google, Facebook, WhatsApp không mở được là chuyện bình thường ở Trung Quốc.',
    steps: [
      'Bật chế độ máy bay (飞行模式), đợi 10 giây, tắt đi để bắt lại sóng.',
      'Kiểm tra dung lượng trong app nhà mạng; hết thì nạp thêm trên app.',
      'Dùng Alipay, WeChat, Amap (高德地图) để đi lại và thanh toán; các app này chạy ở Trung Quốc.',
      'Vẫn không được: nhờ khách sạn cho dùng Wi-Fi, hoặc mua SIM địa phương.',
    ],
    phrases: [
      { zh: '我的手机没有信号。', py: 'Wǒ de shǒujī méiyǒu xìnhào.', vi: 'Điện thoại tôi không có sóng.' },
      { zh: '网络很慢，打不开。', py: 'Wǎngluò hěn màn, dǎ bu kāi.', vi: 'Mạng rất chậm, không mở được.' },
      { zh: '我的流量用完了。', py: 'Wǒ de liúliàng yòngwán le.', vi: 'Dung lượng của tôi hết rồi.' },
      { zh: '哪里可以充值流量？', py: 'Nǎlǐ kěyǐ chōngzhí liúliàng?', vi: 'Nạp thêm dung lượng ở đâu?' },
      { zh: '请帮我看一下手机设置。', py: 'Qǐng bāng wǒ kàn yíxià shǒujī shèzhì.', vi: 'Xin giúp tôi xem cài đặt điện thoại.' },
    ],
  },
  {
    id: 'phone-adapter', group: 'phone', title: 'Ổ cắm không vừa phích, cần mua đầu chuyển hoặc dây sạc', icon: '🔧', kind: 'trouble',
    signs: 'Phích cắm không vừa ổ 插座 (chāzuò, ổ cắm), hoặc cắm sạc vào mà không lên điện. Ổ ở Trung Quốc thường là kiểu A, C, I, điện 220V.',
    steps: [
      'Mang đầu chuyển phích kiểu A hoặc I, mua ở siêu thị hoặc cửa hàng tiện lợi (便利店).',
      'Sạc điện thoại thường ghi 100–240V nên dùng được với 220V; máy cạo râu, máy sấy tóc phải kiểm tra riêng.',
      'Dây sạc hỏng: mua mới ở cửa hàng điện tử (数码店).',
      'Ổ điện có mùi khét hoặc tia lửa: rút ra ngay, báo lễ tân.',
    ],
    phrases: [
      { zh: '这个插头插不进去。', py: 'Zhège chātóu chā bu jìnqu.', vi: 'Phích cắm này không cắm vào được.' },
      { zh: '有没有转换插头？', py: 'Yǒu méiyǒu zhuǎnhuàn chātóu?', vi: 'Có đầu chuyển phích không?',
        r: [ { zh: '有，在前台。', py: 'Yǒu, zài qiántái.', vi: 'Có, ở quầy lễ tân.' },
             { zh: '没有，你去超市买。', py: 'Méiyǒu, nǐ qù chāoshì mǎi.', vi: 'Không có, anh/chị ra siêu thị mua.' } ] },
      { zh: '我想买一根充电线。', py: 'Wǒ xiǎng mǎi yì gēn chōngdiànxiàn.', vi: 'Tôi muốn mua một dây sạc.' },
      { zh: '这个插座有电吗？', py: 'Zhège chāzuò yǒu diàn ma?', vi: 'Ổ cắm này có điện không?' },
    ],
  },
  {
    id: 'phone-ask-call', group: 'phone', title: 'Nhờ gọi điện giúp cho tài xế hoặc khách sạn', icon: '📞', kind: 'trouble',
    signs: 'Tài xế hoặc lễ tân gọi điện bằng tiếng Trung, bạn không nghe được. Điện thoại báo 无人接听 (không ai nghe máy).',
    steps: [
      'Đưa điện thoại cho người Trung Quốc gần đó, đọc tên khách sạn hoặc đưa màn hình có chữ Hán.',
      'Nhờ họ nói rõ bạn đang ở đâu và muốn đi đâu.',
      'Khẩn cấp: gọi 110 (công an), 120 (cấp cứu), 119 (cứu hỏa).',
      'Trước khi đi, lưu sẵn số khách sạn và tên chữ Hán trong điện thoại.',
    ],
    phrases: [
      { zh: '可以帮我打个电话吗？', py: 'Kěyǐ bāng wǒ dǎ ge diànhuà ma?', vi: 'Giúp tôi gọi một cuộc điện thoại được không?' },
      { zh: '请你跟司机说一下。', py: 'Qǐng nǐ gēn sījī shuō yíxià.', vi: 'Xin anh/chị nói với tài xế một chút.' },
      { zh: '请告诉他我在哪里。', py: 'Qǐng gàosu tā wǒ zài nǎlǐ.', vi: 'Xin nói với anh ấy tôi đang ở đâu.' },
      { zh: '电话没人接。', py: 'Diànhuà méi rén jiē.', vi: 'Không ai nghe máy.' },
      { zh: '我在这里，请来接我。', py: 'Wǒ zài zhèlǐ, qǐng lái jiē wǒ.', vi: 'Tôi ở đây, xin đến đón tôi.' },
    ],
  },
  {
    id: 'phone-translate', group: 'phone', title: 'Nhờ dịch qua điện thoại, nói chậm lại', icon: '🌐', kind: 'daily',
    phrases: [
      { zh: '请对着手机说话。', py: 'Qǐng duìzhe shǒujī shuōhuà.', vi: 'Xin nói vào điện thoại.',
        r: [ { zh: '好的，你说。', py: 'Hǎo de, nǐ shuō.', vi: 'Được, anh/chị nói đi.' } ] },
      { zh: '请说慢一点。', py: 'Qǐng shuō màn yìdiǎn.', vi: 'Xin nói chậm một chút.' },
      { zh: '我没听懂，请写下来。', py: 'Wǒ méi tīngdǒng, qǐng xiě xiàlái.', vi: 'Tôi không hiểu, xin viết ra.' },
      { zh: '我用翻译软件。', py: 'Wǒ yòng fānyì ruǎnjiàn.', vi: 'Tôi dùng app dịch.' },
      { zh: '谢谢你，我明白了。', py: 'Xièxie nǐ, wǒ míngbai le.', vi: 'Cảm ơn, tôi hiểu rồi.' },
    ],
  },
];

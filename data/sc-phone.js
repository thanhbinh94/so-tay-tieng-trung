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
      { zh: '有Wi-Fi吗？密码是多少？', py: 'Yǒu Wi-Fi ma? Mìmǎ shì duōshao?', vi: 'Có Wi-Fi không? Mật khẩu là gì?', en: 'Is there Wi-Fi? What is the password?' },
      { zh: '我可以在这里充电吗？', py: 'Wǒ kěyǐ zài zhèlǐ chōngdiàn ma?', vi: 'Tôi sạc điện thoại ở đây được không?', en: 'Can I charge my phone here?' },
      { zh: '我找不到我的朋友，可以借用一下手机吗？', py: 'Wǒ zhǎo bu dào wǒ de péngyou, kěyǐ jièyòng yíxià shǒujī ma?', vi: 'Tôi lạc bạn, cho tôi mượn điện thoại một chút được không?', en: 'I can\'t find my friend. Can I borrow your phone for a moment?' },
      { zh: '附近有共享充电宝吗？', py: 'Fùjìn yǒu gòngxiǎng chōngdiànbǎo ma?', vi: 'Gần đây có chỗ thuê sạc dự phòng không?', en: 'Is there a shared power bank nearby?' },
    ],
  },
  {
    id: 'phone-wifi', group: 'phone', title: 'Hỏi Wi-Fi và mật khẩu', icon: '📶', kind: 'daily',
    phrases: [
      { zh: '这里有Wi-Fi吗？', py: 'Zhèlǐ yǒu Wi-Fi ma?', vi: 'Ở đây có Wi-Fi không?', en: 'Is there Wi-Fi here?',
        r: [ { zh: '有的。', py: 'Yǒu de.', vi: 'Có.', en: 'Yes, there is.' },
             { zh: '没有Wi-Fi。', py: 'Méiyǒu Wi-Fi.', vi: 'Không có Wi-Fi.', en: 'No Wi-Fi.' } ] },
      { zh: '密码是多少？', py: 'Mìmǎ shì duōshao?', vi: 'Mật khẩu là bao nhiêu?', en: 'What is the password?',
        r: [ { zh: '密码在墙上。', py: 'Mìmǎ zài qiángshàng.', vi: 'Mật khẩu ở trên tường.', en: 'The password is on the wall.' } ] },
      { zh: '请再说一遍。', py: 'Qǐng zài shuō yí biàn.', vi: 'Xin nói lại một lần nữa.', en: 'Please say it again.' },
      { zh: '可以帮我连接吗？', py: 'Kěyǐ bāng wǒ liánjiē ma?', vi: 'Giúp tôi kết nối được không?', en: 'Can you help me connect?' },
    ],
  },
  {
    id: 'phone-charge', group: 'phone', title: 'Xin sạc điện thoại nhờ, mượn dây sạc', icon: '🔌', kind: 'daily',
    phrases: [
      { zh: '可以借我充电线吗？', py: 'Kěyǐ jiè wǒ chōngdiànxiàn ma?', vi: 'Cho tôi mượn dây sạc được không?', en: 'Can I borrow a charging cable?',
        r: [ { zh: '可以。', py: 'Kěyǐ.', vi: 'Được.', en: 'Yes, sure.' },
             { zh: '没有，你可以租充电宝。', py: 'Méiyǒu, nǐ kěyǐ zū chōngdiànbǎo.', vi: 'Không có, anh/chị thuê sạc dự phòng nhé.', en: 'No, you can rent a power bank.' } ] },
      { zh: '我的手机没电了。', py: 'Wǒ de shǒujī méi diàn le.', vi: 'Điện thoại tôi hết pin rồi.', en: 'My phone is out of battery.' },
      { zh: '有Type-C的线吗？', py: 'Yǒu Type-C de xiàn ma?', vi: 'Có dây sạc Type-C không?', en: 'Do you have a Type-C cable?' },
      { zh: '用完我就还给你。', py: 'Yòngwán wǒ jiù huán gěi nǐ.', vi: 'Dùng xong tôi trả lại anh/chị ngay.', en: 'I\'ll give it back as soon as I\'m done.' },
    ],
  },
  {
    id: 'phone-power-bank', group: 'phone', title: 'Thuê sạc dự phòng dùng chung, trả lại', icon: '🔋', kind: 'daily',
    phrases: [
      { zh: '哪里可以租共享充电宝？', py: 'Nǎlǐ kěyǐ zū gòngxiǎng chōngdiànbǎo?', vi: 'Thuê sạc dự phòng dùng chung ở đâu?', en: 'Where can I rent a shared power bank?' },
      { zh: '我想租一个充电宝。', py: 'Wǒ xiǎng zū yí ge chōngdiànbǎo.', vi: 'Tôi muốn thuê một sạc dự phòng.', en: 'I\'d like to rent a power bank.' },
      { zh: '怎么付钱？', py: 'Zěnme fù qián?', vi: 'Trả tiền thế nào?', en: 'How do I pay?',
        r: [ { zh: '扫码就可以。', py: 'Sǎomǎ jiù kěyǐ.', vi: 'Quét mã là được.', en: 'Just scan the code.' },
             { zh: '押金五十块。', py: 'Yājīn wǔshí kuài.', vi: 'Tiền cọc năm mươi tệ.', en: 'The deposit is 50 yuan.' } ] },
      { zh: '充电宝在哪里还？', py: 'Chōngdiànbǎo zài nǎlǐ huán?', vi: 'Trả sạc dự phòng ở đâu?', en: 'Where do I return the power bank?' },
      { zh: '押金什么时候退？', py: 'Yājīn shénme shíhou tuì?', vi: 'Khi nào hoàn lại tiền cọc?', en: 'When will I get the deposit back?',
        r: [ { zh: '还了充电宝就退。', py: 'Huán le chōngdiànbǎo jiù tuì.', vi: 'Trả sạc rồi thì hoàn tiền.', en: 'You get it back when you return the power bank.' } ] },
    ],
  },
  {
    id: 'phone-sim', group: 'phone', title: 'Mua SIM bằng hộ chiếu', icon: '📇', kind: 'daily',
    phrases: [
      { zh: '我想买一张电话卡。', py: 'Wǒ xiǎng mǎi yì zhāng diànhuàkǎ.', vi: 'Tôi muốn mua một thẻ SIM.', en: 'I\'d like to buy a SIM card.' },
      { zh: '我是外国人，可以用护照办吗？', py: 'Wǒ shì wàiguórén, kěyǐ yòng hùzhào bàn ma?', vi: 'Tôi là người nước ngoài, làm bằng hộ chiếu được không?', en: 'I\'m a foreigner. Can I register with my passport?',
        r: [ { zh: '可以，请出示护照。', py: 'Kěyǐ, qǐng chūshì hùzhào.', vi: 'Được, xin xuất trình hộ chiếu.', en: 'Yes, please show your passport.' } ] },
      { zh: '一个月多少钱？', py: 'Yí ge yuè duōshao qián?', vi: 'Một tháng bao nhiêu tiền?', en: 'How much is it per month?' },
      { zh: '有多少流量？', py: 'Yǒu duōshao liúliàng?', vi: 'Được bao nhiêu dung lượng?', en: 'How much data is included?' },
      { zh: '可以用支付宝充值吗？', py: 'Kěyǐ yòng Zhīfùbǎo chōngzhí ma?', vi: 'Nạp tiền bằng Alipay được không?', en: 'Can I top up with Alipay?' },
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
      { zh: '我的手机没有信号。', py: 'Wǒ de shǒujī méiyǒu xìnhào.', vi: 'Điện thoại tôi không có sóng.', en: 'My phone has no signal.' },
      { zh: '网络很慢，打不开。', py: 'Wǎngluò hěn màn, dǎ bu kāi.', vi: 'Mạng rất chậm, không mở được.', en: 'The internet is very slow, nothing loads.' },
      { zh: '我的流量用完了。', py: 'Wǒ de liúliàng yòngwán le.', vi: 'Dung lượng của tôi hết rồi.', en: 'I\'ve used up my data.' },
      { zh: '哪里可以充值流量？', py: 'Nǎlǐ kěyǐ chōngzhí liúliàng?', vi: 'Nạp thêm dung lượng ở đâu?', en: 'Where can I top up data?' },
      { zh: '请帮我看一下手机设置。', py: 'Qǐng bāng wǒ kàn yíxià shǒujī shèzhì.', vi: 'Xin giúp tôi xem cài đặt điện thoại.', en: 'Please help me check my phone settings.' },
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
      { zh: '这个插头插不进去。', py: 'Zhège chātóu chā bu jìnqu.', vi: 'Phích cắm này không cắm vào được.', en: 'This plug won\'t fit in.' },
      { zh: '有没有转换插头？', py: 'Yǒu méiyǒu zhuǎnhuàn chātóu?', vi: 'Có đầu chuyển phích không?', en: 'Do you have an adapter plug?',
        r: [ { zh: '有，在前台。', py: 'Yǒu, zài qiántái.', vi: 'Có, ở quầy lễ tân.', en: 'Yes, at the front desk.' },
             { zh: '没有，你去超市买。', py: 'Méiyǒu, nǐ qù chāoshì mǎi.', vi: 'Không có, anh/chị ra siêu thị mua.', en: 'No, go and buy one at the supermarket.' } ] },
      { zh: '我想买一根充电线。', py: 'Wǒ xiǎng mǎi yì gēn chōngdiànxiàn.', vi: 'Tôi muốn mua một dây sạc.', en: 'I\'d like to buy a charging cable.' },
      { zh: '这个插座有电吗？', py: 'Zhège chāzuò yǒu diàn ma?', vi: 'Ổ cắm này có điện không?', en: 'Does this socket have power?' },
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
      { zh: '可以帮我打个电话吗？', py: 'Kěyǐ bāng wǒ dǎ ge diànhuà ma?', vi: 'Giúp tôi gọi một cuộc điện thoại được không?', en: 'Can you make a phone call for me?' },
      { zh: '请你跟司机说一下。', py: 'Qǐng nǐ gēn sījī shuō yíxià.', vi: 'Xin anh/chị nói với tài xế một chút.', en: 'Please tell the driver.' },
      { zh: '请告诉他我在哪里。', py: 'Qǐng gàosu tā wǒ zài nǎlǐ.', vi: 'Xin nói với anh ấy tôi đang ở đâu.', en: 'Please tell him where I am.' },
      { zh: '电话没人接。', py: 'Diànhuà méi rén jiē.', vi: 'Không ai nghe máy.', en: 'Nobody answers the phone.' },
      { zh: '我在这里，请来接我。', py: 'Wǒ zài zhèlǐ, qǐng lái jiē wǒ.', vi: 'Tôi ở đây, xin đến đón tôi.', en: 'I\'m here. Please come and pick me up.' },
    ],
  },
  {
    id: 'phone-translate', group: 'phone', title: 'Nhờ dịch qua điện thoại, nói chậm lại', icon: '🌐', kind: 'daily',
    phrases: [
      { zh: '请对着手机说话。', py: 'Qǐng duìzhe shǒujī shuōhuà.', vi: 'Xin nói vào điện thoại.', en: 'Please speak into the phone.',
        r: [ { zh: '好的，你说。', py: 'Hǎo de, nǐ shuō.', vi: 'Được, anh/chị nói đi.', en: 'OK, go ahead.' } ] },
      { zh: '请说慢一点。', py: 'Qǐng shuō màn yìdiǎn.', vi: 'Xin nói chậm một chút.', en: 'Please speak a little more slowly.' },
      { zh: '我没听懂，请写下来。', py: 'Wǒ méi tīngdǒng, qǐng xiě xiàlái.', vi: 'Tôi không hiểu, xin viết ra.', en: 'I didn\'t understand. Please write it down.' },
      { zh: '我用翻译软件。', py: 'Wǒ yòng fānyì ruǎnjiàn.', vi: 'Tôi dùng app dịch.', en: 'I\'m using a translation app.' },
      { zh: '谢谢你，我明白了。', py: 'Xièxie nǐ, wǒ míngbai le.', vi: 'Cảm ơn, tôi hiểu rồi.', en: 'Thank you, I understand now.' },
    ],
  },
];

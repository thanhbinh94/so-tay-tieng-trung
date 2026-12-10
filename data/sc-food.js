// Scenarios of group "food". Checked content: change wording only on purpose.
export default [
  {
    id: 'food', group: 'food', title: 'Gọi món: không ăn cay, dị ứng', icon: '🍜', kind: 'trouble',
    signs: 'Thực đơn toàn chữ Hán, món Vân Nam hay cay và có rau mùi.',
    steps: [
      'Nói trước khi gọi món. Dịch thực đơn bằng chức năng quét dịch trong WeChat, hoặc app dịch đã tải gói tiếng Trung offline (Google bị chặn ở Trung Quốc).',
      'Nếu dị ứng, hãy viết rõ món gì và cho đầu bếp xem.',
    ],
    phrases: [
      { zh: '不要辣。', py: 'Bú yào là.', vi: 'Không cay.', en: 'Not spicy.' },
      { zh: '请推荐几个不辣的菜。', py: 'Qǐng tuījiàn jǐ ge bú là de cài.', vi: 'Xin gợi ý vài món không cay.', en: 'Please recommend a few dishes that aren\'t spicy.' },
      { zh: '我不吃香菜。', py: 'Wǒ bù chī xiāngcài.', vi: 'Tôi không ăn rau mùi.', en: 'I don\'t eat cilantro.' },
      { zh: '我对花生过敏。', py: 'Wǒ duì huāshēng guòmǐn.', vi: 'Tôi dị ứng lạc (đậu phộng).', en: 'I\'m allergic to peanuts.' },
      { zh: '买单。', py: 'Mǎidān.', vi: 'Tính tiền.', en: 'The bill, please.' },
    ],
  },
  {
    id: 'food-table', group: 'food', title: 'Vào quán: xin bàn, mấy người, có chỗ không', icon: '🥢', kind: 'daily',
    phrases: [
      { zh: '你好，我们两个人。', py: 'Nǐ hǎo, wǒmen liǎng ge rén.', vi: 'Xin chào, chúng tôi hai người.', en: 'Hello, there are two of us.',
        r: [
          { zh: '这边请。', py: 'Zhèbiān qǐng.', vi: 'Mời đi lối này.', en: 'This way, please.' },
          { zh: '请稍等。', py: 'Qǐng shāo děng.', vi: 'Xin chờ một chút.', en: 'Please wait a moment.' },
        ] },
      { zh: '有位子吗？', py: 'Yǒu wèizi ma?', vi: 'Còn chỗ không?', en: 'Do you have a table?',
        r: [
          { zh: '有，请进。', py: 'Yǒu, qǐng jìn.', vi: 'Có, mời vào.', en: 'Yes, come in.' },
          { zh: '没有，要等一下。', py: 'Méiyǒu, yào děng yíxià.', vi: 'Hết chỗ, phải đợi một chút.', en: 'No, you\'ll have to wait a bit.' },
        ] },
      { zh: '要等多久？', py: 'Yào děng duōjiǔ?', vi: 'Phải đợi bao lâu?', en: 'How long do we have to wait?',
        r: [
          { zh: '大概十五分钟。', py: 'Dàgài shíwǔ fēnzhōng.', vi: 'Khoảng mười lăm phút.', en: 'About 15 minutes.' },
        ] },
      { zh: '可以坐这里吗？', py: 'Kěyǐ zuò zhèlǐ ma?', vi: 'Ngồi đây được không?', en: 'Can we sit here?' },
    ],
  },
  {
    id: 'food-qr-order', group: 'food', title: 'Quán chỉ gọi món bằng quét mã', icon: '📱', kind: 'trouble',
    signs: 'Bàn chỉ có mã QR, không có thực đơn giấy. Chữ hay gặp: 扫码 (sǎomǎ: quét mã), 二维码 (èrwéimǎ: mã QR), 点餐 (diǎncān: gọi món).',
    steps: [
      'Quét mã bằng Alipay hoặc WeChat, rồi chọn gọi món (点餐).',
      'Nếu không dùng được, nhờ nhân viên gọi giúp, hoặc xin thực đơn giấy.',
      'Xem kỹ giá và số lượng trước khi bấm xác nhận.',
    ],
    phrases: [
      { zh: '请帮我们点菜。', py: 'Qǐng bāng wǒmen diǎn cài.', vi: 'Làm ơn gọi món giúp chúng tôi.', en: 'Please help us order.' },
      { zh: '可以给我看一下菜单吗？', py: 'Kěyǐ gěi wǒ kàn yíxià càidān ma?', vi: 'Cho tôi xem thực đơn được không?', en: 'Can I see the menu?',
        r: [
          { zh: '没有纸质菜单，请扫码。', py: 'Méiyǒu zhǐzhì càidān, qǐng sǎomǎ.', vi: 'Không có thực đơn giấy, mời quét mã.', en: 'There\'s no paper menu. Please scan the code.' },
          { zh: '这是二维码。', py: 'Zhè shì èrwéimǎ.', vi: 'Đây là mã QR.', en: 'This is the QR code.' },
        ] },
      { zh: '我不会用，能帮我吗？', py: 'Wǒ bú huì yòng, néng bāng wǒ ma?', vi: 'Tôi không biết dùng, bạn giúp tôi được không?', en: 'I don\'t know how to use it. Can you help me?' },
      { zh: '能给我纸质菜单吗？', py: 'Néng gěi wǒ zhǐzhì càidān ma?', vi: 'Cho tôi xin thực đơn giấy được không?', en: 'Can I have a paper menu?',
        r: [
          { zh: '没有，只有二维码。', py: 'Méiyǒu, zhǐ yǒu èrwéimǎ.', vi: 'Không có, chỉ có mã QR.', en: 'No, there\'s only the QR code.' },
          { zh: '好的，我拿给你。', py: 'Hǎo de, wǒ ná gěi nǐ.', vi: 'Được, tôi mang cho bạn.', en: 'OK, I\'ll bring it to you.' },
        ] },
    ],
  },
  {
    id: 'food-order', group: 'food', title: 'Gọi món, hỏi món đặc sản, chỉ vào món này', icon: '🍜', kind: 'daily',
    phrases: [
      { zh: '我要这个。', py: 'Wǒ yào zhège.', vi: 'Tôi lấy cái này.', en: 'I\'ll have this one.' },
      { zh: '这是什么菜？', py: 'Zhè shì shénme cài?', vi: 'Món này là món gì?', en: 'What dish is this?',
        r: [
          { zh: '这是云南的特色菜。', py: 'Zhè shì Yúnnán de tèsècài.', vi: 'Đây là món đặc sản Vân Nam.', en: 'This is a Yunnan specialty.' },
          { zh: '这是豆腐做的。', py: 'Zhè shì dòufu zuò de.', vi: 'Món này làm bằng đậu phụ.', en: 'This is made with tofu.' },
        ] },
      { zh: '你们的招牌菜是什么？', py: 'Nǐmen de zhāopáicài shì shénme?', vi: 'Món đặc trưng của quán là gì?', en: 'What\'s your signature dish?',
        r: [
          { zh: '我们的烤鱼很好吃。', py: 'Wǒmen de kǎoyú hěn hǎochī.', vi: 'Cá nướng của chúng tôi rất ngon.', en: 'Our grilled fish is very good.' },
          { zh: '请看一下图片。', py: 'Qǐng kàn yíxià túpiàn.', vi: 'Mời xem hình.', en: 'Please look at the picture.' },
        ] },
      { zh: '一个，谢谢。', py: 'Yí ge, xièxie.', vi: 'Một cái, cảm ơn.', en: 'One, thank you.' },
      { zh: '再要一碗饭。', py: 'Zài yào yì wǎn fàn.', vi: 'Cho thêm một bát cơm.', en: 'One more bowl of rice, please.' },
    ],
  },
  {
    id: 'food-no-spicy', group: 'food', title: 'Không cay, ít cay, không ăn được thứ gì', icon: '🌶️', kind: 'daily',
    phrases: [
      { zh: '少放辣椒。', py: 'Shǎo fàng làjiāo.', vi: 'Ít ớt.', en: 'Less chili, please.' },
      { zh: '微辣就可以。', py: 'Wēilà jiù kěyǐ.', vi: 'Cay nhẹ là được.', en: 'Mildly spicy is fine.' },
      { zh: '我不吃牛肉。', py: 'Wǒ bù chī niúròu.', vi: 'Tôi không ăn thịt bò.', en: 'I don\'t eat beef.' },
      { zh: '我吃素。', py: 'Wǒ chī sù.', vi: 'Tôi ăn chay.', en: 'I\'m vegetarian.' },
      { zh: '这个里面有肉吗？', py: 'Zhège lǐmiàn yǒu ròu ma?', vi: 'Món này có thịt không?', en: 'Does this have meat in it?',
        r: [
          { zh: '有，是猪肉。', py: 'Yǒu, shì zhūròu.', vi: 'Có, là thịt lợn.', en: 'Yes, it\'s pork.' },
          { zh: '没有肉，是素的。', py: 'Méiyǒu ròu, shì sù de.', vi: 'Không có thịt, là món chay.', en: 'No meat, it\'s vegetarian.' },
        ] },
    ],
  },
  {
    id: 'food-hotpot', group: 'food', title: 'Lẩu: nấm phải nấu thật chín', icon: '🍲', kind: 'trouble',
    signs: 'Nấm còn cứng, thịt còn hồng, hoặc lẩu chưa sôi hẳn. Trên thực đơn hay gặp chữ 火锅 (huǒguō: lẩu), 菌类 (jūnlèi: nấm), 野生菌火锅 (lẩu nấm rừng).',
    steps: [
      'Chỉ ăn nấm khi lẩu đã sôi lâu và nấm mềm hẳn. Đừng ăn nấm vừa mới bỏ vào.',
      'Hỏi nhân viên khi không chắc. Có thể nhờ họ nấu thêm.',
      'Sau bữa ăn nếu buồn nôn, chóng mặt hoặc đau bụng: báo ngay nhân viên, gọi 120 nếu nặng.',
    ],
    phrases: [
      { zh: '锅开了吗？', py: 'Guō kāi le ma?', vi: 'Nồi sôi chưa?', en: 'Is the pot boiling yet?',
        r: [
          { zh: '还没开，等一下。', py: 'Hái méi kāi, děng yíxià.', vi: 'Chưa sôi, đợi một chút.', en: 'Not yet, please wait a moment.' },
          { zh: '开了，可以吃。', py: 'Kāi le, kěyǐ chī.', vi: 'Sôi rồi, ăn được.', en: 'It\'s boiling, you can eat now.' },
        ] },
      { zh: '蘑菇要煮多久？', py: 'Mógu yào zhǔ duōjiǔ?', vi: 'Nấm phải nấu bao lâu?', en: 'How long do the mushrooms need to cook?',
        r: [
          { zh: '煮十五分钟以后再吃。', py: 'Zhǔ shíwǔ fēnzhōng yǐhòu zài chī.', vi: 'Nấu 15 phút rồi mới ăn.', en: 'Cook for 15 minutes before eating.' },
        ] },
      { zh: '我想再煮一下。', py: 'Wǒ xiǎng zài zhǔ yíxià.', vi: 'Tôi muốn nấu thêm một chút.', en: 'I want to cook it a bit longer.' },
      { zh: '这个熟了吗？', py: 'Zhège shú le ma?', vi: 'Món này chín chưa?', en: 'Is this cooked yet?',
        r: [
          { zh: '还没熟，再煮一会儿。', py: 'Hái méi shú, zài zhǔ yíhuìr.', vi: 'Chưa chín, nấu thêm một lát.', en: 'Not yet, cook it a bit longer.' },
          { zh: '熟了，可以吃了。', py: 'Shú le, kěyǐ chī le.', vi: 'Chín rồi, ăn được rồi.', en: 'It\'s cooked, you can eat now.' },
        ] },
      { zh: '我不舒服，请帮我打120。', py: 'Wǒ bù shūfu, qǐng bāng wǒ dǎ yāo èr líng.', vi: 'Tôi không khỏe, làm ơn gọi 120 (cấp cứu) giúp tôi.', en: 'I don\'t feel well. Please call 120 for me.' },
    ],
  },
  {
    id: 'food-street', group: 'food', title: 'Đồ ăn đường phố: mua mấy cái', icon: '🍢', kind: 'daily',
    phrases: [
      { zh: '给我来两个。', py: 'Gěi wǒ lái liǎng ge.', vi: 'Cho tôi hai cái.', en: 'Give me two, please.' },
      { zh: '不要太辣。', py: 'Bú yào tài là.', vi: 'Đừng cay quá.', en: 'Not too spicy.' },
      { zh: '这个是什么？', py: 'Zhège shì shénme?', vi: 'Cái này là gì?', en: 'What is this?',
        r: [
          { zh: '这是烤饼。', py: 'Zhè shì kǎobǐng.', vi: 'Đây là bánh nướng.', en: 'This is a baked flatbread.' },
          { zh: '这是炸的，很香。', py: 'Zhè shì zhá de, hěn xiāng.', vi: 'Món này chiên, rất thơm.', en: 'It\'s fried and very fragrant.' },
        ] },
      { zh: '一共多少钱？', py: 'Yígòng duōshao qián?', vi: 'Tổng cộng bao nhiêu tiền?', en: 'How much is it in total?' },
      { zh: '能用支付宝吗？', py: 'Néng yòng Zhīfùbǎo ma?', vi: 'Trả bằng Alipay được không?', en: 'Can I pay with Alipay?' },
    ],
  },
  {
    id: 'food-drinks', group: 'food', title: 'Gọi đồ uống: trà sữa, cà phê, nóng hay đá, ít đường', icon: '☕', kind: 'daily',
    phrases: [
      { zh: '我要一杯奶茶。', py: 'Wǒ yào yì bēi nǎichá.', vi: 'Tôi lấy một ly trà sữa.', en: 'I\'d like a milk tea.',
        r: [
          { zh: '大杯还是小杯？', py: 'Dà bēi háishi xiǎo bēi?', vi: 'Ly lớn hay ly nhỏ?', en: 'Large or small?' },
          { zh: '热的还是冰的？', py: 'Rè de háishi bīng de?', vi: 'Nóng hay đá?', en: 'Hot or iced?' },
        ] },
      { zh: '我要一杯热的。', py: 'Wǒ yào yì bēi rè de.', vi: 'Tôi lấy một ly nóng.', en: 'I\'d like a hot one.' },
      { zh: '少冰。', py: 'Shǎo bīng.', vi: 'Ít đá.', en: 'Less ice.' },
      { zh: '少糖。', py: 'Shǎo táng.', vi: 'Ít đường.', en: 'Less sugar.' },
      { zh: '我要美式咖啡。', py: 'Wǒ yào Měishì kāfēi.', vi: 'Tôi lấy cà phê Americano.', en: 'I\'d like an Americano.' },
    ],
  },
  {
    id: 'food-bill', group: 'food', title: 'Tính tiền: hóa đơn sai, tính sai tiền', icon: '💴', kind: 'trouble',
    signs: 'Hóa đơn có món bạn không gọi, hoặc tổng cao hơn giá trên thực đơn. Chữ hay gặp: 账单 (zhàngdān: hóa đơn), 服务费 (fúwùfèi: phí phục vụ).',
    steps: [
      'Đối chiếu từng dòng trên hóa đơn với món đã gọi, chụp ảnh lại.',
      'Hỏi rõ: dòng này là món gì, vì sao có phí phục vụ.',
      'Chưa thống nhất thì đừng trả phần không rõ. Nhờ quản lý, hoặc gọi 110 nếu bị ép tiền.',
    ],
    phrases: [
      { zh: '我要买单。', py: 'Wǒ yào mǎidān.', vi: 'Cho tôi tính tiền.', en: 'I\'d like the bill, please.' },
      { zh: '这个我没点。', py: 'Zhège wǒ méi diǎn.', vi: 'Món này tôi không gọi.', en: 'I didn\'t order this.' },
      { zh: '这个价钱不对。', py: 'Zhège jiàqián bú duì.', vi: 'Giá này không đúng.', en: 'This price is wrong.' },
      { zh: '可以再算一下吗？', py: 'Kěyǐ zài suàn yíxià ma?', vi: 'Tính lại giúp tôi được không?', en: 'Can you add it up again?',
        r: [
          { zh: '好的，我再算一下。', py: 'Hǎo de, wǒ zài suàn yíxià.', vi: 'Được, tôi tính lại.', en: 'OK, I\'ll add it up again.' },
          { zh: '这是服务费。', py: 'Zhè shì fúwùfèi.', vi: 'Đây là phí phục vụ.', en: 'This is the service charge.' },
        ] },
      { zh: '可以用微信付款吗？', py: 'Kěyǐ yòng Wēixìn fùkuǎn ma?', vi: 'Trả bằng WeChat được không?', en: 'Can I pay with WeChat?' },
    ],
  },
  {
    id: 'food-takeaway', group: 'food', title: 'Gói mang về', icon: '🥡', kind: 'daily',
    phrases: [
      { zh: '我要打包。', py: 'Wǒ yào dǎbāo.', vi: 'Tôi lấy mang về.', en: 'I\'d like to take it away.',
        r: [
          { zh: '在这里吃还是打包？', py: 'Zài zhèlǐ chī háishi dǎbāo?', vi: 'Ăn ở đây hay mang về?', en: 'Eat here or take away?' },
        ] },
      { zh: '请把汤和饭分开装。', py: 'Qǐng bǎ tāng hé fàn fēnkāi zhuāng.', vi: 'Làm ơn đựng canh và cơm riêng.', en: 'Please pack the soup and rice separately.' },
      { zh: '请给我一个袋子。', py: 'Qǐng gěi wǒ yí ge dàizi.', vi: 'Cho tôi một cái túi.', en: 'Please give me a bag.' },
      { zh: '可以帮我加热吗？', py: 'Kěyǐ bāng wǒ jiārè ma?', vi: 'Hâm nóng giúp tôi được không?', en: 'Can you heat this up for me?',
        r: [
          { zh: '可以，稍等。', py: 'Kěyǐ, shāo děng.', vi: 'Được, chờ một chút.', en: 'Yes, one moment please.' },
        ] },
    ],
  },
];

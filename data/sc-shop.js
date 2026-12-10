// Scenarios of group "shop". Checked content: change wording only on purpose.
export default [
  {
    id: 'shop-price', group: 'shop', title: 'Hỏi giá', icon: '🏷️', kind: 'daily',
    phrases: [
      { zh: '这个多少钱？', py: 'Zhège duōshao qián?', vi: 'Cái này bao nhiêu tiền?', en: 'How much is this?',
        r: [
          { zh: '一百二十块。', py: 'Yìbǎi èrshí kuài.', vi: 'Một trăm hai mươi tệ.', en: '120 yuan.' },
          { zh: '两百块。', py: 'Liǎng bǎi kuài.', vi: 'Hai trăm tệ.', en: '200 yuan.' },
        ] },
      { zh: '请写一下价钱。', py: 'Qǐng xiě yíxià jiàqián.', vi: 'Làm ơn viết giá ra giấy.', en: 'Please write down the price.' },
      { zh: '可以看一下吗？', py: 'Kěyǐ kàn yíxià ma?', vi: 'Cho tôi xem một chút được không?', en: 'Can I take a look?' },
      { zh: '这个是什么材料？', py: 'Zhège shì shénme cáiliào?', vi: 'Cái này làm bằng chất liệu gì?', en: 'What material is this?',
        r: [
          { zh: '这是纯银的。', py: 'Zhè shì chúnyín de.', vi: 'Đây là bạc nguyên chất.', en: 'It\'s pure silver.' },
          { zh: '这是陶瓷的。', py: 'Zhè shì táocí de.', vi: 'Đây là đồ gốm sứ.', en: 'It\'s ceramic.' },
        ] },
    ],
  },
  {
    id: 'shop-bargain', group: 'shop', title: 'Mặc cả', icon: '💬', kind: 'daily',
    phrases: [
      { zh: '太贵了。', py: 'Tài guì le.', vi: 'Đắt quá.', en: 'It\'s too expensive.' },
      { zh: '能便宜一点吗？', py: 'Néng piányi yìdiǎn ma?', vi: 'Rẻ hơn một chút được không?', en: 'Can you make it a bit cheaper?',
        r: [
          { zh: '不行，这已经很便宜了。', py: 'Bù xíng, zhè yǐjīng hěn piányi le.', vi: 'Không được, giá này rẻ rồi.', en: 'No, this is already very cheap.' },
          { zh: '可以，给你九十。', py: 'Kěyǐ, gěi nǐ jiǔshí.', vi: 'Được, cho bạn chín mươi tệ.', en: 'OK, 90 yuan for you.' },
        ] },
      { zh: '最低多少钱？', py: 'Zuìdī duōshao qián?', vi: 'Giá thấp nhất là bao nhiêu?', en: 'What\'s the lowest price?',
        r: [
          { zh: '最低一百五。', py: 'Zuìdī yìbǎi wǔ.', vi: 'Thấp nhất một trăm rưỡi.', en: 'The lowest is 150 yuan.' },
        ] },
      { zh: '我只要一个。', py: 'Wǒ zhǐ yào yí ge.', vi: 'Tôi chỉ lấy một cái.', en: 'I only want one.' },
      { zh: '我再看看。', py: 'Wǒ zài kànkan.', vi: 'Tôi xem thêm đã.', en: 'I\'ll look around a bit more.' },
    ],
  },
  {
    id: 'shop-try', group: 'shop', title: 'Thử đồ, đổi cỡ, đổi màu', icon: '👕', kind: 'daily',
    phrases: [
      { zh: '我可以试一下吗？', py: 'Wǒ kěyǐ shì yíxià ma?', vi: 'Tôi thử một chút được không?', en: 'Can I try it on?',
        r: [
          { zh: '可以，试衣间在那边。', py: 'Kěyǐ, shìyījiān zài nàbiān.', vi: 'Được, phòng thử đồ ở bên kia.', en: 'Yes, the fitting room is over there.' },
        ] },
      { zh: '有大一码的吗？', py: 'Yǒu dà yì mǎ de ma?', vi: 'Có cỡ lớn hơn không?', en: 'Do you have a larger size?',
        r: [
          { zh: '有，我去拿。', py: 'Yǒu, wǒ qù ná.', vi: 'Có, tôi đi lấy.', en: 'Yes, I\'ll go get one.' },
          { zh: '没有了。', py: 'Méiyǒu le.', vi: 'Hết rồi.', en: 'No, none left.' },
        ] },
      { zh: '有小一码的吗？', py: 'Yǒu xiǎo yì mǎ de ma?', vi: 'Có cỡ nhỏ hơn không?', en: 'Do you have a smaller size?' },
      { zh: '有别的颜色吗？', py: 'Yǒu bié de yánsè ma?', vi: 'Có màu khác không?', en: 'Do you have other colors?',
        r: [
          { zh: '有黑色和白色。', py: 'Yǒu hēisè hé báisè.', vi: 'Có màu đen và màu trắng.', en: 'We have black and white.' },
        ] },
    ],
  },
  {
    id: 'shop-tea-souvenir', group: 'shop', title: 'Mua trà, bánh, đồ bạc làm quà', icon: '🍵', kind: 'daily',
    phrases: [
      { zh: '可以尝一下吗？', py: 'Kěyǐ cháng yíxià ma?', vi: 'Tôi nếm thử một chút được không?', en: 'Can I taste it?',
        r: [
          { zh: '可以，请品尝。', py: 'Kěyǐ, qǐng pǐncháng.', vi: 'Được, mời nếm thử.', en: 'Yes, please taste it.' },
        ] },
      { zh: '这是普洱茶吗？', py: 'Zhè shì Pǔ\'ěrchá ma?', vi: 'Đây có phải trà Phổ Nhĩ không?', en: 'Is this Pu\'er tea?',
        r: [
          { zh: '是的，可以试喝。', py: 'Shì de, kěyǐ shìhē.', vi: 'Đúng vậy, có thể thử uống.', en: 'Yes, you can try a sip.' },
        ] },
      { zh: '鲜花饼多少钱一盒？', py: 'Xiānhuābǐng duōshao qián yì hé?', vi: 'Bánh hoa tươi bao nhiêu tiền một hộp?', en: 'How much is a box of flower cakes?' },
      { zh: '这个是银的吗？', py: 'Zhège shì yín de ma?', vi: 'Cái này có phải bạc không?', en: 'Is this silver?',
        r: [
          { zh: '是纯银的，有证书。', py: 'Shì chúnyín de, yǒu zhèngshū.', vi: 'Là bạc nguyên chất, có giấy chứng nhận.', en: 'It\'s pure silver, with a certificate.' },
        ] },
      { zh: '我要买这个。', py: 'Wǒ yào mǎi zhège.', vi: 'Tôi muốn mua cái này.', en: 'I want to buy this.' },
    ],
  },
  {
    id: 'shop-convenience', group: 'shop', title: 'Cửa hàng tiện lợi: nước, đồ ăn nóng, túi', icon: '🏪', kind: 'daily',
    phrases: [
      { zh: '我要一瓶矿泉水。', py: 'Wǒ yào yì píng kuàngquánshuǐ.', vi: 'Tôi lấy một chai nước khoáng.', en: 'I\'d like a bottle of mineral water.' },
      { zh: '请帮我加热一下。', py: 'Qǐng bāng wǒ jiārè yíxià.', vi: 'Làm ơn hâm nóng giúp tôi.', en: 'Please heat this up for me.',
        r: [
          { zh: '好的，等一下。', py: 'Hǎo de, děng yíxià.', vi: 'Được, đợi một chút.', en: 'OK, wait a moment.' },
        ] },
      { zh: '有热的吃的吗？', py: 'Yǒu rè de chī de ma?', vi: 'Có đồ ăn nóng không?', en: 'Do you have anything hot to eat?',
        r: [
          { zh: '有，包子和饭团。', py: 'Yǒu, bāozi hé fàntuán.', vi: 'Có bánh bao và cơm nắm.', en: 'Yes, we have steamed buns and rice balls.' },
        ] },
      { zh: '不要袋子，谢谢。', py: 'Bú yào dàizi, xièxie.', vi: 'Không cần túi, cảm ơn.', en: 'No bag, thank you.' },
      { zh: '请问，洗手间在哪里？', py: 'Qǐngwèn, xǐshǒujiān zài nǎlǐ?', vi: 'Cho hỏi, nhà vệ sinh ở đâu?', en: 'Excuse me, where is the restroom?',
        r: [
          { zh: '在那边。', py: 'Zài nàbiān.', vi: 'Ở bên kia.', en: 'It\'s over there.' },
        ] },
    ],
  },
  {
    id: 'shop-fruit', group: 'shop', title: 'Mua trái cây theo cân (1 jīn = nửa ký)', icon: '🍎', kind: 'daily',
    phrases: [
      { zh: '这个多少钱一斤？', py: 'Zhège duōshao qián yì jīn?', vi: 'Cái này bao nhiêu tiền một cân (nửa ký)?', en: 'How much is this per jin (half a kilo)?',
        r: [
          { zh: '十块钱一斤。', py: 'Shí kuài qián yì jīn.', vi: 'Mười tệ nửa ký.', en: '10 yuan per jin.' },
        ] },
      { zh: '我要两斤。', py: 'Wǒ yào liǎng jīn.', vi: 'Tôi lấy hai cân (1 ký).', en: 'I\'d like two jin (1 kg).' },
      { zh: '请帮我称一下。', py: 'Qǐng bāng wǒ chēng yíxià.', vi: 'Làm ơn cân giúp tôi.', en: 'Please weigh it for me.' },
      { zh: '请挑甜的。', py: 'Qǐng tiāo tián de.', vi: 'Làm ơn chọn quả ngọt.', en: 'Please pick the sweet ones.' },
      { zh: '能不能便宜一点？', py: 'Néng bu néng piányi yìdiǎn?', vi: 'Rẻ hơn một chút được không?', en: 'Can it be a bit cheaper?' },
    ],
  },
  {
    id: 'shop-warm-clothes', group: 'shop', title: 'Mua áo ấm, găng tay, miếng dán giữ nhiệt', icon: '🧤', kind: 'daily',
    phrases: [
      { zh: '有厚一点的衣服吗？', py: 'Yǒu hòu yìdiǎn de yīfu ma?', vi: 'Có áo dày hơn không?', en: 'Do you have thicker clothes?',
        r: [
          { zh: '有，在二楼。', py: 'Yǒu, zài èr lóu.', vi: 'Có, ở tầng hai.', en: 'Yes, on the second floor.' },
        ] },
      { zh: '有羽绒服吗？', py: 'Yǒu yǔróngfú ma?', vi: 'Có áo phao lông vũ không?', en: 'Do you have down jackets?' },
      { zh: '有手套吗？', py: 'Yǒu shǒutào ma?', vi: 'Có găng tay không?', en: 'Do you have gloves?' },
      { zh: '有暖宝宝吗？', py: 'Yǒu nuǎnbǎobao ma?', vi: 'Có miếng dán giữ nhiệt không?', en: 'Do you have heat patches?' },
      { zh: '这个能保暖多久？', py: 'Zhège néng bǎonuǎn duōjiǔ?', vi: 'Cái này giữ ấm được bao lâu?', en: 'How long does this keep warm?',
        r: [
          { zh: '大概十个小时。', py: 'Dàgài shí ge xiǎoshí.', vi: 'Khoảng mười tiếng.', en: 'About 10 hours.' },
        ] },
    ],
  },
  {
    id: 'shop-return', group: 'shop', title: 'Đổi trả hàng', icon: '🔄', kind: 'trouble',
    signs: 'Hàng lỗi, sai cỡ, hoặc không giống món đã mua. Chữ hay gặp: 退货 (tuìhuò: trả hàng), 换货 (huànhuò: đổi hàng), 小票 (xiǎopiào: hóa đơn nhỏ).',
    steps: [
      'Giữ hóa đơn (小票) và bao bì. Nhiều nơi chỉ đổi trả trong thời hạn ngắn, hỏi rõ trước.',
      'Chụp ảnh hàng lỗi và hóa đơn để làm bằng chứng.',
      'Nói rõ bạn muốn đổi (换货) hay trả tiền lại (退款).',
      'Nếu không giải quyết được, nhờ quản lý. Trả bằng Alipay hoặc WeChat thì có thể hỏi hoàn tiền qua ứng dụng.',
    ],
    phrases: [
      { zh: '这个坏了，我想退货。', py: 'Zhège huài le, wǒ xiǎng tuìhuò.', vi: 'Cái này hỏng rồi, tôi muốn trả hàng.', en: 'This is broken, I want to return it.' },
      { zh: '我想换一个。', py: 'Wǒ xiǎng huàn yí ge.', vi: 'Tôi muốn đổi cái khác.', en: 'I\'d like to exchange it for another one.' },
      { zh: '可以退钱吗？', py: 'Kěyǐ tuì qián ma?', vi: 'Có thể hoàn tiền không?', en: 'Can I get a refund?',
        r: [
          { zh: '可以，请带小票来。', py: 'Kěyǐ, qǐng dài xiǎopiào lái.', vi: 'Được, mời mang hóa đơn đến.', en: 'Yes, please bring the receipt.' },
          { zh: '不能退，只能换。', py: 'Bù néng tuì, zhǐ néng huàn.', vi: 'Không hoàn tiền được, chỉ đổi được.', en: 'No refunds, only exchanges.' },
        ] },
      { zh: '这是我的小票。', py: 'Zhè shì wǒ de xiǎopiào.', vi: 'Đây là hóa đơn của tôi.', en: 'Here is my receipt.' },
      { zh: '请叫你们的经理来。', py: 'Qǐng jiào nǐmen de jīnglǐ lái.', vi: 'Làm ơn gọi quản lý ra.', en: 'Please call your manager.' },
    ],
  },
  {
    id: 'shop-no-thanks', group: 'shop', title: 'Từ chối khi bị mời mua, chỉ xem thôi', icon: '👀', kind: 'daily',
    phrases: [
      { zh: '不要，谢谢。', py: 'Bú yào, xièxie.', vi: 'Không, cảm ơn.', en: 'No, thank you.' },
      { zh: '我只是看看。', py: 'Wǒ zhǐshì kànkan.', vi: 'Tôi chỉ xem thôi.', en: 'I\'m just looking.' },
      { zh: '我不买，谢谢。', py: 'Wǒ bù mǎi, xièxie.', vi: 'Tôi không mua, cảm ơn.', en: 'I\'m not buying, thank you.' },
      { zh: '不用了，谢谢。', py: 'Búyòng le, xièxie.', vi: 'Không cần, cảm ơn.', en: 'No thanks.' },
      { zh: '请不要一直跟着我。', py: 'Qǐng bú yào yìzhí gēnzhe wǒ.', vi: 'Xin đừng đi theo tôi mãi.', en: 'Please stop following me.' },
    ],
  },
  {
    id: 'shop-pack', group: 'shop', title: 'Gói quà, gói kỹ để mang lên máy bay', icon: '🎁', kind: 'daily',
    phrases: [
      { zh: '请帮我包装一下。', py: 'Qǐng bāng wǒ bāozhuāng yíxià.', vi: 'Làm ơn gói giúp tôi.', en: 'Please wrap this for me.',
        r: [
          { zh: '要送人吗？', py: 'Yào sòng rén ma?', vi: 'Có phải để tặng người khác không?', en: 'Is it a gift for someone?' },
          { zh: '好的，稍等。', py: 'Hǎo de, shāo děng.', vi: 'Được, chờ một chút.', en: 'OK, one moment please.' },
        ] },
      { zh: '可以包成礼物吗？', py: 'Kěyǐ bāochéng lǐwù ma?', vi: 'Gói thành quà được không?', en: 'Can you wrap it as a gift?' },
      { zh: '请包得仔细一点。', py: 'Qǐng bāo de zǐxì yìdiǎn.', vi: 'Làm ơn gói cẩn thận hơn một chút.', en: 'Please wrap it more carefully.' },
      { zh: '能用泡沫包起来吗？', py: 'Néng yòng pàomò bāo qǐlai ma?', vi: 'Có thể bọc bằng xốp không?', en: 'Can you wrap it in foam?' },
      { zh: '我要带上飞机，怕碎。', py: 'Wǒ yào dài shàng fēijī, pà suì.', vi: 'Tôi mang lên máy bay, sợ vỡ.', en: 'I\'m taking it on a plane and I\'m afraid it will break.' },
    ],
  },
];

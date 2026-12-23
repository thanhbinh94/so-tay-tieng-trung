// Scenarios of group "pay". Checked content: change wording only on purpose.
export default [
  {
    id: 'pay', group: 'pay', title: 'Không thanh toán được bằng Alipay hoặc WeChat', icon: '💸', kind: 'trouble',
    signs: 'Mã báo lỗi, thẻ quốc tế bị từ chối, quán chỉ nhận ví nội địa.',
    steps: [
      'Thử ví còn lại (Alipay hoặc WeChat), hoặc đưa mã của mình cho người bán quét.',
      'Luôn mang khoảng 500–1.000 NDT tiền mặt, tiền lẻ.',
      'Kiểm tra hạn mức thẻ và bật thanh toán quốc tế trước khi đi.',
    ],
    phrases: [
      { zh: '可以用现金吗？', py: 'Kěyǐ yòng xiànjīn ma?', vi: 'Trả tiền mặt được không?', en: 'Can I pay in cash?' },
      { zh: '我的支付宝付不了。', py: 'Wǒ de Zhīfùbǎo fù bu liǎo.', vi: 'Alipay của tôi không thanh toán được.', en: 'My Alipay payment won\'t go through.' },
      { zh: '你扫我的码吧。', py: 'Nǐ sǎo wǒ de mǎ ba.', vi: 'Anh/chị quét mã của tôi nhé.', en: 'Please scan my code.' },
      { zh: '可以用微信付吗？', py: 'Kěyǐ yòng Wēixìn fù ma?', vi: 'Trả bằng WeChat được không?', en: 'Can I pay with WeChat?' },
      { zh: '多少钱？', py: 'Duōshao qián?', vi: 'Bao nhiêu tiền?', en: 'How much?' },
    ],
  },
  {
    id: 'pay-scan', group: 'pay', title: 'Quét mã: tôi quét mã của bạn hay bạn quét mã của tôi', icon: '📱', kind: 'daily',
    phrases: [
      { zh: '我扫你的码，可以吗？', py: 'Wǒ sǎo nǐ de mǎ, kěyǐ ma?', vi: 'Tôi quét mã của anh/chị được không?', en: 'Can I scan your code?',
        r: [ { zh: '好，扫这个码。', py: 'Hǎo, sǎo zhège mǎ.', vi: 'Được, quét mã này.', en: 'OK, scan this code.' },
             { zh: '不行，我扫你的。', py: 'Bù xíng, wǒ sǎo nǐ de.', vi: 'Không được, tôi quét mã của anh/chị.', en: 'No, I\'ll scan yours.' } ] },
      { zh: '你扫我的码吧。', py: 'Nǐ sǎo wǒ de mǎ ba.', vi: 'Anh/chị quét mã của tôi nhé.', en: 'Please scan my code.' },
      { zh: '扫这个码。', py: 'Sǎo zhège mǎ.', vi: 'Quét mã này.', en: 'Scan this code.' },
      { zh: '我的码在这里。', py: 'Wǒ de mǎ zài zhèlǐ.', vi: 'Mã của tôi ở đây.', en: 'Here is my code.' },
    ],
  },
  {
    id: 'pay-cash', group: 'pay', title: 'Hỏi có nhận tiền mặt không', icon: '💵', kind: 'daily',
    phrases: [
      { zh: '这里收现金吗？', py: 'Zhèlǐ shōu xiànjīn ma?', vi: 'Ở đây có nhận tiền mặt không?', en: 'Do you take cash here?',
        r: [ { zh: '收。', py: 'Shōu.', vi: 'Nhận.', en: 'Yes, we do.' },
             { zh: '不收现金，只能扫码。', py: 'Bù shōu xiànjīn, zhǐ néng sǎomǎ.', vi: 'Không nhận tiền mặt, chỉ quét mã.', en: 'No cash, QR code only.' } ] },
      { zh: '我用现金付。', py: 'Wǒ yòng xiànjīn fù.', vi: 'Tôi trả bằng tiền mặt.', en: 'I\'ll pay in cash.' },
      { zh: '这个多少钱？', py: 'Zhège duōshao qián?', vi: 'Cái này bao nhiêu tiền?', en: 'How much is this?' },
      { zh: '一共多少钱？', py: 'Yígòng duōshao qián?', vi: 'Tổng cộng bao nhiêu tiền?', en: 'How much in total?' },
    ],
  },
  {
    id: 'pay-no-change', group: 'pay', title: 'Không có tiền thối, tiền lẻ', icon: '💴', kind: 'trouble',
    signs: 'Thu ngân nói 没有零钱 (không có tiền lẻ), hoặc không thối lại khi bạn đưa tờ 100 tệ.',
    steps: [
      'Trước khi trả, đưa tờ nhỏ (10, 20, 50 tệ) hoặc trả đúng số tiền để khỏi phải thối.',
      'Mua một món nhỏ như nước, kẹo ở cửa hàng tiện lợi (便利店) để đổi tiền lẻ.',
      'Dùng Alipay hoặc WeChat để trả đúng số tiền, không cần tiền lẻ.',
    ],
    phrases: [
      { zh: '我没有零钱。', py: 'Wǒ méiyǒu língqián.', vi: 'Tôi không có tiền lẻ.', en: 'I don\'t have any small change.' },
      { zh: '可以给我换一些零钱吗？', py: 'Kěyǐ gěi wǒ huàn yìxiē língqián ma?', vi: 'Đổi giúp tôi một ít tiền lẻ được không?', en: 'Could you change some money into small notes for me?' },
      { zh: '我只有一百块的。', py: 'Wǒ zhǐ yǒu yìbǎi kuài de.', vi: 'Tôi chỉ có tờ 100 tệ.', en: 'I only have a 100 yuan note.' },
      { zh: '没关系，不用找了。', py: 'Méi guānxi, búyòng zhǎo le.', vi: 'Không sao, không cần thối.', en: 'That\'s fine, keep the change.' },
      { zh: '你还没找我钱。', py: 'Nǐ hái méi zhǎo wǒ qián.', vi: 'Anh/chị chưa thối tiền cho tôi.', en: 'You haven\'t given me my change yet.' },
    ],
  },
  {
    id: 'pay-atm', group: 'pay', title: 'Rút tiền bằng thẻ nước ngoài, máy nuốt thẻ', icon: '🏧', kind: 'trouble',
    signs: 'Máy báo 不支持境外卡 (không hỗ trợ thẻ nước ngoài) hoặc 吞卡 (nuốt thẻ). Máy ngoài phố hay từ chối thẻ Visa, Mastercard.',
    steps: [
      'Rút ở máy ATM đặt ngay tại chi nhánh ngân hàng lớn (như 中国银行, 工商银行), trong giờ làm việc, để có nhân viên giúp khi gặp sự cố.',
      'Máy nuốt thẻ: báo nhân viên ngân hàng ngay. Nếu không có ai, gọi số in sau thẻ để khóa thẻ.',
      'Trước khi đi: bật thanh toán quốc tế, mang hai thẻ, và kiểm tra hạn mức rút tiền.',
    ],
    phrases: [
      { zh: '我的卡取不了钱。', py: 'Wǒ de kǎ qǔ bu liǎo qián.', vi: 'Thẻ của tôi không rút được tiền.', en: 'I can\'t withdraw cash with my card.' },
      { zh: '这台机器吞了我的卡。', py: 'Zhè tái jīqì tūn le wǒ de kǎ.', vi: 'Máy này nuốt thẻ của tôi.', en: 'This machine swallowed my card.' },
      { zh: '请帮我叫银行的工作人员。', py: 'Qǐng bāng wǒ jiào yínháng de gōngzuò rényuán.', vi: 'Xin gọi nhân viên ngân hàng giúp tôi.', en: 'Could you call a bank staff member for me?' },
      { zh: '哪里可以取现金？', py: 'Nǎlǐ kěyǐ qǔ xiànjīn?', vi: 'Rút tiền mặt ở đâu?', en: 'Where can I get cash?' },
      { zh: '卡什么时候能拿回来？', py: 'Kǎ shénme shíhou néng ná huílai?', vi: 'Khi nào lấy lại được thẻ?', en: 'When can I get my card back?',
        r: [ { zh: '请带护照来银行取。', py: 'Qǐng dài hùzhào lái yínháng qǔ.', vi: 'Xin mang hộ chiếu đến ngân hàng để lấy.', en: 'Please bring your passport to the bank to collect it.' } ] },
    ],
  },
  {
    id: 'pay-exchange', group: 'pay', title: 'Đổi tiền ở ngân hàng', icon: '💱', kind: 'daily',
    phrases: [
      { zh: '我想换人民币。', py: 'Wǒ xiǎng huàn Rénmínbì.', vi: 'Tôi muốn đổi sang nhân dân tệ.', en: 'I\'d like to change money into renminbi.' },
      { zh: '这里可以换越南盾吗？', py: 'Zhèlǐ kěyǐ huàn Yuènándùn ma?', vi: 'Ở đây đổi tiền đồng Việt Nam được không?', en: 'Can I exchange Vietnamese dong here?',
        r: [ { zh: '换不了。', py: 'Huàn bu liǎo.', vi: 'Không đổi được.', en: 'No, we can\'t.' },
             { zh: '可以，请出示护照。', py: 'Kěyǐ, qǐng chūshì hùzhào.', vi: 'Được, xin xuất trình hộ chiếu.', en: 'Yes, please show your passport.' } ] },
      { zh: '汇率是多少？', py: 'Huìlǜ shì duōshao?', vi: 'Tỷ giá là bao nhiêu?', en: 'What is the exchange rate?' },
      { zh: '手续费多少？', py: 'Shǒuxùfèi duōshao?', vi: 'Phí là bao nhiêu?', en: 'What is the fee?' },
      { zh: '需要护照吗？', py: 'Xūyào hùzhào ma?', vi: 'Có cần hộ chiếu không?', en: 'Do I need a passport?',
        r: [ { zh: '需要，请出示护照。', py: 'Xūyào, qǐng chūshì hùzhào.', vi: 'Cần, xin xuất trình hộ chiếu.', en: 'Yes, please show your passport.' },
             { zh: '不需要。', py: 'Bù xūyào.', vi: 'Không cần.', en: 'No, you don\'t.' } ] },
    ],
  },
  {
    id: 'pay-card', group: 'pay', title: 'Có nhận thẻ Visa, Mastercard không', icon: '💳', kind: 'daily',
    phrases: [
      { zh: '这里收Visa卡吗？', py: 'Zhèlǐ shōu Visa kǎ ma?', vi: 'Ở đây có nhận thẻ Visa không?', en: 'Do you take Visa cards here?',
        r: [ { zh: '不收，只能用支付宝或微信。', py: 'Bù shōu, zhǐ néng yòng Zhīfùbǎo huò Wēixìn.', vi: 'Không nhận, chỉ dùng Alipay hoặc WeChat.', en: 'No, only Alipay or WeChat.' },
             { zh: '可以，刷卡吧。', py: 'Kěyǐ, shuākǎ ba.', vi: 'Được, quẹt thẻ đi.', en: 'Yes, swipe your card.' } ] },
      { zh: '可以刷万事达卡吗？', py: 'Kěyǐ shuā Wànshìdá kǎ ma?', vi: 'Có quẹt thẻ Mastercard được không?', en: 'Can I use a Mastercard?' },
      { zh: '可以刷卡吗？', py: 'Kěyǐ shuākǎ ma?', vi: 'Quẹt thẻ được không?', en: 'Can I pay by card?' },
      { zh: '刷卡要加手续费吗？', py: 'Shuākǎ yào jiā shǒuxùfèi ma?', vi: 'Quẹt thẻ có tính thêm phí không?', en: 'Is there a card surcharge?' },
    ],
  },
  {
    id: 'pay-refund', group: 'pay', title: 'Trả nhầm, trả hai lần, xin hoàn tiền', icon: '🔁', kind: 'trouble',
    signs: 'Hóa đơn hiện hai giao dịch giống nhau, hoặc số tiền sai. Màn hình ghi 退款 (hoàn tiền) hoặc 已退款 (đã hoàn tiền).',
    steps: [
      'Chụp màn hình hai giao dịch và hóa đơn ngay, để giữ bằng chứng.',
      'Đưa ảnh cho người bán xem, nhờ họ hoàn tiền (退款) ngay trên máy hoặc app của họ. Tiền về lại ví sau vài phút đến vài ngày.',
      'Không giải quyết được thì gọi 12345 (đường dây nóng chính quyền) để khiếu nại.',
    ],
    phrases: [
      { zh: '我付了两次钱。', py: 'Wǒ fù le liǎng cì qián.', vi: 'Tôi đã trả tiền hai lần.', en: 'I paid twice.' },
      { zh: '我付错钱了。', py: 'Wǒ fùcuò qián le.', vi: 'Tôi trả nhầm số tiền.', en: 'I paid the wrong amount.' },
      { zh: '请给我退款。', py: 'Qǐng gěi wǒ tuìkuǎn.', vi: 'Xin hoàn tiền cho tôi.', en: 'Please refund me.',
        r: [ { zh: '好，我给你退。', py: 'Hǎo, wǒ gěi nǐ tuì.', vi: 'Được, tôi hoàn cho anh/chị.', en: 'OK, I\'ll refund you.' } ] },
      { zh: '你看，扣了两次钱。', py: 'Nǐ kàn, kòu le liǎng cì qián.', vi: 'Anh/chị xem, bị trừ tiền hai lần.', en: 'Look, I was charged twice.' },
      { zh: '我想申请退款。', py: 'Wǒ xiǎng shēnqǐng tuìkuǎn.', vi: 'Tôi muốn xin hoàn tiền.', en: 'I\'d like to request a refund.' },
    ],
  },
  {
    id: 'pay-receipt', group: 'pay', title: 'Xin hóa đơn 发票 hoặc biên lai', icon: '🧾', kind: 'daily',
    phrases: [
      { zh: '请给我开发票。', py: 'Qǐng gěi wǒ kāi fāpiào.', vi: 'Xin xuất hóa đơn cho tôi.', en: 'Please give me an invoice.',
        r: [ { zh: '好的，请稍等。', py: 'Hǎo de, qǐng shāoděng.', vi: 'Được, xin đợi một chút.', en: 'Sure, please wait a moment.' },
             { zh: '开个人还是公司？', py: 'Kāi gèrén háishi gōngsī?', vi: 'Xuất cho cá nhân hay công ty?', en: 'Personal or company?' } ] },
      { zh: '可以给我小票吗？', py: 'Kěyǐ gěi wǒ xiǎopiào ma?', vi: 'Cho tôi xin phiếu thanh toán được không?', en: 'Can I have a receipt?' },
      { zh: '可以开电子发票吗？', py: 'Kěyǐ kāi diànzǐ fāpiào ma?', vi: 'Có xuất hóa đơn điện tử được không?', en: 'Can I get an electronic invoice?' },
      { zh: '开个人的。', py: 'Kāi gèrén de.', vi: 'Xuất cho cá nhân.', en: 'A personal one.' },
    ],
  },
];

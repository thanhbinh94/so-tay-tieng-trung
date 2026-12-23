// Essential facts for the trip, in Vietnamese. Checked content: change wording only on purpose.
export default [
  { id: 'g-time', icon: '🕐', title: 'Giờ giấc', lines: [
    'Giờ Trung Quốc nhanh hơn Việt Nam 1 tiếng.',
    'Đồng hồ điện thoại thường tự chỉnh theo giờ Trung Quốc khi bật mạng.',
    'Giữa tháng 1 ở Côn Minh, mặt trời mọc khoảng 7 giờ 55 sáng, lặn khoảng 6 giờ 40 chiều (giờ Trung Quốc).',
    'Đại Lý và Lệ Giang ở phía tây hơn, mọc và lặn muộn hơn khoảng 10 phút.',
  ] },
  { id: 'g-money', icon: '💴', title: 'Thanh toán và tiền', lines: [
    'Phần lớn nơi nào cũng trả bằng Alipay hoặc WeChat Pay.',
    'Liên kết thẻ Visa/Mastercard với Alipay hoặc WeChat Pay trước khi đi; cả quán nhỏ cũng nhận quét mã.',
    'Mang theo một ít tiền mặt nhân dân tệ (人民币, rénmínbì, tệ) để phòng khi cần.',
    'Nên đổi sẵn ít tiền ở Việt Nam. Ở Trung Quốc có thể không đổi được tiền Việt; đổi ở ngân hàng cần hộ chiếu và có thể mất thời gian.',
  ] },
  { id: 'g-alipay-fee', icon: '💳', title: 'Phí thẻ nước ngoài trên Alipay', source: 'trip.com, wise.com', lines: [
    'Trả bằng thẻ nước ngoài: mỗi lần dưới 200 tệ thường không mất phí, từ 200 tệ trở lên thường bị thu 3% trên cả số tiền.',
    'Khoản lớn: hỏi người bán chia thành nhiều lần dưới 200 tệ, hoặc trả tiền mặt.',
    'Quy định có thể thay đổi. Xem dòng phí trên màn hình trước khi bấm trả.',
  ] },
  { id: 'g-power', icon: '🔌', title: 'Ổ điện', lines: [
    'Điện 220 V, 50 Hz, giống Việt Nam.',
    'Ổ cắm chủ yếu nhận phích kiểu A (2 chân dẹt) và I (3 chân dẹt xếp chữ V ngược); phích 2 chân tròn có thể không cắm được.',
    'Nên mang một phích cắm chuyển đổi và một ổ cắm nhiều lỗ.',
    'Mang sạc dự phòng khi đi tham quan, vì trời lạnh pin tụt nhanh.',
  ] },
  { id: 'g-internet', icon: '📶', title: 'Mạng và ứng dụng', lines: [
    'Google, Gmail, Facebook, YouTube và WhatsApp bị chặn trên mạng Trung Quốc (Wi-Fi, SIM Trung Quốc).',
    'Chưa rõ Zalo có dùng ổn định ở Trung Quốc không; nên cài thêm WeChat.',
    'Nên mua eSIM du lịch hoặc gói roaming trước khi đi; roaming nhà mạng Việt Nam thường vẫn vào được các ứng dụng trên.',
    'Tải trước bản đồ ngoại tuyến và ứng dụng dịch trước khi lên đường.',
    'Trên đường có thể mạng yếu, nên lưu sẵn địa chỉ khách sạn bằng tiếng Trung.',
  ] },
  { id: 'g-passport', icon: '🛂', title: 'Hộ chiếu', lines: [
    'Luôn mang theo hộ chiếu bên người.',
    'Cần hộ chiếu để lên tàu, nhận phòng khách sạn, vào một số điểm tham quan và mua SIM.',
    'Giữ bản sao hộ chiếu trong điện thoại, nhưng bản gốc vẫn phải mang theo.',
  ] },
  { id: 'g-arrival-card', icon: '📝', title: 'Tờ khai nhập cảnh trên mạng', source: 'Cục Quản lý Xuất nhập cảnh Trung Quốc, en.nia.gov.cn', lines: [
    'Khai trước miễn phí tại s.nia.gov.cn/ArrivalCardFillingPC/, trong ứng dụng NIA 12367, hoặc tìm “NIA 12367” trong WeChat hay Alipay.',
    'Chưa khai trước thì đến cửa khẩu quét mã hoặc điền tờ giấy, vẫn được.',
    'Trang nào đòi thu phí khai là trang giả.',
  ] },
  { id: 'g-train', icon: '🚄', title: 'Tàu cao tốc', lines: [
    'Hộ chiếu chính là vé. Phải quét hoặc xuất trình hộ chiếu khi vào ga và lên tàu.',
    'Nên đến ga sớm khoảng 45–60 phút để kiểm tra an ninh và giấy tờ.',
    'Côn Minh có hai ga lớn là 昆明站 (Kūnmíng Zhàn, ga Côn Minh) và 昆明南站 (Kūnmíng Nán Zhàn, ga Côn Minh Nam). Kiểm tra đúng ga ghi trên vé.',
    'Nếu cổng tự động không nhận hộ chiếu, đi lối 人工通道 (réngōng tōngdào, lối có nhân viên kiểm tra).',
  ] },
  { id: 'g-transport', icon: '🚕', title: 'Đi lại trong thành phố', lines: [
    'Dùng Didi trong Alipay để gọi xe, hoặc bắt taxi ngoài đường.',
    'Xe ô tô thường không vào được trong phố cổ Đại Lý và Lệ Giang.',
    'Xe sẽ dừng ở cổng ngoài, bạn đi bộ vào trong. Nên hỏi trước vị trí cổng để đón xe.',
  ] },
  { id: 'g-metro', icon: '🚇', title: 'Tàu điện ngầm Côn Minh', source: 'trip.com, chưa đối chiếu được với lịch chính thức', lines: [
    'Tuyến 6 ra sân bay Trường Thủy; tuyến 1 và 2 nối trung tâm với ga Côn Minh Nam.',
    'Chạy khoảng 6 giờ 20 đến 23 giờ, mỗi tuyến và mỗi ga khác nhau. Đi sớm hoặc muộn thì xem giờ dán ở ga hoặc gọi 0871-96596.',
    'Quét mã đi tàu trong Alipay: mở mục đi lại, chọn Côn Minh.',
    'Hỏi đường: 最近的地铁站在哪里？ (Zuìjìn de dìtiězhàn zài nǎlǐ?, ga tàu điện gần nhất ở đâu?)',
  ] },
  { id: 'g-altitude-cold', icon: '🏔️', title: 'Độ cao và lạnh', lines: [
    'Côn Minh khoảng 1.900 m, Đại Lý khoảng 2.000 m, Lệ Giang khoảng 2.400 m so với mực nước biển.',
    'Ga trên của cáp treo Công viên Sông băng (núi tuyết Ngọc Long) khoảng 4.500 m. Đi chậm và uống nhiều nước ấm.',
    'Nếu thấy chóng mặt, khó thở, nên xuống thấp và nghỉ. Bình oxy nhỏ bán nhiều ở Lệ Giang và khu núi tuyết.',
    'Tháng 1 trời lạnh về đêm và buổi sáng. Mặc nhiều lớp, dễ cởi ra khi đi bộ.',
  ] },
  { id: 'g-water-food', icon: '🍲', title: 'Nước và đồ ăn', lines: [
    'Không uống nước máy. Chỉ uống nước đun sôi hoặc nước đóng chai.',
    'Nấm dại chỉ ăn ở nơi uy tín, và phải nấu chín kỹ.',
    'Muốn ít cay, nói: 少辣 (shǎo là). Không ăn cay: 不要辣 (bú yào là).',
    'Nếu không chắc món gì, hãy chỉ vào món trong hình trên điện thoại.',
  ] },
  { id: 'g-booking', icon: '🎫', title: 'Đặt vé và lịch tham quan', lines: [
    'Mùa đông vẫn nên đặt trước. Vé vào núi tuyết và vé cáp treo bán theo hạn mức mỗi ngày, có thể hết nhanh.',
    'Vé thường phải đặt theo tên thật, nhập số hộ chiếu đúng như trên giấy tờ.',
    'Một số điểm tham quan có thể đóng cửa khi thời tiết xấu, nên kiểm tra trước ngày đi.',
  ] },
  { id: 'g-emergency', icon: '🚨', title: 'Gọi khẩn cấp', lines: [
    'Công an: 110. Cấp cứu: 120. Cứu hỏa: 119.',
    'Xem thêm trang “Khẩn cấp” trong sổ tay này.',
  ] },
  { id: 'g-etiquette', icon: '🙏', title: 'Phép lịch sự', lines: [
    'Nên xếp hàng; chỗ đông có thể bị chen, cứ bình tĩnh giữ chỗ.',
    'Ở chợ có thể trả giá. Hãy trả giá nhẹ nhàng và cười thân thiện.',
    'Thường không cần boa (tiền tip) ở nhà hàng hay khách sạn.',
  ] },
  { id: 'g-tips', icon: '💡', title: 'Gợi ý cho lịch trình', lines: [
    'Đi chậm: mỗi ngày chỉ cần một hai điểm chính, đừng thêm điểm mới vào lịch.',
    'Nhĩ Hải (Đại Lý): chừa khoảng 30 phút ngồi yên ven hồ, uống cà phê nghỉ chân.',
    'Cổ thành Lệ Giang: thuê trang phục truyền thống rồi đi vào các phố nhỏ, vắng hơn trục chính.',
    'Núi tuyết Ngọc Long: đi sớm để kịp nắng sớm trên đỉnh; mặc đồ ấm nhất bạn có.',
    'Vân Sam Bình (云杉坪, Yúnshān Píng): đồng cỏ nhìn lên núi tuyết, hợp khi còn sức hoặc cáp treo lớn không chạy.',
  ] },
  { id: 'g-review', icon: '🧳', title: 'Kinh nghiệm người đi trước (Côn Minh, Lệ Giang)', source: 'bài review 6 ngày 5 đêm, giá theo người viết', lines: [
    'Tàu cao tốc Côn Minh đi Lệ Giang gần 4 tiếng; ngồi bên phải để ngắm cảnh.',
    'Phố cổ Lệ Giang lát đá, kéo vali rất mệt: có người kéo hộ khoảng 15 tệ. Bình oxy cầm tay khoảng 10 tệ.',
    'Ngủ ở phố cổ đêm trước ngày lên núi tuyết để đi sớm, đỡ đông. Mang kẹo hoặc sô-cô-la.',
    'Ba ứng dụng cần có: Alipay (gọi Didi trong đó), WeChat (nhắn khách sạn), Amap (chỉ đường).',
    'Xe máy điện màu xanh quét mã thuê khoảng 3 tệ mỗi 15 phút, hợp đi gần.',
  ] },
  { id: 'g-medicine', icon: '💊', title: 'Thuốc độ cao và miếng dán nhiệt', source: 'Hướng dẫn của Hội Y học Hoang dã (WMS), aafp.org', lines: [
    'Diamox (acetazolamide) là thuốc kê đơn: hỏi bác sĩ trước, nhất là khi từng dị ứng thuốc sulfa.',
    'Hướng dẫn y khoa: bắt đầu uống từ ngày trước khi lên cao. Bài review uống trước khi bay 2 ngày.',
    'Hồng cảnh thiên: chưa có nguồn y khoa đủ tin để khuyên dùng. Không uống chung nhiều loại.',
    'Miếng dán giữ nhiệt: dán ngoài lớp áo trong, không dán lên da, không để khi ngủ.',
  ] },
];

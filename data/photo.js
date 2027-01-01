// Photo guide for a Sony camera. Menu names are quoted from Sony's own Help Guide; the exposure numbers are ordinary starting points.
export default {
  sections: [
    { title: 'Bật lưới chia ba', icon: '▦', lines: [
      'Lưới có 2 đường dọc và 2 đường ngang, chia khung thành 3 cột và 3 hàng (9 ô). Sony gọi là "Rule of 3rds Grid". Lưới chỉ hiện trên màn hình, không in vào ảnh.',
      'Menu kiểu cũ (ví dụ ZV-E10, A7R III): MENU → Camera Settings2 → Grid Line → Rule of 3rds Grid.',
      'Menu kiểu mới (ví dụ A1): MENU → Shooting → Shooting Display → bật Grid Line Display, rồi chọn Grid Line Type → Rule of 3rds Grid.',
      'Đặt mắt hoặc người gần chỗ hai đường cắt nhau. Giữ đường chân trời, mặt cầu song song với đường ngang.',
    ] },
    { title: 'Bật lấy nét vào mắt', icon: '👁️', lines: [
      'Menu kiểu cũ: Camera Settings1 → Face/Eye AF Set. → Face/Eye Priority in AF: On; Subject Detection: Human.',
      'Menu kiểu mới (ví dụ A1): Focus → Face/Eye AF → Face/Eye Prior. in AF: On; Face/Eye Subject: Human. Một số máy mới hơn đặt tên khác.',
      'Focus Area chọn Wide. Người đứng yên dùng AF-S, người đang đi hoặc xoay váy dùng AF-C.',
      'Thấy khung nhỏ nằm trên mắt rồi mới bấm. Mặt quay nghiêng thì lấy nét mắt gần máy hơn.',
    ] },
  ],
  frames: [
    { img: 'cau.webp', title: 'Tựa lan can, tay chạm đèn lồng', lines: [
      'Cầm máy dọc. Mắt ở giao điểm trên bên trái, lan can chạy chéo từ góc dưới bên phải vào người.',
      'Người mẫu: đứng chéo khoảng 45°, dồn trọng lượng vào chân sau, một tay đặt hờ lên lan can, tay kia đưa lên đèn lồng. Hạ vai, hơi nghiêng đầu.',
      'Người chụp: máy ngang ngực, đứng cách 2–3 m, zoom khoảng 50 mm trở lên. Chừa chỗ phía trên cho bàn tay và đèn lồng.',
    ] },
    { img: 'nua-nguoi.webp', title: 'Nửa người, nhìn về khoảng trống', lines: [
      'Mắt nằm trên đường ngang phía trên. Người ở một bên, mặt hướng về phía còn trống.',
      'Người mẫu vuốt nhẹ bím tóc, các ngón tay thả lỏng. Chụp cả lúc nhìn máy và lúc nhìn xuống nước.',
      'Máy ngang mắt. Người đứng cách nền càng xa thì nền càng mờ.',
    ] },
    { img: 'nui.webp', title: 'Người và núi tuyết', lines: [
      'Cầm máy ngang. Đất chiếm không quá 1/3 dưới, phần còn lại dành cho núi và trời.',
      'Người đứng ở đường dọc bên phải hoặc bên trái, đừng che đỉnh núi.',
      'Muốn núi trông to: người chụp lùi xa rồi zoom vào, thay vì đứng gần chụp góc rộng.',
    ] },
    { img: 'cat-khung.webp', title: 'Cắt khung ở đâu', lines: [
      'Đường xanh: cắt được. Đường đỏ: tránh, vì cắt đúng khớp làm người trông cụt.',
      'Chụp cả người thì chừa một khoảng dưới bàn chân. Hạ máy ngang hông để chân trông dài hơn.',
    ] },
  ],
  // [situation, mode and aperture, shutter, ISO and exposure compensation]
  settings: [
    ['Chân dung ban ngày', 'A, f nhỏ nhất của ống kính', 'từ 1/200', 'ISO Auto, bù sáng 0'],
    ['Đi, xoay váy', 'S, AF-C, chụp liên tiếp', '1/500', 'ISO Auto, bù sáng 0'],
    ['Hai người', 'A, f/4–f/5.6', 'từ 1/160', 'ISO Auto, đứng ngang hàng nhau'],
    ['Đèn lồng lúc chập tối', 'A, f nhỏ nhất của ống kính', 'từ 1/125', 'ISO 1600–6400, bù sáng −0.3 đến −0.7'],
    ['Núi tuyết, trời nắng', 'A, f/8', 'từ 1/250', 'ISO 100–200, bù sáng +0.3 đến +1'],
  ],
  tips: [
    'Ở chế độ A máy tự chọn tốc độ. Nếu tốc độ chậm hơn mức trong bảng, tăng ISO lên.',
    'Ống kính đi kèm máy (16–50 mm): zoom đến 50 mm để mặt đỡ méo và nền mờ hơn.',
    'Trước khi bấm, nhìn bốn góc khung: có người lạ, thùng rác, dây điện hay cột mọc sau đầu không.',
    'Mỗi dáng chụp 5–10 tấm rồi phóng to xem mắt có nét không trước khi đổi chỗ.',
    'Trời lạnh pin tụt nhanh: mang pin dự phòng, để trong túi áo sát người.',
  ],
  sources: [
    ['Sony ZV-E10: Grid Line', 'https://helpguide.sony.net/ilc/2070/v1/en/contents/TP0001140475.html'],
    ['Sony A1: Grid Line Type', 'https://helpguide.sony.net/ilc/2040/v1/en/contents/TP1000426049.html'],
    ['Sony: chụp chân dung', 'https://support.d-imaging.sony.co.jp/support/ilc/focus/en/a6000/scene/03.html'],
  ],
};

// Original pairs. Read the sign or notice first, then a short message in a
// different situation. Each distractor changes a specific part of the meaning.
// [option, trap or 'ok', explanation]. Evidence is quoted only after submission.
const signSets = [
  { title: 'The community fair', items: [
    { text: 'SATURDAY CRAFT FAIR\nEntry: free\nPottery workshop: 40,000₫ per person\nMaterials included',
      ask: 'What does the notice tell visitors?', evidence: ['Entry: free','40,000₫ per person','Materials included'], options: [
        ['Everyone must pay to enter the fair.', 'cost', 'Entry: free chỉ việc vào hội chợ. Khoản phí ghi ở dòng khác là phí học làm gốm.'],
        ['The price of the pottery class covers the materials.', 'ok', 'Vào hội chợ miễn phí, còn lớp làm gốm có thu phí. Materials included nghĩa là phí đó đã bao gồm vật liệu.'],
        ['The workshop costs 40,000₫ for a whole family.', 'scope', 'Per person là cho mỗi người, không phải cho cả gia đình.'],
        ['The pottery class is free if you bring your own clay.', 'added', 'Không có ngoại lệ về việc tự mang đất sét.'],
      ] },
    { text: 'Hi Huy, I’ve borrowed a table for our stall. Could you ask Mai to bring two chairs? I’ll collect the table after school. — An',
      ask: 'What does An want Huy to do?', evidence: ['ask Mai to bring two chairs','I’ll collect the table'], options: [
        ['Collect the table from Mai.', 'role', 'I trong I’ll collect là An. Tin nhắn không nói chiếc bàn ở nhà Mai.'],
        ['Bring two chairs himself.', 'role', 'Huy cần nhờ Mai. Người được nhờ mang ghế là Mai, không phải Huy.'],
        ['Find another table after school.', 'action', 'An đã mượn được bàn. Phần cần giúp là chuyện ghế.'],
        ['Pass on a request to Mai about the chairs.', 'ok', 'Ask Mai to … nghĩa là chuyển lời nhờ Mai mang hai chiếc ghế. Đừng nhầm việc An tự làm với việc An nhờ Huy.'],
      ] },
  ] },
  { title: 'Around the city', items: [
    { text: 'A bicycle crossed out inside a red circle.', ask: 'What does this sign mean?', evidence: [], options: [
        ['Cycling is not allowed here.', 'ok', 'Hình xe đạp nằm trong vòng tròn có gạch chéo: không được đi xe đạp ở đây.'],
        ['Only cyclists may use this route.', 'rule', 'Only cyclists giới hạn đường cho xe đạp, ngược với dấu gạch chéo.'],
        ['Cyclists must slow down here.', 'rule', 'Biển cấm đi xe đạp, không phải yêu cầu giảm tốc độ.'],
        ['You can rent a bicycle here.', 'added', 'Không có kí hiệu nào nói về dịch vụ cho thuê.'],
      ] },
    { text: 'Linh, the bus still leaves at 7:40. The stop has moved from the post office to the bank. Let’s meet at the new stop ten minutes before the bus leaves. — Joe',
      ask: 'Where and when does Joe suggest meeting?', evidence: ['still leaves at 7:40','to the bank','ten minutes before'], options: [
        ['At the post office at 7:30.', 'change', 'Giờ đúng nhưng bưu điện là điểm dừng cũ.'],
        ['At the bank at 7:50.', 'time', 'Before là trước giờ xe chạy. Cộng mười phút sẽ thành sau giờ xe chạy.'],
        ['At the bank at 7:30.', 'ok', 'From … to … cho biết điểm mới là ngân hàng. Xe chạy lúc 7:40 nên gặp trước mười phút là 7:30.'],
        ['At the bank at 7:40.', 'time', '7:40 là lúc xe rời bến, không phải lúc hai bạn hẹn gặp.'],
      ] },
  ] },
  { title: 'At the sports centre', items: [
    { text: 'SWIMMING POOL\nChildren aged 12 or under must be accompanied by an adult in the water.',
      ask: 'Which swimmer meets the stated rule?', evidence: ['12 or under','an adult in the water'], options: [
        ['A 12-year-old alone in the pool.', 'scope', '12 or under bao gồm cả trẻ đúng 12 tuổi, không chỉ trẻ dưới 12.'],
        ['An 11-year-old whose father watches from a seat.', 'condition', 'Người lớn ngồi trên bờ không đáp ứng điều kiện in the water.'],
        ['A 10-year-old swimming with her mother in the pool.', 'ok', 'Trẻ 10 tuổi thuộc nhóm phải có người lớn đi cùng dưới nước. Mẹ đang bơi cùng em nên đủ điều kiện.'],
        ['Two 12-year-olds swimming together without an adult.', 'role', 'Một bạn cùng tuổi không thể thay cho an adult.'],
      ] },
    { text: 'Hi Dan, my ankle still hurts, so I can’t play today. Please let the coach know. I’ve already told the rest of the team. — Kim',
      ask: 'Why has Kim written to Dan?', evidence: ['I can’t play today','let the coach know','already told'], options: [
        ['To ask him to tell the coach she cannot play.', 'ok', 'Let the coach know là báo cho huấn luyện viên. Đau chân là lí do Kim nghỉ, không phải việc cô nhờ Dan làm.'],
        ['To ask him to inform all the other players.', 'action', 'Already told cho biết Kim đã báo cho các đồng đội rồi.'],
        ['To offer to play in his place.', 'role', 'Kim là người không thể chơi, không phải người đề nghị chơi thay Dan.'],
        ['To arrange a medical appointment for him.', 'added', 'Tin nhắn có nhắc đến chấn thương nhưng không hẹn khám.'],
      ] },
  ] },
  { title: 'The history museum', items: [
    { text: 'A camera crossed out inside a red circle.', ask: 'What are visitors asked not to do here?', evidence: [], options: [
        ['Buy photographs.', 'action', 'Biển nói về việc sử dụng máy ảnh, không nói về việc mua ảnh.'],
        ['Use a flash, although other photos are allowed.', 'condition', 'Dấu gạch ngang cả máy ảnh, không chỉ riêng biểu tượng đèn flash.'],
        ['Look at the pictures on the wall.', 'action', 'Xem tranh và chụp ảnh là hai hành động khác nhau.'],
        ['Take photographs.', 'ok', 'Máy ảnh bị gạch chéo biểu thị cấm chụp ảnh. Đề hỏi hành động không được làm.'],
      ] },
    { text: 'Dear class, Friday’s talk about old Hanoi will now be in Room 6 instead of Room 9. The starting time, 2 p.m., is unchanged. — Ms Hoa',
      ask: 'What has changed about the talk?', evidence: ['Room 6 instead of Room 9','2 p.m., is unchanged'], options: [
        ['It will begin later than planned.', 'time', 'Unchanged cho biết giờ bắt đầu vẫn giữ nguyên.'],
        ['It will take place in a different room.', 'ok', 'Room 6 instead of Room 9 nghĩa là chuyển từ phòng 9 sang phòng 6. Ngày và giờ không đổi.'],
        ['It has moved from Room 6 to Room 9.', 'change', 'Cách hiểu này đảo ngược nơi cũ và nơi mới.'],
        ['The class will discuss a different city.', 'added', 'Chủ đề vẫn là Hà Nội xưa. Không có thông báo đổi chủ đề.'],
      ] },
  ] },
  { title: 'A day outdoors', items: [
    { text: 'CLIMBING SESSION\nHelmets provided. Wear your own sports shoes.\nNo open sandals.',
      ask: 'What should participants do?', evidence: ['Helmets provided','your own sports shoes'], options: [
        ['Bring both a helmet and sandals.', 'rule', 'Mũ được cung cấp và dép hở bị cấm.'],
        ['Wear sports shoes and use a helmet supplied there.', 'ok', 'Provided nghĩa là được cung cấp. Your own chỉ giày thể thao chứ không chỉ mũ.'],
        ['Hire their sports shoes at the centre.', 'added', 'Biển không nói trung tâm cho thuê giày.'],
        ['Wear sandals if they have their own helmet.', 'condition', 'Không có ngoại lệ cho người tự mang mũ.'],
      ] },
    { text: 'Minh, if the path is still wet tomorrow, we’ll visit the science centre rather than go hiking. Check the group chat at 7 before leaving home. — Vy',
      ask: 'What should Minh understand?', evidence: ['if the path is still wet','Check the group chat at 7'], options: [
        ['The hike has definitely been cancelled.', 'condition', 'If báo hiệu phương án dự phòng. Chưa thể kết luận chuyến đi bộ đã bị huỷ.'],
        ['He must arrive at the science centre at 7.', 'time', '7 giờ là thời điểm kiểm tra tin, không phải giờ đến trung tâm.'],
        ['He should check the latest plan before he sets off.', 'ok', 'Before leaving home tương đương before he sets off. Kế hoạch còn phụ thuộc vào tình trạng đường.'],
        ['He has to decide the route for the group.', 'role', 'Minh được yêu cầu xem tin, không phải quyết định thay cả nhóm.'],
      ] },
  ] },
  { title: 'At the neighbourhood cinema', items: [
    { text: 'WEEKDAY MATINEES\nStudent tickets: 25% OFF before 5 p.m.\nShow a valid student card.',
      ask: 'The usual ticket price is 80,000₫. What does a student with a valid card pay for a 3 p.m. show on Tuesday?', evidence: ['25% OFF','before 5 p.m.','valid student card'], options: [
        ['20,000₫, because students pay a quarter of the price.', 'cost', '20.000 đồng là phần được giảm, không phải số tiền phải trả.'],
        ['80,000₫, because the offer is only at weekends.', 'time', 'Weekday là ngày trong tuần, không phải cuối tuần. Thứ Ba thuộc thời gian áp dụng.'],
        ['55,000₫, because the discount is 25,000₫.', 'cost', '25% là một tỉ lệ, không phải số tiền cố định 25.000 đồng.'],
        ['60,000₫, after a discount of 20,000₫.', 'ok', '25% off nghĩa là giảm một phần tư. 80.000 × 25% = 20.000, còn phải trả 60.000 đồng.'],
      ] },
    { text: 'Mai, I can book the seats online this time. Could you pick up the tickets at the cinema on your way home? I’ll send you the booking number. — Dad',
      ask: 'What does Dad want Mai to do?', evidence: ['I can book','pick up the tickets at the cinema'], options: [
        ['Collect the tickets that he will book.', 'ok', 'Pick up ở đây là đến lấy. Bố đặt chỗ và gửi mã, Mai nhận vé.'],
        ['Reserve the seats online for him.', 'role', 'I can book là lời bố nhận làm việc đặt chỗ.'],
        ['Send him the booking number.', 'role', 'Bố sẽ gửi mã cho Mai, không phải chiều ngược lại.'],
        ['Go home before collecting the tickets.', 'time', 'On your way home là trên đường về, không phải sau khi về đến nhà.'],
      ] },
  ] },
  { title: 'On a mountain trail', items: [
    { text: 'A triangular warning sign showing rocks falling from a steep slope.', ask: 'What does this sign warn walkers about?', evidence: [], options: [
        ['Rocks may fall onto the path.', 'ok', 'Tam giác cảnh báo nguy cơ. Các khối đá rơi từ sườn núi cho biết cần đề phòng đá rơi.'],
        ['They must collect loose stones.', 'action', 'Cảnh báo nguy hiểm không phải yêu cầu thu gom đá.'],
        ['The entire mountain is closed to walkers.', 'scope', 'Biển cảnh báo tại chỗ, không tuyên bố đóng cửa toàn bộ ngọn núi.'],
        ['Rocks fall here only when it rains.', 'condition', 'Không có kí hiệu giới hạn nguy cơ vào lúc có mưa.'],
      ] },
    { text: 'Our group is back safely. Linh has left her blue jacket on the coach. If you’re still on board, could you give it to the driver? She’ll collect it from him later. — Long',
      ask: 'What is the reader asked to do?', evidence: ['If you’re still on board','give it to the driver','She’ll collect it'], options: [
        ['Return to the coach even if they have left.', 'condition', 'If you’re still on board giới hạn lời nhờ cho người còn trên xe.'],
        ['Take the jacket home for Linh.', 'action', 'Áo cần giao cho tài xế, không phải mang về nhà.'],
        ['Ask the driver to collect Linh.', 'role', 'It chỉ chiếc áo. Linh sẽ nhận lại áo, không phải được đón.'],
        ['Hand Linh’s jacket to the driver if they are still on the coach.', 'ok', 'Hand … to diễn đạt lại give … to. Coach ở đây là xe khách vì có driver và on board.'],
      ] },
  ] },
  { title: 'Exploring a historic tower', items: [
    { text: 'TOWER VISITS\nOpen daily 9:00–17:00\nLast entry 16:15\nPlease leave by 17:00.',
      ask: 'Which visitor follows both time limits?', evidence: ['Last entry 16:15','leave by 17:00'], options: [
        ['A visitor who enters at 16:30 and leaves at 16:50.', 'time', 'Ra trước giờ đóng cửa nhưng vào sau giờ nhận khách cuối cùng.'],
        ['A visitor who enters at 16:10 and leaves at 17:15.', 'time', 'Vào đúng giờ nhưng ra muộn 15 phút.'],
        ['A visitor who enters at 16:00 and leaves at 16:55.', 'ok', 'Giờ vào phải không muộn hơn 16:15, giờ ra không muộn hơn 17:00. Cả hai điều kiện đều thoả mãn.'],
        ['A visitor who arrives at 16:45 with an online ticket.', 'added', 'Không có ngoại lệ cho vé đặt trực tuyến.'],
      ] },
    { text: 'Hi Sam, the guide has changed our meeting point to the east gate. We’ll still finish at the west gate, where the bus will collect us. — Hoa',
      ask: 'Where should Sam go at the start of the tour?', evidence: ['meeting point to the east gate','finish at the west gate'], options: [
        ['To the west gate, where the tour begins.', 'change', 'West gate là điểm kết thúc. Câu hỏi hỏi nơi bắt đầu.'],
        ['To the east gate, the new meeting point.', 'ok', 'Changed … to cho biết điểm hẹn mới. Still chỉ phần kế hoạch giữ nguyên là nơi kết thúc.'],
        ['To the bus station to meet the driver.', 'added', 'Có nhắc xe buýt nhưng không có bến xe nào trong tin nhắn.'],
        ['To either gate, depending on his ticket.', 'condition', 'Không có điều kiện nào về loại vé.'],
      ] },
  ] },
  { title: 'At the English club', items: [
    { text: 'ENGLISH CLUB\nGuests are welcome only when accompanied by a member.\nOne guest per member.',
      ask: 'Which statement matches the notice?', evidence: ['only when accompanied by a member','One guest per member'], options: [
        ['Any guest may enter alone after signing in.', 'added', 'Không có quy định cho phép khách vào một mình sau khi ghi tên.'],
        ['A guest may enter with another guest instead of a member.', 'role', 'Người đi cùng phải là thành viên, không thể là một khách khác.'],
        ['A member may bring two friends if they arrive together.', 'scope', 'One guest giới hạn một khách cho mỗi thành viên. Đi cùng lúc không làm tăng số khách.'],
        ['A member may bring one guest and must come in with them.', 'ok', 'Khách cần đi cùng thành viên và mỗi thành viên chỉ dẫn một người. Cần ghép cả hai dòng.'],
      ] },
    { text: 'Ben, I’ve put the English subtitles on our video. Can you check the spelling? Don’t upload it yet — I need to add the final picture. — Lan',
      ask: 'What should Ben do now?', evidence: ['check the spelling','Don’t upload it yet'], options: [
        ['Upload the video with the subtitles.', 'rule', 'Don’t … yet yêu cầu chưa làm việc này, dù đã có phụ đề.'],
        ['Add the final picture for Lan.', 'role', 'I need to add là việc Lan còn phải làm.'],
        ['Look for spelling mistakes without posting the video.', 'ok', 'Check the spelling là kiểm tra chính tả. Without posting giữ đúng lời dặn chưa đăng video.'],
        ['Translate the subtitles into English.', 'action', 'Lan đã thêm phụ đề tiếng Anh rồi. Việc còn lại của Ben là kiểm tra.'],
      ] },
  ] },
  { title: 'A greener school', items: [
    { text: 'PAPER RECYCLING\nClean, dry paper only.\nPlease put used paper cups in the general waste bin.',
      ask: 'What can go in the paper recycling bin?', evidence: ['Clean, dry paper only','used paper cups'], options: [
        ['A wet newspaper that is still readable.', 'condition', 'Đọc được không thay thế điều kiện dry.'],
        ['A clean, dry sheet from an old notebook.', 'ok', 'Tờ giấy sạch và khô đáp ứng cả hai điều kiện. Không có quy định giấy phải mới.'],
        ['A used paper cup with no liquid left in it.', 'scope', 'Dòng thứ hai nêu riêng cốc giấy đã dùng, kể cả khi đã uống hết.'],
        ['Any item made partly of paper.', 'scope', 'Any mở rộng phạm vi, bỏ mất điều kiện sạch, khô và ngoại lệ về cốc.'],
      ] },
    { text: 'The tree planting is still on Saturday, but please send your names by Thursday evening, not Friday as we first said. We need the final list on Friday morning. — Eco Club',
      ask: 'What has the club changed?', evidence: ['still on Saturday','by Thursday evening','not Friday'], options: [
        ['The date of the planting activity.', 'change', 'Still on Saturday nghĩa là ngày trồng cây không đổi.'],
        ['The number of students who may join.', 'added', 'Tin nhắn cần danh sách cuối cùng, không nêu giới hạn số người.'],
        ['The deadline for signing up, which is now Friday morning.', 'time', 'Sáng thứ Sáu là lúc câu lạc bộ cần danh sách, không phải hạn gửi tên.'],
        ['The deadline for sending names, which is now earlier.', 'ok', 'Hạn mới là tối thứ Năm thay vì thứ Sáu. By chỉ thời hạn cuối.'],
      ] },
  ] },
  { title: 'Devices in the classroom', items: [
    { text: 'A mobile phone with a crossed-out speaker beside it.', ask: 'What does the symbol ask people to do?', evidence: [], options: [
        ['Turn the sound on their phones up.', 'rule', 'Dấu gạch chéo trên loa không phải yêu cầu tăng âm lượng.'],
        ['Leave all electronic devices outside.', 'scope', 'Không có yêu cầu để toàn bộ thiết bị điện tử ở ngoài.'],
        ['Put their phones on silent.', 'ok', 'Dấu gạch nằm trên loa, không gạch toàn bộ điện thoại. Tắt âm khác với cấm dùng điện thoại.'],
        ['Use their phones only to play music.', 'added', 'Biểu tượng không nêu mục đích sử dụng điện thoại.'],
      ] },
    { text: 'Hi Alex, my laptop is working again. Thanks for offering yours, but I won’t need it. Could I still borrow your charger for the afternoon? — Minh',
      ask: 'What does Minh want to borrow?', evidence: ['I won’t need it','still borrow your charger'], options: [
        ['Alex’s laptop as well as his charger.', 'scope', 'Minh nói rõ không cần chiếc máy tính mà Alex đề nghị cho mượn.'],
        ['Only Alex’s charger.', 'ok', 'It chỉ laptop của Alex. But và still cho thấy Minh từ chối mượn máy nhưng vẫn cần bộ sạc.'],
        ['A laptop from Alex for the evening.', 'time', 'For the afternoon là buổi chiều, và thiết bị cần mượn là bộ sạc.'],
        ['A new charger that Alex must buy.', 'added', 'Borrow là mượn, không có lời đề nghị mua mới.'],
      ] },
  ] },
  { title: 'Visiting a careers fair', items: [
    { text: 'CAREERS FAIR\nAll students may visit the stands.\nPractice interviews: booked students only.',
      ask: 'What can a student without a booking do?', evidence: ['All students','booked students only'], options: [
        ['Visit the stands but not take part in a practice interview.', 'ok', 'Only giới hạn phần phỏng vấn thử, không giới hạn quyền vào các gian hàng.'],
        ['Take part in a practice interview but not visit the stands.', 'rule', 'Cách hiểu này đảo ngược hai quy định.'],
        ['Enter only if a teacher comes along.', 'added', 'Không có điều kiện đi cùng giáo viên.'],
        ['Join every activity at the fair.', 'scope', 'Every bao gồm cả phỏng vấn thử, nhưng phần đó cần đặt trước.'],
      ] },
    { text: 'Dear Linh, your interview has been moved from Tuesday to Thursday at the same time. Please reply today to confirm you can attend. There’s no need to send your CV again. — Mr Brown',
      ask: 'What is Linh asked to do?', evidence: ['from Tuesday to Thursday','reply today','no need to send your CV again'], options: [
        ['Confirm today that she can come on Thursday.', 'ok', 'Ghép ngày mới Thursday với yêu cầu reply today. At the same time chỉ giờ phỏng vấn giữ nguyên.'],
        ['Attend the interview on Tuesday as planned.', 'change', 'Tuesday là ngày cũ; cuộc phỏng vấn chuyển sang Thursday.'],
        ['Wait until Thursday to say if she can come.', 'time', 'Thursday là ngày phỏng vấn, còn today mới là hạn trả lời.'],
        ['Send a second copy of her CV today.', 'action', 'No need to send … again nghĩa là không cần gửi lại. Việc cần làm là trả lời xác nhận.'],
      ] },
  ] },
];

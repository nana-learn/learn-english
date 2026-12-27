// Original four-gap practice, one context per Grade 9 unit. Each clue names
// text on the two sides of the gap, never a word in the missing answer.
// [key, skill, left anchor, right anchor, prompt before grading, explanation]
const cohesionSets = [
  {
    title: 'The last kite maker',
    passage: `Our neighbourhood has one kite maker left. (1) ___. He agreed to teach us on Saturday morning.\n\nFirst, he showed us two bamboo sticks. (2) ___. The longer one became the centre of my kite. I tried to tie the sticks together, (3) ___. The knot came loose every time I pulled it.\n\nAt last, I managed to make a strong knot. I wrote down each step (4) ___. My little sister wants to try it next weekend.`,
    choices: ['but I could not get the string tight enough', 'so that I could show someone else how to do it', 'We asked him for a lesson', 'One was slightly longer than the other'],
    clues: [
      ['C','reference','one kite maker','He agreed','Hai đại từ có thể cùng chỉ người nào? Điều gì xảy ra trước khi ông đồng ý?', 'Him và He đều chỉ người làm diều. Phải có lời đề nghị học thì ông mới đồng ý dạy.'],
      ['D','reference','two bamboo sticks','The longer one','Câu sau gọi một vật là “cái dài hơn”. Cần thông tin so sánh nào?', 'One và the other thay cho hai thanh tre. Câu sau chọn thanh dài hơn trong cặp đó.'],
      ['A','contrast','I tried','came loose','Đọc kết quả buộc dây. Nó có đúng với điều người kể muốn làm không?', 'But nối nỗ lực với thất bại. Nút dây tuột là dấu hiệu dây chưa đủ chặt.'],
      ['B','purpose','wrote down each step','My little sister','Việc ghi lại từng bước giúp ai làm gì sau này?', 'So that + mệnh đề nêu mục đích ghi chép. Người em ở câu sau là người có thể được hướng dẫn.'],
    ],
  },
  {
    title: 'A new stop on the bus route',
    passage: `Our bus used to stop outside the market. (1) ___. The new stop is next to a small park instead.\n\nAt first, several passengers walked to the old stop by mistake. To help them, the driver put up a sign (2) ___. Its arrow pointed towards the park.\n\nThe walk from my house now takes five extra minutes. (3) ___. I can sit under a tree while I wait. There is also a shelter, (4) ___. I no longer need to stand in the rain.`,
    choices: ['that showed the way to the new stop', 'However, I prefer the new location', 'which keeps passengers dry on wet mornings', 'Last week, the city moved it'],
    clues: [
      ['D','sequence','used to stop','The new stop','Từ chỉ thói quen cũ và vị trí mới cần được nối bằng sự kiện nào?', 'Last week đánh dấu lúc thay đổi. It chỉ điểm dừng cũ, nay được chuyển tới cạnh công viên.'],
      ['A','structure','put up a sign','Its arrow','Sau sign chưa có dấu phẩy. Cụm nào bổ nghĩa cho biển và giải thích mũi tên?', 'That showed … bổ nghĩa trực tiếp cho sign. Its arrow là mũi tên trên chính biển chỉ đường đó.'],
      ['B','contrast','five extra minutes','sit under a tree','Câu trước là bất tiện, câu sau là lợi ích. Chọn hướng chuyển ý.', 'However chuyển từ việc đi bộ lâu hơn sang ý vẫn thích nơi mới. Bóng cây là lí do cụ thể.'],
      ['C','structure','a shelter,','stand in the rain','Sau dấu phẩy cần phần bổ sung cho mái che. Đọc tác dụng ở câu sau.', 'Which mở mệnh đề bổ sung cho shelter. Keeps passengers dry phù hợp với việc không còn phải đứng dưới mưa.'],
    ],
  },
  {
    title: 'One evening without alerts',
    passage: `I often stopped doing my homework to check my phone. (1) ___. Sometimes it took me several minutes to remember what I was reading.\n\nYesterday, I decided to try an experiment. Before I opened my books, (2) ___. For the next half hour, not a single message lit up the screen.\n\nI expected to feel uncomfortable. (3) ___. I finished my notes earlier than usual. After the experiment, I turned the alerts back on (4) ___. We still needed to agree on a time for football practice.`,
    choices: ['Each interruption made it harder to concentrate', 'I switched off all my notifications', 'Instead, I soon forgot about my phone', 'because I was waiting for a reply from my teammates'],
    clues: [
      ['A','reference','check my phone','remember what I was reading','Việc dừng lại xem điện thoại được gọi lại bằng danh từ nào?', 'Each interruption nhắc lại từng lần bị gián đoạn. Khó nhớ nội dung đang đọc là dấu hiệu mất tập trung.'],
      ['B','sequence','Before I opened my books,','not a single message','Hành động nào phải diễn ra trước khoảng thời gian yên tĩnh?', 'Tắt thông báo trước khi học giải thích vì sao màn hình không sáng lên vì tin nhắn trong nửa giờ sau.'],
      ['C','contrast','expected to feel uncomfortable','earlier than usual','Điều thực sự xảy ra có giống dự đoán của người kể không?', 'Instead báo hiệu kết quả khác dự đoán: người kể quên điện thoại và ghi chép xong sớm.'],
      ['D','cause','turned the alerts back on','football practice','Người kể cần thông tin nào từ người khác? Tìm lí do bật lại thông báo.', 'Because nêu lí do chờ phản hồi. Teammates là nhóm cần thống nhất giờ tập bóng.'],
    ],
  },
  {
    title: 'A photograph of the old market',
    passage: `Grandma found a photograph of our street in 1970. (1) ___. In the centre of the picture stood a wooden market hall.\n\nI wanted to know where the hall had been. (2) ___. She took me to the square and pointed at a modern building. A bank now stands (3) ___.\n\nWe tried to take a new photo from exactly the same spot. When we compared the two pictures, (4) ___. Even the pattern of its branches was the same.`,
    choices: ['we noticed that one large tree was still there', 'She held it up for me to see', 'So I asked Grandma to show me the place', 'where the market once stood'],
    clues: [
      ['B','reference','a photograph','the picture','Đồ vật nào vừa được tìm thấy và sắp được miêu tả?', 'It chỉ bức ảnh, cũng là the picture ngay sau đó. She là Grandma.'],
      ['C','cause','wanted to know where','She took me','Cần nối nhu cầu tìm địa điểm với việc bà dẫn đi.', 'So nêu hành động xuất phát từ mong muốn tìm địa điểm. Bà đáp lại bằng cách dẫn người kể tới quảng trường.'],
      ['D','structure','A bank now stands','the same spot','Động từ stands cần thêm thông tin về địa điểm. Chú ý hai mốc thời gian.', 'Where mở mệnh đề nơi chốn: địa điểm ngân hàng hiện nay chính là vị trí chợ trước kia.'],
      ['A','reference','the two pictures','its branches','Its là số ít. Vật gì xuất hiện trong cả hai ảnh và có cành?', 'One large tree là danh từ số ít để its thay thế. Still nhấn mạnh cây còn đó dù khu chợ đã đổi khác.'],
    ],
  },
  {
    title: 'A night at the science museum',
    passage: `When we arrived at the museum, the guide gave each team a sealed envelope. (1) ___. We had to solve the puzzle inside it before we could enter the next room.\n\nOur team found the first answer quickly, (2) ___. We tried three different codes before the second door opened.\n\nBy midnight, everyone was tired. (3) ___. We unrolled them on the floor beside a model rocket. The next morning, we left a note for the guide (4) ___. We wanted her to know how much we had enjoyed the night.`,
    choices: ['She told us to open it together', 'The guide brought us some sleeping bags', 'but the next challenge took much longer', 'to thank her for organising the visit'],
    clues: [
      ['A','reference','a sealed envelope','inside it','Hai lần dùng it cần cùng chỉ một vật có thể mở.', 'It là phong bì. Phải mở phong bì mới thấy câu đố bên trong.'],
      ['C','contrast','first answer quickly','three different codes','So sánh tốc độ giải thử thách đầu và thử thách sau.', 'But đối chiếu quickly với much longer. Việc thử ba mã cho thấy lần sau mất nhiều thời gian.'],
      ['B','reference','everyone was tired','unrolled them','Them cần danh từ số nhiều. Vật gì có thể trải ra để nghỉ?', 'Sleeping bags là túi ngủ; unrolled them diễn tả việc trải các túi ngủ ra sàn.'],
      ['D','purpose','left a note','how much we had enjoyed','Mẩu giấy gửi ai, nhằm mục đích gì?', 'To thank her chỉ mục đích để lại lời nhắn. Her chỉ người hướng dẫn đã tổ chức chuyến đi.'],
    ],
  },
  {
    title: 'How our family orders dinner',
    passage: `My parents used to telephone a restaurant to order dinner. (1) ___. Now we can see pictures and prices before we choose a dish.\n\nLast Friday, we ordered soup online. The app said the order was complete, (2) ___. When we opened the bag, we found only bread.\n\nDad took a photograph of the bag (3) ___. The restaurant checked the picture and sent another rider. (4) ___. This time, the soup was still hot when it reached us.`,
    choices: ['Twenty minutes later, he arrived with our missing dish', 'These days we use an app instead', 'so that the staff could see what we had received', 'but the main item was missing'],
    clues: [
      ['B','sequence','used to telephone','Now we can see pictures','Tìm từ chỉ hiện tại và cách đặt món thay thế điện thoại.', 'These days đối lập với used to. App giải thích vì sao nay xem được ảnh và giá.'],
      ['D','contrast','the order was complete','only bread','Thông báo của ứng dụng và đồ thực nhận có khớp không?', 'But báo sự trái ngược: đơn được báo đủ nhưng thiếu món súp. Only bread xác nhận điều này.'],
      ['C','purpose','took a photograph','checked the picture','Việc chụp ảnh giúp nhân viên làm gì?', 'So that + chủ ngữ + could diễn tả mục đích. Nhân viên dùng ảnh để kiểm tra đồ đã giao.'],
      ['A','sequence','sent another rider','This time','Cần một sự kiện giữa lúc cử người giao hàng và lúc nhận súp.', 'Twenty minutes later đưa câu chuyện tới lần giao thứ hai. He chỉ người giao hàng vừa được nhắc.'],
    ],
  },
  {
    title: 'Counting birds at the lake',
    passage: `We planned to count birds at sunrise. Our teacher asked us to stand well back from the water (1) ___. Even a small movement near the nests could frighten the birds.\n\nWe worked in pairs. One student watched through binoculars, (2) ___. At the end, we collected the written lists.\n\nThe first total was surprisingly high. (3) ___. Two pairs had counted the same flock. After removing the repeated entries, (4) ___. This final figure went into our report.`,
    choices: ['while the other wrote down each sighting', 'we had a total of sixty birds', 'to avoid disturbing the wildlife', 'We soon discovered why'],
    clues: [
      ['C','purpose','stand well back','frighten the birds','Tìm mục đích giữ khoảng cách, không chỉ từ cùng chủ đề chim.', 'To avoid disturbing giải thích mục đích đứng xa. Câu sau nêu điều có thể làm chim hoảng sợ.'],
      ['A','structure','One student watched','written lists','Để ý cấu trúc một người làm việc này, người còn lại làm việc khác.', 'One … the other chia vai hai người. While nối hai việc diễn ra cùng lúc, trong đó có việc tạo danh sách.'],
      ['D','cause','surprisingly high','counted the same flock','Câu sau giải thích một điều bất ngờ ở câu trước. Tìm câu dẫn vào lí do.', 'Why thay cho câu hỏi tại sao tổng cao. Đàn chim bị đếm hai lần là câu trả lời.'],
      ['B','structure','After removing the repeated entries,','This final figure','Sau cụm mở đầu cần một mệnh đề chính nêu con số.', 'We là chủ thể đã loại các mục trùng. Sixty birds cung cấp con số để This final figure nhắc lại.'],
    ],
  },
  {
    title: 'A walking tour in the rain',
    passage: `Our walking tour was due to start at nine. (1) ___. By ten, the rain was lighter and we could finally leave the hotel.\n\nThe guide offered us two routes. (2) ___. We chose the shorter one because our train left at noon.\n\nOn the way, we stopped at a shop (3) ___. The owner showed us how to fold the paper into flowers. We bought a few sheets (4) ___. Our classmates had asked us to teach them the technique after the trip.`,
    choices: ['where a local artist sold handmade paper', 'One took forty minutes and the other took two hours', 'to use in a demonstration back at school', 'However, a sudden storm delayed us for an hour'],
    clues: [
      ['D','contrast','start at nine','By ten','Đối chiếu giờ dự kiến với giờ thực sự khởi hành.', 'However chuyển từ kế hoạch sang trở ngại. Chậm một giờ khớp với mốc chín giờ và mười giờ.'],
      ['B','reference','two routes','the shorter one','Phải có hai đại lượng so sánh thì mới chọn được tuyến ngắn hơn.', 'One … the other chỉ hai tuyến. Bốn mươi phút ngắn hơn hai giờ, phù hợp với chuyến tàu trưa.'],
      ['A','structure','a shop','fold the paper','Cụm bổ nghĩa cho địa điểm phải giới thiệu cả vật liệu ở câu sau.', 'Where chỉ nơi họ dừng chân. Handmade paper là vật được nhắc lại bằng the paper.'],
      ['C','purpose','bought a few sheets','Our classmates','Các bạn mua giấy để làm gì sau chuyến đi?', 'To use nêu mục đích. A demonstration là buổi làm mẫu để dạy lại kĩ thuật cho các bạn ở lớp.'],
    ],
  },
  {
    title: 'Two words for one game',
    passage: `During an online exchange, I asked Ben if he played football. He started talking about a game with an oval ball. (1) ___. I had been thinking of a round ball.\n\nWe decided to draw the two games. (2) ___. One showed a player kicking a round ball into a net, and the other showed a player carrying an oval ball.\n\nBen then used the word soccer, (3) ___. At last, we knew which game each of us meant. We saved both drawings (4) ___. New members of the exchange group can now check the difference for themselves.`,
    choices: ['The pictures made the difference clear', 'This confused me at first', 'which I recognised from American films', 'so that future members could compare them'],
    clues: [
      ['B','reference','an oval ball','a round ball','This có thể thay cho điều vừa nghe. Đối chiếu hai hình dạng.', 'This là việc Ben nói về bóng bầu dục. Người kể nghĩ đến bóng tròn nên ban đầu thấy khó hiểu.'],
      ['A','reference','draw the two games','One showed','One và the other ở câu sau đang chia một cặp nào?', 'The pictures nối hành động vẽ với hai bức tranh được mô tả ngay sau.'],
      ['C','structure','the word soccer,','we knew which game','Sau dấu phẩy, tìm mệnh đề bổ sung cho một từ vừa được nói ra.', 'Which thay cho the word soccer và làm tân ngữ của recognised. Nhận ra từ này giúp hai bạn hiểu nhau.'],
      ['D','purpose','saved both drawings','New members','Tìm đối tượng sẽ hưởng lợi từ việc lưu hai bức vẽ.', 'So that diễn tả mục đích lưu tranh. Future members phù hợp với New members của câu sau.'],
    ],
  },
  {
    title: 'Less waste at lunchtime',
    passage: `Our class wanted to know how many plastic cups the canteen used. (1) ___. At the end of the week, the total was 600.\n\nWe asked the canteen to sell drinks in reusable cups, (2) ___. The staff explained that there was nowhere to wash so many cups.\n\nOur next idea was to bring our own bottles. (3) ___. By Friday, nearly every student had one on their desk. We counted the plastic cups again (4) ___. The new total was only 180.`,
    choices: ['to see whether our plan had worked', 'This time everyone agreed to try it', 'So we counted them after lunch each day', 'but the manager turned down our request'],
    clues: [
      ['C','cause','how many plastic cups','the total was 600','Từ câu hỏi về số lượng đến kết quả cần hành động nào?', 'So dẫn từ nhu cầu biết số lượng đến việc đếm. Them chỉ cốc nhựa và tổng tuần là 600.'],
      ['D','contrast','sell drinks in reusable cups,','nowhere to wash','Lời giải thích của nhân viên cho thấy đề xuất được chấp nhận hay từ chối?', 'But mở ý trái với mong muốn. Turn down là từ chối; nguyên nhân là không có chỗ rửa cốc.'],
      ['B','reference','bring our own bottles','had one on their desk','It thay cho ý tưởng, còn one thay cho đồ vật. Tìm câu nối hai ý này.', 'This time đối chiếu với lần bị từ chối. Đồng ý thử mang bình giải thích vì sao sau đó trên bàn ai cũng có một chiếc.'],
      ['A','purpose','counted the plastic cups again','only 180','Vì sao cần đo lại sau khi thay đổi thói quen?', 'To see whether … chỉ mục đích kiểm tra tác dụng. 180 so với 600 là bằng chứng về kết quả.'],
    ],
  },
  {
    title: 'A tablet for the school garden',
    passage: `We used to record the height of our plants in a paper notebook. (1) ___. After a week of heavy rain, several pages were impossible to read.\n\nWe moved our records to a tablet. The gardening club bought a cover (2) ___. It sealed tightly around the screen and kept the device dry.\n\nAt first only the club leader could enter data. (3) ___. Now every member can add a measurement. We also save a copy on the school computer (4) ___. That spare copy was useful when we had to replace the tablet.`,
    choices: ['Then she taught the rest of us how to use the app', 'in case the tablet stops working', 'that protected it from water', 'Unfortunately, the notebook often got wet'],
    clues: [
      ['D','cause','a paper notebook','impossible to read','Tìm sự việc giải thích vì sao sau khi mưa, không đọc được sổ.', 'Sổ giấy bị ướt dẫn đến các trang không đọc được. Unfortunately báo hiệu một khó khăn.'],
      ['C','structure','bought a cover','kept the device dry','Sau cover cần một mệnh đề chỉ chức năng của vật này.', 'That mở mệnh đề quan hệ bổ nghĩa cho cover. It trong lựa chọn chỉ máy tính bảng được bảo vệ.'],
      ['A','sequence','At first only the club leader','Now every member','Tìm bước trung gian khiến từ một người biết chuyển thành cả nhóm biết.', 'Then dẫn đến việc hướng dẫn cả nhóm; she thay cho club leader. Now nêu kết quả.'],
      ['B','purpose','save a copy','replace the tablet','Tìm tình huống dự phòng mà bản sao có thể giúp ích.', 'In case + mệnh đề diễn tả sự đề phòng. Máy phải thay nên bản sao lưu thực sự hữu ích.'],
    ],
  },
  {
    title: 'A day with a sound engineer',
    passage: `I thought a sound engineer only needed to understand machines. (1) ___. Before she touched a single control, the engineer asked each musician what they needed to hear.\n\nShe gave two singers separate pairs of headphones. (2) ___. One wanted more piano, while the other needed a louder drum beat.\n\nThe engineer adjusted each pair separately (3) ___. Both singers nodded and started the song again. At the end of the day, I added a new skill to my career plan: listening carefully to people. (4) ___. Even the best equipment cannot tell you what another person needs.`,
    choices: ['A visit to a recording studio changed my mind', 'They had very different requests', 'Without that skill, choosing the right settings would be difficult', 'so that each singer could hear the right mix'],
    clues: [
      ['A','contrast','only needed to understand machines','asked each musician','Người kể ban đầu nghĩ gì? Hành động của kĩ sư có củng cố ý nghĩ đó không?', 'Changed my mind báo hiệu thay đổi quan điểm. Kĩ sư hỏi nhu cầu trước khi chỉnh máy, cho thấy công việc còn cần giao tiếp.'],
      ['B','reference','two singers','One wanted more piano','Câu sau nêu hai yêu cầu. Đại từ nào gọi lại cả hai người?', 'They chỉ hai ca sĩ. One … the other nêu cụ thể hai yêu cầu khác nhau.'],
      ['D','purpose','adjusted each pair separately','Both singers nodded','Mục đích chỉnh riêng từng tai nghe là gì?', 'So that mỗi người nghe được bản phối phù hợp. Hành động gật đầu cho thấy yêu cầu được đáp ứng.'],
      ['C','reference','listening carefully to people','the best equipment','That skill có thể chỉ kĩ năng nào? Thiết bị không thể thay thế điều gì?', 'That skill nhắc lại kĩ năng lắng nghe, không phải vận hành máy. Câu cuối giải thích vì sao thiếu nó sẽ khó chỉnh âm thanh.'],
    ],
  },
];

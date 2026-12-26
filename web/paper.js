// Original practice material. Brackets in a choice indicate the sound to compare.
const sections = [
  {
    type: 'sound', title: 'Phát âm', unit: 'Unit 1–7 · Pronunciation',
    instruction: 'Chọn từ có phần gạch chân được phát âm khác ba từ còn lại.',
    questions: [
      ['Đuôi -ed', 'wash[ed]|laugh[ed]|paint[ed]|look[ed]', 'C', 'Paint kết thúc bằng /t/ nên -ed đọc là /ɪd/. Sau /ʃ/, /f/ và /k/, đuôi này đọc là /t/.'],
      ['Nguyên âm', 'br[ea]d|t[ea]m|cl[ea]n|dr[ea]m', 'A', 'Bread có âm /e/. Ba từ team, clean và dream đều có âm /iː/.'],
    ],
  },
  {
    type: 'language', title: 'Ngôn ngữ và giao tiếp', unit: 'Unit 1–6 · A Closer Look 2 & Communication',
    instruction: 'Chọn phương án phù hợp nhất với mỗi ngữ cảnh.',
    questions: [
      ['Of all the streets in our district, this one is ___.', 'quieter|the quietest|as quiet|quietly', 'B', 'Of all so sánh một đối tượng với cả nhóm. Dùng the + tính từ so sánh nhất: the quietest.'],
      ['Could you ___ my little brother while I take Mum to the clinic?', 'look up|look for|look into|look after', 'D', 'Look after là chăm sóc. Look for là tìm kiếm, look up là tra cứu, look into là điều tra.'],
      ['The guide gave a clear ___ of how to shape the clay.', 'explain|explanation|explained|clearly', 'B', 'Sau a và tính từ clear cần một danh từ đếm được. Explanation là lời giải thích.'],
      ['Hoa: “Could you say the last number again, please?”\nBen: “___”', 'Of course. It’s fifteen.|Yes, I said it yesterday.|It was nice meeting you.|You’re welcome to join us.', 'A', 'Hoa muốn nghe lại con số. Lời đáp phải nhắc lại thông tin chứ không chỉ xác nhận đã nói.'],
      ['The more carefully we sort our waste, ___ rubbish goes to landfill.', 'the fewest|the fewer|the less|the least', 'C', 'Dùng cấu trúc the more …, the less … Rubbish là danh từ không đếm được, nên không dùng fewer.'],
      ['When I reached the hall yesterday, the band ___ in the middle of the stage. I watched them finish the song.', 'performs|has performed|will perform|was performing', 'D', 'Lúc người kể đến thì ban nhạc đang diễn. Dùng quá khứ tiếp diễn cho hành động đang xảy ra tại mốc quá khứ.'],
      ['Our class ___ three neighbourhood clean-ups since September.', 'has organised|organises|organised|is organising', 'A', 'Since September đánh dấu khoảng thời gian từ tháng Chín đến nay. Ba hoạt động đã hoàn thành trong khoảng đó.'],
      ['If you ___ a seat near the front, you can hear the guide better.', 'will choose|chose|choose|would choose', 'C', 'Điều kiện có thể xảy ra: if + hiện tại đơn, vế chính có thể dùng can + động từ nguyên mẫu.'],
    ],
  },
  {
    type: 'stress', title: 'Trọng âm', unit: 'Unit 8–9 · Pronunciation',
    instruction: 'Chọn từ có vị trí trọng âm chính khác ba từ còn lại.',
    questions: [
      ['Từ có hai âm tiết', 'garden|window|market|reply', 'D', 'Đọc GAR-den, WIN-dow, MAR-ket nhưng re-PLY. Reply nhấn âm tiết thứ hai.'],
      ['Từ có ba âm tiết', 'pollution|holiday|invention|protection', 'B', 'HOL-i-day nhấn âm đầu. Ba từ còn lại nhấn âm ngay trước -tion: pol-LU-tion, in-VEN-tion, pro-TEC-tion.'],
    ],
  },
  {
    type: 'notice', title: 'Điền thông báo', unit: 'Unit 1 · Local Community',
    instruction: 'Đọc thông báo. Chọn từ hoặc cụm từ đúng cho mỗi chỗ trống.',
    passage: `SATURDAY REPAIR CAFÉ\nJoin us at the community centre (13) ___ 8:30 a.m. this Saturday. Bring (14) ___ old toy that needs repairing. We have only (15) ___ places left, so book today. An adult must (16) ___ each child under twelve.`,
    questions: [
      ['(13)', 'in|on|at|to', 'C', 'At đứng trước giờ cụ thể. Dùng on với ngày, in với tháng hoặc năm.'],
      ['(14)', 'an|a|many|some of', 'A', 'Toy là danh từ số ít. Từ đứng ngay sau mạo từ là old, bắt đầu bằng âm nguyên âm, nên chọn an.'],
      ['(15)', 'much|a little|a few|a bit of', 'C', 'Places là danh từ đếm được số nhiều. Only a few places left nghĩa là chỉ còn vài chỗ.'],
      ['(16)', 'accompanied|accompanies|accompanying|accompany', 'D', 'Sau must là động từ nguyên mẫu không to. Accompany someone nghĩa là đi cùng ai.'],
    ],
  },
  {
    type: 'order', title: 'Liên kết và sắp xếp câu', unit: 'Unit 3 · Skills 2',
    instruction: 'Hoàn thành đoạn văn theo đúng mạch ý.',
    passage: `(17) ___ First, I put my phone in another room. This stops me from checking messages every minute. (18) ___`,
    questions: [
      ['Câu nào mở đầu đoạn văn phù hợp nhất?', 'My phone was a birthday present.|I use two simple tricks to stay focused on homework.|My friends send me videos at weekends.|I have finished all my exams.', 'B', 'First báo hiệu bước đầu tiên trong một chuỗi. Câu B giới thiệu cả hai cách tập trung khi học.'],
      ['Sắp xếp ba câu để điền vào (18).\na. Together, these habits help me finish my work on time.\nb. Second, I set a timer for twenty minutes.\nc. When it rings, I take a short break.', 'b – c – a|a – c – b|c – b – a|b – a – c', 'A', 'Second nối với First. It trong câu c phải chỉ timer ở câu b. Together kết lại cả hai thói quen.'],
    ],
  },
  {
    type: 'cloze', title: 'Điền đoạn văn', unit: 'Unit 9 · World Englishes',
    instruction: 'Chọn phương án hoàn chỉnh cả ngữ pháp lẫn ý nghĩa của đoạn văn.',
    passage: `Last autumn, Linh (19) ___ a club for teenagers (20) ___ wanted to practise English. At first, she knew many words. (21) ___, she was afraid to speak. Her partner suggested (22) ___ short voice messages instead. This gave her time to prepare (23) ___ she pressed the record button. Now she can talk to visitors with much more (24) ___.`,
    questions: [
      ['(19)', 'joins|has joined|is joining|joined', 'D', 'Last autumn là thời điểm quá khứ đã kết thúc, nên dùng quá khứ đơn.'],
      ['(20)', 'whose|who|which|whom', 'B', 'Teenagers chỉ người. Chỗ trống làm chủ ngữ của wanted nên dùng who, không dùng whom.'],
      ['(21)', 'Therefore|Similarly|However|For example', 'C', 'Biết nhiều từ nhưng ngại nói là hai ý tương phản. However diễn đạt sự đối lập.'],
      ['(22)', 'sending|to send|send|sent', 'A', 'Khi đề xuất một hoạt động, dùng suggest + V-ing. Không dùng suggest to send.'],
      ['(23)', 'although|before|unless|because of', 'B', 'Linh chuẩn bị trước khi bấm ghi âm. Before nối được hai mệnh đề theo trình tự này.'],
      ['(24)', 'confident|confidently|confide|confidence', 'D', 'With more confidence là với sự tự tin lớn hơn. Sau giới từ with ở đây cần cụm danh từ.'],
    ],
  },
  {
    type: 'equivalent', title: 'Câu tương đương', unit: 'Unit 4 & 7 · Grammar',
    instruction: 'Chọn câu giữ nguyên ý câu đã cho.',
    questions: [
      ['“Do you live near the museum?” the guide asked me.', 'The guide asked me where I lived.|The guide said he lived near the museum.|The guide asked me if I lived near the museum.|The guide asked if did I live near the museum.', 'C', 'Câu hỏi Yes/No chuyển sang if hoặc whether + chủ ngữ + động từ. You thành I và live lùi thành lived.'],
      ['I can’t join the trip tomorrow, and I’m sorry about that.', 'I wish I could join the trip tomorrow.|I wish I had joined the trip yesterday.|I’m glad I can’t join the trip.|I hope the trip is cancelled.', 'A', 'Người nói muốn đi nhưng không thể. Wish + could diễn tả mong muốn trái với khả năng hiện tại.'],
    ],
  },
  {
    type: 'cues', title: 'Dựng câu', unit: 'Unit 6 & 10 · Grammar',
    instruction: 'Chọn câu đúng nhất được tạo từ các từ gợi ý.',
    questions: [
      ['My sister / enjoy / take / photos / wild birds.', 'My sister enjoy taking photos of wild birds.|My sister enjoys to take photos of wild birds.|My sister enjoys take photos of wild birds.|My sister enjoys taking photos of wild birds.', 'D', 'My sister là số ít nên dùng enjoys. Sau enjoy dùng V-ing. Take photos of nghĩa là chụp ảnh đối tượng nào đó.'],
      ['Ms Ha / whose / son / study / here / teach / geography.', 'Ms Ha, who son studies here, teaches geography.|Ms Ha, whose son studies here, teaches geography.|Ms Ha, whose son study here, teaches geography.|Ms Ha, whose son studies here, teach geography.', 'B', 'Whose son chỉ con trai của cô Hà. Son và Ms Ha đều là chủ ngữ số ít nên cần studies và teaches.'],
    ],
  },
  {
    type: 'signs', title: 'Biển báo và tin nhắn', unit: 'Unit 2 & 8 · Communication',
    instruction: 'Đọc kĩ người nhận và hành động cần thực hiện.',
    questions: [
      ['LIBRARY NOTICE\nReturn books here after 5 p.m. For new loans, come back tomorrow.\n\nWhat can readers do here at 6 p.m.?', 'Borrow a new book.|Renew a library card.|Drop off books they borrowed.|Collect a new loan.', 'C', 'Return và drop off ở đây đều có nghĩa là đem sách trả lại. Mượn sách mới phải chờ ngày mai.'],
      ['“Nam, the bus is stuck in traffic. Please start the tour without me. I’ll meet you at the first stop. — Jo”\n\nWhat does Jo want Nam to do?', 'Wait for her at the bus station.|Begin the tour now.|Move the tour to another day.|Pick her up by car.', 'B', 'Start the tour without me là bắt đầu chuyến tham quan mà không cần chờ Jo.'],
    ],
  },
  {
    type: 'reading', title: 'Đọc hiểu', unit: 'Unit 12 · Career Choices',
    instruction: 'Tìm bằng chứng trong bài đọc trước khi chọn đáp án.',
    passage: `At a Hanoi secondary school, a group of students wanted to learn about jobs beyond the classroom. They planned to interview local workers, but many of the workers were too busy to visit the school. So the students went to them instead.\n\nAt a bicycle workshop, Mai expected to spend the morning learning how to fix wheels. Instead, the owner first asked her to listen to a customer describe a strange noise. He explained that a careful question could save an hour of unnecessary work. Mai realised that listening was essential to the job.\n\nBack at school, each student recorded a two-minute report. The teachers put the reports on the school website so that younger pupils could use them when choosing future activities. Some pupils later requested a visit to the workshop. This time, Mai offered to guide them.`,
    questions: [
      ['Why did the students leave school for their interviews?', 'Many workers had no time to visit the school.|Their teachers cancelled their lessons.|The school had no internet access.|All the workers lived far away.', 'A', 'Đoạn 1: many of the workers were too busy to visit the school. Các bạn đến tận nơi vì khách mời bận.'],
      ['What did Mai expect to learn first?', 'How to run a website.|How to interview teachers.|How to record a report.|How to repair wheels.', 'D', 'Expected hỏi điều Mai dự đoán, không phải việc cô thực sự làm đầu tiên. Fix và repair cùng nghĩa.'],
      ['“Essential” in paragraph 2 is CLOSEST in meaning to ___.', 'expensive|necessary|unusual|easy', 'B', 'Chủ tiệm cho rằng lắng nghe giúp tránh việc thừa. Essential là thiết yếu, gần nghĩa nhất với necessary.'],
      ['“Unnecessary” in paragraph 2 is OPPOSITE in meaning to ___.', 'extra|useless|needed|avoidable', 'C', 'Đề hỏi trái nghĩa. Unnecessary là không cần thiết; needed là cần thiết.'],
      ['What does “them” in “younger pupils could use them” refer to?', 'the reports|the teachers|the workers|the bicycles', 'A', 'Thứ được đưa lên trang web để học sinh nhỏ tuổi dùng là các báo cáo. Thử thay them bằng the reports.'],
      ['Which title best fits the whole passage?', 'How to Change a Bicycle Wheel|Why Schools Should Stop Using Websites|Traffic Problems in Hanoi|Learning about Careers from Local Workers', 'D', 'D bao quát cả mục tiêu, trải nghiệm tại cửa hàng và việc chia sẻ kết quả. A chỉ liên quan đến một chi tiết.'],
    ],
  },
  {
    type: 'fill', title: 'Ghép câu vào đoạn', unit: 'Unit 10 · Planet Earth',
    instruction: 'Chọn câu phù hợp cho mỗi chỗ trống. Dùng mỗi câu một lần.',
    passage: `Our school garden used to dry out during the summer. (37) ___ To solve this problem, we decided to collect rainwater.\n\nFirst, we placed a large tank under the roof. (38) ___ The water then flowed into the tank whenever it rained.\n\nAt first, we watered the plants at noon. (39) ___ So we changed our routine and started watering them early in the morning.\n\nBy the end of the summer, fewer plants had died. (40) ___ We hope other schools will try our idea too.`,
    choices: ['Next, we connected a pipe to it.', 'Our small project had made a real difference.', 'Some plants died because they had too little water.', 'But in the midday heat, much of the water evaporated.'],
    questions: [
      ['(37)', null, 'C', 'This problem phải chỉ một vấn đề đã nêu. C giải thích hậu quả của khu vườn khô hạn.'],
      ['(38)', null, 'A', 'Next nối tiếp First. It chỉ chiếc bồn; ống dẫn giải thích vì sao nước chảy vào bồn.'],
      ['(39)', null, 'D', 'Midday tương ứng với noon. Nước bốc hơi giải thích vì sao cần chuyển sang tưới sáng sớm.'],
      ['(40)', null, 'B', 'Fewer plants had died là bằng chứng tích cực. B tổng kết kết quả trước lời mời trường khác làm theo.'],
    ],
  },
];

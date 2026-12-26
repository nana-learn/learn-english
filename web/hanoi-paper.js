// Original mock, following the section order of the Hanoi 2026 paper (019).
// The passages and items below are practice material, not an official paper.
const hanoiPaper = [
  { type: 'stress', questions: [
    ['Trọng âm chính', 'volunteer|customer|passenger|furniture', 'A', 'Vol-un-TEER nhấn âm cuối. CUS-tomer, PAS-senger và FUR-niture nhấn âm đầu.'],
    ['Trọng âm chính', 'pollution|invention|energy|protection', 'C', 'EN-er-gy nhấn âm đầu. Ba từ kết thúc bằng -tion nhấn âm thứ hai, ngay trước đuôi này.'],
  ] },
  { type: 'equivalent', questions: [
    ['“Please put your name on the back of the drawing,” Ms Ly said to me.', 'Ms Ly asked me where my drawing was.|Ms Ly asked me to put my name on the back of the drawing.|Ms Ly offered to write my name for me.|Ms Ly asked me not to sign the drawing.', 'B', 'Please + động từ là lời yêu cầu. Khi kể lại, dùng asked me to + động từ, không thêm not.'],
    ['The bus journey took longer than the train journey.', 'The train was as slow as the bus.|The train journey took longer than the bus journey.|The two journeys took the same amount of time.|The train journey took less time than the bus journey.', 'D', 'Đổi chủ thể từ chuyến xe buýt sang chuyến tàu thì longer phải đổi thành less time.'],
  ] },
  { type: 'notice', passage: `OLD BOOKS, NEW READERS\nOur class is organising a book swap (5) ___ the school library. Please bring a storybook in good condition. You can exchange it for (6) ___ book of your choice. Remember to (7) ___ your name on the list by Wednesday. The event is free, but we can only welcome a small (8) ___ of visitors at a time.`, questions: [
    ['(5)', 'from|between|in|along', 'C', 'Hoạt động diễn ra bên trong thư viện: in the school library.'],
    ['(6)', 'a|an|many|any of', 'A', 'Book là danh từ số ít bắt đầu bằng phụ âm /b/. A book of your choice nghĩa là một cuốn do em chọn.'],
    ['(7)', 'make|put|take|bring', 'B', 'Put your name on the list là ghi tên vào danh sách. Học cả cụm, không chỉ dịch động từ.'],
    ['(8)', 'amount|deal|sum|number', 'D', 'Visitors đếm được và ở số nhiều. Dùng a small number of, khác với a small amount of water.'],
  ] },
  { type: 'reading', passage: `When a group of students in Hanoi asked local workers about their jobs, they expected to hear mostly about qualifications. Instead, a bicycle mechanic named Quang invited them to watch him work for a morning. He wanted them to see how much of his job involved talking to people.\n\nHis first customer wanted to replace a wheel because her bicycle made a strange sound. Rather than reaching for his tools, Quang asked when the noise occurred. The customer explained that she heard it only when carrying shopping. [This] led Quang to check the basket. One loose screw was causing the problem, and the wheel was fine.\n\nQuang said it was [essential] to listen carefully. A quick question could save a customer the cost of an unnecessary repair. He also kept a notebook of difficult cases. At the end of each week he read through his notes to see whether he could find a [simpler] way to solve similar problems.\n\nThe students later wrote a report for their school website. They still thought technical training mattered, but they now understood why a mechanic also needed good communication skills.`, questions: [
    ['The word “simpler” in paragraph 3 is OPPOSITE in meaning to ___.', 'easier|more complicated|less expensive|quicker', 'B', 'Đề hỏi trái nghĩa. Simpler là đơn giản hơn, trái với more complicated. Easier là từ gần nghĩa.'],
    ['What does “This” in paragraph 2 refer to?', 'Quang selling a new wheel|The students writing a report|The customer buying a bicycle|The customer explaining when the sound occurred', 'D', 'Đọc câu ngay trước This. Thông tin chỉ nghe tiếng động khi chở đồ khiến Quang kiểm tra giỏ xe.'],
    ['The word “essential” in paragraph 3 is CLOSEST in meaning to ___.', 'necessary|unusual|difficult|expensive', 'A', 'Quang xem việc lắng nghe là thiết yếu, tức necessary. Chi phí là hệ quả được nêu sau đó.'],
    ['Which statement is TRUE according to the passage?', 'The wheel needed replacing.|The students spent a week in the shop.|Quang reviewed difficult cases every week.|Quang never used tools.', 'C', 'At the end of each week he read through his notes là bằng chứng. Khách muốn thay bánh không có nghĩa là bánh hỏng.'],
    ['Why did Quang invite the students to his shop?', 'To teach them how to buy bicycles|To show them the role of conversation in his work|To ask them to repair a basket|To find someone to run his website', 'B', 'Đoạn 1 nêu mục đích sau He wanted them to see: công việc cần trao đổi với khách nhiều như thế nào.'],
    ['Which title best fits the whole passage?', 'How to replace a bicycle wheel|The cost of new tools|Why school websites are popular|A mechanic’s lesson in listening', 'D', 'Ví dụ về giỏ xe và kết luận đều làm rõ vai trò lắng nghe. Bài không hướng dẫn thay bánh.'],
  ] },
  { type: 'language', questions: [
    ['A person who makes pots by hand is a local ___.', 'artisan|passenger|tourist|customer', 'A', 'Makes pots by hand là dấu hiệu nhận ra artisan, người làm nghề thủ công.'],
    ['___ a few minutes to plan your answer can prevent mistakes.', 'Take|Takes|Taking|Took', 'C', 'Cả cụm Taking a few minutes … làm chủ ngữ của can prevent.'],
    ['If you need more time, ___ your teacher before the deadline.', 'telling|tell|to tell|told', 'B', 'Vế chính là lời hướng dẫn. Mệnh lệnh dùng động từ nguyên mẫu không to.'],
    ['Linh: “Would you mind showing me the way to the bus stop?”\nJack: “___”', 'You’re welcome to my party.|I’m afraid I did.|Yes, I mind the bus.|Not at all. It’s just round the corner.', 'D', 'Not at all đáp lại Would you mind …? với nghĩa không phiền, rồi Jack chỉ đường.'],
    ['Students can ___ part in a weekend workshop on photography.', 'do|make|take|have', 'C', 'Take part in là tham gia. Sau can dùng dạng gốc take.'],
    ['Last year our class ___ a small garden behind the library.', 'created|creates|has created|will create', 'A', 'Last year là mốc quá khứ đã kết thúc. Dùng quá khứ đơn created.'],
    ['Mai turned ___ the invitation because she had an exam the next day.', 'up|into|on|down', 'D', 'Turn down an invitation là từ chối lời mời. Lí do là hôm sau Mai có bài thi.'],
    ['The more often you practise, ___ you become.', 'more confident|the more confident|the most confident|confidently', 'B', 'Hai vế so sánh kép đều cần the. Sau become dùng tính từ confident.'],
  ] },
  { type: 'cues', questions: [
    ['The woman / daughter / win / race yesterday / be / our coach.', 'The woman who daughter won the race yesterday is our coach.|The woman whose daughter win the race yesterday are our coach.|The woman whose daughter won the race yesterday is our coach.|The woman which daughter wins the race yesterday is our coach.', 'C', 'Whose daughter chỉ sở hữu. Yesterday cần won. Chủ ngữ chính the woman đi với is.'],
    ['We / look forward / see / you / next Saturday.', 'We look forward to seeing you next Saturday.|We look forward to see you next Saturday.|We look forward seeing you next Saturday.|We looking forward to seeing you next Saturday.', 'A', 'Look forward to + V-ing. To là giới từ trong cấu trúc này.'],
  ] },
  { type: 'order', passage: 'Our group wants to make a short film about the neighbourhood. First, we need to decide what story to tell. ___', questions: [
    ['Choose the sentence that best completes the first part of the text.', 'Finally, the audience clapped.|We have already shown the finished film twice.|In conclusion, cameras are expensive.|For example, we could follow a street vendor through a typical day.', 'D', 'Câu trước nêu việc chọn câu chuyện. For example đưa ra một ý tưởng cụ thể; chưa đến bước chiếu phim.'],
    ['Put the sentences in order to finish the text.\na. Finally, we will show the finished film to our class.\nb. After filming, we will edit the clips together.\nc. Once we have chosen a story, we will start filming.', 'a – c – b|c – b – a|b – a – c|c – a – b', 'B', 'Chọn chuyện rồi quay (c), dựng phim sau khi quay (b), cuối cùng chiếu (a).'],
  ] },
  { type: 'sound', questions: [
    ['Phần gạch chân', 'climb[ed]|show[ed]|watch[ed]|play[ed]', 'C', 'Watch kết thúc bằng âm vô thanh /tʃ/, nên -ed đọc /t/. Ba đuôi còn lại đọc /d/.'],
    ['Phần gạch chân', 'h[ea]d|s[ea]t|cl[ea]n|m[ea]l', 'A', 'Head có âm /e/, còn seat, clean và meal có âm /iː/.'],
  ] },
  { type: 'cloze', passage: `A BETTER WAY TO REVISE\nBefore a test, An used to read her notes over and over. Last month she tried something different. She wrote a question on one side of each card and a short answer on the other. (29) ___ fitted into her pocket, so she could study on the bus.\n\nNow she reads a question and tries to answer it before turning the card over. This allows her (30) ___ what she really remembers. When she makes a mistake, she checks the answer and writes a new example. She keeps a record of her errors to (31) ___ the same mistake next time.\n\nAn spends just ten minutes a day (32) ___ this activity. (33) ___ she gets a question right several times, she puts it aside for a week. She says the greatest benefit is the (34) ___ she feels when she can explain an idea in her own words.`, questions: [
    ['(29)', 'These small cards|These cards small|This small cards|Small these cards', 'A', 'Cần cụm danh từ số nhiều làm chủ ngữ: these + small + cards.'],
    ['(30)', 'discovering|discover|to discover|to discovering', 'C', 'Allow + người + to V: allows her to discover.'],
    ['(31)', 'miss|avoid|refuse|lose', 'B', 'Avoid the same mistake là tránh lặp lại lỗi. Refuse dùng khi từ chối một yêu cầu hoặc lời mời.'],
    ['(32)', 'for|by|at|on', 'D', 'Spend time on + danh từ; nếu dùng động từ thì spend time doing something.'],
    ['(33)', 'Despite|If|During|Unless', 'B', 'Đặt thẻ sang một bên nếu đã trả lời đúng nhiều lần. Unless đảo nghĩa; despite và during không đi trực tiếp với mệnh đề này.'],
    ['(34)', 'confident|confidently|confide|confidence', 'D', 'Sau the và trước mệnh đề she feels cần danh từ. Confidence là sự tự tin.'],
  ] },
  { type: 'signs', questions: [
    ['SCHOOL LIBRARY\nThe upstairs reading room is closed for painting. Books can still be borrowed downstairs.\n\nWhat does the notice mean?', 'The entire library is closed.|Only painters may borrow books.|Students may still borrow books downstairs.|Students must return all books upstairs.', 'C', 'Closed chỉ áp dụng cho phòng đọc tầng trên. Still cho biết việc mượn sách ở tầng dưới tiếp tục.'],
    ['“Hi Minh, the match now starts at 4, not 3. Please tell the others to meet at the gate half an hour before it starts. — Lan”\n\nWhen should the team meet?', '3:30|2:30|3:00|4:00', 'A', 'Giờ mới là 4 giờ, không phải 3 giờ. Lùi 30 phút từ 4 giờ được 3 giờ 30.'],
  ] },
  { type: 'fill', passage: `VOICES OF OUR STREET\nLast year, our history club started a project about neighbourhood shops. We wanted (37) ___. So we asked older residents to tell us what shopping was like when they were young.\n\nAt first, some residents felt nervous about being recorded. (38) ___. Once they felt comfortable, they gave us permission to switch on our phones.\n\nWe collected more than twenty interviews, (39) ___. To help visitors find a story, we added a short description to each recording. (40) ___. Even people who live far away can now listen to the voices of our street.`,
    choices: ['We began by chatting without any equipment', 'Finally, we put the recordings on the school website', 'to find out how these shops had changed over time', 'but the files were difficult to search'],
    questions: [
      ['(37)', null, 'C', 'Wanted cần to V. Hỏi người lớn tuổi để tìm hiểu sự thay đổi theo thời gian.'],
      ['(38)', null, 'A', 'Ban đầu người dân ngại ghi âm. Trò chuyện không dùng thiết bị giúp họ thoải mái trước khi bật điện thoại.'],
      ['(39)', null, 'D', 'Sau dấu phẩy cần vế nối với but. Khó tìm tệp là vấn đề dẫn đến giải pháp thêm mô tả.'],
      ['(40)', null, 'B', 'Đưa bản ghi lên mạng giải thích vì sao người ở xa cũng nghe được. Finally báo hiệu bước cuối.'],
    ],
  },
];

// Original, independent A/B sets. Each pair practises the same skill in new contexts.
// Keep the set order stable: the suffix a/b identifies a saved attempt.
const drillSets = {
  language: [
    {
      title: 'Chọn cụm từ trong ngữ cảnh',
      questions: [
        ['The team had to ___ the match until Friday because the pitch was flooded.', 'turn down|put off|take up|look after', 'B', 'Until Friday cho biết trận đấu bị hoãn chứ không bị từ chối. Put off = postpone; turn down dùng khi từ chối lời mời.'],
        ['Before choosing a course, I need to ___ a decision about my future job.', 'do|give|take up|make', 'D', 'Cụm cố định là make a decision. Đừng dịch từng từ từ tiếng Việt.'],
        ['The school provides students ___ free drinking water.', 'with|for|by|in', 'A', 'Provide somebody with something. Khi đảo thứ tự, ta dùng provide something for somebody.'],
        ['We have ___ paper, so we cannot print any more posters.', 'come up with|looked up|run out of|got on with', 'C', 'Không in thêm được vì đã hết giấy. Run out of chỉ việc dùng hết; come up with là nghĩ ra.'],
        ['The ___ the queue gets, the longer we have to wait.', 'longest|longer|more long|long', 'B', 'Hai đại lượng cùng thay đổi: the longer …, the longer … Không dùng so sánh nhất.'],
        ['My grandfather taught my mother to weave. She then ___ the skill to me.', 'passed down|set off|broke down|went away', 'A', 'Từ ông tới mẹ rồi đến em là sự truyền nghề qua các thế hệ: pass down.'],
        ['“Do you mind if I borrow your ruler?” — “___”', 'Of course I mind. Here you are.|Yes, it was.|Thanks for lending it.|Not at all. Go ahead.', 'D', 'Do you mind hỏi liệu có phiền không. Not at all nghĩa là không phiền và Go ahead cho phép mượn.'],
        ['We should ___ attention to the instructions before we start.', 'spend|do|pay|get', 'C', 'Pay attention to là chú ý đến. Spend thường đi với time hoặc money.'],
      ],
    },
    {
      title: 'Việc làm và kĩ năng mới',
      questions: [
        ['Lan wants to ___ the scholarship. She is filling in the application form now.', 'apply for|look after|agree with|turn down', 'A', 'Điền đơn để xin học bổng: apply for a scholarship. Turn down có nghĩa ngược với ý định này.'],
        ['The manager asked me to ___ the interview time by email so she knew I could attend.', 'invent|avoid|confirm|repair', 'C', 'So she knew I could attend cho biết cần xác nhận giờ hẹn, tức confirm.'],
        ['This job requires good ___ skills because you need to explain ideas to customers.', 'communicate|communication|communicatively|communicated', 'B', 'Communication skills là kĩ năng giao tiếp. Danh từ communication bổ nghĩa cho skills.'],
        ['The new equipment allows workers ___ heavy boxes safely.', 'lifting|lifted|lift|to lift', 'D', 'Allow + người + to V. Nếu không có tân ngữ chỉ người, có thể dùng allow + V-ing.'],
        ['When a problem occurs, the technicians have to ___ a solution together.', 'get away with|cut down on|come up with|look forward to', 'C', 'Come up with a solution là nghĩ ra giải pháp. Look forward to là mong chờ, không phải giải quyết vấn đề.'],
        ['“I didn’t get the job I wanted.” — “___”', 'You are welcome.|I’m sorry to hear that. Keep trying!|It’s a pleasure.|Congratulations on your new job!', 'B', 'Đây là tin không vui. Cần thể hiện cảm thông và động viên, không chúc mừng.'],
        ['The guide spoke slowly ___ everyone could follow the safety instructions.', 'so that|despite|unless|because of', 'A', 'So that + mệnh đề chỉ mục đích. Sau despite hoặc because of không dùng trực tiếp một mệnh đề.'],
        ['The company will ___ a training centre in our district next year.', 'put on|take after|look up|set up', 'D', 'Set up a centre là thành lập trung tâm. Put on thường dùng với quần áo hoặc một buổi diễn.'],
      ],
    },
  ],
  reading: [
    {
      title: 'Đọc bằng chứng · Thư viện xe đạp',
      evidence: [
        'Students can borrow a bicycle for a week while their own is being repaired.',
        'A local shop later donated four more.',
        'The lessons are optional, but most borrowers choose to attend.',
        'At first, the library had only six bicycles. A local shop later donated four more.',
        'The lessons are optional, but most borrowers choose to attend.',
        'The library has become a place to share skills as well as bicycles.',
      ],
      passage: `At a secondary school in Hanoi, students used to leave their broken bicycles at home. Buying a new bicycle was expensive, and some families lived far from a repair shop. The school decided to try a different solution: a bicycle library.\n\nStudents can borrow a bicycle for a week while their own is being repaired. At first, the library had only six bicycles. A local shop later donated four more. [This] allowed the library to help more students at once.\n\nTwo volunteers now teach students how to repair a flat tyre on Friday afternoons. The lessons are [optional], but most borrowers choose to attend. Some students who were once borrowers now help run the workshops. The library has become a place to share skills as well as bicycles.`,
      questions: [
        ['Why did the school start a bicycle library?', 'To sell bicycles to families|To train professional cyclists|To help students while their bicycles were broken|To move a repair shop', 'C', 'Đoạn 1 nêu khó khăn với xe hỏng. Câu đầu đoạn 2 giải thích các em được mượn xe trong thời gian sửa.'],
        ['What does “This” in paragraph 2 refer to?', 'The shop giving four bicycles|The school selling six bicycles|A student learning to repair a tyre|A family leaving the city', 'A', 'This trỏ về sự việc ngay trước nó: cửa hàng tặng thêm bốn chiếc. Đó là lí do phục vụ được nhiều học sinh hơn.'],
        ['The word “optional” is OPPOSITE in meaning to ___.', 'free|useful|unusual|required', 'D', 'Optional nghĩa là tự chọn; required nghĩa là bắt buộc. Đề hỏi trái nghĩa, không hỏi học phí.'],
        ['How many bicycles did the library have immediately after the donation?', 'Four|Ten|Six|Twelve', 'B', 'Có sáu xe ban đầu, cửa hàng tặng thêm bốn chiếc: 6 + 4 = 10.'],
        ['Which statement is NOT supported by the passage?', 'Students can borrow a bicycle for a week.|Two volunteers teach repair skills.|Every borrower must attend the lessons.|Some former borrowers help others.', 'C', 'Từ optional loại trừ must. Most nghĩa là phần lớn, không phải tất cả.'],
        ['Which title best covers the whole text?', 'A school shares bicycles and skills|The cost of running a shop|How to repair a flat tyre|A new cycling competition', 'A', 'Đáp án phải bao quát cả việc cho mượn xe và dạy sửa xe. C chỉ đề cập một kĩ năng trong đoạn cuối.'],
      ],
    },
    {
      title: 'Suy luận · Bản đồ tiếng ồn',
      evidence: [
        'For two weeks, the students visited the same six places at three different times each day.',
        'Whenever a bus passed or a bell rang, they noted the event.',
        'the map was a snapshot, not a permanent guide.',
        'At other times, it was quieter than the school courtyard.',
        'For two weeks, the students visited the same six places at three different times each day. They used the same phone to measure noise levels.',
        'They plan to repeat the project during the summer holidays.',
      ],
      passage: `A group of ninth graders wanted to know where people could read quietly near their school. They expected the small park beside the main road to be noisy all day. Instead of relying on a single visit, they made a sound map.\n\nFor two weeks, the students visited the same six places at three different times each day. They used the same phone to measure noise levels. Whenever a bus passed or a bell rang, they noted the event. [These notes] helped them explain sudden changes in the numbers.\n\nThe park was loudest when parents collected children from a nearby primary school. At other times, it was quieter than the school courtyard. The students published their results with a warning: the map was a [snapshot], not a permanent guide. They plan to repeat the project during the summer holidays.`,
      questions: [
        ['Why did the students visit each place at different times?', 'To find a new road|To compare several phones|To count children at school|To see how noise changed during the day', 'D', 'Các em không muốn dựa vào một lần ghé thăm. Đo nhiều thời điểm cho thấy tiếng ồn thay đổi trong ngày.'],
        ['What does “These notes” in paragraph 2 refer to?', 'The names of the six places|Records of events such as passing buses|Messages sent by parents|Plans for the holidays', 'B', 'Ngay trước These notes là việc ghi lại xe buýt chạy qua hoặc tiếng chuông. Không phải các con số đo được.'],
        ['The word “snapshot” is CLOSEST in meaning to ___.', 'a record of a limited period|a rule that never changes|a picture of a phone|a prediction about summer', 'A', 'Not a permanent guide giải thích snapshot chỉ phản ánh một giai đoạn. Ở đây từ này không chỉ một bức ảnh.'],
        ['Which result surprised the students?', 'The park had no trees.|The school closed in summer.|The park was sometimes quieter than the courtyard.|The buses never made any noise.', 'C', 'Ban đầu các em dự đoán công viên ồn cả ngày. Kết quả ở đoạn 3 trái với dự đoán đó.'],
        ['Which detail is NOT mentioned?', 'How long the study lasted|How many locations they visited|Which device they used|How much the phone cost', 'D', 'Đoạn 2 nêu hai tuần, sáu nơi và cùng một điện thoại, nhưng không nêu giá.'],
        ['What can we infer from the plan to repeat the project?', 'The students have lost their map.|The students think the season may affect the results.|The park will be closed all summer.|Parents have asked them to stop.', 'B', 'Kết quả chỉ là tạm thời và các em định đo vào dịp nghỉ hè. Suy luận hợp lí là điều kiện thay đổi có thể làm số đo khác đi.'],
      ],
    },
  ],
  cloze: [
    {
      title: 'Điền đoạn văn · Xưởng sửa đồ',
      passage: `A repair club opened at our school in March. (1) ___ meets every Tuesday. Members learn how (2) ___ simple tools safely. Before fixing an object, they look (3) ___ information about it in a manual.\n\nAt first, our club only repaired toys. (4) ___, it now accepts small pieces of furniture too. Each repair takes time, so we ask visitors to be (5) ___. We are proud of the (6) ___ we have made in reducing waste.`,
      questions: [
        ['(1)', 'It|They|Its|Them', 'A', 'A repair club là một câu lạc bộ, thay bằng It làm chủ ngữ của meets.'],
        ['(2)', 'use|using|to use|used', 'C', 'Learn how to use là học cách sử dụng. Sau how dùng to + động từ nguyên mẫu.'],
        ['(3)', 'out|up|after|down', 'B', 'Look up information là tra cứu thông tin; in a manual là dấu hiệu liên quan đến tài liệu.'],
        ['(4)', 'For example|Similarly|Therefore|However', 'D', 'Only repaired toys đối lập với now accepts … furniture too. However chuyển sang phạm vi rộng hơn.'],
        ['(5)', 'patience|patient|patiently|patients', 'B', 'Sau be cần tính từ miêu tả khách: patient nghĩa là kiên nhẫn.'],
        ['(6)', 'progress|process|practice|project', 'A', 'Make progress in doing something là đạt tiến bộ trong việc gì. Progress không đếm được.'],
      ],
    },
    {
      title: 'Điền đoạn văn · Buổi phỏng vấn',
      passage: `Last Saturday, our class (1) ___ a photographer about her job. She said that patience was just as important (2) ___ technical knowledge. Sometimes she waited for hours to take a single picture.\n\nThe photographer showed us a photo (3) ___ had won a local prize. She explained that she had taken it (4) ___ the sun was setting. Then she suggested (5) ___ the same place at different times of day to notice how light changes. We thanked her for her useful (6) ___.`,
      questions: [
        ['(1)', 'interviews|has interviewed|interviewed|will interview', 'C', 'Last Saturday là mốc đã qua. Dùng quá khứ đơn interviewed.'],
        ['(2)', 'than|as|like|from', 'B', 'Just as important as là quan trọng ngang bằng. Than dùng cho so sánh hơn.'],
        ['(3)', 'who|where|whose|which', 'D', 'Đại từ chỉ vật thay cho a photo và làm chủ ngữ của had won.'],
        ['(4)', 'while|during|despite|until after', 'A', 'Sau chỗ trống là cả mệnh đề the sun was setting. While chỉ hành động nền đang diễn ra.'],
        ['(5)', 'visit|visited|visiting|to visit', 'C', 'Suggest + V-ing khi đề xuất hoạt động mà không nêu chủ ngữ mới.'],
        ['(6)', 'advise|advice|advises|advising', 'B', 'Useful bổ nghĩa cho danh từ advice. Advise là động từ, khác cả chính tả lẫn phát âm.'],
      ],
    },
  ],
  notice: [
    {
      title: 'Thông báo · Đội tình nguyện',
      passage: `VOLUNTEERS NEEDED\nThe community centre needs helpers for its reading festival (1) ___ Sunday, 9 May. Each volunteer will work with (2) ___ small group of children. Please (3) ___ in the form at the front desk. For further (4) ___, speak to the librarian.`,
      questions: [
        ['(1)', 'at|in|of|on', 'D', 'Dùng on với ngày cụ thể. Ở đây vừa có thứ vừa có ngày tháng.'],
        ['(2)', 'a|an|many|a few', 'A', 'Danh từ chính là group số ít. Âm đầu của small là /s/ nên dùng a.'],
        ['(3)', 'set|bring|fill|give', 'C', 'Fill in a form là điền vào mẫu đơn. Đọc cả in phía sau chỗ trống.'],
        ['(4)', 'inform|information|informative|informed', 'B', 'For further information là để biết thêm thông tin. Chỗ trống cần danh từ.'],
      ],
    },
    {
      title: 'Thông báo · Cuộc thi tái chế',
      passage: `DESIGN CHALLENGE\nMake a useful object out of old clothes. You must work (1) ___ pairs. Please submit a photo and a short (2) ___ of your design. Our judges will (3) ___ the winners on Friday. Don’t forget (4) ___ your partner’s name.`,
      questions: [
        ['(1)', 'at|in|with|by', 'B', 'Work in pairs là làm việc theo cặp. With cần đối tượng đi cùng như with a friend.'],
        ['(2)', 'describe|described|descriptive|description', 'D', 'Sau a short là danh từ số ít: a short description of …'],
        ['(3)', 'announce|attend|discussing|invite to', 'A', 'Announce the winners là công bố người thắng. Sau will cần dạng gốc.'],
        ['(4)', 'including|include|to include|included', 'C', 'Don’t forget to include là lời nhắc làm một việc. Forget doing là quên rằng mình đã làm.'],
      ],
    },
  ],
  order: [
    {
      title: 'Từ câu chủ đề đến ví dụ',
      passage: `(1) ___ Students can borrow books and use quiet desks there after school. (2) ___ That is why so many of us visit it every week.`,
      questions: [
        ['Which sentence best opens the paragraph at (1)?', 'A desk is made of wood.|Our school library offers several ways to learn.|Many people prefer watching films.|I finished a novel last night.', 'B', 'Cần một địa điểm cho there và it quy chiếu. B vừa giới thiệu thư viện vừa bao quát nhiều hoạt động.'],
        ['Which order fits (2)?\na. In these sessions, older students help younger ones with homework.\nb. The library also runs study sessions on Fridays.\nc. This support makes difficult subjects less stressful.', 'a – c – b|c – a – b|b – c – a|b – a – c', 'D', 'Câu b giới thiệu sessions, câu a giải thích these sessions, câu c nêu lợi ích của sự giúp đỡ vừa nhắc tới.'],
      ],
    },
    {
      title: 'Hoàn thành hai nửa của một đoạn',
      passage: `We wanted to find out why so much food was left on lunch trays. First, we asked students about their meals. (1) ___\n\n(2) ___`,
      questions: [
        ['Choose the sentence for gap (1) to complete the first half of the text.', 'Finally, we finished our project before it started.|Our school also has a basketball team.|Many of them said the portions were too large.|On the other hand, nobody was asked about lunch.', 'C', 'Them thay cho students. Câu trả lời phải là kết quả của việc hỏi và giải thích vì sao thừa thức ăn.'],
        ['Put the sentences in order for gap (2).\na. The following week, we compared the amount of waste with the previous week’s figure.\nb. Next, the cooks offered smaller portions to students who wanted them.\nc. The comparison showed that less food had been wasted.', 'b – a – c|a – b – c|c – b – a|b – c – a', 'A', 'Thử thay đổi khẩu phần (b), so sánh sau một tuần (a), rồi mới rút ra kết quả (c).'],
      ],
    },
  ],
  fill: [
    {
      title: 'Nối ý · Tủ sách trên xe buýt',
      passage: `Our school bus journey takes nearly an hour. (1) ___. We decided to turn some of that time into reading time.\n\nA teacher gave us a small box, (2) ___. Students can borrow a book when they get on the bus. (3) ___. This means the next group can use the same books on the way home.\n\nThe idea has become so popular (4) ___.`,
      choices: ['which we filled with short stories', 'They put it back before getting off', 'that a second bus now has a book box too', 'Many students used to get bored on the way'],
      questions: [
        ['(1)', null, 'D', 'Câu đầu nêu hành trình dài. Sự nhàm chán giải thích vì sao các bạn muốn đọc sách.'],
        ['(2)', null, 'A', 'Sau dấu phẩy cần mệnh đề bổ sung cho a small box. Which thay cho chiếc hộp.'],
        ['(3)', null, 'B', 'They là students và it là a book. Trả lại sách giúp nhóm tiếp theo sử dụng được.'],
        ['(4)', null, 'C', 'Cấu trúc so + tính từ + that nêu kết quả. Việc xe khác cũng có hộp sách cho thấy ý tưởng phổ biến.'],
      ],
    },
    {
      title: 'Nối ý · Giữ nghề làm diều',
      passage: `A group of teenagers wanted (1) ___. They visited an older kite maker and asked him to show them his work. (2) ___. Instead, he asked them to watch how he chose the bamboo.\n\nThe students then made their own frames. Some frames broke, (3) ___. By the end of the day, every student had a kite to fly.\n\nThey have since made a short video of the process. (4) ___.`,
      choices: ['He did not start by giving them instructions', 'Now anyone in the village can learn from it', 'to keep a local craft alive', 'but the students tried again with thinner pieces'],
      questions: [
        ['(1)', null, 'C', 'Wanted cần to V. Học nghề từ nghệ nhân phù hợp với mục đích bảo tồn nghề truyền thống.'],
        ['(2)', null, 'A', 'Instead báo hiệu cách làm thay thế. Ông không hướng dẫn bằng lời ngay mà để học sinh quan sát.'],
        ['(3)', null, 'D', 'Sau dấu phẩy, but nối việc khung gãy với nỗ lực làm lại, dẫn tới kết quả cuối ngày.'],
        ['(4)', null, 'B', 'It thay cho video vừa được nhắc. Now nối việc đã làm với lợi ích ở hiện tại.'],
      ],
    },
  ],
  signs: [
    {
      title: 'Biển báo · Điều kiện và ngoại lệ',
      questions: [
        ['MUSEUM ENTRY\nSchool groups enter free only if they book in advance.\n\nWhat must a school group do to avoid paying?', 'Arrive before school|Visit with parents|Reserve a place before the visit|Buy a ticket at the door', 'C', 'Only if giới thiệu điều kiện bắt buộc. Book in advance là đặt trước, không phải đến sớm.'],
        ['“An, I can bring the drinks, but we still need cups. Could you get some on your way here? — Sam”\n\nWhat does Sam want An to buy?', 'Cups|Drinks|Tickets|Food', 'A', 'Sam đã nhận mang đồ uống. Some ở câu cuối thay cho cups, thứ còn thiếu.'],
      ],
    },
    {
      title: 'Tin nhắn · Đổi giờ và địa điểm',
      questions: [
        ['“The rehearsal is still at 5. Meet in the hall instead of Room 4. Please arrive ten minutes early.”\n\nWhere and when should you meet?', 'Room 4 at 4:50|The hall at 5:10|Room 4 at 5:00|The hall at 4:50', 'D', 'Still giữ nguyên giờ diễn tập. Instead of đổi địa điểm sang hội trường; lùi 10 phút từ 5:00 được 4:50.'],
        ['POOL CLOSED FOR CLEANING: 12:00–13:00\nChanging rooms remain open.\n\nWhat is allowed at 12:30?', 'Swimming in the pool|Using the changing rooms|Swimming with a teacher|Entering the pool for free', 'B', '12:30 nằm trong giờ đóng bể. Remain open chỉ áp dụng cho phòng thay đồ, không có ngoại lệ cho việc bơi.'],
      ],
    },
  ],
  equivalent: [
    {
      title: 'Đổi câu · Giữ chủ thể và thời gian',
      questions: [
        ['“Will you join the race tomorrow?” Thu asked me.', 'Thu asked if I would join the race the following day.|Thu asked me to join the race that day.|Thu asked whether would I join the race the following day.|Thu said she would join the race tomorrow.', 'A', 'Câu hỏi Yes/No dùng if + I would, không đảo ngữ. Tomorrow chuyển thành the following day.'],
        ['I last spoke to Nga in March.', 'Nga and I speak every March.|I have spoken to Nga since March.|I haven’t spoken to Nga since March.|I didn’t speak to Nga in March.', 'C', 'Lần cuối nói chuyện là tháng Ba, nên từ đó đến nay chưa nói lại: haven’t spoken … since.'],
      ],
    },
    {
      title: 'Đổi câu · Mức độ và điều kiện',
      questions: [
        ['The box was too heavy for me to carry.', 'I could carry the box easily.|The box was so heavy that I couldn’t carry it.|I carried the box because it was heavy.|The box was not heavy enough for me.', 'B', 'Too … to diễn tả vượt quá khả năng. Đổi sang so … that phải thêm couldn’t và tân ngữ it.'],
        ['You cannot enter unless you show your ticket.', 'Showing a ticket is optional.|You cannot enter if you show your ticket.|Anyone can enter without a ticket.|If you do not show your ticket, you cannot enter.', 'D', 'Unless thay cho if … not. Giữ nguyên cannot ở vế chính.'],
      ],
    },
  ],
  cues: [
    {
      title: 'Dựng câu · Chủ ngữ và động từ',
      questions: [
        ['The boy / who / sit / next to me / play / chess every day.', 'The boy who sit next to me plays chess every day.|The boy who sits next to me play chess every day.|The boy who sits next to me plays chess every day.|The boy which sits next to me plays chess every day.', 'C', 'Who thay cho the boy số ít. Cả sits trong mệnh đề quan hệ và plays trong mệnh đề chính đều cần -s.'],
        ['Our coach / advise / us / drink / more water / yesterday.', 'Our coach advised us to drink more water yesterday.|Our coach advised us drink more water yesterday.|Our coach advises us to drink more water yesterday.|Our coach advised to us drinking more water yesterday.', 'A', 'Yesterday cần advised. Mẫu advise + người + to V loại B và D.'],
      ],
    },
    {
      title: 'Dựng câu · Nối ý và chia thì',
      questions: [
        ['Although / it / rain / heavily / they / finish / race yesterday.', 'Although it rained heavily, but they finished the race yesterday.|Although it rains heavily, they finish the race yesterday.|Although the heavy rain, they finished the race yesterday.|Although it rained heavily, they finished the race yesterday.', 'D', 'Although cần mệnh đề và không đi cùng but. Cả hai việc xảy ra hôm qua.'],
        ['This library / build / ten years ago / still / attract / many readers.', 'This library built ten years ago and still attracts many readers.|This library was built ten years ago and still attracts many readers.|This library was built ten years ago and still attract many readers.|This library has been built ten years ago and still attracts many readers.', 'B', 'Thư viện được xây nên cần bị động was built. Hiện nay vẫn thu hút độc giả: still attracts.'],
      ],
    },
  ],
  sound: [
    {
      title: 'Âm cuối · -ed và -s',
      questions: [
        ['Phần gạch chân', 'help[ed]|clean[ed]|laugh[ed]|cook[ed]', 'B', 'Clean kết thúc bằng /n/ hữu thanh nên -ed đọc /d/. Sau /p/, /f/, /k/ đọc /t/.'],
        ['Phần gạch chân', 'room[s]|pen[s]|bag[s]|book[s]', 'D', 'Book kết thúc bằng /k/ vô thanh nên -s đọc /s/. Ba đuôi còn lại đọc /z/.'],
      ],
    },
    {
      title: 'Âm đầu và nguyên âm',
      questions: [
        ['Phần gạch chân', '[ch]emistry|[ch]air|[ch]oose|[ch]ild', 'A', 'Chemistry bắt đầu bằng /k/. Ba từ còn lại bắt đầu bằng /tʃ/.'],
        ['Phần gạch chân', 'f[oo]d|sch[oo]l|f[oo]t|m[oo]n', 'C', 'Foot có /ʊ/ ngắn, khác với /uː/ trong food, school và moon.'],
      ],
    },
  ],
  stress: [
    {
      title: 'Trọng âm · Từ hai âm tiết',
      questions: [
        ['Trọng âm chính', 'decide|return|enjoy|village', 'D', 'VIL-lage nhấn âm đầu. De-CIDE, re-TURN và en-JOY nhấn âm hai.'],
        ['Trọng âm chính', 'window|invite|pencil|garden', 'B', 'In-VITE nhấn âm sau, khác WIN-dow, PEN-cil và GAR-den.'],
      ],
    },
    {
      title: 'Trọng âm · Từ dài và hậu tố',
      questions: [
        ['Trọng âm chính', 'excellent|dangerous|electric|wonderful', 'C', 'E-LEC-tric nhấn ngay trước -ic. EX-cellent, DAN-gerous và WON-derful nhấn âm đầu.'],
        ['Trọng âm chính', 'education|community|activity|ability', 'A', 'Ed-u-CA-tion nhấn âm thứ ba. Com-MU-ni-ty, ac-TI-vi-ty và a-BIL-i-ty nhấn âm thứ hai.'],
      ],
    },
  ],
};

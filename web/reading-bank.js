// Original reading passages, in Unit order. Evidence numbers start at 1 and run
// across paragraphs. Each question: skill, suggested lines, prompt, options, key, why.
const readingTexts = [
  {
    title: 'The shelf near the front desk',
    text: `When a family moves into a new flat, a drill can be useful for an afternoon. After that, it may spend years in a cupboard. In one Hanoi neighbourhood, residents decided to share tools instead of buying the same things again and again.

The local library offered a shelf near the front desk. At first, people brought in old tools, but some were unsafe to use. Two retired builders checked each item and repaired the ones they could. [They] also wrote short instructions for beginners.

Borrowing a tool is free, although users have to leave a small amount of money at the desk. The library returns it when the tool comes back in good condition. This makes the service [affordable] even for families with very little money to spare.

One item is rarely on the shelf: a light ladder. It is so [popular] that people often have to wait a week for it. The library is now asking for another ladder rather than more drills.`,
    questions: [
      ['main',[3,4],'Which title best describes the passage?', 'How to check a tool before buying it|A library where neighbours share tools|Why the library needs another ladder|A guide to repairing old tools at home','B','Đoạn 1 nêu ý tưởng dùng chung đồ nghề, các đoạn sau giải thích cách thư viện thực hiện. Thang chỉ là một ví dụ, không phải chủ đề cả bài.'],
      ['reference',[6,7],'The word “[They]” in paragraph 2 refers to ___.','old tools|beginners|library users|two retired builders','D','Chủ thể vừa kiểm tra và sửa đồ cũng là người viết hướng dẫn. Thử thay They bằng two retired builders.'],
      ['closest',[8,10],'The word “[affordable]” in paragraph 3 is CLOSEST in meaning to ___.','not too expensive|easy to carry|safe to repair|open all day','A','Ngay cả gia đình ít tiền vẫn dùng được dịch vụ. Affordable nói về khả năng chi trả, không nói về độ an toàn.'],
      ['detail',[8,9],'When do borrowers get their money back?','When they reserve a tool|After they read the instructions|When they return the tool in good condition|A week after they borrow it','C','Khoản tiền được trả lại khi đồ còn tốt. Một tuần là thời gian có thể phải chờ mượn thang.'],
      ['opposite',[12],'The word “[popular]” in paragraph 4 is OPPOSITE in meaning to ___.','wanted by many|wanted by few|used every day|hard to find','B','Phải đợi vì nhiều người muốn mượn. Đề hỏi nghĩa trái ngược nên chọn ít người muốn, không chọn wanted by many.'],
      ['infer',[11,12],'Why is the ladder rarely on the shelf?','It is usually out on loan.|It is too heavy to move.|The builders have lost it.|The library has stopped lending it.','A','Thang nhẹ, nhiều người phải chờ. Có thể suy ra thang thường đang được mượn, không có căn cứ kết luận bị mất.'],
    ],
  },
  {
    title: 'The long way home',
    text: `Every afternoon Minh took the shortest route from school to his flat in Hanoi. It followed a busy road with very few trees. On hot days he often arrived home tired, although the walk took only fifteen minutes.

One Friday, a friend showed him a longer path beside a canal. Tall trees protected them from the sun, and the traffic noise was [faint] enough for them to hear birds. The walk took four extra minutes, but Minh felt much better when he got home.

For a geography project, Minh and his classmates compared six routes around the school. [They] noted the shade, the number of road crossings and the walking time on each route. A path through a market looked [convenient] on the map, but delivery vans often blocked it in the afternoon.

The group printed a map with two choices for each neighbourhood. One line showed the quickest walk and another showed a cooler alternative. The students left space for readers to suggest changes as new buildings appeared.`,
    questions: [
      ['detail',[3,6],'How long did the walk beside the canal take Minh?','Four minutes|Eleven minutes|Nineteen minutes|Fifteen minutes','C','Tuyến cũ mất 15 phút. Four extra minutes là thêm 4 phút, nên tổng là 19 chứ không phải 4.'],
      ['closest',[5],'The word “[faint]” in paragraph 2 is CLOSEST in meaning to ___.','not very loud|quite sudden|very unpleasant|easy to recognise','A','Vẫn nghe được tiếng chim nên tiếng xe ở đây nhỏ. Faint mô tả độ lớn của âm thanh.'],
      ['reference',[7,8],'The word “[They]” in paragraph 3 refers to ___.','six routes|delivery drivers|readers of the map|Minh and his classmates','D','Người thực hiện dự án cũng là người ghi số liệu. Six routes là đối tượng được so sánh.'],
      ['opposite',[9],'The word “[convenient]” in paragraph 3 is OPPOSITE in meaning to ___.','useful|difficult to use|easy to reach|practical','B','Trên bản đồ đường có vẻ thuận tiện. Cần nghĩa ngược, tức khó sử dụng, không chọn practical.'],
      ['check',[10,11],'Which statement is TRUE according to the passage?','The market path was always clear.|Each map showed just one route.|The coolest route was always the shortest.|The map offered a choice between speed and shade.','D','Hai đường biểu thị hai tiêu chí: nhanh và mát. Xe giao hàng còn chặn lối ở chợ nên always clear sai.'],
      ['main',[6,11],'What is the main idea of the passage?','The shortest route is usually the most comfortable.|The main benefit of walking is hearing birds.|There is more to choosing a walking route than distance.|The best way to improve city maps is to mark every market.','C','Trải nghiệm của Minh và bản đồ đều cho thấy ngoài độ dài còn có bóng mát và sự thuận tiện. Không có lời khuyên luôn tránh chợ.'],
    ],
  },
  {
    title: 'A different kind of break',
    text: `During the exam season, Hoa spent most evenings at her desk. Whenever she felt tired, she picked up her phone to watch a short video. She often watched five more before she realised how much time had passed.

Her brother suggested a small experiment. For one week, Hoa wrote down the time she stopped studying and the time she started again. For the next week, she left her phone in the kitchen and spent her breaks watering plants or stretching instead.

The second week brought a surprise. Her breaks were [shorter], but she felt more ready to work afterwards. She also found it easier to [concentrate] on a difficult paragraph without checking for new messages.

Hoa shared her notes with two classmates. One of [them] pointed out that the homework in the second week might have been easier. Hoa agreed that her notes could not prove what would work for everyone, but she decided to keep her phone in the kitchen during revision.`,
    questions: [
      ['check',[2,3],'Which statement about Hoa’s original routine is TRUE?','One video often led to several others.|She never took a break.|She watered plants after every lesson.|Her brother chose videos for her.','A','Hoa định xem một video ngắn rồi thường xem thêm năm video nữa. Tưới cây là hoạt động ở tuần sau.'],
      ['detail',[5],'What information did Hoa record in the first week?','Her scores in practice tests|The names of the videos|When each study break began and ended|How many messages she received','C','Stopped studying là lúc bắt đầu nghỉ, started again là lúc kết thúc nghỉ. Đừng nhầm với việc đếm tin nhắn.'],
      ['opposite',[8],'The word “[shorter]” in paragraph 3 is OPPOSITE in meaning to ___.','briefer|longer|quieter|fewer','B','Shorter nói về thời lượng từng lần nghỉ, trái với longer. Fewer lại nói về số lần.'],
      ['closest',[9],'The word “[concentrate]” in paragraph 3 is CLOSEST in meaning to ___.','give up|make a list|take a break|focus','D','Không bị tin nhắn ngắt quãng nên dễ tập trung đọc. Concentrate on và focus on cùng diễn tả tập trung vào việc gì.'],
      ['reference',[10,11],'The word “[them]” in paragraph 4 refers to ___.','the videos|the messages|the two classmates|the notes','C','Người nêu nhận xét là một trong hai bạn cùng lớp. Không thể thay them bằng các ghi chép.'],
      ['infer',[11,12],'What can we infer about Hoa’s experiment?','It proved that phones always cause poor grades.|Another factor might explain the difference between the weeks.|All her classmates decided to copy it.|Her brother made the homework easier.','B','Bài tập tuần sau có thể dễ hơn. Chưa thể khẳng định việc cất điện thoại là nguyên nhân duy nhất hay có tác dụng với tất cả mọi người.'],
    ],
  },
  {
    title: 'Voices behind the photographs',
    text: `A box of old photographs was found when a school moved its library. Some showed buildings which no longer existed, while others showed children playing games in the schoolyard. There were dates on only a few of the pictures.

Instead of guessing when each photograph was taken, the history club invited former students to a Saturday meeting. The visitors sat in small groups and shared memories. Club members recorded [these stories] with permission so that younger pupils could listen to them later.

Two visitors remembered the same sports day but gave different years for it. A report in an old school magazine finally helped the club [confirm] the date. The pupils learnt that a clear memory was not always an [accurate] one.

The club has now put some photographs online with short sound recordings. Where the date is still unknown, the pupils have left a question mark. They hope someone who sees the pictures at home will be able to fill the gaps.`,
    questions: [
      ['main',[6,8],'What is the passage mainly about?','How a sports day brought former pupils together|Why pupils decided to move their school library|How a magazine helped the school organise a sports day|How pupils collected and checked memories of their school','D','Câu lạc bộ vừa thu thập lời kể vừa tìm cách kiểm chứng chúng. Ngày hội thể thao chỉ minh hoạ cho bước kiểm chứng.'],
      ['reference',[5,6],'What does “[these stories]” in paragraph 2 refer to?','Stories in a magazine|Memories shared by former students|Games invented by club members|Plans for a new library','B','These stories nhắc lại những kỉ niệm mà các cựu học sinh vừa chia sẻ. Tạp chí chỉ được dùng sau đó.'],
      ['closest',[7,8],'The word “[confirm]” in paragraph 3 is CLOSEST in meaning to ___.','hide|change|check and establish|forget','C','Hai người nhớ hai năm khác nhau. Bài báo giúp xác định năm nào đúng, chứ không thay đổi ngày xảy ra sự kiện.'],
      ['opposite',[7,9],'The word “[accurate]” in paragraph 3 is OPPOSITE in meaning to ___.','incorrect|exact|clear|detailed','A','Accurate là chính xác. Kí ức có thể rõ nhưng vẫn sai, nên chọn incorrect chứ không phải clear.'],
      ['check',[3,11],'Which statement is NOT true according to the passage?','Some photographs showed games.|The visitors disagreed about a year.|The club found dates for all the pictures.|The club shared recordings online.','C','Đề hỏi thông tin sai. Dấu hỏi vẫn được dùng khi chưa rõ ngày, nên không thể nói đã tìm ra ngày cho tất cả ảnh.'],
      ['detail',[11,12],'Why did the pupils leave question marks online?','To invite help with missing dates|To hide the visitors’ names|To show which photos were damaged|To test younger pupils’ memories','A','Dấu hỏi ở nơi thiếu ngày tháng, và các em hi vọng người xem bổ sung được thông tin ấy.'],
    ],
  },
  {
    title: 'One night under the stars',
    text: `I had seen hundreds of pictures of the night sky, but I had never looked through a real telescope. When our science teacher announced a camping trip, I put my name on the list at once. I imagined returning with a wonderful photograph of the moon.

On the evening we arrived, thick clouds hid the sky. Our teacher suggested that we use the time to practise setting up the equipment. At first, I was [reluctant] to spend an hour doing this without anything to look at, but my partner persuaded me to try.

Just before midnight a small patch of sky became [visible]. We had only a few minutes, yet our telescope was already pointing in the right direction. Several students from another group were still trying to find a missing part of [theirs].

I never took the photograph I had planned. Instead, I drew what I could see and wrote down how we had prepared for those few minutes. Back at school, it was that page of my notebook, not a picture of the moon, that my friends wanted to see.`,
    questions: [
      ['detail',[3,10],'What had the writer originally hoped to bring back?','A new telescope|A drawing of the campsite|A photograph of the moon|A list of stars','C','Originally hỏi dự định ban đầu. Tác giả muốn có ảnh mặt trăng, dù cuối cùng mang về trang ghi chép.'],
      ['closest',[6],'The word “[reluctant]” in paragraph 2 is CLOSEST in meaning to ___.','unwilling|excited|well prepared|unable','A','Người bạn phải thuyết phục vì ban đầu tác giả không muốn tập. Không muốn khác với không có khả năng.'],
      ['opposite',[4,7],'The word “[visible]” in paragraph 3 is OPPOSITE in meaning to ___.','bright|nearby|easy to see|hidden','D','Khi mây che, không nhìn thấy bầu trời. Hidden đối lập với visible, còn easy to see gần nghĩa.'],
      ['reference',[8,9],'The word “[theirs]” in paragraph 3 means ___.','the missing clouds|the other group’s telescope|the students’ notebooks|the teacher’s photographs','B','Theirs thay cho danh từ đã có ở câu trước kèm ý sở hữu: their telescope.'],
      ['infer',[5,8],'How did the practice session help the writer’s group?','They were ready when the sky briefly cleared.|They learnt to predict the weather.|They could borrow a part from another group.|They had time to photograph every star.','A','Tập lắp máy trước giúp cả nhóm sẵn sàng khi trời chỉ quang vài phút. Không có chi tiết cho thấy các bạn dự báo được thời tiết.'],
      ['main',[3,11],'Which title best fits the whole story?','How to photograph the moon through a telescope|The night our group lost part of a telescope|Why cloudy nights are best for studying stars|An unexpected lesson in being prepared','D','Từ mục tiêu chụp ảnh, tác giả nhận ra giá trị của việc chuẩn bị. Bài không dạy cách chụp ảnh hay kể chuyện mất kính.'],
    ],
  },
  {
    title: 'Dinner at two different times',
    text: `When my mother was a child, everyone in her family sat down to dinner at six. Her parents worked near home, and the children had very few evening activities. The meal was a chance for each person to talk about the day.

In our family now, my father sometimes works late and my sister has volleyball practice twice a week. For a while, we kept their food warm and waited for [them]. By the time we finally ate, my younger brother was often too sleepy to say much.

Last month we tried a more [flexible] arrangement. On busy days, some of us eat early and the others have dinner later. However, we all meet in the kitchen at nine for ten minutes, even if we have already eaten.

We keep our phones outside the kitchen during this time to avoid [interruptions]. My mother says that although the timetable has changed, the most valuable part of her childhood dinners is still there. Everyone gets a chance to speak and to be heard.`,
    questions: [
      ['reference',[4,5],'The word “[them]” in paragraph 2 refers to ___.','the evening activities|the writer’s father and sister|the volleyball players|the writer’s grandparents','B','Hai người về muộn được nhắc ngay trước đó là bố và chị hoặc em gái. Their food và them cùng chỉ hai người này.'],
      ['detail',[5,6],'What problem did waiting for dinner cause?','The food was always cold.|The father had to leave work early.|The sister missed volleyball practice.|The writer’s younger brother was too tired to talk much.','D','Cả nhà giữ ấm thức ăn. Vấn đề là khi ăn, em trai đã buồn ngủ đến mức ít nói chuyện được.'],
      ['opposite',[7,8],'The word “[flexible]” in paragraph 3 is OPPOSITE in meaning to ___.','fixed|different|suitable|easy to change','A','Giờ ăn có thể điều chỉnh theo lịch từng người. Đối lập với linh hoạt là cố định.'],
      ['check',[8,9],'Which statement is TRUE about the new arrangement?','Nobody eats before nine.|Everyone has dinner at the same time.|The family still meets even on days when they eat separately.|They meet only on volleyball practice days.','C','Có người ăn sớm, người ăn muộn, nhưng tất cả vẫn gặp nhau lúc chín giờ. Nine là giờ trò chuyện, không phải giờ ăn bắt buộc.'],
      ['closest',[10],'The word “[interruptions]” in paragraph 4 is CLOSEST in meaning to ___.','invitations to dinner|things that break the flow of a conversation|changes in working hours|differences of opinion','B','Để điện thoại bên ngoài giúp cuộc trò chuyện không bị ngắt quãng, không phải để mọi người luôn đồng ý với nhau.'],
      ['main',[3,12],'What is the main message of the passage?','Children should stop evening activities.|Every family should have dinner at six.|Families can keep a tradition’s purpose while changing its form.|A later dinner is always better.','C','Điểm chung giữa bữa tối xưa và cuộc gặp nay là ai cũng có dịp chia sẻ. Giờ giấc thay đổi nhưng ý nghĩa được giữ lại.'],
    ],
  },
  {
    title: 'When a cave goes dark',
    text: `Visitors to a limestone cave often expect to see its most impressive shapes lit up throughout the day. In one cave, however, the guides now carry small lamps and switch on the larger lights only when a group enters a particular area. Some visitors have asked whether the change was made simply to save electricity.

Saving energy is one benefit, but it was not the main reason. A green layer had begun to appear on rocks close to the old lights. Scientists explained that the lamps provided enough light for tiny plants to grow in places that were normally dark.

The team did not want to use strong chemicals because [these] might harm other living things in the cave. Instead, the guides reduced the time the rocks were [exposed] to light. They also took photographs from the same positions every month.

After a year, the green patches were less [extensive] in several areas, although they had not disappeared completely. The guides now show visitors pairs of photographs taken a year apart. A few minutes of darkness have become an important part of the tour.`,
    questions: [
      ['detail',[5,6],'What was the main reason for changing the use of lights?','To limit the growth of plants on the rocks|To make the tour shorter|To help visitors take better pictures|To reduce the cost of electricity','A','Ánh sáng giúp thực vật nhỏ mọc trên đá. Đoạn 2 nói tiết kiệm điện chỉ là một lợi ích, không phải lí do chính.'],
      ['reference',[7],'The word “[these]” in paragraph 3 refers to ___.','tiny plants|living things|strong chemicals|old lights','C','Thay these bằng strong chemicals sẽ giải thích vì sao nhóm không muốn dùng hoá chất mạnh.'],
      ['closest',[8],'The word “[exposed]” in paragraph 3 is CLOSEST in meaning to ___.','protected from damage|moved closer|completely covered|subjected','D','Be exposed to light nghĩa là chịu tác động của ánh sáng. Subjected to giữ nghĩa và đi được với to.'],
      ['opposite',[10],'The word “[extensive]” in paragraph 4 is OPPOSITE in meaning to ___.','widespread|limited|colourful|natural','B','Extensive nói về phạm vi rộng, trái với limited. Đề hỏi riêng từ extensive, không hỏi cả cụm less extensive.'],
      ['check',[9,10],'Which statement is NOT true according to the passage?','The team took pictures regularly.|The guides still use some lights.|The green patches vanished entirely after a year.|The team avoided strong chemicals.','C','Not disappeared completely phủ định trực tiếp vanished entirely. Đề hỏi câu sai nên chọn nhận xét tuyệt đối này.'],
      ['infer',[9,11],'Why did the team photograph the rocks from the same positions?','To make changes over time easier to see|To choose a new place for visitors to stand|To avoid taking pictures of lamps|To count the number of guides on each tour','A','Cùng góc chụp và hai thời điểm khác nhau giúp đối chiếu sự thay đổi trên đá. Không có thông tin về việc đếm người.'],
    ],
  },
  {
    title: 'Linh’s Saturday in the village',
    text: `Before visiting a village outside Hanoi, Linh made a list of eight places to see in a single day. She wanted to bring back a photograph of each one for her travel blog. By ten in the morning, however, she had reached only the second place on her list, a small workshop where people made paper fans.

The owner invited Linh to sit beside her and choose a piece of bamboo. Cutting it into thin strips looked easy, but Linh broke the first three. The owner showed her how to hold the knife and waited while she tried again.

By lunchtime Linh had made an uneven but [usable] fan. She decided to [abandon] her original plan and spent the afternoon talking to the workers. Several of [them] explained how customers now ordered fans in colours that matched their wedding clothes.

Linh’s next blog post contained just two photographs, both taken at the workshop. It also included a short interview and a description of her mistakes. A reader wrote that, for the first time, she could imagine the work behind an object she had often bought as a souvenir.`,
    questions: [
      ['main',[2,11],'Which is the best title for the passage?','A photo guide to eight village attractions|How a blogger taught villagers a new craft|The changing colours of wedding fans|What a traveller gained by slowing down','D','Linh chuyển từ đi nhiều điểm để chụp ảnh sang tìm hiểu sâu một nghề. Chi tiết đám cưới không bao quát cả bài.'],
      ['detail',[4,5],'What did Linh find difficult at first?','Choosing a colour|Cutting bamboo into strips|Taking photographs|Asking for an interview','B','She broke the first three cho thấy công đoạn chẻ tre khó hơn vẻ ngoài. Không có chi tiết cô gặp khó khi chọn màu.'],
      ['closest',[7],'The word “[usable]” in paragraph 3 is CLOSEST in meaning to ___.','perfectly shaped|ready for sale|able to serve its purpose|made by a machine','C','Dù chưa đều, chiếc quạt vẫn dùng được. Dùng được không có nghĩa là hoàn hảo hay đủ chuẩn để bán.'],
      ['opposite',[8],'The word “[abandon]” in paragraph 3 is OPPOSITE in meaning to ___.','continue with|give up|forget about|move away from','A','Abandon a plan là bỏ kế hoạch. Đề yêu cầu nghĩa trái ngược nên chọn tiếp tục thực hiện, không chọn give up.'],
      ['reference',[8,9],'The word “[them]” in paragraph 3 refers to ___.','customers|the workers|paper fans|colours','B','Linh dành buổi chiều nói chuyện với những người thợ. Chính họ kể về đơn đặt hàng của khách.'],
      ['infer',[11,12],'What did the reader gain from Linh’s post?','A list of shops offering discounts|An invitation to visit the village|Instructions for making wedding clothes|A better understanding of the effort needed to make a fan','D','Nhờ phần phỏng vấn và chuyện làm hỏng, người đọc hình dung được công sức sau món quà quen thuộc.'],
    ],
  },
  {
    title: 'English on the school radio',
    text: `Our school radio team used to ask one student to read all the English news. He had lived abroad and spoke very clearly. When he left school, several team members were worried that nobody else would sound exactly like him.

Our teacher brought in recordings of speakers from different parts of the world. We noticed differences in the way they pronounced certain words, yet we could follow most of the reports. What made one recording [challenging] was not the speaker’s accent but the speed at which she read out a list of names.

We decided to test two versions of our next report. In the first, the reader spoke quickly without pausing; in the second, she left short gaps between ideas. Listeners remembered more details from the [latter] version, even though the words and the voice were the same.

The team now invites a different pair of students to present the news each week. Before going on air, they practise together and mark places where a pause would be useful. Our aim is not to make every voice sound [identical], but to help listeners follow every story.`,
    questions: [
      ['closest',[6],'The word “[challenging]” in paragraph 2 is CLOSEST in meaning to ___.','amusing|difficult|familiar|brief','B','Tốc độ đọc danh sách khiến người nghe khó theo kịp. Challenging ở đây là khó chứ không có nghĩa là ngắn.'],
      ['detail',[6],'Why was one of the teacher’s recordings hard to follow?','The topic was new.|The sound quality was poor.|The accent was unfamiliar.|The names were read too fast.','D','Cấu trúc not … but … loại accent và nhấn mạnh speed. Giọng vùng miền là phương án gây nhiễu.'],
      ['reference',[8,9],'Which version does “[latter]” in paragraph 3 describe?','The second version, with pauses|The first version, without pauses|The original news from abroad|The teacher’s recording of names','A','Khi có hai đối tượng, the latter chỉ đối tượng được nhắc sau, ở đây là bản thứ hai có khoảng ngắt.'],
      ['check',[8,9],'Which statement about the test is TRUE?','The second report used simpler words.|Two readers had different accents.|The same person read both versions.|Listeners remembered less after pauses.','C','The words and the voice were the same: cùng lời và cùng giọng. Điều được thay đổi là cách ngắt nghỉ.'],
      ['opposite',[12],'The word “[identical]” in paragraph 4 is OPPOSITE in meaning to ___.','clear|similar|exactly the same|different','D','Identical nghĩa là giống hệt. Exactly the same là bẫy đồng nghĩa trong câu hỏi trái nghĩa.'],
      ['main',[3,12],'What lesson did the team learn?','Only students who have lived abroad should present news.|Clear communication matters more than copying one accent.|All news reports should use the same voice.|Reading quickly is the best way to keep attention.','B','Ban đầu nhóm lo không bắt chước được một giọng. Cuối cùng các bạn ưu tiên giúp người nghe hiểu, dù người đọc thay đổi.'],
    ],
  },
  {
    title: 'What the river carried',
    text: `After a weekend of heavy rain, a class collected rubbish along a short stretch of river. Food wrappers covered the path, and several plastic bottles were caught in the grass. The students thought a nearby weekend market was responsible for most of the waste.

Their teacher asked them to test this idea before writing to the market manager. For a month, half the class counted items just before the river reached the market. The other half did the same a little further downstream, beyond the last stall.

On dry days, the second group usually found more wrappers than the first. After heavy rain, however, the number of bottles rose [sharply] at both sites. Many of [them] had already travelled past the first group before reaching the market.

The students shared the results with local shopkeepers, who agreed to put covered bins near the food stalls. The class also contacted a school further up the river to suggest a [joint] study. They wanted to find out where the bottles entered the water rather than simply remove them after each storm.`,
    questions: [
      ['detail',[5,6],'How did the class check the effect of the market?','By comparing waste at two points along the river|By interviewing all the shoppers|By counting stalls before and after a storm|By collecting waste only on weekends','A','Hai nhóm đếm rác trước và sau khu chợ. Điểm khác biệt chính là vị trí, không phải số quầy hàng.'],
      ['closest',[8],'The word “[sharply]” in paragraph 3 is CLOSEST in meaning to ___.','slightly|gradually|by a large amount|at regular times','C','Rose sharply diễn tả số chai tăng mạnh. Không phải tăng ít hay đều đặn.'],
      ['reference',[8,9],'The word “[them]” in paragraph 3 refers to ___.','wrappers|bottles|food stalls|students','B','Đối tượng theo dòng nước qua nhóm thứ nhất là chai nhựa ở câu trước. Wrappers được nêu trong nhận xét về ngày khô.'],
      ['opposite',[11],'The word “[joint]” in paragraph 4 is OPPOSITE in meaning to ___.','shared|local|careful|separate','D','Joint study là nghiên cứu chung giữa hai trường. Separate diễn tả làm riêng; shared lại gần nghĩa.'],
      ['infer',[5,9],'What can we infer about the bottles found after rain?','Every bottle came from the market.|The shopkeepers collected them before the storm.|At least some came from further up the river.|The new bins had already stopped all pollution.','C','Đã có chai đi qua vị trí trước chợ. Điều này chỉ đủ để kết luận ít nhất một số chai đến từ thượng nguồn, không xác định được tất cả.'],
      ['main',[4,12],'What is the central idea of the passage?','Students used observations to investigate the sources of rubbish.|The best way to prevent floods is to close markets.|A class discovered that all waste was food packaging.|Cleaning a path once can keep a river clean forever.','A','Học sinh kiểm tra giả thuyết rồi tiếp tục tìm nguồn rác. Nhặt rác là điểm khởi đầu chứ không phải toàn bộ mục tiêu.'],
    ],
  },
  {
    title: 'When the screen goes quiet',
    text: `A school introduced an app to remind students about homework, club meetings and changes to the timetable. Teachers hoped that fewer pupils would miss important messages. Within a month, however, several students had turned off all the alerts on their phones.

A survey showed that most of the alerts were about clubs which the students had never joined. Some students received over twenty messages on a busy afternoon. Among [them], a notice about a change of classroom could easily go unnoticed.

The school invited a group of pupils to help redesign the system. They suggested sending [urgent] information, such as a sudden room change, immediately. Less important news could be collected into one message at the end of the day, and users could choose which clubs to follow.

After the changes, the total number of alerts fell, but more pupils opened the school notices. The team called the new system more [effective] for that reason. It plans to repeat the survey next term to check whether the improvement lasts.`,
    questions: [
      ['main',[3,10],'Which title best summarises the passage?','How clubs attracted new members online|A school that replaced its homework app|Fewer alerts, better communication|Why every message needs an instant reply','C','Ban đầu nhiều bạn tắt thông báo. Sau khi giảm số lần báo, nhiều bạn mở tin của trường hơn. Bài không nói trường cấm điện thoại.'],
      ['reference',[5,6],'The word “[them]” in paragraph 2 refers to ___.','messages|teachers|classrooms|afternoons','A','Thông báo đổi phòng dễ bị bỏ sót giữa hơn hai mươi tin nhắn. Thay them bằng messages để kiểm tra.'],
      ['opposite',[8,9],'The word “[urgent]” in paragraph 3 is OPPOSITE in meaning to ___.','needing immediate action|able to wait|unexpected|easy to understand','B','Tin khẩn cần xử lí ngay, trái với tin có thể chờ. Unexpected chỉ tính bất ngờ, không nói về thời hạn.'],
      ['detail',[9],'What did the pupils suggest for less important news?','Removing it from the app|Sending it to teachers only|Repeating it every hour|Grouping it in a daily message','D','Collected into one message at the end of the day là gộp lại để gửi hằng ngày, không phải bỏ hẳn.'],
      ['closest',[10,11],'The word “[effective]” in paragraph 4 is CLOSEST in meaning to ___.','expensive to run|popular with clubs|successful in achieving its aim|complicated to use','C','Mục đích là tin đến được người đọc. Số người mở tin tăng là căn cứ để gọi hệ thống mới hiệu quả.'],
      ['check',[10,12],'Which statement is TRUE according to the passage?','Pupils now receive more alerts than before.|The team intends to check the results again.|The survey proved that the change will last forever.|No pupil used the original app.','B','Plans to repeat the survey tương đương intends to check again. Cần kiểm tra thêm vì chưa chắc kết quả sẽ kéo dài.'],
    ],
  },
  {
    title: 'A morning at the museum',
    text: `At a careers event, students were asked to write down what they thought a museum worker did each day. Most mentioned giving talks or looking after old objects. Hardly anyone expected to spend the morning testing a website with a visitor who could not see its pictures.

The visitor used software that read the words on the screen aloud. When it reached a photograph, however, it could only read a file name made up of numbers. This gave the visitor no [useful] information about the object in the picture.

The students worked in pairs to write short descriptions for six photographs. At first, [they] tried to include every detail, from the colour of the walls to the shape of the furniture. The visitor explained that a [brief] description of the main object and its purpose was often more helpful.

By the end of the visit, the students had revised all six descriptions. They had expected to learn about history, but they had also practised listening to a user, choosing information and improving a digital service. Several decided to ask people about everyday tasks, not just job titles, during their next careers event.`,
    questions: [
      ['detail',[5,6],'Why was the original file name a problem?','It was written in another language.|It caused the computer to stop.|It was too long to read aloud.|It told the visitor nothing about the object.','D','Phần mềm đọc được tên tệp, nhưng đó chỉ là một dãy số không mô tả hiện vật. Vấn đề không phải máy ngừng chạy.'],
      ['opposite',[6],'The word “[useful]” in paragraph 2 is OPPOSITE in meaning to ___.','valuable|unhelpful|important|practical','B','Đề hỏi riêng useful chứ không hỏi no useful information. Trái nghĩa với có ích là unhelpful.'],
      ['reference',[7,8],'The word “[they]” in paragraph 3 refers to ___.','the students|the visitors|the photographs|the museum objects','A','Những người làm việc theo cặp cũng là người cố mô tả mọi chi tiết. Photographs là thứ được mô tả.'],
      ['closest',[8,9],'The word “[brief]” in paragraph 3 is CLOSEST in meaning to ___.','colourful|complete|short|technical','C','Người dùng muốn tập trung vào vật chính và công dụng, thay vì liệt kê mọi chi tiết. Brief nghĩa là ngắn gọn.'],
      ['infer',[9,10],'What did the students probably change in their descriptions?','They removed the names of all the objects.|They added more about the walls.|They replaced the descriptions with numbers.|They focused more on what each main object was for.','D','Góp ý nhấn mạnh vật chính và purpose. Việc sửa lại ngay sau đó gợi ý các bạn tập trung hơn vào công dụng của vật.'],
      ['main',[2,11],'What is the passage mainly about?','Why a museum replaced its guides with software|How a visit revealed unexpected skills involved in a job|The stories behind six objects in a museum collection|How students built a website for a careers event','B','Công việc thực tế cần cả lắng nghe và kĩ năng số ngoài kiến thức lịch sử. Không thể suy ra nghề hướng dẫn đã biến mất.'],
    ],
  },
];

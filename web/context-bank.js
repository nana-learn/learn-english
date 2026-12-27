// One four-gap notice and one six-gap passage per Unit. The clues are literal
// spans to the left and right of a blank, not extra text shown in the passage.
// [skill, left clue, right clue, answer, choices, explanation]
const contextSets = [
  {
    title: 'The community kitchen',
    notice: `COOK WITH YOUR NEIGHBOURS
Join our community kitchen ___ Saturday morning, 12 April. You don’t need ___ previous experience. Please bring ___ clean apron and a small container. To help us buy enough food, please ___ in the missing details on the form at the front desk.`,
    passage: `Last summer, a group of teenagers in our neighbourhood decided to collect family recipes. They wanted to learn from people ___ had cooked the same dishes for years. At first, the teenagers thought the task would be easy. ___, most of the cooks never weighed anything. They simply added a little flour or water until the mixture felt right.

One student suggested ___ each cook at work. Watching the videos later allowed the group ___ how much of each ingredient went into a dish. They tested every recipe twice before putting it in a book. The instructions had to be clear enough for a complete ___ to follow. When the book was ready, the students gave a copy to everyone who had taken ___ in the project.`,
    items: [
      ['prep','','Saturday morning, 12 April','C','in|at|on|to','Một buổi gắn với ngày cụ thể dùng on Saturday morning. Chỉ nói buổi sáng nói chung mới dùng in the morning.'],
      ['amount','don’t need','previous experience','A','any|a few|many|several','Experience ở đây là kinh nghiệm nói chung, không đếm được. Trong câu phủ định, dùng any.'],
      ['article','bring','clean apron','D','an|many|some of|a','Apron đếm được, số ít. Âm ngay sau mạo từ là /k/ của clean, không phải nguyên âm đầu của apron.'],
      ['phrase','please','in the missing details','B','break|fill|look|run','Fill in the missing details nghĩa là điền thông tin còn thiếu. Đọc cả in và cụm the missing details.'],
      ['structure','people','had cooked','B','which|who|whose|where','Chỗ trống làm chủ ngữ của had cooked và thay cho người. Whose cần một danh từ theo sau.'],
      ['link','would be easy','never weighed anything','D','Therefore|For example|Similarly|However','Việc không cân nguyên liệu khiến công việc khó hơn dự đoán. Cần chuyển ý tương phản, không phải kết quả.'],
      ['verb','suggested','each cook at work','A','filming|to film|film|filmed','Sau suggest có thể dùng V-ing. Watching the videos ở câu sau xác nhận việc quay phim.'],
      ['verb','allowed the group','how much','C','see|seeing|to see|saw','Allow + người + to V: xem lại video giúp cả nhóm thấy lượng nguyên liệu.'],
      ['form','a complete','to follow','B','begin|beginner|beginning|began','Cần danh từ chỉ người có thể làm theo hướng dẫn. A complete beginner là người hoàn toàn mới.'],
      ['phrase','taken','in the project','D','account|place|care|part','Take part in là tham gia. Take place nghĩa là diễn ra, không diễn tả một người tham gia dự án.'],
    ],
  },
  {
    title: 'Finding a way around town',
    notice: `CITY BUS OPEN DAY
Meet outside the transport museum ___ 8:15. Our guide will show you how to read a route map. Only a small ___ of seats are available. Each visitor will receive ___ free ticket. Please ___ the driver know if you need help getting on the bus.`,
    passage: `A new bus route opened near our school last month. Before that, many students ___ on their parents for a lift. Now there is a direct service, and the trip is much ___ than it used to be.

One problem remained. The timetable at the stop was so high ___ younger children could not read it. Our class wrote to the bus company and explained the problem. A week later, a second copy ___ at a lower level. The company also added a phone number for passengers ___ needed more information. These changes cost very little, ___ they made the service easier for everyone to use.`,
    items: [
      ['prep','museum','8:15','B','on|at|in|from','At đi với một giờ cụ thể. Chỉ dẫn nêu giờ gặp, không nêu khoảng thời gian bắt đầu từ 8:15.'],
      ['amount','a small','of seats','D','amount|deal|much|number','Seats đếm được số nhiều nên dùng a small number of. Amount thường đi với danh từ không đếm được.'],
      ['article','receive','free ticket','A','a|an|a few|much','Một vé cho mỗi người: ticket số ít, free bắt đầu bằng phụ âm /f/.'],
      ['verb','Please','the driver know','B','tell|let|ask|allow','Let somebody know là báo cho ai biết. Ask và allow đều cần to trước know trong cấu trúc này.'],
      ['verb','Before that','on their parents','C','depend|will depend|depended|are depending','Before that chỉ thời gian trước khi tuyến xe mở vào tháng trước. Dùng depended on để kể chuyện quá khứ.'],
      ['structure','much','than','A','shorter|shortest|as short|more shorter','Than báo hiệu so sánh hơn. Much nhấn mạnh mức chênh lệch; không thêm more vào shorter.'],
      ['structure','so high','younger children','D','because|which|than|that','So + tính từ + that + mệnh đề nêu hệ quả: bảng cao đến mức trẻ nhỏ không đọc được.'],
      ['verb','A week later, a second copy','at a lower level','B','puts|was put|has put|was putting','Bản thời gian biểu được đặt ở vị trí thấp hơn. Dùng bị động quá khứ; phân từ của put vẫn là put.'],
      ['structure','passengers','needed more information','A','who|whom|which|whose','Từ thay cho passengers làm chủ ngữ của needed, nên dùng who, không dùng whom.'],
      ['link','cost very little','made the service easier','C','so that|because|but|unless','Chi phí nhỏ nhưng ích lợi rõ rệt. But nối hai ý tương phản; because sẽ biến lợi ích thành nguyên nhân của chi phí thấp.'],
    ],
  },
  {
    title: 'A better start to the day',
    notice: `SLEEP AND STUDY WORKSHOP
Do you find it hard to stay awake in class? Join us for ___ hour of practical advice. Learn how to cut ___ on screen time before bed. There will be time for ___ questions at the end. You can register ___ the school website.`,
    passage: `Before the exams, Huy used to study until midnight. He often felt tired the next morning and found it difficult to pay ___ to his teachers in class. His teacher asked him ___ a record of his daily routine for a week.

The notes showed that Huy spent almost an hour ___ messages after dinner. He decided to move his phone to another room while he studied. Without the constant alerts, he could finish his work more ___. He started going to bed earlier as a result.

Huy still has a lot of homework, but he no longer feels that he must do everything at once. ___ a task is too big for one evening, he divides it into smaller steps. This simple habit gives him a greater sense of ___ over his time.`,
    items: [
      ['article','for','hour','D','a|some|many|an','H trong hour không phát âm. Từ bắt đầu bằng âm nguyên âm /aʊ/ nên dùng an.'],
      ['phrase','cut','on screen time','B','off|down|out|up','Cut down on là giảm bớt. Hãy đọc cả on ở bên phải thay vì chỉ xét cut.'],
      ['amount','time for','questions','D','a little|much|a great deal of|a few','Questions đếm được số nhiều. A few là một vài, còn a little đi với danh từ không đếm được.'],
      ['prep','register','the school website','A','on|to|above|of','Đăng kí trên một trang web: register on a website. Above chỉ vị trí ở phía trên.'],
      ['phrase','pay','to his teachers','B','patience|attention|notice|thought','Pay attention to somebody là chú ý lắng nghe ai. Mệt vào buổi sáng khiến Huy khó tập trung nghe thầy cô giảng bài.'],
      ['verb','asked him','a record','C','keeping|keep|to keep|kept','Ask somebody to do something: giáo viên yêu cầu Huy ghi lại sinh hoạt hằng ngày.'],
      ['verb','spent almost an hour','messages','A','checking|to check|check|checked','Spend + khoảng thời gian + V-ing. Không nhầm với it took him an hour to check.'],
      ['form','finish his work more','','D','quick|quickness|quicker|quickly','Cần trạng từ bổ nghĩa cho finish: more quickly. Không ghép more với quicker.'],
      ['link','','a task is too big','A','If|Despite|During|Unless','Nếu việc quá lớn thì chia nhỏ. Unless sẽ đảo ngược điều kiện; despite không đứng ngay trước mệnh đề này.'],
      ['meaning','a greater sense of','over his time','B','danger|control|humour|direction','Việc chia nhỏ nhiệm vụ giúp Huy làm chủ thời gian. Sense of control over là cảm giác kiểm soát được điều gì.'],
    ],
  },
  {
    title: 'A school time capsule',
    notice: `MEMORIES FOR THE FUTURE
Our school will bury a time capsule ___ June. Bring a small object that means something to you, together with a short ___ of its history. Do not include food ___ drinks. Please hand ___ your item to the history teacher by Friday.`,
    passage: `When workers repaired the school hall last year, they found a metal box under the floor. Inside it ___ several letters from pupils who had studied there fifty years earlier. The paper was thin, ___ the writing was still clear.

One letter described a boy ___ dream was to become a pilot. Another explained how the children used to ___ their own toys from bamboo. There was even a list of predictions about life in the future.

Our class decided to find the writers. We put a photograph of the box online, and within a week three former pupils got in ___ with us. They were surprised to learn that we were still interested ___ their childhood stories.`,
    items: [
      ['prep','time capsule','June','C','of|on|in|at','June là một tháng, dùng in. Nếu có ngày cụ thể như 5 June thì mới dùng on.'],
      ['form','a short','of its history','C','describe|descriptive|description|descriptively','Sau a short cần danh từ. A description of là một đoạn mô tả về điều gì.'],
      ['link','Do not include food','drinks','D','so|because|although|or','Dùng or để nối hai danh từ trong lời dặn phủ định: không mang đồ ăn hay đồ uống.'],
      ['phrase','hand','your item to','B','out|in|down|back','Hand in là nộp. Hand out là phân phát; ở đây học sinh mang đồ của mình nộp cho giáo viên.'],
      ['structure','Inside it','several letters','D','was|is|has|were','Cụm chỉ nơi chốn đứng đầu, chủ ngữ several letters đứng sau động từ. Câu chuyện ở quá khứ nên dùng were.'],
      ['link','paper was thin','writing was still clear','B','because|but|unless|so that','Still cho thấy dù giấy mỏng, chữ vẫn rõ. But diễn đạt sự tương phản.'],
      ['structure','a boy','dream was','A','whose|who|whom|which','Ước mơ thuộc về cậu bé. Trước danh từ dream cần từ chỉ sở hữu whose.'],
      ['verb','used to','their own toys','C','making|made|make|makes','Used to + V nói về thói quen cũ. Be used to + V-ing mới có nghĩa là đã quen.'],
      ['phrase','got in','with us','C','place|time|touch|order','Get in touch with là liên lạc với. Trong bài, ba cựu học sinh phản hồi sau khi nhìn thấy ảnh.'],
      ['prep','interested','their childhood stories','D','on|at|about|in','Cụm cố định be interested in + danh từ: quan tâm đến những câu chuyện thời thơ ấu.'],
    ],
  },
  {
    title: 'The first outdoor lesson',
    notice: `ORIENTATION WALK
Meet ___ the main gate at seven. Wear shoes suitable for walking and bring enough ___ for the whole morning. You must stay with your group ___ all times. If you feel unwell, tell your group leader ___.`,
    passage: `I had never used a compass before our outdoor lesson. The instructor gave us a map and showed us ___ to find north. Then she asked each team to reach a bridge without using a phone.

My friend and I were so excited that we started walking before ___ the route carefully. Fifteen minutes later, we reached a lake instead of a bridge. We had made a mistake, but we did not give ___. We went back to the last sign and tried again.

By the time we got to the bridge, the other teams ___ already arrived. We were the last team to finish. ___, we were proud of finding the way ourselves. It was one of the most ___ lessons I have ever had.`,
    items: [
      ['prep','Meet','the main gate','A','at|of|to|during','At chỉ điểm hẹn, ở đây là cổng chính. To thường gợi hướng di chuyển.'],
      ['meaning','bring enough','for the whole morning','D','luggage|furniture|traffic|water','Người đi bộ cần mang đủ nước cho cả buổi. Luggage là hành lí, không phải thứ cần bổ sung trong lúc đi bộ.'],
      ['phrase','stay with your group','all times','C','in|on|at|for','At all times là luôn luôn, trong suốt hoạt động. Không nhầm với at times nghĩa là thỉnh thoảng.'],
      ['form','tell your group leader','','A','immediately|immediate|immediacy|more immediate','Cần trạng từ chỉ thời điểm thực hiện hành động tell: immediately là ngay lập tức.'],
      ['structure','showed us','to find north','A','how|who|which|whose','Show somebody how to do something là chỉ cho ai cách làm việc gì.'],
      ['verb','before','the route carefully','C','check|to check|checking|checked','Sau before không có chủ ngữ mới, dùng V-ing khi hai hành động cùng chủ thể.'],
      ['phrase','did not give','We went back','D','away|out|back|up','Give up là bỏ cuộc. Việc quay lại thử lần nữa cho thấy hai bạn không bỏ cuộc.'],
      ['verb','By the time we got to the bridge','already arrived','B','have|had|were|are','Các đội khác đã đến trước một mốc quá khứ. Dùng had already arrived.'],
      ['link','last team to finish','proud','D','As a result|For instance|Similarly|However','Về cuối nhưng vẫn tự hào. However nối hai ý trái với điều người đọc thường mong đợi.'],
      ['form','one of the most','lessons','C','memory|memorably|memorable|memorise','Trước danh từ lessons cần tính từ. Memorable là đáng nhớ, memory là danh từ.'],
    ],
  },
  {
    title: 'Old clothes, new uses',
    notice: `CLOTHES SWAP
Give your old clothes ___ second life! Bring up to five clean items and exchange them ___ things you need. We cannot accept clothes ___ are wet or dirty. Any items left over will be ___ to a local charity.`,
    passage: `In the past, people in my family rarely threw clothes away. My grandmother knew how to repair a torn shirt, and she often turned old dresses ___ shopping bags. Today, cheap clothes are easy to find, so it is tempting to replace something as soon as it looks worn.

Last winter, my sister and I decided ___ a different approach. We asked our grandmother for some ___. She taught us to sew a button back on and to make small repairs by hand. At first, I worked much more slowly ___ she did.

Now I can fix most of my own clothes. Not only ___ money, but I also buy fewer new things. I have come to realise that a useful skill can be passed ___ from one generation to the next.`,
    items: [
      ['article','Give your old clothes','second life','C','an|many|a|a few','Give something a second life là cho một vật cơ hội được sử dụng lại. Second bắt đầu bằng /s/.'],
      ['prep','exchange them','things you need','B','of|for|from|into','Exchange A for B nghĩa là đổi A lấy B. Không dùng into trong cụm này.'],
      ['structure','clothes','are wet or dirty','A','that|whose|who|where','Cần đại từ quan hệ làm chủ ngữ của are và thay cho đồ vật. That phù hợp.'],
      ['verb','will be','to a local charity','C','donate|donation|donated|donating','Quần áo được quyên góp. Bị động tương lai là will be + phân từ quá khứ.'],
      ['phrase','turned old dresses','shopping bags','B','on|into|down|out','Turn A into B là biến A thành B. Turn down mang nghĩa từ chối hoặc giảm mức độ.'],
      ['verb','decided','a different approach','A','to try|trying|try|tried','Decide + to V: quyết định thử một cách làm khác.'],
      ['amount','for some','She taught us','D','advices|informations|an advice|advice','Advice là danh từ không đếm được. Dùng some advice hoặc a piece of advice, không thêm s.'],
      ['structure','more slowly','she did','C','as|that|than|like','More slowly là so sánh hơn của trạng từ slowly, đi với than.'],
      ['structure','Not only','money, but I also','A','do I save|I save|I do save|save I','Not only đứng đầu mệnh đề khiến trợ động từ đứng trước chủ ngữ: do I save.'],
      ['phrase','passed','from one generation to the next','B','away|down|over|by','Pass down là truyền lại cho thế hệ sau. Pass away nghĩa là qua đời.'],
    ],
  },
  {
    title: 'A day beside the waterfall',
    notice: `WATERFALL WALK
The path is open ___ 8 a.m. to 4 p.m. Stay on the marked trail. Do not leave ___ rubbish behind. Visitors are not allowed ___ in the pool below the falls. Please keep the area clean for ___ visitors.`,
    passage: `Tourists used to leave the main path to take photos near a waterfall. As a result, plants along the river were often ___. The park team wanted to protect the plants without stopping people from enjoying the view.

A local architect designed a wooden platform ___ stands above the riverbank. From there, visitors can see the waterfall clearly without walking on the plants. The platform is wide enough ___ two groups at a time. There is also a sign explaining why the plants are important.

The new area has been open ___ last spring. Fewer people now step off the path, ___ the plants are beginning to grow again. The project shows that careful planning can make a real ___ to a natural area.`,
    items: [
      ['prep','open','8 a.m. to 4 p.m.','A','from|between|for|since','Cặp từ chỉ khoảng giờ là from … to. Between cần đi cùng and.'],
      ['amount','Do not leave','rubbish','D','a few|many|several|any','Rubbish không đếm được và đây là lời dặn phủ định, nên dùng any.'],
      ['verb','are not allowed','in the pool','B','swim|to swim|swimming|swam','Be allowed to do something là được phép làm gì. Phủ định không làm mất to.'],
      ['structure','for','visitors','B','another|other|others|the others','Other + danh từ số nhiều. Others đã là đại từ nên không đặt trước visitors.'],
      ['meaning','plants along the river were often','protect the plants','C','planted|protected|damaged|watered','Du khách giẫm lên khu vực ven sông nên cây bị hư hại. Ý bảo vệ cây ở câu sau củng cố cách hiểu này.'],
      ['structure','a wooden platform','stands','D','where|who|whose|which','Chỗ trống là chủ ngữ của stands, thay cho platform. Where không làm chủ ngữ.'],
      ['prep','wide enough','two groups','A','for|of|by|with','Tính từ + enough + for + đối tượng: đủ rộng cho hai nhóm.'],
      ['prep','has been open','last spring','B','for|since|during|until','Last spring là mốc bắt đầu của trạng thái còn kéo dài đến nay. Since đi với mốc, for đi với khoảng.'],
      ['link','Fewer people now step off the path','beginning to grow again','B','or|so|although|unless','Ít người bước ra ngoài đường mòn nên cây mọc trở lại. So dẫn kết quả.'],
      ['phrase','make a real','to a natural area','D','decision|mistake|promise|difference','Make a difference to là tạo ra thay đổi đáng kể đối với điều gì.'],
    ],
  },
  {
    title: 'A walk through the old quarter',
    notice: `FREE WALKING TOUR
Our tour starts outside the post office. You do not have to pay ___ the tour, but you must book a place. Wear ___ shoes because we will walk for two hours. Bring a bottle of water ___ an umbrella. The tour will be called ___ if there is a storm.`,
    passage: `During a recent trip, I joined a walking tour led by a local student. She took us to streets ___ most tourists never visit. Instead of giving us a long list of dates, she asked us to look closely at the buildings.

At one corner, she showed us two photographs of the same shop. The older one ___ in 1960. We spent several minutes ___ the differences between the pictures. I noticed that the doors had changed, ___ the sign above them had stayed the same.

At the end of the tour, our guide encouraged us ___ a picture of a familiar place near home. She said it might become a valuable record of how our neighbourhood looked. I had never thought of an ordinary street as a part of local ___ before.`,
    items: [
      ['prep','pay','the tour','C','at|to|for|in','Pay for a tour là trả tiền cho chuyến tham quan. Pay somebody là trả tiền cho người nào.'],
      ['form','Wear','shoes','B','comfort|comfortable|comfortably|comforting','Cần tính từ chỉ đôi giày đem lại cảm giác dễ chịu khi đi bộ. Comforting thường chỉ điều làm ai đó bớt lo buồn.'],
      ['link','a bottle of water','an umbrella','D','because|unless|although|and','Hai cụm danh từ cùng là đồ cần mang. Dùng and để nối chúng.'],
      ['phrase','called','if there is a storm','A','off|up|back|out','Call off an event là huỷ sự kiện. Cơn bão là lí do chuyến đi có thể bị huỷ.'],
      ['structure','streets','most tourists never visit','A','which|where|whose|who','Visit đã có chủ ngữ most tourists nhưng còn thiếu tân ngữ. Which thay cho streets; không dùng where chỉ vì streets là nơi chốn.'],
      ['verb','The older one','in 1960','D','took|has taken|is taking|was taken','One chỉ bức ảnh, tức vật được chụp. In 1960 đòi hỏi bị động quá khứ.'],
      ['verb','spent several minutes','the differences','C','to discuss|discuss|discussing|discussed','Spend time + V-ing. Discuss đã có nghĩa là thảo luận về, không cần thêm about.'],
      ['link','doors had changed','had stayed the same','B','because|but|so|if','Cửa thay đổi, biển hiệu vẫn như cũ. Hai ý đối lập nên nối bằng but.'],
      ['verb','encouraged us','a picture','D','take|taking|took|to take','Encourage someone to do something là động viên ai làm gì.'],
      ['meaning','a valuable record','','C','traffic|weather|history|transport','Ảnh lưu lại diện mạo khu phố qua thời gian, nên là tư liệu về lịch sử địa phương.'],
    ],
  },
  {
    title: 'English beyond the classroom',
    notice: `ENGLISH LUNCH CLUB
Would you like to speak English more ___? Join our club in Room 12. We meet once ___ week. You can practise speaking ___ students from other classes. Don’t worry about ___ mistakes during our games.`,
    passage: `A class in Hanoi started exchanging voice messages with a class overseas. The first message was a description of a school lunch. The students soon discovered that the same English word could have different ___ in different countries.

For example, one student described the chips she had eaten with her lunch. Her partner imagined thin slices of potato in a bag. ___, the speaker was talking about thick pieces of hot fried potato. Instead of ___ about who was right, they sent each other pictures.

The teacher asked the students ___ they had learnt from the exchange. Many said that it was useful to ask for an example ___ a word was unclear. They also learnt to pay attention ___ the situation in which a word was used.`,
    items: [
      ['form','speak English more','','D','confident|confidence|confide|confidently','Cần trạng từ bổ nghĩa cho speak. More confidently là tự tin hơn khi nói.'],
      ['article','once','week','A','a|an|some|many','Once a week là mỗi tuần một lần. Week bắt đầu bằng phụ âm /w/.'],
      ['prep','practise speaking','students from other classes','B','by|with|of|through','Practise speaking with someone là luyện nói cùng ai đó.'],
      ['phrase','worry about','mistakes','C','doing|taking|making|putting','Make mistakes là mắc lỗi. Sau giới từ about, make chuyển thành making.'],
      ['form','different','in different countries','D','mean|meaningful|meaningfully|meanings','Cần danh từ sau different. Những cách hiểu khác nhau của một từ là different meanings.'],
      ['link','thin slices of potato in a bag','thick pieces','C','Similarly|Therefore|However|For this reason','Người nghe hình dung lát mỏng, người nói lại muốn chỉ miếng dày. Hai hình ảnh tương phản.'],
      ['verb','Instead of','about who was right','B','argue|arguing|to argue|argued','Instead of + V-ing: thay vì tranh luận, hai bạn gửi ảnh để làm rõ.'],
      ['structure','asked the students','they had learnt','A','what|what did|which did|what had','Câu hỏi gián tiếp dùng từ hỏi + chủ ngữ + động từ. Đã có had learnt, không thêm did hay had trước they.'],
      ['link','ask for an example','a word was unclear','C','despite|during|when|so that','Khi một từ chưa rõ nghĩa thì hỏi ví dụ. When đi với mệnh đề a word was unclear.'],
      ['prep','pay attention','the situation','B','at|to|for|on','Pay attention to + danh từ là chú ý đến điều gì. To ở đây là giới từ.'],
    ],
  },
  {
    title: 'A garden for pollinators',
    notice: `GARDENING SUNDAY
Help us plant flowers that attract bees. The event is open ___ students and their families. We have only ___ pairs of gloves, so bring your own if possible. Each team must ___ care of one flower bed. Please work ___ to avoid damaging young plants.`,
    passage: `Our school garden used to look colourful in April, but there were very few flowers by July. A student ___ often watched bees noticed that their visits became less frequent in summer. She wondered whether the insects had enough food.

The gardening club chose several plants that flower at different times of year. Some bloom in early spring, ___ others do not open until late summer. The pupils also stopped ___ chemicals on the grass near the flower beds.

Since the project began, the club ___ more than ten kinds of bees in the garden. Members take photos instead of catching the insects. This makes it possible ___ them without causing harm. The students hope their small garden will encourage other schools to take ___ to protect local wildlife.`,
    items: [
      ['prep','is open','students and their families','B','by|to|of|from','Be open to somebody cho biết ai được tham gia. Không phải cặp from … to chỉ thời gian.'],
      ['amount','only','pairs of gloves','C','a little|much|a few|an amount of','Danh từ trung tâm pairs đếm được số nhiều. Only a few cho biết chỉ còn ít đôi.'],
      ['phrase','must','care of','D','do|get|make|take','Take care of là chăm sóc. Sau must dùng động từ nguyên mẫu.'],
      ['form','work','to avoid damaging','D','careless|careful|care|carefully','Cần trạng từ cho biết cách làm việc để tránh hại cây non. Carefully là một cách cẩn thận.'],
      ['structure','A student','often watched bees','C','whose|which|who|where','Chủ ngữ của watched là từ thay cho a student. Who thay cho người, không dùng which.'],
      ['link','early spring','late summer','B','because|while|unless|so that','While ở đây đối chiếu hai nhóm cây có mùa nở khác nhau, không phải nguyên nhân và kết quả.'],
      ['verb','stopped','chemicals','A','using|use|used|to using','Stop using là ngừng sử dụng. Nếu nói dừng một việc khác để dùng hoá chất thì phải là stop to use.'],
      ['verb','Since the project began','more than ten kinds','D','records|is recording|record|has recorded','Since + mốc bắt đầu gắn với kết quả tính đến nay. The club được xem là một tập thể số ít: has recorded.'],
      ['structure','makes it possible','them without causing harm','B','study|to study|studied|to studying','Make it possible to do something: việc chụp ảnh giúp nghiên cứu côn trùng mà không làm hại chúng.'],
      ['phrase','take','to protect local wildlife','A','action|part|place|care of','Take action to do something là hành động để đạt mục đích. Take part cần in và danh từ hoặc V-ing.'],
    ],
  },
  {
    title: 'A second life for old devices',
    notice: `DEVICE COLLECTION DAY
Have you got ___ old tablet that you no longer use? Bring it to the school hall ___ Friday, 18 October. Remember ___ your personal photos before handing it over. We also accept chargers, but we cannot take ___ batteries.`,
    passage: `Our class wanted to help children who did not have a computer at home. We collected used laptops from families in the neighbourhood. Some machines were too old to repair, but ___ of them needed only a new battery.

A technician showed us how to test the screens and keyboards. Then she checked that all personal information ___ from the devices before we passed them on. She also installed software ___ would help younger pupils practise reading.

We had expected to finish the job in a week. ___, finding the right parts took nearly a month. The wait was worth it: twelve children can now use a laptop for their schoolwork. The project taught us that it is often ___ to repair a device than to replace it, and that even a small team can make ___ of equipment that others no longer need.`,
    items: [
      ['article','got','old tablet','D','a|many|a few|an','Tablet số ít đếm được. Old bắt đầu bằng nguyên âm nên dùng an, không dựa vào âm đầu của tablet.'],
      ['prep','school hall','Friday, 18 October','C','in|at|on|during the','Thứ và ngày cụ thể đi với on. In October chỉ nói đến tháng.'],
      ['verb','Remember','your personal photos','B','removing|to remove|remove|removed','Remember to remove nhắc làm việc chưa làm. Remember removing là nhớ lại việc đã làm.'],
      ['form','cannot take','batteries','A','damaged|damage to|damagingly|damages','Cần từ bổ nghĩa cho batteries. Damaged batteries là pin đã bị hỏng.'],
      ['amount','Some machines','of them needed','C','much|a little|many|every','Them thay cho các máy tính đếm được số nhiều. Many of them là nhiều chiếc trong số đó.'],
      ['verb','personal information','from the devices','A','had been removed|had removed|were removing|have removed','Dữ liệu được xoá trước khi trao máy. Dùng bị động quá khứ hoàn thành had been removed.'],
      ['structure','software','would help','D','who|whose|where|that','Software là vật. Mệnh đề sau cần chủ ngữ cho would help, nên chọn that.'],
      ['link','in a week','nearly a month','B','For example|However|Similarly|In other words','Dự tính một tuần nhưng thực tế gần một tháng. However diễn tả sự trái ngược.'],
      ['structure','it is often','to repair a device than','A','cheaper|cheapest|as cheap|more cheaper','Có than nên cần so sánh hơn. Cheap là tính từ ngắn, dùng cheaper, không dùng more cheaper.'],
      ['phrase','make','of equipment','D','part|care|place|use','Make use of là tận dụng. Equipment không đếm được và không cần thêm s.'],
    ],
  },
  {
    title: 'A morning with a professional',
    notice: `CAREER TASTER DAY
Choose a workplace you would like to visit. You must get written ___ from a parent before the visit. There are only ten places ___ each group. Please ___ a list of questions in advance. Applications close ___ noon on Monday.`,
    passage: `When I visited a hotel, I expected to spend the morning watching the chef cook. Instead, she showed me a notebook ___ contained comments from guests. She explained that knowing what people wanted was just as important ___ preparing good food.

One guest had asked for a meal without nuts. The chef had to check every ingredient ___ she could be sure the meal was safe. She also made sure that the other cooks ___ exactly what to do. I began to understand how much the team depended on clear communication.

At school the next day, our teacher asked us to describe a skill we had not expected to see. I chose listening. ___ you want to understand a job, you need to watch someone doing it. Now I plan ___ more people about the less obvious parts of their jobs.`,
    items: [
      ['form','written','from a parent','C','permissive|permitted|permission|permitting','Written permission là sự cho phép bằng văn bản. Cần danh từ sau written.'],
      ['prep','ten places','each group','A','in|of|at|by','In each group nghĩa là trong mỗi nhóm. Câu cho biết số chỗ trong một nhóm.'],
      ['phrase','Please','a list of questions','D','do|put off|give up|make','Make a list là lập danh sách. In advance cho biết cần chuẩn bị trước.'],
      ['prep','close','noon on Monday','A','at|on|in|to','At noon là lúc giữa trưa. Trong cùng câu, on Monday chỉ ngày, không dùng on cho cả hai chỗ.'],
      ['structure','a notebook','contained comments','A','which|where|who|whose','Đại từ thay cho notebook làm chủ ngữ của contained. Where không thể làm chủ ngữ ở đây.'],
      ['structure','just as important','preparing good food','D','than|like|that|as','Cấu trúc so sánh bằng as + tính từ + as. Just nhấn mạnh mức ngang nhau.'],
      ['link','check every ingredient','she could be sure','B','despite|so that|unless|although','Việc kiểm tra nhằm bảo đảm an toàn. So that + mệnh đề diễn tả mục đích.'],
      ['verb','made sure that the other cooks','exactly what to do','C','knowing|to know|knew|knows','Sau that cần một mệnh đề đủ động từ. Câu chuyện được kể ở quá khứ nên dùng knew.'],
      ['link','','you want to understand a job','C','During|Despite|If|Because of','If nối điều kiện với việc cần làm. Sau during, despite và because of không đặt trực tiếp mệnh đề you want …'],
      ['verb','plan','more people','A','to interview|interviewing|interviewed|interviews','Plan + to V: người viết định phỏng vấn thêm nhiều người để hiểu công việc thực tế.'],
    ],
  },
];

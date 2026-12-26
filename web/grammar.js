// Each topic teaches a contrast, models it and then checks transfer in a new context.
const grammar = [
  {
    title: 'Các thì trong tiếng Anh', focus: 'Thói quen, hành động đang diễn ra và kết quả',
    rule: 'Vẽ một trục thời gian trước khi chia động từ. Việc lặp lại dùng hiện tại đơn; việc đang diễn ra dùng be + V-ing. Mốc quá khứ đã kết thúc dùng quá khứ đơn. Khi nhấn mạnh kết quả tới bây giờ, dùng have/has + phân từ hai.',
    example: 'I walk to school every day. Today I am taking the bus. I missed it yesterday, but I have already caught it today.',
    trap: 'While thường đặt bối cảnh đang diễn ra. Sự việc ngắn xen vào dùng quá khứ đơn. Nếu một việc đã xong trước mốc quá khứ khác, cân nhắc had + phân từ hai.',
    questions: [
      ['Mum ___ when the phone rang.', 'cooks|was cooking|has cooked|will cook', 'B', 'Điện thoại reo xen vào việc nấu ăn đang diễn ra: was cooking.'],
      ['I ___ my key yesterday.', 'lose|have lost|lost|am losing', 'C', 'Yesterday đã kết thúc, chọn quá khứ đơn của lose.'],
      ['By the time we arrived, the movie ___.', 'had started|starts|has started|will start', 'A', 'Phim đã bắt đầu trước lúc chúng tôi tới, nên dùng quá khứ hoàn thành.'],
    ],
  },
  {
    title: 'Hòa hợp chủ ngữ và động từ', focus: 'Tìm danh từ trung tâm',
    rule: 'Tạm che cụm giới từ và phần chen giữa hai dấu phẩy. Chủ ngữ còn lại quyết định động từ. Ở hiện tại đơn, ngôi ba số ít thường thêm -s; số nhiều dùng dạng gốc.',
    example: 'The box of photos belongs to Mai. The photos in the box belong to Mai.',
    trap: 'Each, everyone và every + danh từ số ít cần động từ số ít. Với either … or, khi hai vế khác số, động từ thường hòa hợp với vế gần hơn.',
    questions: [
      ['A list of names ___ on the wall.', 'are|were|have been|is', 'D', 'Chủ ngữ là a list, không phải names.'],
      ['Each of the boys ___ a bike.', 'has|have|are having|having', 'A', 'Each chỉ từng người, đi với has.'],
      ['Neither my teacher nor my classmates ___ here yet.', 'is|are|was|be', 'B', 'Classmates đứng sát động từ và là số nhiều.'],
    ],
  },
  {
    title: 'Giới từ', focus: 'Mốc thời gian, vị trí và cụm cố định',
    rule: 'Dùng at cho điểm giờ, on cho ngày cụ thể, in cho tháng, năm hay khoảng dài. Với nơi chốn: at là điểm, on là bề mặt, in là bên trong. Học cả cụm khi giới từ đi cùng động từ hoặc tính từ.',
    example: 'Meet me at the gate at seven on Friday. I’m interested in joining the tour.',
    trap: 'Sau giới từ dùng danh từ hoặc V-ing. Không dịch từng từ từ tiếng Việt: phụ thuộc vào là depend on.',
    questions: [
      ['The match starts ___ Saturday morning.', 'at|in|on|by the', 'C', 'Có thứ cụ thể nên dùng on, dù có morning.'],
      ['Your result depends ___ your effort.', 'for|on|from|of', 'B', 'Ghi nhớ cụm depend on.'],
      ['Lan is good ___ drawing.', 'for|to|with|at', 'D', 'Be good at + danh từ hoặc V-ing để nói về kĩ năng.'],
    ],
  },
  {
    title: 'Từ loại', focus: 'Danh từ, động từ, tính từ và trạng từ',
    rule: 'Quan sát vị trí chỗ trống trước khi dịch nghĩa. Sau mạo từ có thể có tính từ rồi danh từ. Động từ thường được bổ nghĩa bằng trạng từ. Sau be, seem, look khi miêu tả chủ ngữ dùng tính từ.',
    example: 'She gave a careful answer. She answered carefully. Her answer seems correct.',
    trap: 'Không phải mọi từ đuôi -ly đều là trạng từ. Friendly là tính từ. Fast vừa là tính từ vừa là trạng từ.',
    questions: [
      ['The children listened ___.', 'carefully|careful|care|careless', 'A', 'Cần trạng từ nói cách lắng nghe.'],
      ['The guide gave us some useful ___.', 'inform|informative|information|informed', 'C', 'Useful bổ nghĩa cho danh từ information.'],
      ['Our new neighbour seems ___.', 'friend|friendly|friendship|friends', 'B', 'Sau seems, dùng tính từ friendly để miêu tả người.'],
    ],
  },
  {
    title: 'Lượng từ', focus: 'Đếm được hay không đếm được?',
    rule: 'Dùng many, a few, few với danh từ đếm được số nhiều; much, a little, little với danh từ không đếm được. A lot of dùng được cho cả hai. A few và a little nhấn mạnh vẫn còn một ít.',
    example: 'We have a little time and a few ideas. We have little money, so the trip may have to wait.',
    trap: 'Few và little không có a thường hàm ý gần như không đủ. Dùng most students nhưng most of the students khi nói đến một nhóm xác định.',
    questions: [
      ['We only need ___ more chairs.', 'a little|much|a few|a bit of', 'C', 'Chairs đếm được số nhiều.'],
      ['There is very ___ water left. We need to buy more.', 'few|many|a few|little', 'D', 'Water không đếm được; very little nhấn mạnh sắp hết.'],
      ['___ the students in my class walk to school.', 'Most of|Most|Much of|Every', 'A', 'Có the trước nhóm xác định, cần most of.'],
    ],
  },
  {
    title: 'Mạo từ', focus: 'Giới thiệu, xác định và nói chung',
    rule: 'Dùng a/an cho một vật đếm được số ít chưa xác định; dùng the khi người nghe biết vật nào. Khi nói chung về cả loài hoặc chất liệu, thường bỏ mạo từ trước danh từ số nhiều hay không đếm được.',
    example: 'I found an umbrella near a bench. The umbrella was blue. Umbrellas are useful in July.',
    trap: 'Chọn theo âm đầu chứ không phải chữ cái: an hour bắt đầu bằng nguyên âm; a university bắt đầu bằng /j/.',
    questions: [
      ['We waited for ___ hour.', 'a|an|many|some', 'B', 'Hour có h câm, nên dùng an.'],
      ['Mai has a cat. ___ cat sleeps on her desk.', 'A|An|The|Không dùng mạo từ', 'C', 'Người đọc đã biết con mèo nào.'],
      ['___ rice is a staple food in many countries. (Nói chung)', 'Không dùng mạo từ|A|An|The', 'A', 'Rice không đếm được và ở đây không chỉ một loại gạo cụ thể.'],
    ],
  },
  {
    title: 'Cụm động từ', focus: 'Đọc cả cụm và đặt tân ngữ đúng chỗ',
    rule: 'Động từ ghép với tiểu từ có thể đổi hẳn nghĩa. Look up a word là tra từ, look after a child là trông trẻ. Thử thay cụm bằng một động từ đồng nghĩa rồi đọc lại câu.',
    example: 'Please turn off the fan. Please turn it off. We have run out of milk.',
    trap: 'Với cụm tách được, đại từ đứng giữa. Không tách look after hay run out of.',
    questions: [
      ['The light is still on. Please ___.', 'turn off it|turn it off|turn it up|turn on it', 'B', 'It phải đứng giữa turn và off.'],
      ['We have no paper left. We have ___ paper.', 'got on with|looked up|taken after|run out of', 'D', 'No paper left nghĩa là đã hết giấy.'],
      ['My grandparents ___ this recipe to my mother.', 'looked after|ran into|passed down|took off', 'C', 'Pass down là truyền từ thế hệ trước cho thế hệ sau.'],
    ],
  },
  {
    title: 'Danh động từ và động từ nguyên mẫu', focus: 'V-ing, to V hay V?',
    rule: 'Học động từ kèm dạng theo sau: enjoy, avoid, finish + V-ing; want, hope, decide + to V. Sau can, must, should dùng V nguyên mẫu. Sau giới từ dùng V-ing.',
    example: 'I stopped reading to answer the phone. Then I decided to finish reading the story.',
    trap: 'Stop doing là dừng việc đang làm. Stop to do là tạm dừng để làm việc khác. To trong look forward to là giới từ.',
    questions: [
      ['We look forward to ___ you.', 'meeting|meet|met|have met', 'A', 'To là giới từ trong cụm này nên cần meeting.'],
      ['They decided ___ the train.', 'taking|take|to take|took', 'C', 'Decide + to V diễn tả quyết định.'],
      ['You must ___ a helmet.', 'wearing|wear|to wear|wore', 'B', 'Sau must dùng V nguyên mẫu không to.'],
    ],
  },
  {
    title: 'So sánh', focus: 'Bằng, hơn, nhất và biến đổi song song',
    rule: 'Bằng nhau dùng as … as. So sánh hơn thường dùng -er hoặc more … than. So với cả nhóm dùng the + dạng nhất. Hai thay đổi cùng xảy ra dùng the + so sánh hơn, the + so sánh hơn.',
    example: 'This lane is narrower than ours. The faster we walk, the sooner we arrive.',
    trap: 'Không dùng more với faster. Less đi với lượng không đếm được, fewer đi với số vật đếm được.',
    questions: [
      ['This route is ___ than the old one.', 'shortest|more shorter|shorter|as short', 'C', 'Short là tính từ ngắn, thêm -er trước than.'],
      ['Of the four films, this is ___.', 'better|the best|good|best than', 'B', 'So với cả nhóm bốn phim: good → better → the best.'],
      ['The more we practise, ___ mistakes we make.', 'the less|fewer|the fewest|the fewer', 'D', 'Mistakes đếm được, hai vế đều cần the.'],
    ],
  },
  {
    title: 'Câu gián tiếp', focus: 'Đổi góc nhìn của người nói',
    rule: 'Khi kể lại bằng động từ quá khứ, thường lùi thì và điều chỉnh người, nơi, thời gian. Với câu hỏi Yes/No dùng if hoặc whether. Câu hỏi có từ để hỏi giữ từ đó và trở về trật tự chủ ngữ + động từ.',
    example: '“Are you ready?” Mai asked me. → Mai asked me if I was ready.',
    trap: 'Không giữ do/does/did của câu hỏi trực tiếp. Mệnh lệnh và lời nhắc dùng tell/ask/remind + người + (not) to V.',
    questions: [
      ['She asked me where ___.', 'did I live|I lived|do I live|lived I', 'B', 'Câu hỏi gián tiếp không đảo trợ động từ.'],
      ['“Can you swim?” → He asked me ___ I could swim.', 'whether|that|what|who', 'A', 'Đây là câu hỏi có thể trả lời Yes hoặc No.'],
      ['“Don’t run!” → The coach told us ___.', 'don’t run|not run|not to run|to not running', 'C', 'Tell + người + not to V cho mệnh lệnh phủ định.'],
    ],
  },
  {
    title: 'Câu ước ở hiện tại', focus: 'Từ thực tế đến điều mong muốn',
    rule: 'Xác định thực tế rồi diễn đạt điều trái lại: wish + chủ ngữ + quá khứ đơn. Dạng quá khứ ở đây chỉ tính giả định, không chỉ thời gian. Với khả năng, can đổi thành could.',
    example: 'I live far away. → I wish I lived closer. I can’t swim. → I wish I could swim.',
    trap: 'Trong bài thi trang trọng thường dùng were cho mọi ngôi. Tránh đổi nhầm ý phủ định: đang thiếu thời gian thì ước có nhiều hơn.',
    questions: [
      ['I wish I ___ more free time now.', 'have|will have|had|am having', 'C', 'Điều ước trái hiện tại cần had.'],
      ['I can’t skate. I wish I ___ skate.', 'can|could|will|must', 'B', 'Could diễn tả khả năng mà người nói ước có.'],
      ['The park is far away. I wish it ___ so far away.', 'weren’t|isn’t|doesn’t|won’t be', 'A', 'Đảo ý từ ở xa sang không ở xa; dùng weren’t.'],
    ],
  },
  {
    title: 'Câu bị động', focus: 'Đổi trọng tâm từ người làm sang vật chịu tác động',
    rule: 'Đưa tân ngữ lên đầu. Giữ thì của câu bằng cách chia be, rồi thêm phân từ hai. Thêm by + người thực hiện nếu thông tin ấy quan trọng.',
    example: 'They repaired the bridge. → The bridge was repaired. They will reopen it. → It will be reopened.',
    trap: 'Dùng chủ ngữ mới để chia be. Sau động từ khuyết thiếu phải có be: must be checked.',
    questions: [
      ['These bowls ___ in Bát Tràng every year.', 'make|is made|made|are made', 'D', 'Bowls số nhiều; every year chỉ hiện tại đơn.'],
      ['This school ___ in 1998.', 'was built|built|has built|is building', 'A', 'Mốc 1998 cần quá khứ đơn. Build có phân từ built.'],
      ['All forms must ___ by Friday.', 'return|be returned|returned|be returning them', 'B', 'Forms là vật được trả lại, dùng must be + phân từ.'],
    ],
  },
  {
    title: 'Mệnh đề quan hệ', focus: 'Người, vật, nơi chốn và sở hữu',
    rule: 'Nhìn danh từ đứng trước và vị trí thiếu phía sau. Who thay người; which thay vật; whose đứng trước danh từ chỉ sở hữu. Where diễn đạt nơi hành động diễn ra.',
    example: 'The girl whose bike broke down called me. The shop where we met was closed.',
    trap: 'Trong mệnh đề bổ sung giữa dấu phẩy không dùng that. Phân biệt the town which I visited (thiếu tân ngữ) và the town where I lived (thiếu nơi chốn).',
    questions: [
      ['My aunt, ___ lives in Hue, is a chef.', 'that|who|where|whose', 'B', 'Aunt chỉ người. Sau dấu phẩy dùng who chứ không dùng that.'],
      ['I know a boy ___ sister plays chess.', 'who|which|whose|whom', 'C', 'Sister là chị hoặc em của cậu bé: whose sister.'],
      ['This is the room ___ we first met.', 'where|who|whose|what', 'A', 'We first met đã đủ chủ ngữ và động từ, thiếu nơi chốn.'],
    ],
  },
  {
    title: 'Câu điều kiện', focus: 'Khả năng có thật và giả định',
    rule: 'Việc có thể xảy ra: if + hiện tại đơn, will/can + V hoặc mệnh lệnh. Giả định khó xảy ra hay trái hiện tại: if + quá khứ đơn, would/could + V. Giả định trái quá khứ: if + had + phân từ, would have + phân từ.',
    example: 'If it rains, we will stay in. If I lived closer, I would walk to school.',
    trap: 'Unless đã có nghĩa if … not. Đừng thêm not nếu muốn giữ nguyên ý phủ định đó.',
    questions: [
      ['If the weather ___ fine tomorrow, we will go hiking.', 'is|will be|was|would be', 'A', 'Dù có tomorrow, vế if loại 1 chia hiện tại đơn.'],
      ['If I were you, I ___ the teacher for help.', 'ask|will ask|would ask|asked', 'C', 'If I were you là mẫu giả định dùng để khuyên.'],
      ['Unless you hurry, you will be late. = If you ___, you will be late.', 'hurry|will hurry|hurried|don’t hurry', 'D', 'Unless you hurry tương đương if you don’t hurry.'],
    ],
  },
  {
    title: 'Câu hỏi đuôi', focus: 'Xác định trợ động từ, dấu và đại từ',
    rule: 'Khi hỏi để xác nhận, mệnh đề khẳng định thường có đuôi phủ định và ngược lại. Dùng lại trợ động từ hoặc be. Nếu không có, mượn do/does/did. Đổi chủ ngữ thành đại từ.',
    example: 'Your friends arrived early, didn’t they? Hoa isn’t here, is she?',
    trap: 'Never và hardly đã mang nghĩa phủ định. Nhớ hai ngoại lệ: I am …, aren’t I? và Let’s …, shall we?',
    questions: [
      ['You live near here, ___?', 'aren’t you|don’t you|are you|do you', 'B', 'Live là động từ thường, chủ ngữ you dùng don’t you.'],
      ['He never eats here, ___?', 'does he|doesn’t he|is he|isn’t he', 'A', 'Never khiến vế chính phủ định nên đuôi khẳng định.'],
      ['Let’s go for a walk, ___?', 'do we|will you|shall we|don’t we', 'C', 'Let’s là lời rủ cùng làm, đuôi là shall we.'],
    ],
  },
  {
    title: 'Đảo ngữ', focus: 'Nhấn mạnh bằng cách đưa từ phủ định lên đầu',
    rule: 'Khi never, rarely hoặc một cụm hạn định như only then đứng đầu để nhấn mạnh, đặt trợ động từ trước chủ ngữ. Nếu chưa có trợ động từ, thêm do/does/did và dùng động từ chính dạng gốc.',
    example: 'I have never seen such a view. → Never have I seen such a view. Only then did I understand.',
    trap: 'Với Only when …, chỉ đảo mệnh đề chính. Không đảo khi only bổ nghĩa cho chủ ngữ: Only Minh knew the answer.',
    questions: [
      ['Never ___ such a quiet street before.', 'I have seen|have I seen|I seen|did I saw', 'B', 'Never đứng đầu nên have đứng trước I.'],
      ['Only then ___ the mistake.', 'she noticed|did she noticed|she did notice|did she notice', 'D', 'Did đứng trước she, notice trở về nguyên mẫu.'],
      ['Only when the bus arrived ___ the sign.', 'I saw|did I saw|did I see|I did see', 'C', 'Giữ nguyên the bus arrived; đảo did I see ở mệnh đề chính.'],
    ],
  },
];

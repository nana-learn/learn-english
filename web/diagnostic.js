// An original transfer test. Same group sizes and order as the local 019
// edition, with different scenarios. This is not a forecast or an official test.
const diagnosticPaper = [
  {type:'stress',questions:[
    ['Trọng âm chính','pottery|museum|festival|exercise','B','Mu-SE-um nhấn âm hai. POT-ter-y, FES-ti-val và EX-er-cise nhấn âm đầu. Đừng dựa vào độ dài từ.'],
    ['Trọng âm chính','celebration|information|invitation|traditional','D','Tra-DI-tion-al nhấn âm hai. Cel-e-BRA-tion, in-for-MA-tion và in-vi-TA-tion nhấn âm ba. Đếm từ trái sang.'],
  ]},
  {type:'equivalent',questions:[
    ['It is not necessary for visitors to print their tickets.',
      'Visitors must not print their tickets.|Visitors are not allowed to use printed tickets.|Visitors do not have to print their tickets.|Visitors cannot enter without a printed ticket.','C',
      'Not necessary nghĩa là không bắt buộc. Must not và not allowed là cấm, còn cannot enter without lại biến việc in vé thành bắt buộc.'],
    ['The last time we held a street festival was three years ago.',
      'We haven’t held a street festival for three years.|We have held a street festival every year for three years.|We started holding street festivals three years ago.|We didn’t hold a street festival three years ago.','A',
      'Lần gần nhất cách đây ba năm nên từ đó đến nay không tổ chức lần nào: haven’t held … for three years. Câu D lại phủ định chính lần tổ chức đó.'],
  ]},
  {type:'notice',passage:`SATURDAY REPAIR WORKSHOP
Want to give an old notebook a new cover? Join our workshop (5) ___ the afternoon of 15 March. Please bring a notebook and (6) ___ pair of scissors. We will provide the paper and glue.

To (7) ___ part, register at the school office before Thursday. For further (8) ___, email the art club.`, clues:[
    ['prep','workshop','the afternoon of 15 March'],['article','a notebook and','pair of scissors'],
    ['phrase','To','part'],['form','For further','email the art club'],
  ], questions:[
    ['(5)','in|on|at|to','B','The afternoon of 15 March là buổi chiều của một ngày cụ thể nên dùng on. In the afternoon chỉ buổi chiều nói chung.'],
    ['(6)','a|an|many|a few','A','Danh từ trung tâm pair ở số ít, bắt đầu bằng /p/. Scissors có dạng số nhiều nhưng nằm sau of.'],
    ['(7)','make|get|do|take','D','Take part là tham gia. Sau to chỉ mục đích dùng động từ nguyên mẫu.'],
    ['(8)','inform|informative|information|informatively','C','For further information là để biết thêm thông tin. Cần danh từ, không phải tính từ informative.'],
  ]},
  {type:'reading',passage:`When Linh joined a design project at a park in Hanoi, she expected to draw a colourful map. The park already had a large map near the main entrance. However, the team wanted to make it easier for visitors with limited sight to find their way around.

The students first invited three visitors who were blind to walk through the park with them. [They] asked the visitors which places were difficult to find. All three mentioned a small bridge where two paths met. Although the paths looked different, they felt exactly the same under a walking stick.

Back at school, Linh’s team built a small model of the park. They used string for paths and pieces of rough cloth for buildings so that people could feel the difference. Their first model included every tree and bench, but the visitors found it [confusing]. There were so many objects that it was hard to follow the paths with a finger.

After listening to this feedback, the team removed most of the objects but kept the bridge. They also added a short key to explain the different materials. The new model was much [simpler], and all three visitors could use it to plan a route. Linh discovered that a useful design sometimes comes from leaving things out.`, questions:[
    ['What was the main aim of the project?',
      'To attract artists to a park in Hanoi|To replace all the paths in the park|To help people with poor sight get around the park|To teach visitors how to draw colourful maps','C',
      'However chuyển từ điều Linh tưởng sang mục đích thật. Limited sight tương ứng với poor sight, find their way around tương ứng với get around.'],
    ['The word “[They]” in paragraph 2 refers to ___.','the students|the three visitors|the park workers|the two paths','A',
      'Chủ ngữ câu trước là the students. Ở câu sau, the visitors là người được hỏi, không phải người đặt câu hỏi.'],
    ['Why did the visitors mention the bridge?',
      'The bridge was too narrow to cross.|The paths there were hard to tell apart by touch.|There was no map at the entrance.|A bench blocked one of the paths.','B',
      'Hai con đường trông khác nhau nhưng cho cảm giác giống hệt dưới gậy. B diễn đạt lại bằng hard to tell apart by touch.'],
    ['The word “[confusing]” in paragraph 3 is CLOSEST in meaning to ___.',
      'expensive to make|easy to carry|pleasant to touch|difficult to understand','D',
      'Câu sau giải thích quá nhiều vật cản khiến người dùng khó lần theo đường đi. Confusing là gây khó hiểu, không phải đắt tiền.'],
    ['The word “[simpler]” in paragraph 4 is OPPOSITE in meaning to ___.',
      'more complicated|less expensive|more useful|easier','A',
      'Simpler là đơn giản hơn. Đề hỏi trái nghĩa, nên chọn more complicated. Easier là từ gần nghĩa.'],
    ['What can be inferred from the last paragraph?',
      'Visitors preferred a model with every possible detail.|The team stopped using different materials.|The visitors’ comments helped the team improve the model.|Linh decided that all parks should remove their benches.','C',
      'Nhóm nghe góp ý, bớt chi tiết và thêm chú giải. Sau đó cả ba người đều dùng được mô hình. Bớt vật trên mô hình không có nghĩa là dỡ ghế trong công viên.'],
  ]},
  {type:'language',questions:[
    ['People who live in the same neighbourhood are often called local ___.','passengers|residents|customers|tourists','B','Residents là cư dân sống tại một nơi. Passengers và customers chỉ vai trò khi đi lại hoặc mua hàng.'],
    ['The teacher gave us some useful ___ on how to organise our notes.','advise|advises|advisable|advice','D','Sau some useful cần danh từ. Advice là lời khuyên, không đếm được. Advise là động từ.'],
    ['If you want to understand the message, ___ attention to the words before and after the gap.','pay|paying|to pay|paid','A','Vế chính đưa ra lời hướng dẫn nên bắt đầu bằng động từ nguyên mẫu. Pay attention to nghĩa là chú ý đến.'],
    ['An: “I’m sorry I forgot to return your dictionary.”\nMai: “___”',
      'You’re welcome. I like it too.|I’d love to borrow it from you.|That’s all right. Just bring it tomorrow.|Congratulations on finding it!','C',
      'Mai là người cho mượn. That’s all right đáp lại lời xin lỗi, rồi Just bring it tomorrow đưa ra cách giải quyết.'],
    ['We had to ___ the outdoor concert until the following weekend because of heavy rain.','turn down|get on with|run out of|put off','D','Until the following weekend cho biết buổi hoà nhạc được hoãn. Put off là hoãn; turn down là từ chối.'],
    ['My grandparents ___ this tea shop in 1998, and they ___ it ever since.','opened – have run|open – ran|have opened – run|opened – are running','A','In 1998 là thời điểm đã kết thúc. Ever since nối việc quản lí quán từ đó đến nay: have run, với phân từ run.'],
    ['The museum encourages visitors ___ questions during the tour.','ask|asking|to ask|asked','C','Encourage someone to do something là khuyến khích ai làm gì. Phân biệt với let someone do something.'],
    ['The more carefully you plan your route, ___ time you waste looking for directions.','the fewer|the less|less than|the least','B','Cấu trúc so sánh kép cần the ở cả hai vế. Time là thời lượng không đếm được nên dùng less thay vì fewer.'],
  ]},
  {type:'cues',questions:[
    ['The girl / father / teach / us / last year / now / live / nearby.',
      'The girl who father taught us last year now lives nearby.|The girl whose father teaches us last year now lives nearby.|The girl whose father taught us last year now live nearby.|The girl whose father taught us last year now lives nearby.','D',
      'Whose đứng trước father để chỉ sở hữu. Last year cần taught, còn động từ chính theo the girl và now nên dùng lives.'],
    ['Although / it / rain / heavily / yesterday / we / manage / reach / station / on time.',
      'Although it rained heavily yesterday, we managed to reach the station on time.|Although it rained heavily yesterday, but we managed to reach the station on time.|Although it rains heavily yesterday, we managed to reach the station on time.|Although it rained heavily yesterday, we managed reaching the station on time.','A',
      'Yesterday yêu cầu quá khứ. Không thêm but khi đã có although. Manage đi với to V, còn reach có tân ngữ trực tiếp.'],
  ]},
  {type:'order',passage:'Our class wanted to find out which part of the school day was the noisiest. First, we agreed on three times to take measurements. (25) ___ (26) ___',
    clues:{kind:'middle',hint:'Tìm mốc đo, cách ghi số liệu rồi mới so sánh và rút ra kết quả.',links:[
      ['a reading at each of these times','all the readings','Phải ghi đủ các số đo trước khi đem so sánh.'],
      ['compared all the readings','This comparison','This comparison chỉ việc so sánh vừa nêu.'],
    ]},questions:[
      ['Choose the sentence that best completes the first part of the text.',
        'The number of students in our class changes every year.|There was no need to measure anything at all.|Finally, the school decided to build a new classroom.|These were just before the first lesson, during the morning break and after the last lesson.','D',
        'These thay cho three times. Câu D liệt kê đúng ba thời điểm và chuẩn bị cho each of these times ở phần sau.'],
      ['Put the sentences in order to finish the text.\na. We then compared all the readings in a chart.\nb. This comparison showed that the morning break was the loudest period.\nc. Next, we used the same device to record a reading at each of these times for a week.',
        'a – c – b|c – a – b|b – a – c|c – b – a','B',
        'Ghi số đo ở các thời điểm đã chọn (c), so sánh trên biểu đồ (a), rồi kết luận từ phép so sánh (b).'],
    ]},
  {type:'sound',questions:[
    ['Phần gạch chân','s[i]gn|w[i]ld|br[i]dge|cl[i]mb','C','Bridge có /ɪ/ ngắn. Sign, wild và climb có âm đôi /aɪ/. Chỉ so sánh chữ i được gạch chân.'],
    ['Phần gạch chân','need[ed]|paint[ed]|visit[ed]|repair[ed]','D','Repair kết thúc bằng âm hữu thanh nên -ed đọc /d/. Ba từ gốc kia tận cùng bằng /t/ hoặc /d/ nên thêm âm tiết /ɪd/.'],
  ]},
  {type:'cloze',passage:`A DIFFERENT KIND OF SCHOOL SHOP
At the end of each school year, a lot of students buy new uniforms. Some of their old ones are still in excellent condition. Last June, a group of parents decided to open a small shop (29) ___ families could exchange uniforms instead of throwing them away.

Before the shop opened, volunteers washed the clothes and sorted them by size. (30) ___ made it easy for visitors to find what they needed. The volunteers also checked each item (31) ___ and repaired any loose buttons.

At first, the parents expected only a few people to come. (32) ___, by the end of the first morning, over a hundred items had found new owners. The shop now opens once a month. It allows families (33) ___ money and helps the school cut down (34) ___ waste at the same time.`,clues:[
    ['structure','a small shop','families could exchange uniforms'],['structure','sorted them by size','made it easy'],['form','checked each item','repaired any loose buttons'],
    ['link','only a few people','over a hundred items'],['verb','allows families','money'],['phrase','cut down','waste'],
  ],questions:[
    ['(29)','where|which|who|whose','A','Families could exchange uniforms đã đủ chủ ngữ và tân ngữ. Cần trạng từ quan hệ where chỉ địa điểm diễn ra hoạt động.'],
    ['(30)','Them|Their|This|Themselves','C','This chỉ cả việc phân loại theo cỡ ở câu trước. Them là tân ngữ, their phải có danh từ theo sau.'],
    ['(31)','care|carefully|careful|careless','B','Từ cần điền bổ nghĩa cho hành động checked nên là trạng từ carefully. Không dùng tính từ careful.'],
    ['(32)','For example|Similarly|In other words|However','D','Dự đoán ít người đến tương phản với thực tế hơn một trăm món đồ được trao đi. However diễn tả sự bất ngờ đó.'],
    ['(33)','to save|saving|save|saved','A','Allow + người + to V: giúp các gia đình có thể tiết kiệm tiền.'],
    ['(34)','off|on|up|away','B','Cut down on waste là giảm lượng rác thải. Cần đọc cả ba từ trong cụm động từ.'],
  ]},
  {type:'signs',questions:[
    ['SPORTS HALL\nThe main entrance is closed until noon. Please use the side door this morning.\n\nWhat does the notice mean?',
      'The sports hall is closed all day.|Visitors can enter through a different door before noon.|Only staff can use the side door this morning.|Visitors must leave the sports hall by noon.','B',
      'Chỉ lối vào chính đóng đến trưa. Use the side door vẫn cho phép khách vào bằng cửa bên, không phải đóng cả nhà thi đấu.'],
    ['Hi Anna, our rehearsal is still on Friday at four. Could you bring the music sheets instead of the speakers? The hall already has a sound system. — Nam\n\nWhat does Nam want Anna to do?',
      'Move the rehearsal to a different day.|Bring some speakers as well as the music sheets.|Take the music sheets to the rehearsal but leave the speakers behind.|Check whether the hall has a sound system.','C',
      'Instead of nghĩa là thay vì. Nam cần bản nhạc, không cần loa. Still xác nhận thời gian không đổi, còn hệ thống âm thanh đã có sẵn.'],
  ]},
  {type:'fill',passage:`THE SCHOOL SEED BANK
In September, our gardening club started a seed bank. The idea was simple: pupils could borrow seeds, grow vegetables and (37) ___. Another group could then borrow those seeds the following season.

At first, our records contained only the name of each plant, (38) ___. For example, some pupils did not know how much sunlight their beans needed. To solve this problem, we asked experienced gardeners to write short notes. (39) ___. Now every packet comes with advice on light, soil and water.

Last month a nearby school asked for help setting up its own seed bank. (40) ___. The teachers there have already used our examples to prepare their first packets.`,
    choices:['We sent them copies of our notes and a few sample packets','but that was not enough information for beginners','We printed these instructions on small cards and attached them to the packets','return some seeds from their new plants'],
    questions:[
      ['(37)',null,'D','Sau borrow và grow cần thêm động từ nguyên mẫu song song: return. Those seeds ở câu sau chỉ hạt được trả lại.'],
      ['(38)',null,'B','Only the name cho thấy thông tin còn ít. Câu sau nêu một ví dụ người mới trồng cây không biết cây cần bao nhiêu ánh sáng.'],
      ['(39)',null,'C','These instructions nhắc lại short notes. Việc gắn thẻ vào gói hạt giải thích vì sao mỗi gói hiện có hướng dẫn.'],
      ['(40)',null,'A','Them chỉ trường vừa nhờ giúp. Copies và sample packets là các ví dụ mà giáo viên trường đó sử dụng ở câu sau.'],
    ]},
];

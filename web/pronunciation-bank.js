// Original four-question sets. Each word pairs spelling with a broad UK IPA model.
// Sound: brackets identify the tested letters and sound ([] = silent).
// Stress: hyphens are visual spelling cues; dots separate the model syllables.
// The position of ˈ, never the secondary mark ˌ, determines the primary stress.
const pronunciationSets = [
  {
    title: 'Âm cuối và âm tiết', focus: '-ed · ea · Nhấn âm đầu hay âm sau',
    sound: [
      ['t d ɪd', 'kick[ed] kɪk[t]', 'miss[ed] mɪs[t]', 'wait[ed] ˈweɪt[ɪd]', 'wash[ed] wɒʃ[t]',
        'Đọc từ gốc trước: wait kết thúc bằng /t/ nên thêm một âm tiết /ɪd/. Sau /k/, /s/ và /ʃ/, đuôi -ed chỉ đọc /t/.'],
      ['e iː eɪ', 'h[ea]vy ˈh[e]vi', 'b[ea]ch b[iː]tʃ', 'l[ea]f l[iː]f', 'dr[ea]m dr[iː]m',
        'Trong heavy, ea có âm /e/ như trong bed. Ba từ kia có /iː/ như trong see. Đừng suy cách đọc từ hai chữ ea.'],
    ],
    stress: [
      ['win-dow ˈwɪn.dəʊ', 'mar-ket ˈmɑː.kɪt', 'pic-nic ˈpɪk.nɪk', 'a-gree ə.ˈɡriː',
        'Agree bắt đầu bằng âm yếu /ə/, nhấn vào gree. Ba từ còn lại đều nhấn âm đầu.'],
      ['de-li-cious dɪ.ˈlɪʃ.əs', 'yes-ter-day ˈjes.tə.deɪ', 'im-por-tant ɪm.ˈpɔː.tənt', 'ex-pen-sive ɪk.ˈspen.sɪv',
        'Yesterday nhấn vào yes. Phần day có nguyên âm đôi nhưng không mang trọng âm chính. Ba từ kia nhấn âm thứ hai.'],
    ],
  },
  {
    title: 'Đuôi số nhiều và nguyên âm', focus: '-s · oo · Nhịp hai và ba âm tiết',
    sound: [
      ['s z ɪz', 'key[s] kiː[z]', 'map[s] mæp[s]', 'dog[s] dɒɡ[z]', 'train[s] treɪn[z]',
        'Map kết thúc bằng /p/ vô thanh nên thêm /s/. Sau nguyên âm /iː/ và các âm hữu thanh /ɡ/, /n/, đuôi đọc /z/.'],
      ['uː ʊ ʌ', 'b[oo]k b[ʊ]k', 'g[oo]d ɡ[ʊ]d', 'w[oo]d w[ʊ]d', 'sp[oo]n sp[uː]n',
        'Spoon có /uː/ như moon. Book, good và wood có /ʊ/ ngắn hơn và môi thả lỏng hơn.'],
    ],
    stress: [
      ['vil-lage ˈvɪl.ɪdʒ', 'be-gin bɪ.ˈɡɪn', 'ar-rive ə.ˈraɪv', 'en-joy ɪn.ˈdʒɔɪ',
        'Village nhấn âm đầu. Begin, arrive và enjoy nhấn âm thứ hai. Không phải cứ có hai âm tiết thì đều nhấn âm đầu.'],
      ['cal-en-dar ˈkæl.ən.də', 'man-a-ger ˈmæn.ɪ.dʒə', 'en-gi-neer ˌen.dʒɪ.ˈnɪə', 'pas-sen-ger ˈpæs.ən.dʒə',
        'Engineer có nhấn phụ ở en (ˌ) nhưng nhấn chính ở neer (ˈ). Chỉ so sánh nhấn chính: ba từ kia nhấn âm một.'],
    ],
  },
  {
    title: 'Chữ h và chữ a', focus: 'Âm câm · /æ/ và /eɪ/ · Từ bốn âm tiết',
    sound: [
      ['h ∅', '[h]onest []ˈɒnɪst', '[h]our []aʊə', '[h]onour []ˈɒnə', '[h]abit ˈ[h]æbɪt',
        'Habit có luồng hơi /h/ ở đầu. Honest, hour và honour bắt đầu bằng nguyên âm khi đọc, dù đều viết h ở đầu.'],
      ['æ eɪ ə', 'tr[a]ffic ˈtr[æ]fɪk', 'pl[a]stic ˈpl[æ]stɪk', 'd[a]nger ˈd[eɪ]ndʒə', 'c[a]mpus ˈk[æ]mpəs',
        'Trong danger, a có âm đôi /eɪ/. Trong traffic, plastic và campus, a đều có âm /æ/ như cat.'],
    ],
    stress: [
      ['dis-tance ˈdɪs.təns', 'ho-tel həʊ.ˈtel', 'cul-ture ˈkʌl.tʃə', 'mu-sic ˈmjuː.zɪk',
        'Hotel nhấn vào tel. Ba danh từ còn lại nhấn âm đầu. Hotel là ví dụ cho thấy không thể chỉ dựa vào từ loại.'],
      ['i-den-ti-ty aɪ.ˈden.tə.ti', 'com-mu-ni-ty kə.ˈmjuː.nə.ti', 'ed-u-ca-tion ˌedʒ.ʊ.ˈkeɪ.ʃən', 'a-bil-i-ty ə.ˈbɪl.ə.ti',
        'Đếm từ trái sang. Education nhấn ca, âm ba. Ba từ kết thúc bằng -ity ở đây đều nhấn âm hai.'],
    ],
  },
  {
    title: 'Âm mạnh và âm yếu', focus: 'ch · /ə/ không nhấn · -ic và -tion',
    sound: [
      ['tʃ k ʃ', '[ch]emistry ˈ[k]emɪstri', '[ch]eese [tʃ]iːz', '[ch]icken ˈ[tʃ]ɪkɪn', '[ch]eap [tʃ]iːp',
        'Chemistry bắt đầu bằng /k/. Ba từ kia bắt đầu bằng /tʃ/. Cùng là ch đứng trước e hoặc i vẫn có thể đọc khác nhau.'],
      ['æ eɪ ə', 'h[a]ppy ˈh[æ]pi', 'sof[a] ˈsəʊf[ə]', 'tr[a]vel ˈtr[æ]vəl', 'c[a]ndle ˈk[æ]ndəl',
        'Chữ a cuối sofa ở âm tiết không nhấn nên đọc nhẹ /ə/. Chữ a được gạch trong ba từ kia nằm ở âm tiết nhấn và đọc /æ/.'],
    ],
    stress: [
      ['an-i-mal ˈæn.ɪ.məl', 'e-lec-tric ɪ.ˈlek.trɪk', 'fan-tas-tic fæn.ˈtæs.tɪk', 'ath-let-ic æθ.ˈlet.ɪk',
        'Fantastic, electric và athletic đều nhấn ngay trước -ic, tức âm hai. Animal nhấn âm đầu.'],
      ['in-for-ma-tion ˌɪn.fə.ˈmeɪ.ʃən', 'cel-e-bra-tion ˌsel.ə.ˈbreɪ.ʃən', 'in-vi-ta-tion ˌɪn.vɪ.ˈteɪ.ʃən', 'dis-cov-er-y dɪ.ˈskʌv.ər.i',
        'Ba từ kết thúc bằng -tion có nhấn chính ở âm ba. Discovery nhấn cov ở vị trí thứ hai, dù cũng có bốn âm tiết.'],
    ],
  },
  {
    title: 'Chữ viết dễ đánh lừa', focus: '-ed sau âm hữu thanh · k câm · -eer',
    sound: [
      ['t d ɪd', 'play[ed] pleɪ[d]', 'clean[ed] kliːn[d]', 'call[ed] kɔːl[d]', 'laugh[ed] lɑːf[t]',
        'Laugh kết thúc bằng âm /f/, không phải âm của chữ h. Sau /f/ đuôi đọc /t/. Sau /eɪ/, /n/ và /l/ đuôi đọc /d/.'],
      ['k ∅', '[k]ite [k]aɪt', '[k]nee []niː', '[k]nife []naɪf', '[k]nock []nɒk',
        'Trong cụm kn ở đầu knee, knife và knock, k câm. Kite có /k/ bật ra trước /aɪ/.'],
    ],
    stress: [
      ['ho-li-day ˈhɒl.ə.deɪ', 'vol-un-teer ˌvɒl.ən.ˈtɪə', 'en-er-gy ˈen.ə.dʒi', 'el-e-phant ˈel.ɪ.fənt',
        'Volunteer nhấn chính ở teer, âm cuối. Đừng chọn âm đầu chỉ vì thấy dấu nhấn phụ ˌ. Ba từ khác nhấn chính ở âm một.'],
      ['a-void ə.ˈvɔɪd', 'im-prove ɪm.ˈpruːv', 'pre-fer prɪ.ˈfɜː', 'of-fer ˈɒf.ə',
        'Offer nhấn âm một còn prefer nhấn âm hai. Đọc cả từ, không nhóm hai từ chỉ vì chúng cùng kết thúc bằng fer.'],
    ],
  },
  {
    title: 'Thêm chữ hay thêm âm?', focus: '-es · ow · Nhịp của từ ba âm tiết',
    sound: [
      ['s z ɪz', 'bus[es] ˈbʌs[ɪz]', 'watch[es] ˈwɒtʃ[ɪz]', 'potato[es] pəˈteɪtəʊ[z]', 'box[es] ˈbɒks[ɪz]',
        'Potato kết thúc bằng nguyên âm /əʊ/ nên chỉ thêm /z/. Bus, watch và box kết thúc bằng /s/ hoặc /tʃ/ nên thêm một âm tiết /ɪz/.'],
      ['aʊ əʊ', 'sn[ow] sn[əʊ]', 't[ow]n t[aʊ]n', 'gr[ow] ɡr[əʊ]', 'sh[ow] ʃ[əʊ]',
        'Town có /aʊ/ như trong house. Snow, grow và show kết thúc bằng /əʊ/ theo giọng Anh mẫu.'],
    ],
    stress: [
      ['pro-tec-tion prə.ˈtek.ʃən', 'pol-lu-tion pə.ˈluː.ʃən', 'in-ven-tion ɪn.ˈven.ʃən', 'fes-ti-val ˈfes.tɪ.vəl',
        'Festival nhấn âm đầu. Ở ba từ còn lại, âm ngay trước -tion là âm thứ hai và mang nhấn chính.'],
      ['un-der-stand ˌʌn.də.ˈstænd', 'dif-fi-cult ˈdɪf.ɪ.kəlt', 'won-der-ful ˈwʌn.də.fəl', 'cus-tom-er ˈkʌs.tə.mə',
        'Understand nhấn chính vào stand, không phải un. Difficult, wonderful và customer đều nhấn âm đầu.'],
    ],
  },
  {
    title: 'Nghe độ rung của âm', focus: 'th · i · Từ hai và bốn âm tiết',
    sound: [
      ['θ ð', '[th]ink [θ]ɪŋk', '[th]ose [ð]əʊz', '[th]ank [θ]æŋk', '[th]in [θ]ɪn',
        'Đặt nhẹ tay lên cổ khi đọc chậm. Those có /ð/ hữu thanh, còn think, thank và thin có /θ/ vô thanh.'],
      ['ɪ iː aɪ', 'cl[i]mate ˈkl[aɪ]mət', 'r[i]ver ˈr[ɪ]və', 'v[i]sit ˈv[ɪ]zɪt', 'd[i]nner ˈd[ɪ]nə',
        'Chữ i trong climate có âm đôi /aɪ/. Trong ba từ còn lại, chữ i gạch chân có âm ngắn /ɪ/.'],
    ],
    stress: [
      ['for-get fə.ˈɡet', 'ex-plain ɪk.ˈspleɪn', 'hap-pen ˈhæp.ən', 'sup-port sə.ˈpɔːt',
        'Happen nhấn hap mặc dù là động từ. Forget, explain và support nhấn âm sau.'],
      ['e-lec-tri-cal ɪ.ˈlek.trɪ.kəl', 'de-liv-er-y dɪ.ˈlɪv.ər.i', 'di-ver-si-ty daɪ.ˈvɜː.sə.ti', 'op-er-a-tion ˌɒp.ər.ˈeɪ.ʃən',
        'Operation nhấn âm ba ngay trước -tion. Electrical vẫn nhấn lec như electric. Delivery và diversity cũng nhấn âm hai.'],
    ],
  },
  {
    title: 'Hai loại đuôi dễ lẫn', focus: '-s sau âm vô thanh · -ed sau /t/ và /d/',
    sound: [
      ['s z ɪz', 'cup[s] kʌp[s]', 'week[s] wiːk[s]', 'hat[s] hæt[s]', 'shoe[s] ʃuː[z]',
        'Shoe kết thúc bằng /uː/ nên thêm /z/. Cup, week và hat tận cùng bằng /p/, /k/, /t/ vô thanh nên thêm /s/.'],
      ['t d ɪd', 'need[ed] ˈniːd[ɪd]', 'start[ed] ˈstɑːt[ɪd]', 'enjoy[ed] ɪnˈdʒɔɪ[d]', 'end[ed] ˈend[ɪd]',
        'Need, start và end đã kết thúc bằng /d/ hoặc /t/, nên -ed tạo một âm tiết mới. Enjoy kết thúc bằng /ɔɪ/, chỉ thêm /d/.'],
    ],
    stress: [
      ['a-lone ə.ˈləʊn', 'a-fraid ə.ˈfreɪd', 'qui-et ˈkwaɪ.ət', 'a-live ə.ˈlaɪv',
        'Quiet nhấn âm đầu. Ba từ kia mở đầu bằng /ə/ không nhấn và mang nhấn chính ở âm hai.'],
      ['gen-er-a-tion ˌdʒen.ər.ˈeɪ.ʃən', 'bi-ol-o-gy baɪ.ˈɒl.ə.dʒi', 'ge-og-ra-phy dʒi.ˈɒɡ.rə.fi', 'pho-tog-ra-phy fə.ˈtɒɡ.rə.fi',
        'Generation nhấn âm thứ ba. Biology, geography và photography nhấn âm thứ hai, không phải âm đầu dù có nguyên âm rõ ở đầu một số từ.'],
    ],
  },
  {
    title: 'Một chữ, nhiều âm', focus: 'g · o · -ful và -ous',
    sound: [
      ['ɡ dʒ', '[g]ift [ɡ]ɪft', '[g]iant ˈ[dʒ]aɪənt', '[g]ym [dʒ]ɪm', '[g]em [dʒ]em',
        'Gift có /ɡ/ dù g đứng trước i. Giant, gym và gem bắt đầu bằng /dʒ/. Vị trí chữ cái chỉ là gợi ý, không phải quy tắc tuyệt đối.'],
      ['ɒ əʊ ʌ', 'st[o]ne st[əʊ]n', 'h[o]me h[əʊ]m', 'n[o]se n[əʊ]z', 'gl[o]ve ɡl[ʌ]v',
        'Glove có /ʌ/ như love. Dù đều có e ở cuối, ba từ kia có âm đôi /əʊ/.'],
    ],
    stress: [
      ['beau-ti-ful ˈbjuː.tɪ.fəl', 'for-get-ful fə.ˈɡet.fəl', 'col-our-ful ˈkʌl.ə.fəl', 'plen-ti-ful ˈplen.tɪ.fəl',
        'Thêm -ful thường không chuyển trọng âm của từ gốc. Forget nhấn get nên forgetful nhấn âm hai. Ba từ kia nhấn âm đầu.'],
      ['dan-ger-ous ˈdeɪn.dʒər.əs', 'gen-er-ous ˈdʒen.ər.əs', 'e-nor-mous ɪ.ˈnɔː.məs', 'mar-vel-lous ˈmɑː.vəl.əs',
        'Cùng kết thúc bằng -ous không có nghĩa là nhấn cùng vị trí. Enormous nhấn nor; dangerous, generous và marvellous nhấn âm đầu.'],
    ],
  },
  {
    title: 'Âm câm ở cuối từ', focus: 'b sau m · ou · -ese và -oon',
    sound: [
      ['b ∅', 'lam[b] læm[]', 'com[b] kəʊm[]', 'jo[b] dʒɒ[b]', 'clim[b] klaɪm[]',
        'Job kết thúc bằng âm /b/. Trong lamb, comb và climb, b sau m ở cuối từ không phát âm.'],
      ['aʊ ʌ uː', 'cl[ou]d kl[aʊ]d', 'c[ou]ntry ˈk[ʌ]ntri', 'm[ou]th m[aʊ]θ', 's[ou]nd s[aʊ]nd',
        'Country có /ʌ/ như trong sun. Ba từ còn lại có âm đôi /aʊ/. Chỉ so sánh phần ou, không so sánh phụ âm cuối.'],
    ],
    stress: [
      ['Jap-a-nese ˌdʒæp.ə.ˈniːz', 'Por-tu-guese ˌpɔː.tʃə.ˈɡiːz', 'af-ter-noon ˌɑːf.tə.ˈnuːn', 'na-tion-al ˈnæʃ.ən.əl',
        'Khi đọc riêng, Japanese, Portuguese và afternoon nhấn chính ở âm cuối. National nhấn âm đầu. Chú ý phân biệt ˌ với ˈ.'],
      ['les-son ˈles.ən', 're-lax rɪ.ˈlæks', 'prob-lem ˈprɒb.ləm', 'break-fast ˈbrek.fəst',
        'Relax nhấn lax. Lesson, problem và breakfast đều nhấn âm đầu, âm tiết thứ hai đọc nhẹ.'],
    ],
  },
  {
    title: 'Đọc trong từ quen thuộc', focus: 'c · u · -ity và -ation',
    sound: [
      ['s k', '[c]ity ˈ[s]ɪti', '[c]entre ˈ[s]entə', '[c]inema ˈ[s]ɪnəmə', '[c]ost [k]ɒst',
        'Trong ba từ đầu, c đứng trước i hoặc e và đọc /s/. Chữ c trong cost đứng trước o và đọc /k/.'],
      ['ʌ juː ʊ', 'm[u]seum m[juː]ˈziːəm', 'l[u]nch l[ʌ]ntʃ', 's[u]mmer ˈs[ʌ]mə', 'b[u]tter ˈb[ʌ]tə',
        'Museum bắt đầu bằng /mjuː/. Đừng bỏ qua /j/ trước /uː/. Trong lunch, summer và butter, u có âm /ʌ/.'],
    ],
    stress: [
      ['ma-jor-i-ty mə.ˈdʒɒr.ə.ti', 'se-cu-ri-ty sɪ.ˈkjʊə.rə.ti', 'con-ver-sa-tion ˌkɒn.və.ˈseɪ.ʃən', 'e-qual-i-ty i.ˈkwɒl.ə.ti',
        'Conversation nhấn âm ba, ngay trước -tion. Ba từ bốn âm tiết có đuôi -ity trong nhóm này nhấn âm hai.'],
      ['com-pu-ter kəm.ˈpjuː.tə', 'tel-e-phone ˈtel.ɪ.fəʊn', 'reg-u-lar ˈreɡ.jə.lə', 'char-ac-ter ˈkær.ək.tə',
        'Computer nhấn vào pu, âm hai. Ba từ còn lại nhấn đầu. Đừng nhầm đuôi giống nhau trong computer và character với cùng nhịp nhấn.'],
    ],
  },
  {
    title: 'Kiểm tra tổng hợp', focus: 'y · s trong từ · Nhấn chính và nhấn phụ',
    sound: [
      ['i aɪ ɪ', 'funn[y] ˈfʌn[i]', 'fl[y] fl[aɪ]', 'bab[y] ˈbeɪb[i]', 'luck[y] ˈlʌk[i]',
        'Fly là từ một âm tiết với y đọc /aɪ/. Trong ba từ hai âm tiết còn lại, y ở cuối không mang trọng âm và đọc /i/.'],
      ['s z ʃ', 'ro[s]e rəʊ[z]', 'no[s]y ˈnəʊ[z]i', 'ba[s]ic ˈbeɪ[s]ɪk', 'mu[s]e mjuː[z]',
        'Chữ s trong basic đọc /s/ vô thanh. Trong rose, nosy và muse, s đọc /z/ hữu thanh. Đây không phải đuôi số nhiều.'],
    ],
    stress: [
      ['pho-to-graph ˈfəʊ.tə.ɡrɑːf', 'ad-ven-ture əd.ˈven.tʃə', 'mu-si-cian mjuː.ˈzɪʃ.ən', 'so-lu-tion sə.ˈluː.ʃən',
        'Photograph nhấn âm đầu, khác với photography nhấn âm hai. Adventure, musician và solution đều nhấn âm hai.'],
      ['e-mo-tion-al ɪ.ˈməʊ.ʃən.əl', 'tech-nol-o-gy tek.ˈnɒl.ə.dʒi', 'e-con-o-my ɪ.ˈkɒn.ə.mi', 'rec-og-ni-tion ˌrek.əɡ.ˈnɪʃ.ən',
        'Recognition nhấn chính vào ni, âm ba. Dấu ˌ ở rec chỉ nhấn phụ. Ba từ còn lại nhấn chính ở âm hai.'],
    ],
  },
];

import { KIRI_THEMES } from './kiri-themes.js';

// Mỗi mẫu: màu giấy, vật dựng đứng [tên, x, z, cao] và nội dung mặc định.
// Thẻ rộng 10 (x từ -5 đến 5), sâu 7 (z từ 0 sát gáy đến 7 mép trước).
export const THEMES = {
  carousel: {
    id: 'carousel', name: 'Đu Quay Cổ Tích', emblem: '✦', accent: '#a8325a',
    paper: '#fff4f0', floor: '#fdeef0', coverBg: '#7c2a50', structure: 'carousel',
    props: [['popcorn', 2.2, 4.8, 1.2], ['balloons', 3.8, 2.6, 3.4, 0, 'sway'], ['bunnyGift', 3.2, 5.6, 1.4], ['giftRose', -4.2, 5.8, 0.9], ['tulips', 1.5, 6.1, 1], ['giftSky', 4.1, 6.2, 0.8]],
    petals: ['#f3a3b8', '#9fd8cc', '#ffd28a'],
    defaults: { cover: 'Tuổi Thơ Diệu Kỳ', title: 'Gửi Bạn Nhỏ', message: 'Chúc bạn mỗi ngày đều rộn ràng như vòng đu quay, đầy ắp tiếng cười và những giấc mơ đẹp.', signature: 'Thương bạn nhiều' },
  },
  airBalloon: {
    id: 'airBalloon', name: 'Khinh Khí Cầu', emblem: '☼', accent: '#1f5a96',
    paper: '#f2f8fc', floor: '#e4f2e0', coverBg: '#1f4a78', structure: 'airBalloon',
    props: [['cloudPaper', 3.6, 1.2, 1, 0.9, 'float'], ['tulips', -4, 5.4, 1.4], ['cloudPaper', -4, 1.6, 1.1, 3, 'float'], ['tulips', 3.4, 5.2, 1.3], ['bearBalloon', 2, 5.6, 1.4], ['loveLetter', 4, 6.2, 0.7]],
    petals: ['#f58a8a', '#ffd28a', '#8fd0d8'],
    defaults: { cover: 'Bay Đến Ước Mơ', title: 'Gửi Người Bạn Đường', message: 'Chúc bạn cất cánh thật cao, đi thật xa và luôn có một nơi ấm áp để quay về.', signature: 'Đồng hành cùng bạn' },
  },
  bouquet: {
    id: 'bouquet', name: 'Bó Hồng Giấy', emblem: '❀', accent: '#9a2040',
    paper: '#fff4f0', floor: '#fce8e6', coverBg: '#7a1a34', structure: 'bouquet',
    props: [['loveLetter', 2.4, 4.6, 1.2], ['giftRose', 3.6, 3.4, 1.3], ['tulips', 3.9, 5.4, 1.5], ['giftRose', -4.1, 5.8, 0.9], ['loveLetter', -4, 4.4, 0.8], ['bunnyGift', 1.4, 6, 1.2]],
    petals: ['#c8213c', '#f48fa8', '#fff0e4'],
    defaults: { cover: 'Đoá Hồng Trao Gửi', title: 'Gửi Người Thương', message: 'Cảm ơn vì luôn dịu dàng và mạnh mẽ. Chúc người thương rạng rỡ như những đoá hồng hôm nay.', signature: 'Thương thật nhiều' },
  },
  castle: {
    id: 'castle', name: 'Lâu Đài Cưới', emblem: '♥', accent: '#6a3a8a',
    paper: '#fbf4fb', floor: '#f2e8f4', coverBg: '#4a2a68', structure: 'castle',
    props: [['tulips', -3.9, 5.2, 1.3], ['tulips', 3.4, 5, 1.3], ['loveLetter', 2.6, 6, 0.9], ['giftRose', -3, 6.2, 0.8], ['cloudPaper', 3.5, 1.4, 0.95, 1.3, 'float'], ['giftRose', 4.1, 3.4, 1]],
    petals: ['#f7a8bc', '#ffffff', '#c9a0dc'],
    defaults: { cover: 'Trăm Năm Hạnh Phúc', title: 'Mừng Ngày Chung Đôi', message: 'Chúc hai bạn mãi nắm tay nhau, yêu thương và đồng hành qua mọi mùa của cuộc đời.', signature: 'Chúc mừng hạnh phúc' },
  },
  trainTree: {
    id: 'trainTree', snow: true, globe: true, name: 'Cây Thông & Đoàn Tàu', emblem: '❄', accent: '#1f5a48',
    paper: '#f4f8fc', floor: '#eef4fa', coverBg: '#16324e', structure: 'trainTree',
    props: [['snowman', 2.7, 4.2, 1.9], ['xmasGifts', 1.6, 5.8, 0.9], ['tree', 4, 2, 2.8], ['candyCanes', 3.7, 5.7, 1.1], ['tree', 2.7, 1.4, 2.1], ['bearGift', -4.1, 6.1, 1.2], ['tree', -4.2, 1.4, 2.4], ['starLanterns', -3.6, 3.4, 1.4, 2.3, 'float'], ['xmasGifts', -2.6, 6.2, 0.7]],
    petals: ['#ffffff', '#dcefff', '#ffe9a0'],
    defaults: { music: 'jingle', cover: 'Giáng Sinh Ấm Áp', title: 'Merry Christmas', message: 'Chúc bạn một mùa Giáng Sinh rộn ràng như tiếng còi tàu, ấm áp như ánh đèn trên cây thông.', signature: 'Thân thương' },
  },
  midAutumn: {
    id: 'midAutumn', name: 'Đêm Trung Thu', emblem: '☾', accent: '#2a3f86',
    paper: '#f6f2e4', floor: '#3f6aa8', coverBg: '#1c2858', structure: 'midAutumn',
    props: [['mooncakes', 1.9, 5.2, 0.9], ['lotusLamp', -3.8, 5, 0.9], ['lotusLamp', -2.2, 5.9, 0.7], ['lotusLamp', 3.7, 4.4, 0.8], ['tetKids', -0.4, 5.5, 1.5, 0, 'figure'], ['lotusLamp', 3.2, 6.2, 0.6], ['lanterns', 4, 2.4, 1.7, 2.2, 'float']],
    petals: ['#ffd45e', '#f0a030', '#fff0c8'],
    defaults: { music: 'lullaby', cover: 'Trăng Rằm Tháng Tám', title: 'Vui Tết Đoàn Viên', message: 'Chúc cả nhà một mùa trăng tròn đầy, quây quần bên mâm bánh và rộn rã tiếng cười trẻ thơ.', signature: 'Gia đình mình' },
  },
  hoian: {
    id: 'hoian', name: 'Phố Cổ Hội An', emblem: '❖', accent: '#8a2a20',
    paper: '#fbf0dc', floor: '#f6e2c0', coverBg: '#6a2418', structure: 'hoian',
    props: [['hoSky', -0.3, 0.75, 3.95, 0.02, undefined, 0.055], ['hoHouses', 0, 1.7, 3, 0.04, undefined, 0.05], ['hoBridge', 0, 2.9, 2.5, 0.06, undefined, 0.04], ['hoRiver', 0, 4.2, 1.35, 0.06], ['hoFront', 0, 5.5, 2, 0.06, undefined, -0.05], ['lanterns', -3.6, 3.4, 1.6, 2.6, 'float'], ['lanterns', 3.5, 3.6, 1.5, 2.5, 'float']],
    petals: ['#e8404a', '#f2a42c', '#e83a8a'],
    defaults: { cover: 'Hội An Mùa Đèn', title: 'Gửi Một Người Xa', message: 'Gửi bạn một góc phố cổ lung linh đèn lồng, nơi thời gian trôi chậm và kỷ niệm ở lại.', signature: 'Hẹn ngày gặp lại' },
  },
  dalat: {
    id: 'dalat', name: 'Đà Lạt Mộng Mơ', emblem: '❀', accent: '#1f5a3c',
    paper: '#f4f1e4', floor: '#eaf0e4', coverBg: '#1f4d3a', structure: 'dalat',
    props: [
      ['dlSky', -0.3, 0.75, 3.95, 0.02, undefined, 0.055], ['dlHills', 0, 1.65, 2.75, 0.04, undefined, 0.05],
      ['dlChurch', -0.1, 2.55, 3.3, 0.06, undefined, 0.045], ['dlTown', 0, 3.45, 2.05, 0.06, undefined, 0.03],
      ['dlLake', 0, 4.35, 1.15, 0.06], ['dlFlowers', 0, 5.6, 1.95, 0.06, undefined, -0.05],
    ],
    petals: ['#f7a8c0', '#b07ae0', '#ffd23c'],
    defaults: { cover: 'Đà Lạt Và Chúng Mình', title: 'Gửi Người Thương', message: 'Gửi bạn một Đà Lạt thu nhỏ, có thông reo, hoa nở và những ngày mình đã đi cùng nhau.', signature: 'Hẹn ngày trở lại' },
  },
  cakePink: {
    id: 'cakePink', name: 'Bánh Thỏ Hồng', emblem: '♥', accent: '#a8325a',
    paper: '#fff0f2', floor: '#fbd4dd', coverBg: '#8a2a4a', structure: 'cakePink',
    props: [
      ['bunnyCake', -3.9, 4.6, 1.9], ['bunnyGift', 1.6, 3.9, 2.1], ['tagTo', 3.5, 4.9, 1.2], ['giftRose', 2.4, 5.6, 1],
      ['giftRose', -3.8, 6.1, 0.8], ['balloons', 3.7, 1.8, 3.6, 0, 'sway'], ['bunnyGift', 0.3, 6.2, 1.1],
    ],
    petals: ['#f48fa8', '#ffd9e2', '#ffd45e'],
    defaults: { cover: 'Sinh Nhật Ngọt Ngào', title: 'Chúc Mừng Bạn', message: 'Chúc bạn tuổi mới ngọt như bánh kem, vui như bầy thỏ nhỏ và luôn được yêu thương thật nhiều!', signature: 'Thương mến' },
  },
  cakeBlue: {
    id: 'cakeBlue', name: 'Bánh Gấu Xanh', emblem: '✦', accent: '#2a5a96',
    paper: '#f2f8ff', floor: '#cfe6fa', coverBg: '#24466e', structure: 'cakeBlue',
    props: [
      ['bearGift', -3.9, 4.6, 1.9], ['bearBalloon', 1.7, 3.9, 2.2], ['giftSky', 3.4, 5, 1.2], ['giftSky', -3.8, 6.1, 0.8],
      ['bearGift', 0.3, 6.2, 1.1], ['balloons', 3.7, 1.8, 3.6, 0, 'sway'], ['giftSky', 2.3, 5.8, 0.8],
    ],
    petals: ['#7db8ea', '#d6eafc', '#ffd45e'],
    defaults: { cover: 'Mừng Tuổi Mới', title: 'Chúc Mừng Bạn', message: 'Chúc bạn một tuổi mới trong xanh, nhiều niềm vui bất ngờ và những cái ôm ấm áp như gấu bông!', signature: 'Bạn thân' },
  },
  sakura: {
    id: 'sakura', name: 'Nhà Trên Cây Anh Đào', emblem: '✿', accent: '#a03a5c',
    paper: '#f8e8e2', floor: '#f8ece4', coverBg: '#2b2224', structure: 'sakura', pad: true,
    props: [
      ['deer', 1.5, 4.3, 1.5], ['lanternStone', -4, 5, 1.5], ['lanternStone', 3.9, 3.2, 1.3], ['sakuraSprig', 3.3, 5.6, 0.9],
      ['deer', 2.7, 5.2, 1], ['sakuraSprig', -3.4, 6.2, 0.7],
    ],
    petals: ['#f7b7c8', '#f29cb4', '#ffe6ea'],
    defaults: { cover: 'Dưới Tán Anh Đào', title: 'Gửi Một Người', message: 'Mong bạn luôn có một góc nhỏ bình yên, nơi gió nhẹ, hoa rơi và lòng mình thật dịu dàng.', signature: 'Người nhớ bạn' },
  },
  teacher: {
    id: 'teacher', name: 'Lớp Học 20/11', emblem: '✿', accent: '#1f4a39',
    paper: '#fbf5e8', floor: '#f6eedc', coverBg: '#17483a',
    arch: true, desks: true,
    props: [['books', -1.6, 2.1, 1.7, 1.13], ['vase', -4, 4.8, 2.5], ['figure', 2, 3.2, 4.5, 0, 'figure'], ['vase', -0.3, 2.2, 1.35, 1.13], ['vase', 4.1, 5.4, 1.6]],
    petals: ['#e8607c', '#f2a6c0', '#f4cf6a'],
    defaults: { cover: 'Tri Ân Người Lái Đò', title: 'Kính Tặng Cô', message: 'Cảm ơn cô đã luôn tận tụy dìu dắt và thắp sáng ước mơ cho chúng em. Chúc cô mãi trẻ trung, bình an và hạnh phúc!', signature: 'Tập thể lớp thân yêu' },
  },
  lotus: {
    id: 'lotus', name: 'Sen Ngọc & Trăng', emblem: '❀', accent: '#17606a',
    paper: '#f4f6ee', floor: '#d5e8e0', coverBg: '#153f4c',
    arch: true,
    props: [['lotus', -3.2, 1.6, 2.8], ['lotus', 2.4, 2.2, 2.2], ['lotus', -1.2, 4.2, 1.7], ['lotus', 3.8, 5, 1.6], ['vase', -3.9, 5.4, 2], ['boat', -0.4, 1.5, 1.9, 0, 'bob'], ['lotus', 1, 3.6, 1.3], ['lotus', -3.5, 3.5, 1.5], ['lanterns', 3.9, 2.6, 1.8, 2.5, 'float'], ['lotus', 0.8, 5.9, 0.9], ['flowerbed', 3, 6.3, 0.5]],
    petals: ['#f8c4d5', '#e98bab', '#fcdbe5'],
    defaults: { cover: 'An Yên Như Sen', title: 'Gửi Người Thương', message: 'Chúc bạn tâm an như mặt hồ, ngày vui như trăng rằm và lòng thơm ngát như đoá sen đầu mùa.', signature: 'Với tất cả yêu thương' },
  },
  rose: {
    id: 'rose', name: 'Vườn Hồng & Quà', emblem: '♥', accent: '#a4223c',
    paper: '#fff4f0', floor: '#fbe4e2', coverBg: '#7c1730',
    arch: true,
    props: [['roses', -3.4, 1.8, 3], ['roses', 3.4, 3.6, 2.2], ['gift', -2, 4.4, 1.7], ['gift', -0.8, 5.2, 1.1], ['balloons', 0.6, 1.4, 3.3, 0, 'sway'], ['roses', -4, 5.6, 1.7]],
    petals: ['#d93a56', '#ee6a7e', '#f7a8b4'],
    defaults: { cover: 'Gửi Trọn Yêu Thương', title: 'Gửi Người Thương', message: 'Cảm ơn vì đã đến và làm cho mỗi ngày bình thường trở nên đáng nhớ. Mong nụ cười ấy luôn thật tươi!', signature: 'Thương thật nhiều' },
  },
  schoolyard: {
    id: 'schoolyard', name: 'Sân Trường Phượng', emblem: '✿', accent: '#b3261e',
    paper: '#fbf5e8', floor: '#e8c4a8', coverBg: '#a8241c',
    tiers: [[0, 1.15, 8.6, 0.35, 1.7, '#d8b890']],
    props: [
      ['school', 0, 1.1, 3.2, 0.35], ['phoenix', -4, 2.3, 4.4, 0, 'sway'], ['phoenix', 4.1, 1.8, 3.8, 0, 'sway'],
      ['flagpole', 2.1, 2.7, 3.9], ['flowerbed', -2.3, 3.2, 0.8], ['flowerbed', 2.5, 3.6, 0.75],
      ['bench', -3.4, 4.7, 1.1], ['bike', 3.4, 4.9, 1.7], ['pupils', -0.4, 4.8, 2.2, 0, 'figure'], ['flowerbed', 0, 6.3, 0.55],
    ],
    petals: ['#e63a26', '#f4592c', '#ffd23c'],
    defaults: { cover: 'Mùa Phượng Nhớ', title: 'Gửi Thời Áo Trắng', message: 'Cảm ơn mái trường, thầy cô và bè bạn đã cho chúng ta một quãng đời trong trẻo. Hẹn ngày gặp lại!', signature: 'Lớp mình mãi nhớ' },
  },
  tet: {
    id: 'tet', name: 'Tết Sum Vầy', emblem: '福', accent: '#b3201c', lixi: true,
    paper: '#fdf3dc', floor: '#a6201f', coverBg: '#a3161a',
    tiers: [[0, 1.2, 6.4, 0.55, 1.9, '#c8844c'], [0, 2.35, 4.4, 0.27, 0.45, '#b8703c']],
    props: [
      ['house', 0, 1.2, 3.5, 0.55], ['coupletLeft', -2.75, 1.9, 2.2, 0.55], ['coupletRight', 2.75, 1.9, 2.2, 0.55],
      ['peach', -3.9, 3, 4.2, 0, 'sway'], ['apricot', 3.9, 3.2, 3.8, 0, 'sway'],
      ['lanterns', -2.1, 3.3, 1.9, 2.3, 'float'], ['lanterns', 2.2, 3.1, 1.7, 2.6, 'float'],
      ['firecrackers', -4.4, 5, 2.6], ['banhchung', -2.4, 4.9, 1.2], ['melon', 2.4, 5.1, 1.1], ['tetKids', 0.1, 4.7, 2.3, 0, 'figure'],
    ],
    petals: ['#f48fb1', '#ffd21f', '#d81f1f'],
    defaults: { music: 'tetXuan', cover: 'Chúc Mừng Năm Mới', title: 'Xuân Như Ý', message: 'Kính chúc cả nhà năm mới an khang thịnh vượng, vạn sự như ý, sức khỏe dồi dào và tiếng cười đầy ắp.', signature: 'Con cháu kính chúc' },
  },
  beach: {
    id: 'beach', name: 'Biển Hoàng Hôn', emblem: '☼', accent: '#2a5a8a',
    paper: '#fdf6ea', floor: '#ecd09a', coverBg: '#2f4a78',
    props: [
      ['wave', 0, 1, 1.5, 0.35, 'bob'], ['wave', 0.3, 2, 1.35, 0.1, 'bobBack'], ['wave', -0.2, 3, 1.1, 0, 'bob'],
      ['lighthouse', -3.7, 1.5, 4], ['boat', 1.5, 1.6, 2.4, 0.8, 'float'], ['gulls', -0.9, 1.8, 0.9, 4.1, 'float'],
      ['palm', 4.1, 3.2, 4.6, 0, 'sway'], ['palm', -4.1, 4.4, 4, 0, 'sway'],
      ['umbrella', 2.7, 4.8, 2.1], ['couple', -0.4, 4.8, 2.3, 0, 'figure'], ['shells', -2.4, 5.9, 0.6], ['shells', 2, 6.4, 0.45],
    ],
    petals: ['#ffd98a', '#f59a62', '#ffffff'],
    defaults: { cover: 'Nắng Vàng Biển Xanh', title: 'Gửi Bạn Thân', message: 'Mong những ngày của bạn luôn rực rỡ như hoàng hôn trên biển và nhẹ nhàng như con sóng vỗ bờ.', signature: 'Từ một người bạn' },
  },
  birthday: {
    id: 'birthday', name: 'Sinh Nhật', emblem: '✦', accent: '#6a3ca8',
    paper: '#fdf7ee', floor: '#f2e6f6', coverBg: '#3a2470',
    arch: true,
    tiers: [[-0.7, 2.9, 3.4, 0.5, 1.5, '#c9a0dc'], [-0.7, 3, 2.6, 0.75, 1, '#e6c8f0']],
    props: [['balloons', -3.6, 1.6, 4.4], ['balloons', 2.4, 1.2, 2.6, 0, 'sway'], ['cake', -0.7, 3.1, 2.4, 0.75], ['gift', -3.3, 4.4, 1.6], ['gift', 2.9, 4.8, 1.2], ['gift', 1.6, 5.5, 0.9], ['pupils', 1.9, 3.6, 2.1, 0, 'figure'], ['flowerbed', -2.6, 6.2, 0.6], ['flowerbed', 2.6, 6.4, 0.55], ['balloons', 4.2, 3, 2.9, 0, 'sway'], ['gift', -4, 5.4, 1]],
    petals: ['#ffd166', '#ef6f8f', '#6fd0c0', '#9ec5ff'],
    defaults: { cover: 'Chúc Mừng Sinh Nhật', title: 'Mừng Tuổi Mới', message: 'Chúc bạn tuổi mới thật nhiều niềm vui, sức khỏe dồi dào và mọi điều ước đều thành hiện thực!', signature: 'Bạn của bạn' },
  },
  christmas: {
    id: 'christmas', snow: true, globe: true, name: 'Giáng Sinh', emblem: '❄', accent: '#1f6b42',
    paper: '#f6f8fb', floor: '#edf5fc', coverBg: '#123a2c',
    props: [['tree', -2.7, 1.8, 4.6], ['tree', -4.2, 3.8, 2.6], ['snowman', 0.3, 3.4, 2.5], ['tree', 3.9, 4.4, 2.2], ['gift', -1.5, 4.8, 1.2], ['gift', 2, 5.4, 0.9], ['tree', 2.5, 1.2, 3.6], ['tree', -0.6, 0.9, 2.8], ['tree', 1, 1, 2.1], ['tree', 4.3, 2.1, 2.9], ['starLanterns', 2, 2.8, 1.5, 2.4, 'float'], ['starLanterns', -1.2, 2.3, 1.3, 2.7, 'float'], ['choirKids', 1.8, 4.3, 1.8, 0, 'figure'], ['reindeer', -2.9, 5.3, 1.3], ['xmasGifts', -0.6, 5.8, 0.7], ['candyCanes', 3.6, 6, 0.9]],
    petals: ['#ffffff', '#dcefff', '#ffe9a8'],
    defaults: { music: 'jingle', cover: 'Giáng Sinh An Lành', title: 'Merry Christmas', message: 'Chúc bạn và gia đình một mùa Giáng Sinh ấm áp, an lành và năm mới tràn đầy may mắn.', signature: 'Thân mến' },
  },
  xmasVillage: {
    id: 'xmasVillage', snow: true, globe: true, name: 'Làng Tuyết Đêm Noel', emblem: '❄', accent: '#1f4a8a',
    paper: '#f4f8fd', floor: '#eef4fb', coverBg: '#132a52',
    props: [
      ['snowPine', -2.4, 0.7, 2.6], ['snowCottage', 0.2, 1.4, 3.3], ['snowPine', -3.9, 1.8, 4.1], ['snowPine', 3.9, 2.3, 3.5],
      ['reindeer', 2.5, 4.3, 2], ['santa', -1.1, 4.6, 2.6, 0, 'figure'], ['xmasGifts', -3.6, 5.4, 1.2], ['candyCanes', 4, 5.7, 1.4], ['xmasGifts', 0.9, 6.2, 0.75],
    ],
    petals: ['#ffffff', '#dcefff', '#ffe9a8'],
    defaults: { music: 'jingle', cover: 'Đêm Noel Kỳ Diệu', title: 'Merry Christmas', message: 'Chúc bạn một đêm Noel lung linh như làng tuyết, có quà bất ngờ, có người thương và thật nhiều tiếng cười.', signature: 'Thân mến' },
  },
  xmasHearth: {
    id: 'xmasHearth', snow: true, globe: true, name: 'Đêm Noel Bên Lò Sưởi', emblem: '✦', accent: '#8a2430',
    paper: '#fbf4ea', floor: '#e8d2b4', coverBg: '#5a1a22',
    props: [
      ['fireplace', 0.3, 1.1, 3.1], ['xmasTreeBig', -3.5, 2.1, 4.4], ['armchair', 3.6, 3, 2.1], ['xmasGifts', -2.1, 4.7, 1.3],
      ['catSleep', 1.3, 4.9, 0.85], ['cocoa', 3.4, 5.7, 0.75], ['xmasGifts', -3.9, 5.9, 0.8],
    ],
    petals: ['#ffffff', '#ffd9a0', '#f4a6a6'],
    defaults: { music: 'silent', cover: 'Giáng Sinh Bên Nhau', title: 'Gửi Người Thương', message: 'Ngoài kia tuyết rơi, trong này có lửa ấm, cây thông và chúng mình. Chúc mùa Giáng Sinh này thật bình yên.', signature: 'Thương thật nhiều' },
  },
  xmasChurch: {
    id: 'xmasChurch', snow: true, globe: true, name: 'Nhà Thờ Đêm Thánh', emblem: '★', accent: '#2a3a8a',
    paper: '#f6f4fb', floor: '#dcd6e8', coverBg: '#1c2458',
    props: [
      ['church', 0, 1.2, 4.3], ['xmasTreeBig', -3.9, 2.3, 3.6], ['xmasTreeBig', 3.9, 2.6, 3.2], ['starLanterns', -2.6, 1.5, 1.9, 2.3, 'float'], ['starLanterns', 2.5, 1.7, 1.6, 2.1, 'float'],
      ['choirKids', 0.1, 4.6, 2.1, 0, 'figure'], ['poinsettia', -2.5, 4.9, 1], ['poinsettia', 2.6, 5.1, 0.95], ['xmasGifts', -3.9, 5.9, 0.85], ['candyCanes', 4, 5.9, 1.1],
    ],
    petals: ['#ffffff', '#ffe27a', '#f4a6c0', '#a8d0ff'],
    defaults: { music: 'silent', cover: 'Mừng Chúa Giáng Sinh', title: 'Đêm An Lành', message: 'Chúc bạn và gia đình một mùa Giáng Sinh an lành. Mong tiếng chuông nhà thờ mang bình yên và yêu thương đến từng ngôi nhà.', signature: 'Thân chúc' },
  },
  xmasNativity: {
    id: 'xmasNativity', snow: true, globe: true, name: 'Hang Đá Bê-lem', emblem: '★', accent: '#6a3a8a',
    paper: '#fbf3e6', floor: '#ead6a8', coverBg: '#3a2458',
    props: [
      ['palm', -4.3, 1.4, 3.4, 0, 'sway'], ['nativity', 0, 1.4, 3.4], ['palm', 4.2, 2.2, 3, 0, 'sway'], ['angel', -2.7, 2.4, 2.1, 2.3, 'float'], ['starLanterns', 2.6, 2, 1.6, 2.4, 'float'],
      ['sheep', -2.8, 4.5, 1.1], ['sheep', 2.7, 4.9, 1], ['poinsettia', -1, 5.7, 0.9], ['poinsettia', 4, 5.9, 0.8], ['xmasGifts', 1.3, 6.1, 0.7],
    ],
    petals: ['#fffbe6', '#ffe27a', '#e8c4ff'],
    defaults: { music: 'silent', cover: 'Hang Đá Đêm Đông', title: 'Giáng Sinh An Bình', message: 'Ánh sao đêm ấy vẫn sáng mãi. Chúc bạn một mùa Giáng Sinh bình an, ấm áp tình thân và tràn đầy hy vọng.', signature: 'Thân chúc' },
  },
  xmasCandy: {
    id: 'xmasCandy', snow: true, globe: true, name: 'Phố Kẹo Ngọt Noel', emblem: '❄', accent: '#c2386a',
    paper: '#fff4f8', floor: '#fde8f0', coverBg: '#7a1f48',
    props: [
      ['lollipops', -3.9, 1.7, 3.4, 0, 'sway'], ['gingerHouse', -0.3, 1.4, 3.2], ['candyCanes', 2.4, 1.9, 2.2], ['lollipops', 3.9, 2.4, 3, 0, 'sway'],
      ['toySoldier', -2.4, 4.3, 2.5, 0, 'figure'], ['snowman', 0.7, 4.5, 1.9], ['toySoldier', 2.7, 4.7, 2.2], ['xmasGifts', -3.9, 5.8, 1], ['bearGift', 1.3, 6.1, 1], ['giftRose', 4, 6, 0.8],
    ],
    petals: ['#f48fb1', '#a8d0ff', '#ffe27a', '#9be8c0'],
    defaults: { music: 'jingle', cover: 'Giáng Sinh Ngọt Ngào', title: 'Gửi Bạn Nhỏ', message: 'Chúc bạn một Giáng Sinh ngọt như kẹo, rộn ràng như phố đồ chơi và có thật nhiều quà dưới gốc thông!', signature: 'Ông già Noel gửi tặng' },
  },
  tetMarket: {
    id: 'tetMarket', name: 'Chợ Hoa Ngày Tết', emblem: '福', accent: '#c0392b', lixi: true,
    paper: '#fff4e4', floor: '#f3d8b8', coverBg: '#a3161a',
    props: [
      ['kumquat', -3.7, 2.1, 3.4], ['flowerBike', 0.3, 2, 2.9], ['peach', 3.9, 2, 3.7, 0, 'sway'], ['lanterns', 2.4, 3.4, 1.5, 2.4, 'float'],
      ['aoDai', -1.5, 4.3, 2.9, 0, 'figure'], ['marigolds', 2.3, 5, 1.2], ['marigolds', -3.7, 5.8, 0.95], ['melon', 3.9, 6.1, 0.8],
    ],
    petals: ['#f48fb1', '#ffd21f', '#f8bbd0'],
    defaults: { music: 'tetXuan', cover: 'Du Xuân Chợ Hoa', title: 'Xuân Này Rực Rỡ', message: 'Chúc nhà mình năm mới đào nở thắm, quất sai trĩu quả, ai cũng khoẻ mạnh, bình an và có thật nhiều niềm vui.', signature: 'Con cháu kính chúc' },
  },
  tetLion: {
    id: 'tetLion', name: 'Múa Lân Đón Xuân', emblem: '福', accent: '#b3201c', lixi: true,
    paper: '#fdf0dc', floor: '#9a1a1e', coverBg: '#6a0e1e',
    props: [
      ['firecrackers', -4.3, 1.7, 3.4], ['firecrackers', 4.4, 1.6, 3.2], ['lanterns', -2.3, 1.4, 1.8, 2.5, 'float'], ['lanterns', -0.3, 1.1, 1.6, 2.8, 'float'],
      ['lionDance', 0.7, 2.7, 2.9, 0, 'sway'], ['ongDia', -2.6, 4.3, 2.3, 0, 'figure'], ['lionDrum', 3.5, 4.7, 1.6], ['peach', -4.1, 6, 1.5], ['melon', 1.3, 6.1, 0.8],
    ],
    petals: ['#ffd21f', '#d81f1f', '#ff8ab0'],
    defaults: { music: 'tetLan', cover: 'Múa Lân Đón Xuân', title: 'Năm Mới Phát Tài', message: 'Tùng tùng xèng! Chúc bạn năm mới lân về tận cửa, lộc đầy túi áo, làm gì cũng hanh thông như tiếng trống đầu xuân.', signature: 'Thân chúc' },
  },
};
// Mẫu kirigami một tờ: cả cảnh cắt gấp từ một tờ giấy.
Object.assign(THEMES, KIRI_THEMES);

export const LIGHTS = {
  sun: { name: 'Nắng sáng', bg: '#efe4d2', table: '#f2e8da', mix: 0.12, sky: '#ffffff', ground: '#e6dccf', hemi: 1.5, sunColor: '#fff4e0', sun: 1.95, pos: [7, 13, 11], candle: 0, env: 0.28, exposure: 0.95 },
  sunset: { name: 'Hoàng hôn', bg: '#e9c09a', table: '#f0d2b0', mix: 0.26, sky: '#fff6ec', ground: '#d9b8a0', hemi: 1.45, sunColor: '#ffc98f', sun: 2.6, pos: [11, 9, 10], candle: 0, env: 0.28, exposure: 1 },
  candle: { name: 'Ánh nến', bg: '#1d1210', table: '#5a3c30', mix: 0.9, sky: '#7a6a80', ground: '#2a1810', hemi: 0.5, sunColor: '#8a98cc', sun: 0.4, pos: [-6, 11, 7], candle: 44, env: 0.06, exposure: 1.1 },
};

// Bảng màu hài hoà suy ra từ màu nhấn của mẫu: nền cảnh, mặt bàn, nền giao diện.
export function palette(theme) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(theme.accent.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  const hex = (s, l) => {
    const f = (n) => { const k = (n + h * 2) % 12; const a = s * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); };
    return `#${f(0)}${f(8)}${f(4)}`;
  };
  return { page: hex(0.42, 0.945), table: hex(0.34, 0.83), back: hex(0.4, 0.91), soft: hex(0.4, 0.9), line: hex(0.25, 0.78), deep: theme.coverBg };
}

// Đưa bảng màu vào biến CSS để giao diện đi theo thiệp.
export function paintUi(theme, root = document.documentElement) {
  for (const [k, v] of Object.entries(palette(theme))) root.style.setProperty(`--c-${k}`, v);
}

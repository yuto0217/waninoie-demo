/**
 * ★宿の設定ファイル（営業用の見本は、このファイルだけを書き換えて作る）
 *
 * 営業用の見本は「ヒーロー＋タブだけ」。ヒーローの下に宿の魅力（points、写真の枠つき）・アクセス（access と address の地図）・予約ボタン（電話で予約／空室を見る）を出す
 * 客室・お料理・アクセスはタブ（メニュー）だけ出し、中身は作らない
 * - 宿名・地名・電話・アクセスは、出典をたどれる公開情報（予約サイト・観光協会など）の事実だけを書く。出典は CLAUDE.md に残す
 * - 宿の魅力は口コミで多く褒められている点から選ぶ。口コミの文は写さず、宿の立場の短い言葉にする。誇張（絶品・最高級など）はしない
 * - 分からないものは null のまま（仮の値で埋めない）
 * - 写真は使わない。ヒーローはラベル付きの色の枠（label にどんな写真を入れるかを書く）
 * - 書き終えたら npm run check
 */
import type { InnConfig } from './content/schema'

export const inn: InnConfig = {
  slug: 'waninoie',
  kind: 'ペンション',
  name: 'イタリア料理 ペンションわにの家',
  area: '網走湖',
  description: '網走湖を望む丘のペンション「イタリア料理 ペンションわにの家」。',
  intro: null,
  catchcopy: ['緑に囲まれ網走湖が見える丘に建つ、イタリア料理の小さなペンションです。'],
  theme: 'umi',
  tabs: [
    { to: '/rooms', label: '客室' },
    { to: '/cuisine', label: 'お料理' },
    { to: '/access', label: 'アクセス' },
  ],
  logoChar: 'わ',
  phone: '0152-48-2838',
  phoneButton: true,
  hero: [
    { label: '丘から望む網走湖の写真', alt: '宿のある丘から望む網走湖', tone: 'sky' },
    { label: 'イタリア料理のフルコースの写真', alt: 'イタリア料理のフルコース', tone: 'kaki' },
    { label: '秋の宿の外観の写真', alt: '木々に囲まれたペンションわにの家の外観', tone: 'moss' },
  ],
  points: [
    {
      text: 'シェフ夫婦が作るイタリア料理のフルコース',
      description: '北海道産の小麦粉で作る自家製の生パスタやパンに、地元の魚介と近郊の野菜を合わせ、前菜からドルチェまで一皿ずつお出しします。オーナーシェフは日本イタリア料理協会のシェフ会員です。',
      photos: [
        { label: '前菜の魚介の盛り合わせの写真', alt: '地元の魚介を使った前菜の盛り合わせ', tone: 'sky' },
        { label: '自家製の生パスタの写真', alt: '自家製の手打ち生パスタ', tone: 'kaki' },
        { label: '北海道産の牛肉の料理の写真', alt: '北海道産の牛肉のタリアータ', tone: 'wood' },
      ],
    },
    {
      text: '夫婦で営む、あたたかいおもてなし',
      description: '1983年の開業から、夫婦二人で営む小さな宿です。また泊まりに来たいと思っていただけるような、あたたかいおもてなしを目指しています。',
      photos: [
        { label: '玄関とフロントの写真', alt: '宿の玄関とフロント', tone: 'wood' },
        { label: 'ダイニングの写真', alt: '1階のダイニング', tone: 'kaki' },
      ],
    },
    {
      text: '網走湖を望む、木々に囲まれた静かな丘',
      description: '木々に囲まれた丘の上に建ち、遠くに網走湖や夕日を望めます。宿のまわりの木々には、シマエナガやエゾリスが姿を見せることもあります。',
      photos: [
        { label: '網走湖に沈む夕日の写真', alt: '網走湖に沈む夕日', tone: 'sky' },
        { label: '木々にとまるシマエナガの写真', alt: '宿の木々にとまるシマエナガ', tone: 'moss' },
      ],
    },
  ],
  pointsTitle: 'わにの家の特徴',
  // お部屋はどの宿でも書く。お食事は食事を出す宿は書く。温泉は宿の強みのときだけ書き、そうでなければ null
  rooms: {
    title: 'お部屋',
    lead: '2022年に全館をリフォームし、7室だった客室を4室に広くしました。',
    features: [
      { title: '広さ', text: '17〜22㎡' },
      { title: 'ベッドタイプ', text: 'ツイン・トリプル' },
      { title: '定員', text: '1室2〜3名（中学生以上）' },
      { title: '設備', text: null, items: ['Wi-Fi あり', '浴衣・タオル・歯ブラシあり', 'バス・トイレは共用（お風呂はお部屋ごとの貸切）'] },
    ],
    photos: [
      { label: '道南杉の壁のツインのお部屋の写真', alt: '道南杉の壁のツインのお部屋', tone: 'wood' },
      { label: 'トリプルのお部屋の写真', alt: 'トリプルのお部屋', tone: 'sky' },
    ],
  },
  cuisine: {
    title: 'お料理',
    lead: '1階のダイニングで、夕食と朝食をお出しします。',
    features: [
      { title: '朝食', text: null, items: ['内容：野菜たっぷりのスープ、サラダと卵料理、パン、コーヒー', '開始時間：7:30'] },
      { title: '夕食', text: null, items: ['内容：前菜・ラザニア・生パスタ・魚料理・肉料理・ドルチェのイタリア料理のフルコース', '開始時間：18:20'] },
    ],
    photos: [
      { label: 'ダイニングの写真', alt: '1階のダイニング', tone: 'kaki' },
      { label: '朝食の写真', alt: 'スープとサンドイッチの朝食', tone: 'wood' },
    ],
  },
  bath: null,
  access: '女満別空港から車で約15分。JR網走駅から車で約8分、またはバスで8分「ホテル網走湖荘前」下車、徒歩5分',
  address: '北海道網走市呼人63-12',
  bookingUrl: 'http://waninoie.rwiths.net/r-withs/tfs0010a.do',
  bookingLabel: '空室を見る',
  heroBooking: true,
  en: {
    name: 'Pension Wani no Ie',
    area: 'Lake Abashiri',
    description: 'Pension Wani no Ie, an Italian-cuisine pension on a hill overlooking Lake Abashiri.',
    intro: null,
    catchcopy: ['A small pension serving Italian cuisine, on a green hill with a view of Lake Abashiri.'],
    tabs: { '/rooms': 'Rooms', '/cuisine': 'Cuisine', '/access': 'Access' },
    hero: [
      { label: 'Photo of Lake Abashiri from the hill', alt: 'Lake Abashiri seen from the hill' },
      { label: 'Photo of the Italian full course', alt: 'An Italian full-course dinner' },
      { label: 'Photo of the pension in autumn', alt: 'Pension Wani no Ie surrounded by trees' },
    ],
    points: [
      {
        text: 'Italian full course by a chef couple',
        description: 'Homemade fresh pasta and bread made with Hokkaido flour are paired with local seafood and nearby vegetables, served one dish at a time from the appetizer to the dolce. The owner-chef is a member of the Japan Italian Cuisine Association.',
        photos: [
          { label: 'Photo of the seafood appetizer platter', alt: 'An appetizer platter with local seafood' },
          { label: 'Photo of homemade fresh pasta', alt: 'Homemade fresh pasta' },
          { label: 'Photo of the Hokkaido beef dish', alt: 'Hokkaido beef tagliata' },
        ],
      },
      {
        text: 'Warm hospitality from a married couple',
        description: 'A small pension run by a married couple since 1983. We hope to welcome you warmly, so that you will want to stay with us again.',
        photos: [
          { label: 'Photo of the entrance and front desk', alt: 'The entrance and front desk' },
          { label: 'Photo of the dining room', alt: 'The dining room on the first floor' },
        ],
      },
      {
        text: 'A quiet, tree-covered hill above Lake Abashiri',
        description: 'The pension stands on a hill surrounded by trees, with a distant view of Lake Abashiri and the sunset. Long-tailed tits and Ezo squirrels sometimes appear in the trees around the pension.',
        photos: [
          { label: 'Photo of the sunset over Lake Abashiri', alt: 'The sunset over Lake Abashiri' },
          { label: 'Photo of a long-tailed tit in the trees', alt: 'A long-tailed tit in the trees by the pension' },
        ],
      },
    ],
    pointsTitle: 'Features of Wani no Ie',
    access: 'About 15 minutes by car from Memanbetsu Airport. About 8 minutes by car from JR Abashiri Station, or 8 minutes by bus to "Hotel Abashirikoso-mae", then a 5-minute walk',
    bookingLabel: 'Check Availability',
    rooms: {
      title: 'Rooms',
      lead: 'In 2022 we renovated the whole building, turning 7 guest rooms into 4 larger rooms.',
      features: [
        { title: 'Size', text: '17 to 22 m²' },
        { title: 'Beds', text: 'Twin or triple' },
        { title: 'Capacity', text: '2 to 3 guests per room (junior high school age and older)' },
        { title: 'Facilities', text: null, items: ['Wi-Fi available', 'Yukata, towels and toothbrushes provided', 'Shared bath and toilet (the bath is used privately by each room)'] },
      ],
      photos: [
        { label: 'Photo of a twin room with a Donan cedar wall', alt: 'A twin room with a Donan cedar wall' },
        { label: 'Photo of a triple room', alt: 'A triple room' },
      ],
    },
    cuisine: {
      title: 'Cuisine',
      lead: 'Dinner and breakfast are served in the dining room on the first floor.',
      features: [
        { title: 'Breakfast', text: null, items: ['Menu: Vegetable soup, salad with eggs, bread and coffee', 'Starts at: 7:30'] },
        { title: 'Dinner', text: null, items: ['Menu: An Italian full course of appetizer, lasagna, fresh pasta, fish, meat and dolce', 'Starts at: 18:20'] },
      ],
      photos: [
        { label: 'Photo of the dining room', alt: 'The dining room on the first floor' },
        { label: 'Photo of breakfast', alt: 'Breakfast with soup and sandwiches' },
      ],
    },
  },
}

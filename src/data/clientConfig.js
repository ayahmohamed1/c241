/**
 * clientConfig.js
 * ------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH for the entire greeting card experience.
 *
 * To spin up a new client site: duplicate this file's VALUES only.
 * Do not rename top-level keys — every component maps over this
 * exact shape. Image paths can point to /src/assets/<client>/...
 * or to any hosted URL.
 * ------------------------------------------------------------------
 */

// --- استدعاء الصور هنا في بداية الملف ---
import img3 from '../assets/placeholder-3.jpg';
import img4 from '../assets/placeholder-4.jpg';
import img5 from '../assets/placeholder-5.jpg';
import img6 from '../assets/placeholder-6.jpg';
import img7 from '../assets/placeholder-7.jpg';
import img8 from '../assets/placeholder-8.jpg';
import img9 from '../assets/placeholder-9.jpg';
import img10 from '../assets/placeholder-10.jpg';
import img11 from '../assets/placeholder-11.jpg';
import img12 from '../assets/placeholder-12.jpg';
import img13 from '../assets/placeholder-13.jpg';
import img14 from '../assets/placeholder-14.jpg';
import img15 from '../assets/placeholder-15.jpg';
import img16 from '../assets/placeholder-16.jpg';
import img17 from '../assets/placeholder-17.jpg';
import songVideo from '../assets/video.mp4';

const clientConfig = {
  // ---------------------------------------------------------------
  // 1. THEME — colors referenced via CSS custom properties in index.css
  //    (also mirrored in tailwind.config.js for utility classes)
  // ---------------------------------------------------------------
  theme: {
    background: '#fdfbf7', // cream
    primary: '#1b2a4a', // navy — headings, envelope, borders
    accent: '#c98a4b', // wax seal / gold accents
    balloon: '#a9bcd8', // balloon + watercolor flower tint
  },

  // ---------------------------------------------------------------
  // 2. RECIPIENT / META
  // ---------------------------------------------------------------
  meta: {
    recipientName: 'Love',
    senderName: 'Your Person',
    pageTitle: 'Happy Birthday, Love!',
  },

  // ---------------------------------------------------------------
  // 3. SCREEN 1 — COVER (closed envelope)
  // ---------------------------------------------------------------
  cover: {
    password: '11/12/1999',
    eyebrow: 'For you',
    subtext: 'tap on the letter to open',
  },

  // ---------------------------------------------------------------
  // 4. SCREEN 2 — ENVELOPE OPEN (card pop-up + balloons)
  // ---------------------------------------------------------------
  envelopeOpen: {
    heading: 'Happy Birthday,Love!\n Its especially for you. I wanted to do something new for you. Come on, let me amaze you.',
    subtext: 'tap on the letter for more',
    balloonCount: 6,
  },

  // ---------------------------------------------------------------
  // 5. SCREEN 3 — LETTER PAGE
  // ---------------------------------------------------------------
  letter: {
    heading: 'Happy Birthday, Love! ',
    salutation: 'Happy Birthday,',
    paragraphs: [`
      انت بالذات مينفعش اقولك كل سنة وانت طيب كده وخلاص لولا المسافات الرخمة دي كان الوضع هيبقى مختلف 😂❤️
الفترة اللي فاتت كانت مليانة مشدات وتاتشات بس لازم الاكلة متحلاش من غير البهارات 😅
بتمنى في السنة الجديدة اللي اتضافت في عمرك نكون قربنا من بعض أكتر وفهمنا بعض أكتر وعرفنا نعدي أي خلاف بينا من غير ما يسيب جوانا زعل أو مسافات.
وع قد ما أنا ساعات ببقى زعلانة منك وبتضايق من حاجات بينا ع قد ما نفسي نعرف نحتوي بعض ونكون لبعض السند والراحة مش مجرد شخصين بيحبوا بعض لكن اتنين بيعرفوا يحافظوا على الحب ده.
نفسي السنة الجاية تكون مختلفة تكون سنة فيها قرب بدل المسافات وضحك أكتر من الزعل وتفاصيل كتير نعيشها سوا بدل ما نحكيها لبعض من بعيد ونبدأ نحقق كل الأحلام اللي بنتكلم عنها ونشوف حياتنا اللي مستنيينها بقالنا كتير وهي بتبدأ بجد.
ربنا يحفظك ليا، وأشوفك دايما محقق كل اللي بتحلم بيه وكل حاجة نفسك فيها وبتشاركني بيها وأكون جنبك في كل خطوة حلوة جاية.
كل سنة وأنت طيب ويا رب السنة دي تكون بداية لأيام أحلى لينا إحنا الاتنين ❤️`
    ],
    signOff: 'Always here for you.',
    images: [],
    nextLabel: 'Next',
  },

  // ---------------------------------------------------------------
  // 6. SCREEN 4 — VIDEO PAGE
  // ---------------------------------------------------------------
  video: {
    heading: 'Song For You',
    src: songVideo,
    caption: 'love you — our song',
    nextLabel: 'Next',
  },

  // ---------------------------------------------------------------
  // 7. SCREEN 5 — PHOTO COLLAGE (heart-shaped grid)
  // ---------------------------------------------------------------
  collage: {
    heading: null, // optional heading above the collage, leave null to omit
    // Order matters: this array is mapped directly, in order, onto the
    // 10 named grid areas (a–j) defined in PhotoCollage.jsx's heart layout.
    photos: [
      { src: img3, alt: 'Sharing noodles together' }, // a
      { src: img4, alt: 'A quiet moment out at night' }, // b
      { src: img5, alt: 'Street food adventure' }, // c
      { src: img6, alt: 'A day out exploring the city' }, // d (tall, spans 2 rows)
      { src: img7, alt: 'Silly matching faces' }, // e
      { src: img8, alt: 'A playful moment together' }, // f
      { src: img9, alt: 'A cat cameo' }, // g
      { src: img10, alt: 'Face masks and giggles' }, // h
      { src: img11, alt: 'A costume moment' }, // i
      { src: img12, alt: 'A costume moment' }, // i
      { src: img13, alt: 'A costume moment' }, // i
      { src: img14, alt: 'A costume moment' }, // i
    ],
    nextLabel: 'Next',
  },

  // ---------------------------------------------------------------
  // 8. SCREEN 6 — HAPPY BIRTHDAY PAGE
  // ---------------------------------------------------------------
  birthday: {
    images: [
      { src: img15, alt: 'A cozy café memory' },
      { src: img16, alt: 'A close, happy moment' },
    ],
    heading: 'Happy',
    headingScript: 'Birthday',
    backLabel: 'Back',
    nextLabel: 'Next',
  },

  // ---------------------------------------------------------------
  // 9. SCREEN 7 — FINAL COUNTER PAGE
  // ---------------------------------------------------------------
  finale: {
    startDate: '2025-09-01T00:00:00',
    loveCaption: 'اول مرة تقول بحبك',
    image: { src: img17, alt: 'The first time I said I love you' },
    heading: 'I Love You',
    headingScript: '',
    restartLabel: 'Read again',
  },
};

export default clientConfig;
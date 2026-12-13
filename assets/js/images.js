// ✏️ فقط همین فایل را برای تعویض تصاویر ویرایش کن.
// هر مقدار می‌تواند مسیر فایل داخل پروژه (assets/img/x.webp) یا لینک کامل (https://...) باشد.
// fit = اختیاری: 'contain' برای تصاویری که نباید برش بخورند (مثل لوگو) · cover = تصویر کارت و بالای صفحه پروژه · gallery = تصاویر پایین صفحه پروژه · video = ویدیوی اختیاری (خالی = ندارد)
window.IMAGES = {
  me: 'assets/img/me.webp',
  // سه تصویر قاب‌های بالای صفحه اصلی (بزرگ، پایین-چپ، پایین-راست)
  hero: ['assets/img/araxai-1.webp', 'assets/img/masterbargh-1.webp', 'assets/img/digimobile-1.webp'],
  projects: {
    masterbargh: { cover: 'assets/img/masterbargh-1.webp', gallery: ['assets/img/masterbargh-2.webp', 'assets/img/masterbargh-3.webp', 'assets/img/masterbargh-4.webp', 'assets/img/masterbargh-5.webp'], video: '' },
    webco: { cover: 'assets/img/webco-1.webp', fit: 'contain', gallery: ['assets/img/webco-2.webp', 'assets/img/webco-3.webp', 'assets/img/webco-4.webp'], video: 'assets/video/webco-trailer.mp4' },
    araxai: { cover: 'assets/img/araxai-1.webp', gallery: ['assets/img/araxai-2.webp', 'assets/img/araxai-3.webp', 'assets/img/araxai-4.webp', 'assets/img/araxai-5.webp'], video: '' },
    digimobile: { cover: 'assets/img/digimobile-1.webp', gallery: [], video: '' },
    emaroid: { cover: 'assets/img/emaroid-1.webp', gallery: [], video: '' },
    excel: { cover: 'assets/img/excel-1.webp', gallery: [], video: '' },
  }
};

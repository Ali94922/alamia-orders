/* ================= إعدادات التطبيق =================
   mode:
     'local'  = البيانات على المتصفح (الوضع الحالي — نسخة العرض)
     'remote' = البيانات على سيرفر الشركة عبر REST API
   لو غيّرت لـ remote، حط رابط السيرفر في apiBase (بدون / في الآخر).
   مفيش أي كود في الواجهة محتاج يتغيّر.
*/
window.APP_CONFIG = {
  mode: 'firebase',
  /* إعدادات فايربيست (مشروع alamia-orders-app على خطة Spark المجانية) */
  firebase: {
    projectId: 'alamia-orders-app',
    apiKey: 'AIzaSyBzKnQmTo9Ev-TP1YFL-w2l8kx4PL5LFA'
  },
  /* رقم إنستاباي اللي العملاء بيحوّلوا عليه — رقم تجربة، غيّره هنا بس */
  instapay: {
    number: '01063863717',
    demo: true
  },
  apiBase: '',            // مثال: 'https://api.example.com/alamia'
  timeoutMs: 12000
};

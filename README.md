# حضرة ساحة مدينة الهدى

موقع تعريفي لحضرة ساحة مدينة الهدى، التابعة للطريقة الجعفرية الأحمدية المحمدية.

## الهوية

- الشعار مأخوذ من القنوات الرسمية لمشيخة عموم الطريقة: صفحة فيسبوك `Imam.Algaafary` وقناة يوتيوب `@imam.algaafary`.
- الألوان مستخرجة من الشعار: الأخضر، والأبيض، والذهبي.

## التشغيل

افتح `index.html` مباشرة، أو شغّل خادماً محلياً:

```bash
npm start
```

ثم افتح `http://127.0.0.1:4173`.

## الاختبار

```bash
npm test
```

## الرفع على cPanel

الموقع ثابت، ويُرفع إلى `public_html` أو مجلد النطاق.

### نشر تلقائي من GitHub

بعد دمج التعديل على `main`، أضف أسرار المستودع التالية من GitHub:
`Settings` → `Secrets and variables` → `Actions`

- `CPANEL_FTP_SERVER`: عنوان FTP، غالباً `ftp.example.com`
- `CPANEL_FTP_USERNAME`: مستخدم FTP
- `CPANEL_FTP_PASSWORD`: كلمة مرور FTP

اختياري: متغير المستودع `CPANEL_FTP_REMOTE_DIR` إذا كان المجلد غير `public_html/`.

بعد إضافة الأسرار، أي push على `main` يرفع الموقع تلقائياً. يمكن أيضاً تشغيل workflow يدوياً من تبويب Actions.

لا تضع كلمة المرور في الملفات أو في المحادثة.

### نشر من Git داخل cPanel

إذا فعّلت Git Version Control في cPanel وربطت المستودع، الملف `.cpanel.yml` ينسخ ملفات الموقع إلى `$HOME/public_html`.
يمكن تغيير المسار بتعيين `DEPLOYPATH` قبل النشر.

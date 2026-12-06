# 🤝 راهنمای مشارکت در MyIP

> راهنمای فارسی بر پایه [CONTRIBUTING.md](CONTRIBUTING.md)؛ متن انگلیسی و دستورالعمل‌های AGENTS مرجع پروژه اصلی هستند.

از اصلاح یک عبارت تا رفع باگ و توسعه ابزارهای شبکه، مشارکت‌های واقعی ارزشمندند.

## 🚀 شروع سریع

برای توسعه نسخه فارسی:

```bash
git clone --branch fa-ir --single-branch https://github.com/AminAskariX/MyIP.git
cd MyIP
git switch -c fix/my-change
npm install -g pnpm@12.18.0
pnpm install --frozen-lockfile
pnpm dev
```

برای مشارکت در upstream، از شاخه `dev` مخزن اصلی Fork بگیرید؛ شاخه `main` فقط برای ادغام انتشار از dev است. از Node.js 26 و نسخه pnpm درج‌شده در `package.json` استفاده کنید. فقط pnpm؛ فایل قفل npm یا Yarn ایجاد نکنید.

هر PR یک موضوع مشخص داشته باشد. قبل از ارسال، `pnpm check` (تست و Build تولید) را اجرا کنید. PR اصلی را به `dev` و پس از هماهنگی با آخرین تغییرات آن ارسال کنید. برای تغییرات غیرجزئی، ابتدا ایده را با نگهدارنده مطرح کنید.

## 🧩 ساختار پروژه

| مسیر | مسئولیت |
| --- | --- |
| `frontend/` | Vue 3، Pinia، Vue Router، vue-i18n، Tailwind v4 و shadcn-vue |
| `api/` | handlerهای Express 5 |
| `server/` | سرویس‌های بک‌اند، ثبت رخداد و داده‌های خارجی |
| `common/` | توابع، اعتبارسنجی و داده مشترک |
| `tests/` | تست‌های Node |
| `frontend/locales/fa.json` | بسته زبان فارسی آزمایشی |

پیش از تغییر کد [AGENTS.md](AGENTS.md)، [frontend/AGENTS.md](frontend/AGENTS.md) یا [api/AGENTS.md](api/AGENTS.md) را مطابق محدوده کار بخوانید.

## 📐 قواعد توسعه

- JavaScript و Vue Composition API؛ TypeScript اضافه نکنید.
- توابع جدید با `const` و arrow function؛ فایل‌های جدید دارای توضیح کوتاه هدف باشند (در فایل‌های دارای قالب بدون کامنت مانند JSON، کامنت نگذارید).
- تغییر متن کاربری در زبان‌های full باید هم‌زمان در بسته‌های کامل اعمال شود؛ زبان beta به انگلیسی fallback دارد.
- لاگ بک‌اند از logger مشترک pino در `server/logger.js`؛ در API از console استفاده نکنید.
- منطق غیرتصویری و اعتبارسنجی جدید همراه تست باشد؛ تست CI به سرویس واقعی خارجی وابسته نشود.
- برای تغییر RTL، تست بصری موبایل و دسکتاپ، جهت IP/URL، نمودارها، Tab، Dialog و Drawer را گزارش کنید.

## 💡 نقاط مناسب برای مشارکت

**DNS Resolver:** فهرست در `api/data/dns-resolvers.js` و آزمون داده در `tests/dns-resolvers-data.test.js`.

**فهرست سایت‌ها:** `frontend/data/connectivity-import-lists.js`؛ آیکون PNG با اندازه 64px در `public/favicons/<id>.png`. برای دریافت آیکون‌های گمشده `pnpm fetch-favicons` را طبق دستورالعمل پروژه اجرا کنید. CI باید آفلاین بماند.

**مستندات و ترجمه:** README فارسی با حفظ لینک‌ها، Badgeها و دستورات؛ بسته رابط فارسی فعلاً در Fork مستقل توسعه می‌یابد. upstream فقط زبان‌های درخواست‌شده در [Issue #418](https://github.com/jason5ng32/MyIP/issues/418) را برای رابط می‌پذیرد، اما ترجمه README هر زبانی پذیرفتنی است. [راهنمای ترجمه](TRANSLATING_FA.md) را ببینید.

## 🧪 قبل از Pull Request

```bash
pnpm i18n-status --locale fa
pnpm test
pnpm build
```

در توضیح PR، مسئله، راه‌حل، محدودیت، فایل‌های تغییرکرده و آزمون واقعاً انجام‌شده را ذکر کنید. تصویر بدون اطلاعات حساس برای تغییر بصری مفید است. اگر آزمون مرورگر اجرا نشده، صریحاً اعلام کنید.

برای باگ یا سؤال از [راهنمای پشتیبانی](SUPPORT_FA.md) و برای امنیت از [مسیر محرمانه](SECURITY_FA.md) استفاده کنید.

## 📜 مجوز و رفتار حرفه‌ای

مشارکت تحت [AGPL-3.0](LICENSE) و [آیین رفتار پروژه](CODE_OF_CONDUCT.md) انجام می‌شود. از تبلیغ نامرتبط، Issue تکراری، ادعای تست انجام‌نشده و انتشار اطلاعات حساس پرهیز کنید.

[بازگشت به مستندات فارسی](README_FA.md)

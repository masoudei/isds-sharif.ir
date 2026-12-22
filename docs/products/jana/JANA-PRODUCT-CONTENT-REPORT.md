# گزارش کامل محتوای محصول «جانا | Jana — AI Insight»

نسخه گزارش: ۱.۰  
مخاطب: تیم محتوای سایت `isds-sharif.ir`، تیم محصول و فروش ISDS  
وضعیت: پیش‌نویس آماده استفاده پس از پاسخ به پرسش‌های باز بخش ۱۳

---

## ۰. مبنای بررسی، محدودیت‌ها و راهنمای وضعیت ادعاها

| موضوع | وضعیت |
|---|---|
| مخزن سایت `isds-sharif.ir/finback` در مسیر اعلام‌شده در دسترس نبود؛ بنابراین `src/data/site.ts`، `src/pages/products/[slug].astro`، `src/pages/products/index.astro`، محتوای برند سایت و `docs/catalog/` سایت قابل بررسی نبودند. | [NEEDS CONFIRMATION] |
| بررسی بر پایه مخزن محصول در `/home/masoud/jana` انجام شد: نسخه `1.47.0`، کامیت `c84e2ef`، تاریخ ۲۰۲۶-۱۲-۲۱؛ شامل کد بک‌اند/فرانت‌اند، changelog و مستندات محصول. | [VERIFIED from VERSION, CHANGELOG.md, git log] |
| نام محصول و نام‌گذاری‌ها: فارسی «جانا»، انگلیسی «Jana — AI Insight» یا «AI Insight (Jana)»؛ برند پلتفرم: مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS)، زیرمجموعه پژوهشکده جامع علوم و فناوری‌های همگرا، دانشگاه صنعتی شریف. | [NEEDS CONFIRMATION: نام رسمی حقوقی/برندینگ سایت باید توسط ISDS تأیید شود؛ نام انگلیسی و وابستگی سازمانی کامل در مخزن محصول نیامده است] |
| وضعیت‌ها در این گزارش: `[VERIFIED from ...]` = مستند به فایل/صفحه/کد؛ `[ASSUMPTION]` = تحلیل بازار یا سناریوی فروش، نه ادعای اثبات‌شده؛ `[NEEDS CONFIRMATION]` = نیازمند تأیید ISDS پیش از انتشار. | تعریف روش |

**قاعده انتشار:** هیچ مشتری، تاریخ، عدد عملکرد، گواهینامه، مجوز، یکپارچگی، قیمت، SLA یا ادعای انطباق در این گزارش اختراع نشده است. هرجا شواهد کافی نبوده، صریحاً `[NEEDS CONFIRMATION]` ثبت شده است.

**توجه به تناقض مستندات قدیمی و کد فعلی:** چند سند قدیمی‌تر مخزن (به‌ویژه `docs/product-discovery/*` و `docs/audit/JANA_DATA_CONNECTIVITY_AUDIT.md`) وضعیت نسخه‌های قبلی را توصیف می‌کنند. برای گزارش نهایی، مبنای اصلی `VERSION 1.47.0`، `CHANGELOG.md`، `docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md` و کد فعلی بوده است؛ هرجا وضعیت فعلی از سند قدیمی متفاوت است، در متن توضیح داده شده است.

---

## ۱. جایگاه‌یابی محصول — Product Positioning

### ۱.۱ جمله جایگاه‌یابی یک‌خطی

**فارسی:**
> جانا یک پلتفرم هوش تجاری و تحلیل داده هوش‌مصنوعی‌محور و قابل استقرار درون‌سازمانی است که داده‌های فایل و پایگاه‌داده سازمان را به مدل معنایی، پاسخ‌های مبتنی بر SQL قابل بررسی، داشبورد، پایش شاخص و اقدام سازمانی تبدیل می‌کند.

[VERIFIED from docs/product/vision.md, README.md, docs/architecture/architecture.md, docs/management-intelligence/README.md, docs/management-intelligence/deployment.md]

**English:**
> Jana is an AI-native, self-hostable business intelligence platform that turns enterprise files and databases into governed semantic models, SQL-grounded answers, dashboards, KPI monitoring, and organizational action.

[VERIFIED from docs/product/vision.md, README.md, docs/architecture/architecture.md, docs/management-intelligence/README.md, docs/management-intelligence/deployment.md]

### ۱.۲ عناوین و تگ‌لاین‌ها

| زبان | عنوان / تگ‌لاین | وضعیت |
|---|---|---|
| فارسی | **جانا | هوش مصنوعی تحلیل داده** | [NEEDS CONFIRMATION: عنوان نمایشی دقیق سایت] |
| فارسی | **جانا — AI Insight** | [NEEDS CONFIRMATION: نام انگلیسی در سایت] |
| فارسی | «جریان داده، آنالیز، نظارت، اقدام» | [VERIFIED from frontend/src/i18n/locales/fa.json — نشان in-app؛ نگارش با فاصله‌گذاری اصلاح شد] |
| فارسی | «تحلیل‌گر هوشمند کسب‌وکار شما» | [VERIFIED from frontend/src/i18n/locales/fa.json — hero ورود] |
| فارسی | «از داده‌هایتان بپرسید؛ پاسخ مستند، تصمیم روشن.» | پیشنهاد محتوای سایت [ASSUMPTION] |
| English | **Jana — AI Insight** | نام محصول طبق بریف [NEEDS CONFIRMATION: تأیید ISDS] |
| English | **Data flow, analysis, monitoring, action** | [VERIFIED from frontend/src/i18n/locales/en.json] |
| English | **Your AI business analyst** | [VERIFIED from frontend/src/i18n/locales/en.json] |
| English | *Ask your data. Get grounded answers.* | پیشنهاد محتوای سایت [ASSUMPTION] |

### ۱.۳ توضیحات کوتاه، متوسط و بلند

#### کوتاه — فارسی
جانا یک پلتفرم هوش تجاری هوش‌مصنوعی‌محور از ISDS شریف است که با اتصال به فایل‌ها و پایگاه‌های داده، به شما امکان می‌دهد به زبان فارسی یا انگلیسی از داده‌ها بپرسید، پاسخ مستند مبتنی بر SQL بگیرید، داشبورد بسازید و شاخص‌های سازمان را پایش کنید.  
[VERIFIED from docs/product/vision.md, docs/architecture/ai-architecture.md, frontend/src/i18n/locales/fa.json]

#### کوتاه — English
Jana is an AI-native business intelligence platform by ISDS Sharif that connects to your files and databases so teams can ask questions in Persian or English, get SQL-grounded answers, build dashboards, and monitor KPIs.  
[VERIFIED from docs/product/vision.md, docs/architecture/ai-architecture.md]

#### متوسط — فارسی
جانا تحلیل داده را از چرخه‌های دستی و گزارش‌سازی پراکنده جدا می‌کند. داده‌های CSV، Excel، PDF، HTML، TXT، JSON و پایگاه‌های داده PostgreSQL، MySQL، SQL Server و SQLite وارد می‌شوند، پروفایل و پاک‌سازی می‌شوند و به یک مدل معنایی قابل بازبینی تبدیل می‌گردند. کاربران کسب‌وکار می‌توانند سؤال خود را به زبان طبیعی بپرسند، SQL و منشأ پاسخ را ببینند، داشبورد بسازند، روندها و ناهنجاری‌ها را بررسی کنند و شاخص‌ها را با هدف، هشدار و اقدام سازمانی پایش کنند. جانا برای استقرار اختصاصی/درون‌سازمانی با Docker Compose طراحی شده و لایه مدل زبانی آن قابل تنظیم، جایگزین‌پذیر و در صورت نبود اتصال بیرونی به مسیرهای قطعی متکی است.  
[VERIFIED from backend/app/connectors/registry.py, docs/architecture/architecture.md, docs/architecture/ai-architecture.md, docs/management-intelligence/deployment.md]

#### متوسط — English
Jana removes manual bottlenecks from analytics. It ingests CSV, Excel, PDF, HTML, TXT, JSON, and PostgreSQL, MySQL, SQL Server, and SQLite sources; profiles and cleans them; and builds a reviewable semantic model. Business users can ask questions in natural language, inspect the SQL and provenance behind answers, create dashboards, review trends and anomalies, and monitor KPIs with targets, alerts, and actions. Jana is designed for dedicated/on-premise deployment with Docker Compose; its LLM layer is configurable and replaceable, with deterministic paths when no external model is available.  
[VERIFIED from backend/app/connectors/registry.py, docs/architecture/ai-architecture.md, docs/management-intelligence/deployment.md]

#### بلند — فارسی
جانا یک پلتفرم هوش تجاری هوش‌مصنوعی‌محور از مرکز سیستم‌های اطلاعات و علوم داده شریف است که برای سازمان‌هایی ساخته شده که می‌خواهند داده‌های خود را در اختیار خود نگه دارند و در همان حال از زبان طبیعی برای تحلیل استفاده کنند. جانا فایل‌ها و پایگاه‌های داده را وارد می‌کند، کیفیت و ساختار داده را می‌سنجد، مدل معنایی و سنجه‌های سازمانی را می‌سازد و سپس در یک زنجیره کاری واحد، پرسش‌های کاربران را به SQL فقط‌خواندنی و قابل بررسی تبدیل می‌کند، داشبورد و ویجت تولید می‌کند، روند و ناهنجاری را نشان می‌دهد، شاخص‌ها را با هدف و آستانه هشدار پایش می‌کند و از بینش تا اقدام و گزارش‌دهی می‌برد.

جانا فقط یک چت‌بات روی داده نیست: موتورهای داده، معنایی، پرس‌وجو، بینش، داشبورد، هشدار، شاخص، پایش، ریشه‌یابی و گزارش در کنار یک لایه هوش مصنوعی مبتنی بر LangGraph و منطق «اول قطعی، سپس مدل زبانی» کار می‌کنند. اعداد از SQL و موتورهای محاسباتی می‌آیند و مدل زبانی توضیح، روایت و پیشنهاد تولید می‌کند. جانا با رابط فارسی و RTL، خروجی‌های قابل بررسی، کنترل دسترسی سازمانی، سیاست‌های سطری/ستونی، گزارش حسابرسی، رمزنگاری اعتبارنامه‌ها و امکان استقرار درون‌سازمانی ارائه می‌شود. برخی قابلیت‌های سازمانی مانند SSO/OIDC، جداسازی فیزیکی کامل داده هر مستأجر و سرویس‌های تحویل پیام مانند Slack هنوز در نسخه فعلی پیاده‌سازی یا تأیید نشده‌اند و باید در گفت‌وگوی فروش شفاف بیان شوند.  
[VERIFIED from README.md, docs/architecture/architecture.md, docs/architecture/ai-architecture.md, docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md, docs/management-intelligence/security-governance.md; محدودیت‌ها: NEEDS CONFIRMATION برای وضعیت دقیق نسخه استقرار مشتری]

#### بلند — English
Jana is an AI-native business intelligence platform from Sharif Center for Information Technology and Data Science (ISDS), designed for organizations that want to keep data under their own control while using natural-language analytics. Jana ingests files and databases, profiles and cleans data, builds a semantic model and governed metrics, and then connects a single workflow: natural-language questions become read-only, inspectable SQL; results become charts and dashboards; trends and anomalies are surfaced; KPIs are monitored against targets and thresholds; and insights move into actions and reports.

Jana is not a chat bolted onto a dashboard. Data, semantic, query, insight, dashboard, alert, KPI, monitoring, root-cause, and reporting engines work alongside a LangGraph-based AI layer that is deterministic-first with LLM fallback. Numbers come from SQL and deterministic engines; the model narrates, explains, and suggests. The product includes Persian/RTL UI, inspectable answers, organizational roles, row/column access policies, audit logging, credential encryption, and dedicated/on-premise deployment. Some enterprise capabilities—such as SSO/OIDC, full physical per-tenant data isolation, and Slack delivery—are not implemented or verified in the current version and must be stated transparently in sales conversations.  
[VERIFIED from README.md, docs/architecture/architecture.md, docs/architecture/ai-architecture.md, docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md, docs/management-intelligence/security-governance.md; limitations: NEEDS CONFIRMATION for exact customer deployment status]

### ۱.۴ Elevator Pitch

**فارسی:**  
جانا یک پلتفرم هوش تجاری از ISDS شریف است که برای تیم‌هایی ساخته شده که داده‌شان در فایل‌ها و پایگاه‌های داده پخش است و برای رسیدن به پاسخ، به گزارش‌های دستی و صف درخواست تحلیل وابسته‌اند. جانا داده را وارد و پاک‌سازی می‌کند، مدل معنایی می‌سازد و به کاربران کسب‌وکار اجازه می‌دهد به زبان فارسی بپرسند، SQL و منشأ پاسخ را ببینند، داشبورد بسازند و شاخص‌ها را با هشدار و اقدام پایش کنند. استقرار درون‌سازمانی، فارسی‌محوری و اتکای اعداد به SQL از تفاوت‌های اصلی آن است.  
[VERIFIED for capabilities from docs/product/vision.md, docs/architecture/architecture.md, docs/management-intelligence/README.md; framing: ASSUMPTION]

**English:**  
Jana is a business intelligence platform from ISDS Sharif for teams whose data is scattered across files and databases and whose answers depend on manual reports and analytics queues. Jana ingests and cleans data, builds a semantic model, and lets business users ask in Persian, inspect the SQL and provenance behind answers, build dashboards, and monitor KPIs with alerts and actions. On-premise deployment, Persian-first UX, and SQL-grounded numbers are its core differentiators.  
[VERIFIED for capabilities from docs/product/vision.md, docs/architecture/architecture.md, docs/management-intelligence/README.md; framing: ASSUMPTION]

---

## ۲. مسئله بازار و دردهای سازمانی — Market Problem & Pain Points

> این بخش تحلیل بازار است، نه یافته تحقیق مشتری. برای انتشار نهایی باید با مصاحبه مشتری و شواهد میدانی ISDS اعتبارسنجی شود. [ASSUMPTION]

| # | درد سازمانی | نشانه در سازمان | هزینه/ریسک بی‌عملی | وضعیت |
|---|---|---|---|---|
| ۱ | داده پخشیده در Excel، فایل‌ها و چند پایگاه داده | هر واحد گزارش خودش را می‌سازد؛ نسخه‌های متناقض از یک عدد وجود دارد | تصمیم‌گیری کند، جلسه‌های وقت‌گیر برای رفع اختلاف عدد، اتکا به گزارش‌های دستی | [ASSUMPTION]؛ قابلیت اتصال به ۱۰ نوع منبع: [VERIFIED from backend/app/connectors/registry.py] |
| ۲ | صف درخواست تحلیل و وابستگی به تعداد کم تحلیل‌گر | مدیران منتظر تیم BI می‌مانند؛ پرسش‌های تکرارشونده دستی پاسخ داده می‌شود | تأخیر در تصمیم، هزینه فرصت، فرسودگی تیم تحلیل، بطی‌شدن چرخه سؤال تا پاسخ | [ASSUMPTION] |
| ۳ | نبود زبان مشترک کسب‌وکار برای سنجه‌ها و ابعاد | «فروش»، «درآمد» و «مشتری فعال» در هر گزارش تعریف متفاوت دارد | گزارش‌های ناسازگار، تصمیم بر پایه تعریف اشتباه، دشواری حسابرسی و توضیح عدد | [ASSUMPTION]؛ مخزن سنجه حاکمیت‌مند: [VERIFIED from docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md §4] |
| ۴ | داشبوردهای ایستا بدون اتصال به پایش و اقدام | داشبورد ساخته می‌شود ولی کسی به‌طور پیوسته آن را بررسی نمی‌کند | انحراف شاخص دیر کشف می‌شود؛ بینش به اقدام نمی‌رسد؛ پیگیری مسئولیت مبهم می‌ماند | [ASSUMPTION]؛ زنجیره KPI، هشدار، ریشه‌یابی و اقدام: [VERIFIED from docs/management-intelligence/feature-specifications.md] |
| ۵ | اتکای زیاد به تحلیل دستی و دانش افراد کلیدی | خروج یک کارشناس باعث از دست رفتن دانش تحلیل و SQL می‌شود | ریسک جانشینی، کندی آنبوردینگ، نبود حافظه سازمانی قابل اتکا | [ASSUMPTION]؛ حافظه لایه‌ای و زمینه سازمانی: [VERIFIED from docs/architecture/ai-architecture.md, backend/app/api/context.py] |
| ۶ | نگرانی از ارسال داده حساس به ابزارهای AI عمومی یا SaaS خارجی | سازمان‌ها استفاده از AI را ممنوع یا محدود می‌کنند | سایه‌ای‌شدن ابزارها، ریسک افشای داده، از دست رفتن فرصت تحلیل | [ASSUMPTION]؛ استقرار اختصاصی/درون‌سازمانی: [VERIFIED from docs/management-intelligence/deployment.md] |
| ۷ | ضعف در حکمرانی دسترسی، ردپای حسابرسی و کنترل خروجی | دسترسی‌ها در سطح فایل و اشتراک شبکه مدیریت می‌شود؛ سابقه تغییرات مبهم است | ریسک دسترسی غیرمجاز، دشواری پاسخ به ممیزی، نبود شفافیت در تغییر تعاریف | [ASSUMPTION]؛ سیاست دسترسی سطری/ستونی، نقش سازمانی و audit log: [VERIFIED from backend/app/api/access_policies.py, docs/management-intelligence/security-governance.md] |
| ۸ | نبود مهارت SQL در مدیران و کاربران کسب‌وکار | پرسش‌های ساده کسب‌وکار باید به تیم فنی ترجمه شود | فاصله بین کسی که سؤال دارد و کسی که داده را می‌فهمد؛ کندی و خطای ترجمه نیاز | [ASSUMPTION]؛ پرسش فارسی/انگلیسی و NL→SQL: [VERIFIED from docs/product/vision.md, docs/architecture/ai-architecture.md] |

### هزینه و ریسک «هیچ‌کاری نکردن»

- **تأخیر در تصمیم:** چرخه سؤال تا گزارش دستی، تصمیم‌های زمان‌حساس را عقب می‌اندازد. [ASSUMPTION]
- **تصمیم بر پایه عدد متناقض:** نبود مدل معنایی و سنجه واحد، اعتماد به گزارش را کاهش می‌دهد. [ASSUMPTION]
- **کشف دیرهنگام انحراف:** نبود پایش پیوسته شاخص و هشدار، فرصت اصلاح را از بین می‌برد. [ASSUMPTION]
- **ریسک انتشار داده با ابزارهای AI بی‌حاکمیت:** استفاده پراکنده از ابزارهای عمومی AI می‌تواند داده حساس را از کنترل سازمان خارج کند. [ASSUMPTION]
- **هزینه فرصت تحلیل‌گران:** وقت تیم داده صرف پاسخ‌های تکراری و گزارش‌سازی دستی می‌شود. [ASSUMPTION]
- **ریسک وابستگی به افراد:** دانش تعاریف و پرس‌وجوها در ذهن چند نفر باقی می‌ماند. [ASSUMPTION]

---

## ۳. پروفایل مشتری ایدئال و نقش‌های خرید — ICP & Buyers

### ۳.۱ صنایع و انواع سازمان

| بخش | تناسب | وضعیت |
|---|---|---|
| سازمان‌های متوسط تا بزرگ با چند منبع داده و گزارش‌های مدیریتی | مشتری اصلی؛ نیاز به پرسش طبیعی، داشبورد و پایش شاخص | [ASSUMPTION]؛ کاربر هدف در vision: تیم‌های کوچک/متوسط بدون زیرساخت BI اختصاصی و سازمان‌های در حال بررسی AI analytics [VERIFIED from docs/product/vision.md] |
| بانک‌ها، مؤسسات مالی، بیمه و لیزینگ | موتور تخصصی بانکداری با ۶ دسته و ۱۸ تابع؛ ریسک اعتباری، ALM، تقلب/AML، عملکرد شعبه، مشتری، گزارش‌های نظارتی | [VERIFIED from backend/app/engines/banking_engine/__init__.py, README.md]؛ اولویت بازار: [ASSUMPTION] |
| توزیع دارو، پخش، خرده‌فروشی و زنجیره تأمین | نمونه توزیع دارو، داشبوردهای فروش/جغرافیایی/موجودی/مالی و ۵۰ جدول نمونه | [VERIFIED from docs/guides/pharma.md, README.md]؛ اولویت بازار: [ASSUMPTION] |
| شرکت‌های بورسی و تحلیل‌گران مالی | ورود داده‌های صورت‌های مالی CODAL با قواعد عدم پیش‌مقیاس‌گذاری | [VERIFIED from docs/guides/CODAL-INGESTION.md]؛ اولویت بازار: [ASSUMPTION] |
| تولید، ERP، بازرگانی و هلدینگ‌ها | اتصال به PostgreSQL/MySQL/SQL Server/SQLite، فایل Excel، گزارش مدیریتی و پایش KPI | [ASSUMPTION]؛ اتصال‌ها: [VERIFIED from backend/app/connectors/registry.py] |
| سازمان‌های دولتی/عمومی و نهادهای داده‌محور با الزام استقرار داخلی | نیاز به استقرار اختصاصی/درون‌سازمانی و کنترل داده | [ASSUMPTION]؛ استقرار: [VERIFIED from docs/management-intelligence/deployment.md] |
| دانشگاه‌ها، پژوهشگاه‌ها و مراکز تحقیقاتی | تحلیل داده‌های پژوهشی و مدیریتی، فارسی‌محوری | [ASSUMPTION] |

### ۳.۲ نقش‌های خرید، کاربر روزمره و معیار تصمیم

| نقش | انگیزه/نقش در تصمیم | وضعیت |
|---|---|---|
| مدیرعامل / هیئت‌مدیره / معاون راهبری | دید یکپارچه از شاخص‌ها، گزارش اجرایی و اقدام‌های باز | [ASSUMPTION]؛ مرکز فرمان اجرایی و گزارش اجرایی: [VERIFIED from docs/management-intelligence/feature-specifications.md] |
| CIO / CDO / CTO / مدیر داده | یکپارچگی، امنیت، استقرار، معماری و جلوگیری از چندگانگی ابزار | [ASSUMPTION] |
| مدیر BI / تحلیل داده | زمان‌به‌ارزش، مدل معنایی، حاکمیت سنجه، کاهش صف درخواست‌ها | [ASSUMPTION]؛ قابلیت‌ها: [VERIFIED from docs/architecture/architecture.md] |
| CFO / مدیر مالی | دقت اعداد، گزارش‌های مالی، بودجه/پیش‌بینی، حسابرسی‌پذیری | [ASSUMPTION] |
| COO / مدیر عملیات و فروش | پایش عملکرد، هشدار انحراف، تحلیل ریشه‌ای، اقدام | [ASSUMPTION]؛ KPI/RCA/Actions: [VERIFIED from docs/management-intelligence/feature-specifications.md] |
| CISO / مدیر امنیت و حریم خصوصی | کنترل دسترسی، رمزنگاری، audit، سیاست داده و مدل زبانی | [ASSUMPTION]؛ کنترل‌ها: [VERIFIED from docs/management-intelligence/security-governance.md, backend/app/core/encryption.py] |
| تیم‌های تحلیل و مدیران کسب‌وکار (کاربر روزمره) | پرسش فارسی، داشبورد، بینش، گزارش | [VERIFIED as target users in docs/product/vision.md] |
| تیم داده و زیرساخت (کاربر فنی) | اتصال منابع، همگام‌سازی، مدل معنایی، استودیوی SQL، API | [ASSUMPTION]؛ ابزارها: [VERIFIED from docs/product-discovery/02-frontend-routes-navigation-ux.md, backend/app/api] |

**معیارهای تصمیم خرید:**

1. دقت و قابلیت ردیابی پاسخ‌ها؛ نمایش SQL و منشأ محاسبه. [VERIFIED as product capability from backend/app/api/ai_chat.py, docs/architecture/ai-architecture.md]
2. پشتیبانی فارسی و RTL در رابط و پرسش‌ها. [VERIFIED from docs/learned/sessions/2026-11-10-feat-jana-rebrand.md, frontend/src/i18n/locales/fa.json]
3. استقرار درون‌سازمانی/اختصاصی و کنترل خروج داده. [VERIFIED from docs/management-intelligence/deployment.md]
4. اتصال به منابع موجود: فایل، پایگاه‌های داده، MCP و عامل داده. [VERIFIED from backend/app/connectors/registry.py, packages/jana-agent/README.md]
5. حکمرانی سنجه، دسترسی، حسابرسی و بازبینی معنایی. [VERIFIED from docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md, backend/app/api/access_policies.py]
6. زمان‌به‌ارزش و کاهش وابستگی به گزارش‌های دستی. [ASSUMPTION]
7. انعطاف لایه مدل زبانی و امکان استفاده از مدل سازمانی/محلی. [VERIFIED from backend/app/core/llm_config.py, CHANGELOG.md v1.47.0]
8. هزینه کل مالکیت، پشتیبانی، SLA و مجوزها. [NEEDS CONFIRMATION]

---

## ۴. نمای کلی راه‌حل — Solution Overview

### ۴.۱ جانا چیست و چگونه کار می‌کند

جانا یک پلتفرم سه‌لایه شامل فرانت‌اند React، بک‌اند FastAPI و لایه داده (کاتالوگ PostgreSQL/SQLite و داده کاربر DuckDB) است. هوش مصنوعی رابط اصلی تحلیل است، اما منطق کسب‌وکار در موتورهای قطعی اجرا می‌شود و AI نقش هماهنگ‌کننده و راوی را دارد.  
[VERIFIED from docs/architecture/architecture.md, docs/product/vision.md, docs/architecture/ai-architecture.md]

**جریان کاری از ورود داده تا بینش و اقدام:**

```text
ورود داده
(Files / Databases / MCP / CODAL / Customer Agent)
      ↓
پروفایل، پاک‌سازی، آماده‌سازی و کنترل کیفیت
      ↓
مدل معنایی + واژه‌نامه + مخزن سنجه‌ها + زمینه سازمانی
      ↓
پرسش طبیعی / جستجوی ساختاریافته / استودیوی SQL
      ↓
برنامه‌ریزی قطعی → تولید SQL فقط‌خواندنی → اعتبارسنجی SQLGlot → اجرا روی DuckDB
      ↓
نتیجه + نمودار + SQL + توضیح + منشأ/هشدارها
      ↓
داشبورد / بینش / هشدار / KPI / ریشه‌یابی / پیش‌بینی
      ↓
اقدام، گزارش، خروجی، ایمیل زمان‌بندی‌شده، API / Embed
```

[VERIFIED from docs/architecture/architecture.md, docs/architecture/ai-architecture.md, README.md, docs/management-intelligence/README.md, CHANGELOG.md]

### ۴.۲ لایه‌های معماری و اجزای فنی

| لایه | اجزا | وضعیت |
|---|---|---|
| تجربه کاربری | React 19، TypeScript، Vite، TanStack Router/Query، Tailwind 4، shadcn/Radix، چارت‌های ApexCharts/ECharts، RTL و EN/FA | [VERIFIED from docs/architecture/architecture.md, docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md] |
| API و احراز هویت | FastAPI، Pydantic v2، JWT HS256 با stdlib، PBKDF2-HMAC-SHA256، کوکی httpOnly/Bearer، API Key، نقش‌های سازمانی admin/editor/viewer | [VERIFIED from docs/architecture/architecture.md, docs/management-intelligence/security-governance.md, backend/app/api/access_policies.py] |
| موتورهای داده و تحلیل | Data/Polars، Semantic، Query/DuckDB، SQL Guard/SQLGlot، Insight، Prep، Dashboard Generator، Alert، Sync، Ingest، KPI، Monitoring، RCA، Briefing، Banking، RAG، Memory، Context، Security، Formula، Search، MCP/Agent | [VERIFIED from backend/app/engines listing and docs/architecture/architecture.md] |
| هماهنگی AI | LangGraph supervisor + orchestrator سفارشی، tool_registry، planner قطعی با LLM fallback، SSE streaming، Langfuse با fallback، حافظه لایه‌ای | [VERIFIED from docs/architecture/ai-architecture.md, docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md] |
| ذخیره‌سازی | PostgreSQL برای کاتالوگ (SQLite fallback توسعه)، DuckDB برای داده کاربر، volume بارگذاری‌ها، Valkey cache | [VERIFIED from docs/architecture/architecture.md, docker-compose.prod.yml] |
| ورود داده | ۱۰ کانکتور: CSV، Excel، PDF، HTML، TXT، JSON، SQLite، PostgreSQL، MySQL، SQL Server؛ عامل داده سمت مشتری؛ MCP؛ CODAL | [VERIFIED from backend/app/connectors/registry.py, packages/jana-agent/README.md, docs/guides/CODAL-INGESTION.md] |
| لایه مدل زبانی | انتخاب مدل per-category (reasoning/sql/dashboard/fast/local)، 9router/OpenAI-compatible gateway، مدل محلی llama.cpp، BYO LLM در سطح سازمان با سیاست و سهمیه | [VERIFIED from docs/architecture/ai-architecture.md, docker-compose.prod.yml, CHANGELOG.md v1.47.0] |
| عملیات و پایش | Docker Compose، nginx، health endpoints، metrics، Sentry اختیاری، CI، deploy script با rollback snapshot | [VERIFIED from docker-compose.prod.yml, docs/development/DEPLOYMENT.md, docs/management-intelligence/deployment.md] |
| حکمرانی و امنیت | رمزنگاری Fernet اعتبارنامه‌ها، TLS پیش‌فرض با خروج صریح audited، نشست‌های read-only، SQL فقط SELECT، سیاست دسترسی سطری/ستونی، audit log، tool approvals، محدودیت حجم آپلود | [VERIFIED from backend/app/connectors/tls.py, backend/app/core/encryption.py, backend/app/api/access_policies.py, backend/app/engines/query_engine/sql_guard.py] |

### ۴.۳ امنیت، حکمرانی، حریم خصوصی، بومی‌سازی و استقرار

| موضوع | آنچه پیاده‌سازی شده | محدودیت/ادعای نکرده | وضعیت |
|---|---|---|---|
| احراز هویت | JWT HS256، refresh rotation/revocation، PBKDF2، کوکی‌های httpOnly در حالت پشتیبانی‌شده | SSO/OIDC/SAML/SCIM پیاده‌سازی نشده است | [VERIFIED from docs/management-intelligence/security-governance.md] |
| کنترل دسترسی | نقش‌های سازمانی admin/editor/viewer؛ سیاست‌های سطری و ستونی برای هر کاربر/جدول؛ جداسازی دسترسی در API و پرس‌وجو | SSO/ورود سازمانی و RBAC کامل در سطح همه موجودیت‌ها نیازمند تأیید؛ جداسازی فیزیکی کامل DuckDB برای هر مستأجر partial | [VERIFIED from docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md, backend/app/api/access_policies.py] |
| رمزنگاری اعتبارنامه | Fernet (AES-128-CBC + HMAC) با PBKDF2؛ خطای رمزگشایی صریح؛ ابزار re-encrypt | رمزنگاری دیسک/DuckDB file و TDE کاتالوگ در مخزن تأیید نشده | [VERIFIED from backend/app/core/encryption.py; gap from docs/security/JANA_DATA_AGENT_THREAT_MODEL.md] |
| امنیت انتقال | TLS پیش‌فرض verify-full برای PostgreSQL/MySQL/SQL Server، خروج فقط با تنظیم صریح و ثبت در audit؛ read-only session پیش‌فرض | رمزنگاری end-to-end در واسط‌های میانی مشتری بستگی به سیاست مشتری دارد | [VERIFIED from backend/app/connectors/tls.py] |
| امنیت پرس‌وجو | SQLGlot validation، فقط SELECT/WITH، allowlist جدول/ستون، تزریق LIMIT، بلاک‌کردن دستورهای نوشتنی؛ پارامترگذاری | محدودیت‌های اجرایی مانند JOIN/CTE حداکثری در مستندات آمده؛ عملکرد روی حجم‌های بسیار بزرگ نیازمند benchmark است | [VERIFIED from backend/app/engines/query_engine/sql_guard.py, docs/architecture/architecture.md] |
| حسابرسی | AuditMiddleware برای ایجاد/تغییر/حذف منابع و رویدادهای تعریف‌شده؛ خروجی audit | پوشش کامل همه عملیات‌ها و lineage سطح ستون/ردیف نیازمند تأیید | [VERIFIED from docs/management-intelligence/security-governance.md; partial from baseline] |
| حریم خصوصی و خروج داده | در حالت استقرار اختصاصی، داده در DuckDB همان استقرار ذخیره می‌شود؛ اعتبارنامه رمزنگاری می‌شود؛ در صورت اتصال به ارائه‌دهنده LLM، متن/زمینه ارسالی به آن ارائه‌دهنده می‌رود؛ مدل محلی و مسیرهای قطعی fallback وجود دارد | ادعای «هیچ داده‌ای هرگز خارج نمی‌شود» در صورت استفاده از LLM ابری صادق نیست؛ اجرای کامل air-gap برای همه قابلیت‌ها نیازمند تأیید و آزمون است | [VERIFIED from docs/management-intelligence/deployment.md, docs/management-intelligence/security-governance.md; air-gap: NEEDS CONFIRMATION] |
| بومی‌سازی | زبان پیش‌فرض فارسی و RTL، برابری کلیدهای EN/FA در مستندات، پرسش فارسی/انگلیسی، برچسب‌ها و آگهی‌های محلی‌شده، منطق دوره شاخص با داده جلالی در نمونه‌ها | پوشش کامل تقویم جلالی در همه نماها و یکسان‌سازی همه رشته‌ها نیازمند بازبینی نهایی | [VERIFIED from docs/learned/sessions/2026-11-10-feat-jana-rebrand.md, docs/management-intelligence/README.md, frontend/src/i18n/locales/fa.json; gap: NEEDS CONFIRMATION] |
| استقرار | استقرار اختصاصی/درون‌سازمانی single-node با Docker Compose؛ nginx، backend، PostgreSQL، Valkey، 9router و llama.cpp؛ health endpoints؛ snapshot rollback | HA، multi-region، cloud control plane، sizing رسمی، SLA و RTO/RPO مکتوب تأیید نشده؛ عامل سمت مشتری پیاده‌سازی شده ولی certification شبکه واقعی/chaos آن unproven است | [VERIFIED from docs/management-intelligence/deployment.md, docker-compose.prod.yml, docs/development/DEPLOYMENT.md, baseline §4-7] |
| انطباق و گواهی | هیچ ادعای ISO 27001، SOC 2، HIPAA، PCI یا مجوز خاص در مخزن تأیید نشد | تا دریافت مستندات رسمی، هیچ گواهی/انطباقی در سایت ذکر نشود | [NEEDS CONFIRMATION] |

**نکته مهم برای فروش و سایت:** جانا در نسخه فعلی مدل «کپی و تحلیل محلی» دارد؛ داده از منبع استخراج و در DuckDB همان استقرار تحلیل می‌شود و پرس‌وجوی زنده/CDC روی منبع در نسخه فعلی پیاده‌سازی نشده است. این موضوع باید در گفت‌وگوی فنی شفاف بیان شود.  
[VERIFIED from docs/audit/JANA_DATA_CONNECTIVITY_AUDIT.md, docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md §5]

---

## ۵. قابلیت‌ها و ویژگی‌ها — Capabilities & Features

> ۱۵ قابلیت اصلی در ۵ گروه. هر ردیف شامل نام، خلاصه یک‌خطی، ارزش کاربری، مثال کاربردی و وضعیت است.

### ۵.۱ داده، ورود و آماده‌سازی

| # | قابلیت | خلاصه یک‌خطی | ارزش کاربری | مثال کاربردی | وضعیت |
|---|---|---|---|---|---|
| ۱ | اتصال و ورود داده از فایل، پایگاه‌داده و ابزار بیرونی | ورود از ۱۰ نوع منبع (CSV، Excel، PDF، HTML، TXT، JSON، SQLite، PostgreSQL، MySQL، SQL Server)، MCP، CODAL و عامل داده سمت مشتری | یک پنجره واحد برای داده‌های پخشیده؛ بدون نیاز به کپی دستی مکرر | اتصال به ERP روی SQL Server، بارگذاری فایل فروش Excel و استعلام CODAL برای یک نماد بورسی | [VERIFIED from backend/app/connectors/registry.py, packages/jana-agent/README.md, docs/guides/CODAL-INGESTION.md] |
| ۲ | عملیات ورود، همگام‌سازی و کیفیت داده | صف مقیاس‌پذیر ورود، retry/backoff، lease/dedupe، انتشار stage→verify→swap، همگام‌سازی افزایشی با watermark، تأیید drift، سلامت منبع؛ پروفایل و پاک‌سازی خودکار Excel؛ prep/compare/undo | ورود قابل اتکا و قابل تکرار؛ دیده‌شدن ناقص‌بودن داده؛ کاهش کار دستی پاک‌سازی | بارگذاری فایل‌های ماهانه فروش و همگام‌سازی روزانه جدول سفارش‌ها با اعلام تغییر طرح‌واره | [VERIFIED from docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md §2-4, README.md, docs/product-discovery/06-data-connectors-semantic-rag.md] |

### ۵.۲ مدل معنایی، سنجه و حکمرانی

| # | قابلیت | خلاصه یک‌خطی | ارزش کاربری | مثال کاربردی | وضعیت |
|---|---|---|---|---|---|
| ۳ | مدل معنایی خودکار، ویرایشگر مدل، فرمول و منشأ | ساخت مدل معنایی از ساختار داده، ویرایش تعاریف، فرمول‌های امن، بازبینی معنایی، metadata API و provenance | زبان مشترک بین کاربر کسب‌وکار و داده؛ پاسخ‌های قابل توضیح و اصلاح‌پذیر | تعریف فرمول «حاشیه سود خالص» و اصلاح برچسب فارسی ستون‌ها پیش از انتشار داشبورد | [VERIFIED from docs/architecture/architecture.md, docs/product-discovery/06-data-connectors-semantic-rag.md, backend/app/api/models.py, frontend/src/i18n/locales/fa.json] |
| ۴ | مخزن سنجه‌های حاکمیت‌مند، واژه‌نامه و زمینه سازمانی | چرخه زندگی draft → in_review → published → deprecated با نسخه‌های تغییرناپذیر و تأیید؛ تزریق سنجه‌های منتشرشده به زمینه چت با provenance؛ واژه‌نامه ترجمه ستون‌ها؛ آیتم‌های زمینه سازمانی و حافظه لایه‌ای | تعریف واحد از سنجه‌ها؛ کاهش تناقض گزارش‌ها؛ زمینه‌سازی پاسخ‌های AI با دانش سازمان | تأیید تعریف «درآمد خالص» توسط مدیر مالی و استفاده خودکار همان تعریف در پرسش‌های چت | [VERIFIED from docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md §4, backend/app/engines/metrics_context.py, backend/app/api/context.py, docs/architecture/ai-architecture.md] |
| ۵ | دسترسی، حسابرسی و حکمرانی | نقش‌های سازمانی admin/editor/viewer؛ سیاست‌های سطری/ستونی؛ API Key با دامنه دسترسی؛ audit log؛ تأیید ابزارهای نوشتنی؛ محدودیت حجم آپلود؛ rate limiting | کنترل اینکه چه کسی چه داده‌ای می‌بیند؛ حسابرسی‌پذیری اقدامات؛ کاهش ریسک افشا | محدودکردن یک نقش به ستون‌های غیرحساس و ردیف‌های منطقه خودش | [VERIFIED from backend/app/api/access_policies.py, docs/management-intelligence/security-governance.md, CHANGELOG.md v1.44-1.45, docs/development/security.md] |

### ۵.۳ تحلیل هوشمند و بینش

| # | قابلیت | خلاصه یک‌خطی | ارزش کاربری | مثال کاربردی | وضعیت |
|---|---|---|---|---|---|
| ۶ | گفت‌وگوی تحلیلی فارسی و انگلیسی مبتنی بر SQL | پرسش به زبان طبیعی، تشخیص قصد، NL→SQL اول قطعی با fallback مدل، SQLGuard/SQLGlot، حلقه ترمیم SQL، نمایش SQL و مراحل تفکر، استریم SSE، تحلیل عمیق محدود با فرضیه و اعتبارسنجی | پاسخ سریع بدون SQL‌نویسی، اما با امکان بررسی عدد و منبع؛ پشتیبانی از پرسش‌های چندمرحله‌ای | «فروش استان‌ها در سه ماه گذشته را مقایسه کن و علت اختلاف را نشان بده» | [VERIFIED from docs/architecture/ai-architecture.md, docs/product-discovery/05-ai-orchestration.md, CHANGELOG.md v1.41.0, frontend/src/i18n/locales/fa.json] |
| ۷ | جستجوی ساختاریافته و پاسخ‌های ذخیره‌شده | تجزیه عبارت جستجو به توکن‌های قابل ویرایش، Query Compiler v2، فرمول‌های سطح پاسخ، نمای Pivot، قالب‌بندی شرطی، ذخیره/تکثیر پاسخ، کاوشگر بصری و استودیوی SQL | مسیر میان کاربر کسب‌وکار و تحلیل‌گر فنی؛ ساخت و بازاستفاده از پرس‌وجوهای قطعی | ساخت یک پاسخ «فروش ماهانه به تفکیک محصول» و ذخیره آن برای استفاده هفتگی | [VERIFIED from CHANGELOG.md v1.25-1.32, backend/app/api/search.py, frontend/src/i18n/locales/fa.json] |
| ۸ | بینش، ناهنجاری، روند، تحلیل تغییر و پیش‌بینی | خلاصه، روند، ناهنجاری، پیشنهاد؛ تحلیل تغییر قطعی؛ اسکن ناهنجاری؛ پیش‌بینی یک‌کلیکی و what-if؛ دیدگاه‌های ساختاریافته | کشف مسائل پیش از تبدیل‌شدن به بحران؛ تصمیم مبتنی بر روند و سناریو | تشخیص جهش غیرعادی فروش یک استان و پیش‌بینی تقاضای ماه بعد | [VERIFIED from CHANGELOG.md Unreleased, docs/product-discovery/05-ai-orchestration.md, backend/app/api/insights.py, backend/app/engines/kpi_engine] |

### ۵.۴ داشبورد، هوش مدیریتی و گزارش

| # | قابلیت | خلاصه یک‌خطی | ارزش کاربری | مثال کاربردی | وضعیت |
|---|---|---|---|---|---|
| ۹ | داشبوردهای تولیدشده با AI و قابل ویرایش | ۲۷ پلاگین ویجت در رجیستری فعلی (KPI، نمودارها، جدول، نقشه جغرافیایی، بینش هوشمند، تب دسته‌ای، فیلتر و…)؛ JSON داشبورد؛ چیدمان ۲۴ ستونی؛ ویرایش با زبان طبیعی؛ نسخه‌ها/بازیابی؛ تأیید داشبورد؛ lineage؛ import/export؛ embed | ساخت سریع نمای مدیریتی و حفظ کنترل انسانی؛ تاریخچه تغییرات و قابلیت تعبیه | ساخت داشبورد فروش و توزیع با KPI، روند ماهانه، نقشه استان و جدول محصولات پرفروش | [VERIFIED from frontend/src/engines/dashboard/widgets/index.ts, CHANGELOG.md v1.39-1.40, docs/guides/pharma.md, docs/product-discovery/07-user-journeys.md] |
| ۱۰ | هوش مدیریتی: مرکز فرمان، KPI، ریشه‌یابی، گزارش اجرایی و اقدام | مرکز فرمان با presets نقش (مدیرعامل/مالی/فروش/عملیات)؛ ثبت KPI/هدف/آستانه/دوره؛ پایش ۶ نوع رویداد؛ RCA ابعادی با محدودیت‌های روشن؛ benchmark؛ briefing زمان‌بندی‌شده درون‌برنامه‌ای؛ مرکز اقدام با مسئول/مهلت/یادداشت | تبدیل شاخص به تصمیم و اقدام؛ پاسخ به «چه شد و چه باید کرد؟» با شواهد | هشدار انحراف حاشیه سود، بررسی ریشه‌ای توسط بعد شعبه، صدور اقدام برای مدیر منطقه | [VERIFIED from docs/management-intelligence/feature-specifications.md, docs/management-intelligence/README.md] |
| ۱۱ | هشدارها، اعلان‌ها و نبض سازمان | قوانین هشدار، پیشنهاد هشدار، snooze، آزمون dry-run؛ هشدارهای KPI با چرخه new→acknowledged→investigating→resolved/dismissed و dedupe؛ اعلان‌های محلی‌شده FA/EN | اطلاع به‌موقع از انحراف شاخص و داده؛ ثبت پاسخ‌گویی و کاهش نویز | دریافت اعلان «افت شدید فروش» همراه شواهد و ثبت اقدام رسیدگی | [VERIFIED from docs/management-intelligence/feature-specifications.md, backend/app/api/alerts.py, CHANGELOG.md v1.46.4] |
| ۱۲ | گزارش‌ها، خروجی‌ها و اشتراک | گزارش چندبلوکی markdown/SQL/metric؛ خروجی CSV؛ صفحه‌گسترده با فرمول؛ استودیوی SQL؛ snapshot زمان‌بندی‌شده ایمیلی داشبورد با HTML/PDF از طریق SMTP؛ import/export/embed داشبورد | توزیع گزارش در سازمان و اتصال به فرایندهای کاری؛ خروجی قابل استفاده در ابزارهای دیگر | ارسال ایمیل دوره‌ای گزارش مدیریتی به گروه مدیران و ذخیره خروجی CSV برای تحلیل بیشتر | [VERIFIED from CHANGELOG.md v1.26-1.39, docs/product-discovery/04-backend-apis-services.md, backend/app/api/reports.py] |

### ۵.۵ پلتفرم AI، ابزارها و دامنه‌های تخصصی

| # | قابلیت | خلاصه یک‌خطی | ارزش کاربری | مثال کاربردی | وضعیت |
|---|---|---|---|---|---|
| ۱۳ | MCP، API و تعبیه | کلاینت MCP برای HTTP/stdio و کشف/فراخوانی ابزار؛ ورود داده از سرور MCP؛ REST API با کلید؛ مسیر embed داشبورد؛ tool approvals برای ابزارهای نوشتنی؛ محدودیت SSRF/allowlist | اتصال به ابزارها و محصولات دیگر بدون انتظار برای کانکتور اختصاصی؛ تعبیه تحلیل در پورتال | اتصال به یک سرور MCP داخلی برای دریافت داده یا فراخوانی ابزار سازمانی | [VERIFIED from docs/architecture/MCP-ARCHITECTURE.md, backend/app/api/mcp_connectors.py, CHANGELOG.md v1.45.0, backend/app/api/embed.py] |
| ۱۴ | لایه مدل زبانی انعطاف‌پذیر، BYO LLM و ارزیابی | انتخاب مدل per-category؛ تنظیم ارائه‌دهنده، سیاست data_handling، timeout/retry و سهمیه ماهانه در سطح سازمان؛ SSRF guard؛ Langfuse با fallback؛ مدل محلی llama.cpp؛ مجموعه ارزیابی NL→SQL با مقایسه رگرسیون و latency | حاکمیت هزینه و انتخاب مدل سازگار با سیاست داده؛ سنجش کیفیت پیش از تغییر مدل/پرامپت | سازمان از ارائه‌دهنده داخلی خود استفاده می‌کند و سهمیه ماهانه هر واحد را تعیین می‌کند | [VERIFIED from docs/architecture/ai-architecture.md, CHANGELOG.md v1.46-1.47, backend/app/core/llm_config.py, backend/app/api/evals.py] |
| ۱۵ | تحلیل‌گرهای سازمانی و دامنه‌های تخصصی | پرسونای تحلیل‌گر با محدوده مجموعه‌داده/کانکتور/ابزار و آزمون dry-run؛ موتور بانکداری با ۶ دسته/۱۸ تابع و ۱۱ قصد؛ Connector Knowledge Packs؛ ورود CODAL؛ نمونه توزیع دارو | پاسخ‌های تخصصی‌تر برای حوزه‌ها و نقش‌های مشخص؛ کاهش زمان راه‌اندازی دانش دامنه | تحلیل‌گر «مالی» با محدوده فقط داده‌های مالیاتی و ابزارهای مجاز | [VERIFIED from CHANGELOG.md v1.44-1.46, backend/app/engines/banking_engine/__init__.py, docs/guides/CODAL-INGESTION.md, docs/guides/pharma.md] |

---

## ۶. سناریوهای کاربردی — Use Cases

> این سناریوها بر پایه قابلیت‌های تأییدشده طراحی شده‌اند؛ اثر کسب‌وکار کیفی است و عدد اثبات‌شده مشتری ندارد. هرگونه عدد، نام مشتری یا نتیجه کمی پیش از انتشار باید مستند شود. [ASSUMPTION / NEEDS CONFIRMATION]

| # | سناریو | چالش سازمان | جریان کار در جانا | خروجی | اثر کسب‌وکار (کیفی) | وضعیت |
|---|---|---|---|---|---|---|
| ۱ | مرکز فرمان مدیرعامل و گزارش اجرایی | مدیر ارشد باید از چند داشبورد و گزارش دستی به یک نمای واحد برسد | تعریف KPI و اهداف → snapshot وضعیت → مرکز فرمان با نقش مدیرعامل → گزارش اجرایی با حقایق تأییدشده و پیشنهادها | نمای وضعیت شاخص‌ها، اهداف، هشدارها، اقدام‌های باز و گزارش اجرایی زمان‌بندی‌شده | تصمیم‌گیری سریع‌تر با دید واحد؛ کاهش زمان جمع‌آوری گزارش دستی | قابلیت: [VERIFIED from docs/management-intelligence/feature-specifications.md]؛ اثر: [ASSUMPTION] |
| ۲ | پایش KPI و هشدار زودهنگام + ریشه‌یابی | انحراف شاخص دیر کشف می‌شود و ریشه آن مبهم است | ثبت KPI با هدف/آستانه/بعد → اجرای چرخه پایش → هشدار با شواهد → بررسی ریشه‌ای ابعادی → ثبت اقدام | هشدار با شدت و شواهد؛ تفکیک سهم ابعاد؛ یافته‌ها و اقدام مسئول‌دار | کشف زودهنگام انحراف؛ پاسخ‌گویی روشن‌تر؛ کاهش تحلیل‌های دستی مکرر | قابلیت: [VERIFIED from docs/management-intelligence/README.md]؛ اثر: [ASSUMPTION] |
| ۳ | پیش‌بینی فروش/تقاضا و سناریوسازی | برنامه‌ریزی بر پایه حدس یا مدل‌های صفحه‌گسترده موازی انجام می‌شود | انتخاب سری زمانی → پیش‌بینی یک‌کلیکی/what-if → مقایسه سناریو → افزودن نمودار به داشبورد | پیش‌بینی روند، تحلیل سناریو، داشبورد تصمیم | برنامه‌ریزی منظم‌تر و شفاف‌تر؛ کاهش وابستگی به فایل‌های دستی | قابلیت: [VERIFIED from docs/product-discovery/05-ai-orchestration.md, CHANGELOG.md]؛ اثر: [ASSUMPTION] |
| ۴ | تحلیل مشتری، بخش‌بندی و ریزش | سازمان تصویر یکپارچه از بخش‌ها و ریسک ریزش مشتری ندارد | اتصال داده CRM/فروش → مدل معنایی → بخش‌بندی، تحلیل ریزش و next-best-action در حوزه بانکی یا پرسش‌های مشتری | بخش‌های مشتری، شاخص ریزش، پیشنهاد اقدام | تمرکز منابع روی بخش‌های ارزشمندتر؛ کاهش ریسک ریزش | قابلیت بانکی: [VERIFIED from backend/app/engines/banking_engine/__init__.py]؛ اثر: [ASSUMPTION] |
| ۵ | ریسک، تقلب و AML | حجم تراکنش‌ها و پراکندگی داده، پایش دستی را ناکارآمد می‌کند | ورود داده تراکنش/مشتری → اجرای اسکن AML، پایش تراکنش، تطبیق هوشمند و ریسک اعتباری → بررسی نتایج و هشدار | فهرست موارد مشکوک، شاخص‌های ریسک، خلاصه مدیریتی | کاهش زمان غربالگری؛ مستندسازی بهتر بررسی‌ها | قابلیت: [VERIFIED from backend/app/engines/banking_engine/__init__.py, README.md]؛ اثر: [ASSUMPTION] |
| ۶ | تحلیل صورت‌های مالی و داده‌های CODAL | داده‌های کدال در فایل‌ها و قالب‌های پیچیده است و جمع‌زدن مقیاس‌ها خطاپذیر است | اجرای جریان ورود CODAL با قواعد deduplic و scale → مدل معنایی با سنجه‌های امن → پرسش و داشبورد مالی | جدول‌های حقایق صورت‌های مالی، سری ماهانه، داشبورد تحلیل شرکت | تحلیل سریع‌تر صورت‌های مالی؛ کاهش خطای مقیاس و رونویسی دستی | قابلیت: [VERIFIED from docs/guides/CODAL-INGESTION.md]؛ اثر: [ASSUMPTION] |
| ۷ | توزیع دارو و زنجیره تأمین | فروش، جغرافیا، موجودی انبار و وصول مطالبات در چند فایل/سیستم جداست | بارگذاری داده توزیع دارو → داشبوردهای فروش/جغرافیایی/ویزیتور/موجودی/مالی → پرسش‌های فارسی نمونه | نقشه فروش استان، رتبه‌بندی محصول/ویزیتور، وضعیت موجودی، گزارش مالی | دید عملیاتی واحد؛ کشف سریع‌تر کمبود و عملکرد ضعیف | قابلیت: [VERIFIED from docs/guides/pharma.md]؛ اثر: [ASSUMPTION] |
| ۸ | پاک‌سازی داده‌های Excel و گزارش‌های فصلی | فایل‌های Excel با سربرگ‌های کثیف، چند شیت و ساختار نامنظم کیفیت تحلیل را پایین می‌آورد | بارگذاری Excel → تشخیص ساختار/پاک‌سازی خودکار → پروفایل و پیشنهاد پاک‌سازی → آماده‌سازی/مقایسه → گزارش | مجموعه داده تمیز، گزارش کیفیت، مقایسه دوره‌ها | کاهش زمان تهیه داده؛ افزایش اعتماد به گزارش | قابلیت: [VERIFIED from README.md, docs/product-discovery/06-data-connectors-semantic-rag.md]؛ اثر: [ASSUMPTION] |
| ۹ | تحلیل اسناد و فایل‌های متنی/PDF | بخشی از دانش سازمان در PDF/HTML/TXT و گزارش‌های غیرساختاریافته است | استخراج جدول/متن از PDF/HTML/TXT/JSON → ذخیره به‌عنوان مجموعه داده یا زمینه → پرسش/گزارش مبتنی بر داده استخراج‌شده | جدول یا متن ساختاریافته، پاسخ همراه با منبع | دسترسی سریع‌تر به داده‌های گزارش‌ها؛ کاهش کپی دستی | استخراج: [VERIFIED from backend/app/connectors/registry.py]؛ «پرسش‌وپاسخ کامل روی اسناد با ارجاع»: [NEEDS CONFIRMATION]؛ اثر: [ASSUMPTION] |
| ۱۰ | پایش عملیاتی، سلامت داده و همگام‌سازی | مدیر داده نمی‌داند کدام منبع کهنه یا ناموفق است | مشاهده وضعیت sync/health، هشدارهای connector/KPI، اجرای مجدد، رفع drift | وضعیت منابع، هشدار داده کهنه/ناموفق، گزارش عملیات | کاهش داده کهنه در تصمیم‌ها؛ پاسخ سریع‌تر تیم داده | قابلیت: [VERIFIED from baseline §2-4, docs/management-intelligence/README.md]؛ پوشش کامل freshness SLO: [NEEDS CONFIRMATION] |
| ۱۱ | داشبورد تعبیه‌شده یا API برای پورتال/محصول | تیم محصول می‌خواهد تحلیل را داخل نرم‌افزار خودش نشان دهد | ساخت داشبورد → تأیید/نسخه‌گذاری → دریافت embed/API → نمایش در پورتال با کنترل دسترسی | نمای تعبیه‌شده یا API گزارش | توزیع تحلیل در کانال‌های سازمانی؛ کاهش ساخت رابط جداگانه | Embed/API: [VERIFIED from backend/app/api/embed.py, docs/product-discovery/07-user-journeys.md]؛ SDK عمومی/OEM: [NEEDS CONFIRMATION] |

---

## ۷. تمایزها — Differentiators

> مقایسه‌ها بر پایه قابلیت‌های تأییدشده محصول است؛ هیچ benchmark رقابتی یا ادعای برتری مطلق بدون آزمون منتشر نشود. [NEEDS CONFIRMATION]

| # | تمایز | چرا مهم است | مقایسه با | شاهد/وضعیت |
|---|---|---|---|---|
| ۱ | فارسی‌محوری واقعی: رابط پیش‌فرض FA/RTL، پرسش فارسی، برچسب‌ها و اعلان‌های محلی‌شده | کاربران ایرانی لازم نیست پرسش را به انگلیسی بازنویسی کنند یا با چیدمان شکسته RTL کار کنند | BI سنتی و ابزارهای خارجی که فارسی/تقویم را به‌صورت ثانویه поддерживают | [VERIFIED from docs/learned/sessions/2026-11-10-feat-jana-rebrand.md, frontend/src/i18n/locales/fa.json]؛ برتری رقابتی: [NEEDS CONFIRMATION] |
| ۲ | اعداد مبتنی بر SQL و معماری deterministic-first | کاهش پاسخ‌های بی‌پشتوانه؛ نمایش SQL، اعتبارسنجی SQLGlot، حلقه ترمیم و هشدارهای منشأ | چت‌بات‌های عمومی AI و داشبوردهای فقط‌نمایشی | [VERIFIED from docs/architecture/ai-architecture.md, docs/architecture/architecture.md, frontend/src/i18n/locales/fa.json] |
| ۳ | زنجیره کامل از سؤال تا اقدام سازمانی | فقط نمودار تحویل نمی‌دهد: داشبورد، KPI، هشدار، ریشه‌یابی، گزارش اجرایی، اقدام و گزارش‌گیری را پوشش می‌دهد | ابزارهای BI که در حد داشبورد متوقف می‌شوند و تحلیل دستی جدا از اقدام است | [VERIFIED from docs/management-intelligence/feature-specifications.md, README.md] |
| ۴ | حکمرانی در طراحی: مدل معنایی، مخزن سنجه، دسترسی سطری/ستونی، حسابرسی | سازمان می‌تواند تعریف واحدی از سنجه‌ها و مرزهای دسترسی داشته باشد و تغییرات را حسابرسی کند | صفحه‌گسترده‌ها و گزارش‌های دستی فاقد حاکمیت متمرکز | [VERIFIED from docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md, backend/app/api/access_policies.py, docs/management-intelligence/security-governance.md] |
| ۵ | استقرار اختصاصی/درون‌سازمانی و انعطاف لایه مدل | داده در محیط سازمان می‌ماند؛ سازمان می‌تواند از مدل محلی/ارائه‌دهنده خودش استفاده کند و سهمیه و سیاست data_handling تعیین کند | ابزارهای SaaS ابری خارجی که خروج داده و وابستگی به ارائه‌دهنده دارند | [VERIFIED from docs/management-intelligence/deployment.md, CHANGELOG.md v1.47.0, backend/app/core/llm_config.py]؛ «کاملاً air-gapped»: [NEEDS CONFIRMATION] |
| ۶ | تولید و ویرایش داشبورد با زبان طبیعی، با حفظ نسخه/تأیید/lineage | کاربر کسب‌وکار سریع به نمای قابل استفاده می‌رسد؛ تحلیل‌گر هم می‌تواند کنترل حرفه‌ای (SQL/مدل/فرمول) داشته باشد | ابزارهای BI سنتی با ساخت دستی ویجت‌ها و آموزش طولانی | [VERIFIED from CHANGELOG.md v1.39-1.40, docs/product-discovery/07-user-journeys.md] |
| ۷ | طیف اتصال و دامنه‌های آماده: ۱۰ کانکتور، MCP، عامل داده، CODAL، موتور بانکداری و دانش دامنه | کاهش زمان اتصال به داده‌های واقعی سازمان و شروع سریع‌تر برای بانکداری/مالی/توزیع | ابزارهای عمومی که برای هر منبع به ETL اختصاصی نیاز دارند | [VERIFIED from backend/app/connectors/registry.py, docs/guides/CODAL-INGESTION.md, backend/app/engines/banking_engine/__init__.py]؛ زمان‌به‌ارزش عددی: [NEEDS CONFIRMATION] |
| ۸ | دو مسیر کاربری: مسیر ساده کسب‌وکار و مسیر حرفه‌ای فنی | مدیر سؤال می‌پرسد؛ تحلیل‌گر با استودیوی SQL، کاوشگر بصری، مدل معنایی و API کنترل کامل دارد | ابزارهایی که فقط برای تحلیل‌گر یا فقط برای کاربر تجاری ساخته شده‌اند | [VERIFIED from docs/product-discovery/02-frontend-routes-navigation-ux.md, CHANGELOG.md v1.25+] |
| ۹ | عامل سمت مشتری برای شبکه‌های خصوصی (با وضعیت پایلوت) | داده‌بانک در شبکه مشتری باید بدون بازکردن پورت ورودی به‌صورت outbound متصل شود | نیاز ابزارهای ابری به دسترسی مستقیم یا VPN | پیاده‌سازی و control plane: [VERIFIED from packages/jana-agent/README.md, backend/app/api/agent.py]؛ تأیید نهایی شبکه واقعی/chaos: [NEEDS CONFIRMATION from baseline §4] |

---

## ۸. یکپارچگی‌ها و سازگاری — Integrations & Compatibility

### ۸.۱ منابع داده و اتصال‌ها

| دسته | پشتیبانی‌شده | روش/نکته | وضعیت |
|---|---|---|---|
| فایل‌ها | CSV، Excel (`.xlsx`/`.xls`)، PDF، HTML، TXT/TSV/PSV، JSON | آپلود از رابط، پروفایل و ورود به DuckDB؛ استخراج جدول/متن از PDF/HTML/TXT | [VERIFIED from backend/app/connectors/registry.py] |
| پایگاه‌های داده | PostgreSQL، MySQL، SQL Server، SQLite | اتصال مستقیم با رمزنگاری اعتبارنامه، TLS پیش‌فرض verify-full، نشست read-only؛ SQLite مسیر فایل محلی | [VERIFIED from backend/app/connectors/registry.py, backend/app/connectors/tls.py] |
| انبار داده / دریاچه داده / NoSQL | Oracle، MongoDB، Snowflake، BigQuery، Redshift، Databricks، SAP، Kafka در رجیستری فعلی وجود ندارند | برای این منابع باید مسیر MCP، عامل داده سفارشی یا بارگذاری فایل طراحی شود | [VERIFIED absence from backend/app/connectors/registry.py]؛ پشتیبانی آینده: [NEEDS CONFIRMATION] |
| MCP | کلاینت MCP با HTTP و stdio؛ کشف ابزار، فراخوانی ابزار، ورود داده با سناریوی AI یا دستی | stdio با allowlist و محافظت SSRF؛ ابزارهای نوشتنی نیازمند تأیید | [VERIFIED from docs/architecture/MCP-ARCHITECTURE.md, CHANGELOG.md v1.45.0] |
| عامل داده سمت مشتری | `jana-agent` با خروج HTTPS، توکن یک‌بارمصرف، job/lease/parts و ثبت در کنترل‌پلین | مناسب داده‌بانک‌های شبکه خصوصی؛ نیازمند نصب سرویس و تأیید امنیتی؛ certification شبکه واقعی/chaos pending | [VERIFIED from packages/jana-agent/README.md, backend/app/api/agent.py]؛ تأیید نهایی: [NEEDS CONFIRMATION] |
| CODAL | ورود داده‌های کدال از طریق زیرساخت جدا و seam فایل/JSON Manifest | یک مجموعه داده مشترک و نسخه‌دار؛ قواعد مقیاس و dedup در منبع رعایت می‌شود | [VERIFIED from docs/guides/CODAL-INGESTION.md] |
| همگام‌سازی | زمان‌بندی دستی/دوره‌ای؛ همگام‌سازی افزایشی keyset/watermark؛ تأیید drift | CDC و پرس‌وجوی زنده روی منبع پیاده‌سازی نشده است | [VERIFIED from baseline §2-5, docs/audit/JANA_DATA_CONNECTIVITY_AUDIT.md; چارچوب سیاست] |

### ۸.۲ سیستم‌های بیرونی، API و کانال‌های خروجی

| نوع | وضعیت در نسخه فعلی | وضعیت |
|---|---|---|
| REST API | مسیرهای `/api/v1/*`؛ API Key با پیشوند `jana_key_` و دامنه read/write؛ rate limiting | [VERIFIED from docs/product-discovery/04-backend-apis-services.md, backend/app/api/api_keys.py] |
| Streaming | SSE برای چت تحلیلی و اعلان‌ها | [VERIFIED from docs/architecture/ai-architecture.md, backend/app/api/alerts.py] |
| Embed | API/مسیر embed داشبورد برای نمایش فقط‌خواندنی | [VERIFIED from backend/app/api/embed.py, docs/product-discovery/07-user-journeys.md]؛ SDK عمومی/white-label: [NEEDS CONFIRMATION from baseline P2] |
| ایمیل | snapshot زمان‌بندی‌شده داشبورد با HTML/PDF از طریق SMTP؛ چند زمان‌بندی و گروه گیرنده | [VERIFIED from CHANGELOG.md v1.39.0, .env.example SMTP] |
| اعلان مدیریتی | اعلان درون‌برنامه‌ای، مرکز اعلان و SSE؛ تحویل ایمیل/Slack برای briefing مدیریتی پیاده‌سازی نشده است | [VERIFIED from docs/management-intelligence/feature-specifications.md, README.md] |
| Slack / Teams / Jira / CRM / ERP | کانکتور بومی آماده در مخزن تأیید نشد؛ اتصال از طریق MCP یا API/عامل داده ممکن است | [NEEDS CONFIRMATION] |
| وب‌هوک | در changelog توسعه مذکور است؛ پیاده‌سازی نهایی در کد فعلی نیازمند تأیید است؛ تا تأیید، در سایت ذکر نشود | [NEEDS CONFIRMATION] |
| خروجی فایل | CSV (از جمله دانلود خروجی جدول)، خروجی JSON داشبورد، گزارش PDF/HTML در snapshot ایمیلی | [VERIFIED from README.md, CHANGELOG.md v1.39.0] |

### ۸.۳ لایه مدل زبانی و مدل‌ها

| مورد | جزئیات | وضعیت |
|---|---|---|
| انتخاب مدل | دسته‌های `reasoning`، `sql`، `dashboard`، `fast`، `local`؛ تنظیمات DB بر env اولویت دارد | [VERIFIED from docs/architecture/ai-architecture.md, backend/app/core/llm_config.py] |
| Gateway | 9router سازگار با OpenAI در استقرار فعلی؛ آدرس/مدل قابل تنظیم | [VERIFIED from docker-compose.prod.yml, docs/development/DEPLOYMENT.md] |
| مدل محلی/آفلاین | سرویس llama.cpp با GGUF (در استقرار فعلی Qwen3.5-0.8B-Q8_0) | [VERIFIED from docker-compose.prod.yml]؛ کیفیت/پوشش همه قابلیت‌ها: [NEEDS CONFIRMATION] |
| BYO LLM | ارائه‌دهنده و دسته‌بندی در سطح سازمان، سیاست `data_handling`، timeout، retry و سهمیه ماهانه؛ اعتبارسنجی SSRF | [VERIFIED from CHANGELOG.md v1.47.0, backend/app/core/llm_config.py] |
| Prompt Management | Langfuse اختیاری با fallback کد؛ عدم دسترسی به Langfuse مانع اجرا نمی‌شود | [VERIFIED from docs/architecture/ai-architecture.md, docs/management-intelligence/deployment.md] |
| اتصال به ارائه‌دهنده خارجی | در صورت استفاده از LLM خارجی، payload پرامپت به آن ارائه‌دهنده می‌رود؛ ادعای «خارج نشدن هیچ داده» فقط با استقرار/مدل محلی و بررسی جداگانه قابل طرح است | [VERIFIED from docs/management-intelligence/security-governance.md]؛ air-gap کامل: [NEEDS CONFIRMATION] |

### ۸.۴ حالت‌های استقرار و پیش‌نیازها

| مورد | جزئیات | وضعیت |
|---|---|---|
| استقرار اختصاصی/درون‌سازمانی | single-node Docker Compose شامل nginx، backend، PostgreSQL، Valkey، 9router و llama.cpp؛ استقرار روی سرور سازمان یا مرکز داده مشتری | [VERIFIED from docs/management-intelligence/deployment.md, docker-compose.prod.yml] |
| SaaS/cloud | استقرار ابری چندمستأجری عمومی به‌عنوان محصول آماده تأیید نشده است؛ معماری فعلی اساساً یک data plane خصوصی است | [VERIFIED from docs/management-intelligence/deployment.md] |
| Hybrid/cloud control plane | پشتیبانی نمی‌شود؛ عامل سمت مشتری مسیر جداگانه‌ای برای دسترسی شبکه است | [VERIFIED from docs/management-intelligence/deployment.md, docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md §7] |
| پیش‌نیازهای نرم‌افزاری | Docker + Docker Compose؛ PostgreSQL 16 در استک؛ nginx برای TLS؛ منابع ذخیره‌ساز پایدار برای PostgreSQL، DuckDB و uploads | [VERIFIED from docker-compose.prod.yml, docs/development/DEPLOYMENT.md] |
| سخت‌افزار و sizing | استقرار توسعه/عملیاتی نمونه با ۸ CPU / ۱۵ GB RAM / ۱۷۶ GB دیسک توصیف شده؛ sizing رسمی برای هر بار کاری منتشر نشده است | [VERIFIED example from docs/development/DEPLOYMENT.md]؛ sizing رسمی: [NEEDS CONFIRMATION] |
| TLS | خاتمه TLS در لبه nginx/زیرساخت سازمان؛ گواهی معتبر سازمانی توصیه می‌شود | [VERIFIED from docs/development/DEPLOYMENT.md] |
| پشتیبان‌گیری/بازیابی | snapshot قبل از deploy و نگهداری چند نسخه اخیر در مسیر استقرار ISDS؛ سیاست پشتیبان‌گیری مشتری/SLA/RPO/RTO مکتوب نیست | [VERIFIED from docs/management-intelligence/deployment.md]؛ سیاست رسمی: [NEEDS CONFIRMATION] |
| HA / multi-region | پشتیبانی تأیید نشده؛ محدودیت single-node و DuckDB single-writer در مستندات آمده است | [VERIFIED from docs/management-intelligence/deployment.md, docs/audit/JANA_DATA_CONNECTIVITY_AUDIT.md] |
| مرورگر/موبایل | رابط وب مدرن با RTL و واکنش‌گرا؛ اسکرین‌شات موبایل در مخزن موجود است؛ اپ بومی موبایل تأیید نشده است | [VERIFIED from docs/ux-redesign/screenshots]؛ پشتیبانی رسمی مرورگرها: [NEEDS CONFIRMATION] |

---

## ۹. توصیه‌های تصویری و اسکرین‌شات‌ها — Product Screenshots / Visual Content

### ۹.۱ اسکرین‌شات‌ها و دیاگرام‌های موردنیاز

| # | نام صفحه/نمای موردنیاز | چه چیزی باید دیده شود | برچسب‌های فارسی UI (از فایل زبان فعلی یا پیشنهاد) | کپشن و Alt Text فارسی |
|---|---|---|---|---|
| ۱ | صفحه خانه و نقطه شروع پرسش | هدر فضای کاری، عنوان «از داده‌هایتان بپرسید»، کادر گفتگو، دسترسی سریع به داشبوردها و منابع داده، KPIهای سنجاق‌شده | «فضای کاری»، «از داده‌هایتان بپرسید»، «پرسش به زبان ساده، پاسخ‌هایی که تا منبع قابل پیگیری‌اند.»، «درباره داده‌هایتان بپرسید»، «ارسال پرسش» | کپشن: «نقطه شروع جانا: پرسش از داده به زبان فارسی». Alt: «صفحه خانه جانا با کادر پرسش فارسی و میان‌برهای داشبورد و منابع داده» [VERIFIED labels from frontend/src/i18n/locales/fa.json] |
| ۲ | گفت‌وگوی تحلیلی با پاسخ مستند | پرسش فارسی کاربر، مراحل پردازش، SQL نمایش‌داده‌شده، جدول/نمودار نتیجه، دکمه کپی، پیام مسئولیت‌پذیری | «در حال تحلیل…»، «جزئیات پردازش»، «کوئری SQL»، «کپی»، «نمایش … از … ردیف»، «هوش مصنوعی ممکن است خطا داشته باشد. داده‌های مهم را بررسی کنید.» | کپشن: «پاسخ قابل بررسی: SQL و نمودار در یک نما». Alt: «گفت‌وگوی جانا با پرسش فارسی، نمایش SQL و نمودار خروجی» [VERIFIED labels from fa.json] |
| ۳ | داشبورد مدیریتی تولیدشده با AI | چیدمان RTL، ردیف KPI، نمودار روند، نقشه استان‌ها، جدول رتبه‌بندی و ویجت «بینش‌های هوشمند» | «داشبوردها»، «تولید شده توسط هوش مصنوعی»، «افزودن ابزارک»، «نسخه‌ها»، «بینش‌های هوشمند» | کپشن: «از پرسش تا داشبورد کامل، با امکان ویرایش و نسخه‌برداری». Alt: «داشبورد فارسی جانا شامل KPI، نمودار روند، نقشه ایران و جدول فروش» [VERIFIED labels from fa.json, backend/app/skills/dashboard/generate.py] |
| ۴ | مرکز فرمان اجرایی | کارت‌های وضعیت شاخص‌ها، اهداف، هشدارهای باز، اقدام‌های در انتظار، انتخاب نقش و گزارش اجرایی با تفکیک «داده‌های تأییدشده» و «تفسیر هوش مصنوعی» | «مرکز فرمان اجرایی»، «شاخص‌های راهبردی»، «هشدارهای مهم»، «گزارش اجرایی»، «داده‌های تأییدشده»، «اولویت‌های پیشنهادی»، «نمای نقش»، «مدیرعامل»، «مالی»، «فروش»، «عملیات» | کپشن: «نمای مدیرعامل: شاخص، هشدار، اقدام و گزارش اجرایی در یک صفحه». Alt: «صفحه مرکز فرمان اجرایی جانا با کارت‌های KPI، هشدار و گزارش مدیریتی» [VERIFIED labels from fa.json, docs/management-intelligence/feature-specifications.md] |
| ۵ | نبض سازمان و چرخه هشدار | هشدار با شدت، شواهد عددی، وضعیت چرخه عمر، دکمه‌های تأیید/بررسی/حل/رد و نمایش منشأ هشدار | «نبض سازمان»، «پایش محاسباتی شاخص‌ها — هشدارها همراه شواهد، نه حدس.»، «تأیید دریافت»، «بررسی»، «حل شد»، «رد» | کپشن: «هشدار همراه شواهد، نه حدس». Alt: «صفحه نبض سازمان با هشدار شاخص، شواهد و دکمه‌های رسیدگی» [VERIFIED labels from fa.json] |
| ۶ | مدل معنایی، مخزن سنجه‌ها و حکمرانی | ویرایشگر مدل با ستون‌ها/فرمول‌ها، سیاست‌های ردیف/ستون یا پیش‌نمایش امنیت، و مخزن سنجه با وضعیت draft/published | «مدل معنایی»، «اعتبارسنجی»، «فرمول»، «فیلترهای ردیف»، «پوشش ستون‌ها»، «اجرای آزمایشی امنیت»، «مخزن سنجه‌ها»، «مالک»، «تاریخچهٔ نسخه‌ها» | کپشن: «تعریف واحد سنجه‌ها و مرزهای دسترسی، پیش از رسیدن به داشبورد». Alt: «ویرایشگر مدل معنایی و مخزن سنجه‌های حاکمیت‌مند جانا» [VERIFIED labels from fa.json, backend/app/api/models.py, backend/app/api/access_policies.py] |
| ۷ | بینش‌ها، تحلیل عمیق و پیش‌بینی | زبانه‌های خلاصه/روند/ناهنجاری/پیشنهاد، کارت‌های ساختاریافته، کلید حالت «تحلیل عمیق» و خروجی پیش‌بینی | «بینش‌ها»، «خلاصه»، «روند»، «ناهنجاری‌ها»، «پیشنهادها»، «تحلیل عمیق» | کپشن: «روند و ناهنجاری را پیدا کنید و برای بررسی بیشتر وارد تحلیل عمیق شوید». Alt: «صفحه بینش‌های جانا با زبانه‌های خلاصه، روند، ناهنجاری و پیشنهاد» [VERIFIED labels from fa.json, CHANGELOG.md v1.41.0] |
| ۸ | عامل‌های داده و معماری استقرار | صفحه مدیریت عامل با توکن یک‌بارمصرف و وضعیت نسخه/فعالیت، در کنار دیاگرام معماری استقرار درون‌سازمانی | «عامل‌های داده»، «عامل‌ها داخل شبکه شما اجرا می‌شوند و داده را به جانا می‌فرستند. اطلاعات ورود پایگاه‌داده از میزبان شما خارج نمی‌شود.»، «ثبت عامل جدید»، «توکن یک‌بارمصرف است و تا ۱۵ دقیقه اعتبار دارد.»، «لغو دسترسی» | کپشن: «داده‌بانک در شبکه شما می‌ماند؛ عامل فقط خروجی امن می‌فرستد». Alt: «صفحه مدیریت عامل‌های داده جانا و دیاگرام اتصال outbound به استقرار سازمانی» [VERIFIED labels from fa.json, packages/jana-agent/README.md] |
| ۹ | گزارش‌ها، جستجو و ابزار حرفه‌ای | نمای گزارش چندبلوکی، جستجوی ساختاریافته با توکن‌های قابل ویرایش یا استودیوی SQL با طرح‌واره و هشدار فقط‌خواندنی | «گزارش‌ها»، «جستجو»، «استودیوی SQL»، «فقط پرس‌وجوهای SELECT مجاز هستند…»، «کاوشگر بصری» | کپشن: «برای تیم فنی: SQL قابل بررسی، جستجوی ساختاریافته و گزارش‌های قابل تکرار». Alt: «نمای گزارش‌ها و استودیوی SQL جانا با طرح‌واره و نتیجه پرس‌وجو» [VERIFIED labels from fa.json] |
| ۱۰ | دیاگرام معماری و جریان داده | چهار لایه: تجربه کاربری، سرویس‌های API/موتورها، لایه AI، داده و استقرار؛ مسیر ورود داده تا داشبورد/اقدام؛ مرز استقرار مشتری | برچسب‌های پیشنهادی فارسی: «مرورگر کاربر»، «Nginx / TLS»، «FastAPI / موتورها»، «مدل زبانی / Gateway»، «PostgreSQL کاتالوگ»، «DuckDB داده کاربر»، «عامل داده سمت مشتری» | کپشن: «معماری جانا: موتورهای قطعی در مرکز، AI به‌عنوان لایه هماهنگ‌کننده». Alt: «دیاگرام معماری جانا از رابط کاربری تا موتورهای تحلیل، لایه مدل و ذخیره‌سازی در استقرار سازمانی» [VERIFIED architecture from docs/architecture/architecture.md, docker-compose.prod.yml] |

### ۹.۲ جهت هنری Hero Visual

- **سبک:** آرام، سازمانی، داده‌محور و مینیمال؛ فضای خالی زیاد، تایپوگرافی واضح، مرزهای نرم و سایه کم. طبق `docs/design/DESIGN.md`: ۹۵٪ رنگ خنثی و ۵٪ رنگ تأکیدی؛ پس‌زمینه روشن `#F7F9F8`، سطح `#FFFFFF`، مرز `#E1E8E4`، متن اصلی `#17211D` و رنگ اصلی زمردی `#0B835B` (تیره `#31D89B`). [VERIFIED from docs/design/DESIGN.md]
- **ترکیب پیشنهادی:** در سمت راست/بالا (در چیدمان RTL) قاب واقعی محصول با رابط فارسی و RTL؛ در مرکز، یک پرسش فارسی کوتاه، سپس SQL فشرده و در ادامه یک نمودار KPI/روند با برچسب «پاسخ مستند». در کنار آن نشان «جانا» و مهر ISDS شریف با فاصله و اندازه محترمانه. [ASSUMPTION for composition؛ برند و مهر: VERIFIED assets in frontend/public/icst-seal.png, jana-wordmark.svg]
- **پرهیز:** ربات‌های کلیشه‌ای AI، مغز نورانی، گرادیان‌های بنفش، متن‌های شعارزده انگلیسی، نمودارهای تزئینی بی‌منبع، اسکرین‌شات ساختگی با اعداد غیرواقعی یا بدون برچسب «نمونه». [ASSUMPTION / brand discipline]
- **نسخه تیره:** همان ترکیب روی `#0B0F0D` با کارت `#111815` و تأکید `#31D89B`. [VERIFIED tokens from docs/design/DESIGN.md]
- **منابع تصویری موجود در مخزن:** `docs/ux-redesign/screenshots/` شامل ۹ اسکرین‌شات FA/EN در حالت روشن/تیره و موبایل؛ می‌تواند مبنای تولید تصاویر نهایی باشد. [VERIFIED file list]
- **نکته برند:** `docs/design/DESIGN.md` در عنوان هنوز نام قدیمی «Benevo» را دارد در حالی که برند محصول به «Jana/جانا» تغییر کرده است؛ پیش از انتشار سایت، نام‌گذاری سند طراحی هم باید همگام شود. [VERIFIED from docs/design/DESIGN.md, docs/learned/sessions/2026-11-10-feat-jana-rebrand.md]
- **سایت ISDS:** سبک بصری و توکن‌های فعلی سایت در دسترس نبود؛ Hero نهایی باید با سیستم طراحی isds-sharif.ir هم‌تراز شود. [NEEDS CONFIRMATION]

---

## ۱۰. انتظام شواهد و ادعاها — Evidence & Claims Discipline

### ۱۰.۱ ادعاهای تأییدشده قابل استفاده

| ادعا | منبع |
|---|---|
| نسخه محصول `1.47.0` و مخزن در وضعیت توسعه فعال تا ۲۰۲۶-۱۲-۲۱ | `VERSION`, `CHANGELOG.md`, `git log` |
| پلتفرم BI هوش‌مصنوعی‌محور با معماری React + FastAPI + PostgreSQL/SQLite + DuckDB | `README.md`, `docs/architecture/architecture.md` |
| پرسش فارسی/انگلیسی، NL→SQL با اولویت قطعی، SQLGlot/SQL Guard، توضیح و نمایش SQL | `docs/architecture/ai-architecture.md`, `backend/app/engines/query_engine/sql_guard.py`, `frontend/src/i18n/locales/fa.json` |
| ۱۰ نوع کانکتور: CSV، Excel، PDF، HTML، TXT، JSON، SQLite، PostgreSQL، MySQL، SQL Server | `backend/app/connectors/registry.py` |
| داشبورد JSON، ۲۷ پلاگین ویجت ثبت‌شده، نسخه‌بندی/بازیابی، تولید و ویرایش با AI، تأیید و lineage | `frontend/src/engines/dashboard/widgets/index.ts`, `CHANGELOG.md` v1.39-1.40 |
| هوش مدیریتی: مرکز فرمان، KPI/هدف/آستانه، ۶ نوع رویداد پایش، RCA، benchmark، briefing درون‌برنامه‌ای، مرکز اقدام | `docs/management-intelligence/feature-specifications.md`, `docs/management-intelligence/README.md` |
| مخزن سنجه حاکمیت‌مند با چرخه draft → in_review → published → deprecated و نسخه‌های تغییرناپذیر | `docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md` §4, `backend/app/engines/metrics_context.py` |
| نقش‌های سازمانی admin/editor/viewer، سیاست دسترسی سطری/ستونی، audit log، API Key، tool approvals | `backend/app/api/access_policies.py`, `docs/management-intelligence/security-governance.md`, `CHANGELOG.md` v1.44-1.45 |
| رمزنگاری اعتبارنامه با Fernet/PBKDF2، TLS پیش‌فرض verify-full با خروج صریح audited، اتصال read-only | `backend/app/core/encryption.py`, `backend/app/connectors/tls.py` |
| استقرار اختصاصی/درون‌سازمانی single-node با Docker Compose؛ لایه LLM قابل تنظیم؛ llama.cpp محلی؛ Langfuse اختیاری با fallback | `docs/management-intelligence/deployment.md`, `docker-compose.prod.yml` |
| BYO LLM در سطح سازمان با سیاست `data_handling`، timeout/retry و سهمیه ماهانه | `CHANGELOG.md` v1.47.0, `backend/app/core/llm_config.py` |
| زبان پیش‌فرض فارسی و RTL؛ برابری EN/FA در مستندات؛ پرسش و برچسب فارسی | `docs/learned/sessions/2026-11-10-feat-jana-rebrand.md`, `frontend/src/i18n/locales/fa.json` |
| موتور بانکداری با ۶ دسته و ۱۸ تابع تخصصی | `backend/app/engines/banking_engine/__init__.py`, `README.md` |
| ورود CODAL و نمونه توزیع دارو | `docs/guides/CODAL-INGESTION.md`, `docs/guides/pharma.md` |
| عامل سمت مشتری با خروج HTTPS، enrollment یک‌بارمصرف، job/parts و کنترل‌پلین | `packages/jana-agent/README.md`, `backend/app/api/agent.py` |

### ۱۰.۲ فرض‌ها — نباید بدون برچسب در سایت بیایند

- بخش عمده «دردهای سازمانی»، ICP و اثر کسب‌وکار سناریوها تحلیل بازار است، نه تحقیق مشتری. [ASSUMPTION]
- مزیت رقابتی نسبت به Power BI/Tableau/ابزارهای خارجی یا درون‌سازمانی بدون benchmark تأییدشده نیست. [ASSUMPTION / NEEDS CONFIRMATION]
- «کاهش زمان تحلیل» یا «افزایش سرعت تصمیم» بدون اندازه‌گیری پایلوت قابل ادعای عددی نیست. [ASSUMPTION]
- زمان‌به‌ارزش و سادگی راه‌اندازی باید در دمو و پایلوت سنجیده شود. [ASSUMPTION]

### ۱۰.۳ موارد نیازمند تأیید پیش از انتشار

- SSO/OIDC/SAML/SCIM، RBAC تفصیلی، جداسازی فیزیکی کامل داده هر مشتری، HA/multi-region، SLA/RTO/RPO.
- گواهینامه‌ها و انطباق‌ها (ISO، SOC، حریم خصوصی داده ایران، امنیت پرداخت و…).
- قیمت‌گذاری، مدل مجوز، پشتیبانی، آموزش، شرایط پایلوت.
- مشتریان، لوگوها، توصیه‌نامه، مطالعه موردی و هر عدد اثبات‌شده.
- پشتیبانی از PDF/سند به‌صورت پرسش‌وپاسخ کامل با ارجاع؛ عمق RAG روی اسناد.
- وب‌هوک‌ها، Slack/Teams/ایمیل برای briefing، SDK عمومی/OEM و white-label.
- وضعیت نهایی عامل داده در شبکه واقعی، chaos testing و پشتیبانی از پروکسی/TLS inspection.
- سیاست پشتیبان‌گیری رسمی، رمزنگاری دیسک در استقرار مشتری و air-gap کامل.
- داده‌های تماس، لینک CTA، مسیر فرم دمو و جزئیات صفحه محصول در سایت.

### ۱۰.۴ ادعاهایی که هرگز نباید بدون مدرک منتشر شوند

- نام مشتری، تاریخ قرارداد، عدد درصد صرفه‌جویی، تعداد کاربر، درجه رضایت.
- «۱۰۰٪ دقیق»، «بدون خطا»، «کاملاً خودکار»، «جایگزین کامل تحلیل‌گر».
- «دارای ISO/SOC2/گواهی امنیتی» یا «مطابق کامل با الزامات بانک مرکزی/فلان نهاد» بدون سند.
- «کاملاً آفلاین و بدون خروج داده» بدون تعیین دقیق معماری LLM.
- «پشتیبانی از هر پایگاه داده‌ای» یا «اتصال بومی به Slack/Jira/Salesforce».
- «SLA ۹۹.۹٪»، «پشتیبانی ۲۴/۷»، «قیمت از X» بدون تأیید رسمی ISDS.

---

## ۱۱. بسته محتوای آماده سایت — Website-Ready Copy Deck

> متن‌های این بخش برای استفاده مستقیم در سایت نوشته شده‌اند. هر بلوک با یادداشت وضعیت ادعا همراه است؛ در سایت نهایی یادداشت‌های `[VERIFIED]` نمایش داده نمی‌شوند، اما تیم ISDS باید پیش از انتشار بندهای `[NEEDS CONFIRMATION]` را تأیید کند.

### ۱۱.۱ Hero

**برچسب (Badge):** پلتفرم هوش تجاری هوش‌مصنوعی‌محور | ISDS شریف  
[VERIFIED for affiliation per brief; NEEDS CONFIRMATION for official website naming]

**H1 اصلی:**  
از داده‌های سازمان بپرسید؛ پاسخ مستند، تصمیم روشن.

**زیرعنوان:**  
جانا داده‌های فایل‌ها و پایگاه‌های داده شما را به مدل معنایی، پاسخ‌های مبتنی بر SQL، داشبورد و پایش شاخص تبدیل می‌کند؛ فارسی‌محور، قابل استقرار درون‌سازمانی و با نمایش SQL و منشأ پاسخ.  
[VERIFIED capabilities: docs/architecture/ai-architecture.md, backend/app/connectors/registry.py, docs/management-intelligence/deployment.md, frontend/src/i18n/locales/fa.json]

**CTA اصلی:** درخواست جلسه دمو  
**CTA ثانویه:** مشاهده قابلیت‌ها و معماری

**گزینه H1 جایگزین:**  
جانا؛ تحلیل‌گر هوشمند کسب‌وکار شما، از داده خام تا تصمیم قابل اتکا.  
[«تحلیل‌گر هوشمند کسب‌وکار شما» VERIFIED from fa.json]

### ۱۱.۲ بخش مسئله

**عنوان:**  
وقتی داده در سازمان پخش است، تصمیم عقب می‌افتد.

**متن کوتاه:**  
گزارش‌های دستی، فایل‌های جدا، تعریف‌های متفاوت از یک عدد و صف درخواست تحلیل، تصمیم‌گیری را کند و شکننده می‌کند. جانا این چرخه را ساده می‌کند: داده را وصل کنید، به زبان فارسی بپرسید، SQL و منشأ پاسخ را ببینید و شاخص‌ها را به‌صورت پیوسته پایش کنید.  
[ASSUMPTION for problem framing؛ capabilities VERIFIED from docs/product/vision.md, docs/architecture/architecture.md]

**سه نقطه درد برای کارت‌ها:**

1. **عددهای متناقض:** هر واحد گزارش خودش را می‌سازد و یک تعریف واحد وجود ندارد.  
2. **صف تحلیل:** پرسش‌های ساده کسب‌وکار پشت درخواست‌های تیم داده می‌ماند.  
3. **بینش بی‌اقدام:** داشبورد ساخته می‌شود، اما هشدار، مسئول و پیگیری وجود ندارد.

### ۱۱.۳ بخش ارزش سه‌سطحی

**عنوان:**  
یک پلتفرم، سه سطح از داده تا تصمیم.

| سطح | عنوان | توضیح | خروجی |
|---|---|---|---|
| سطح ۱ | **بپرسید و بررسی کنید** | سؤال خود را به زبان فارسی یا انگلیسی بپرسید. جانا SQL فقط‌خواندنی می‌سازد، آن را اجرا می‌کند و پاسخ را با نمودار یا جدول نشان می‌دهد. | پاسخ مستند، SQL قابل بررسی، هشدارهای کیفیت/منشأ [VERIFIED from docs/architecture/ai-architecture.md] |
| سطح ۲ | **پایش و بینش پیوسته** | داشبورد بسازید، روندها و ناهنجاری‌ها را ببینید، شاخص‌ها را هدف‌گذاری کنید و با هشدار زودهنگام و بررسی ریشه‌ای به انحراف واکنش دهید. | داشبورد، KPI، هشدار با شواهد، تحلیل ریشه‌ای، پیش‌بینی [VERIFIED from docs/management-intelligence/feature-specifications.md] |
| سطح ۳ | **حکمرانی و اقدام سازمانی** | تعریف‌های واحد در مدل معنایی و مخزن سنجه‌ها، دسترسی‌های سازمانی، حسابرسی، گزارش‌های زمان‌بندی‌شده و پیگیری اقدام‌ها. | حکمرانی قابل حسابرسی، گزارش مدیریتی، اقدام مسئول‌دار، استقرار درون‌سازمانی [VERIFIED from baseline, backend/app/api/access_policies.py, docs/management-intelligence/README.md] |

### ۱۱.۴ شبکه قابلیت‌ها (Capabilities Grid)

| عنوان کارت | توضیح کارت | آیکون پیشنهادی |
|---|---|---|
| **اتصال به داده‌های شما** | از CSV و Excel و PDF تا PostgreSQL، MySQL، SQL Server و SQLite؛ همچنین MCP، CODAL و عامل داده سمت مشتری. | `Database` / `PlugZap` |
| **مدل معنایی و سنجه‌های واحد** | مدل معنایی قابل بازبینی، فرمول‌ها، مخزن سنجه‌های حاکمیت‌مند و منشأ محاسبه. | `Network` / `BookOpenCheck` |
| **گفت‌وگوی تحلیلی فارسی** | به زبان فارسی بپرسید؛ SQL، نمودار و توضیح بگیرید و منبع پاسخ را ببینید. | `MessageSquareText` |
| **داشبوردهای خودکار و قابل ویرایش** | داشبورد را با زبان طبیعی بسازید یا ویرایش کنید؛ با نسخه‌ها، تأیید و امکان تعبیه. | `LayoutDashboard` |
| **بینش، ناهنجاری و پیش‌بینی** | خلاصه، روند، ناهنجاری، تحلیل تغییر، پیش‌بینی و سناریوهای what-if. | `LineChart` / `Activity` |
| **هوش مدیریتی** | مرکز فرمان، KPI و هدف، بررسی ریشه‌ای، گزارش اجرایی و مرکز اقدام. | `Target` / `Gauge` |
| **نبض سازمان و هشدار** | پایش محاسباتی شاخص‌ها با شواهد، چرخه رسیدگی و اعلان‌های محلی‌شده. | `BellRing` |
| **حکمرانی و امنیت** | نقش‌های سازمانی، سیاست دسترسی سطری/ستونی، حسابرسی، رمزنگاری اعتبارنامه و امنیت اتصال. | `ShieldCheck` / `ScrollText` |
| **گزارش و خروجی** | گزارش چندبلوکی، خروجی CSV، صفحه‌گسترده، Snapshot ایمیلی زمان‌بندی‌شده و Embed. | `FileText` / `Share2` |
| **استقرار درون‌سازمانی** | استقرار اختصاصی با Docker Compose، لایه LLM قابل تنظیم و مدل محلی اختیاری. | `Server` / `Cpu` |
| **مقیاس‌های تخصصی** | موتور بانکداری با ۱۸ تابع، ورود CODAL و بسته‌های دانش دامنه. | `Landmark` / `Building2` |
| **باز برای ابزارهای شما** | MCP، REST API، کلیدهای API و تعبیه داشبورد برای اتصال به اکوسیستم سازمان. | `Blocks` / `Workflow` |

[همه قابلیت‌ها VERIFIED from sources cited in بخش ۵؛ متن‌ها خلاصه بازاریابی‌اند]

### ۱۱.۵ کارت‌های سناریوی کاربردی

| عنوان کارت | متن کارت |
|---|---|
| **مرکز فرمان مدیرعامل** | شاخص‌ها، اهداف، هشدارها و اقدام‌های باز را در یک نما ببینید و گزارش اجرایی مبتنی بر داده‌های تأییدشده دریافت کنید. |
| **پایش شاخص و هشدار زودهنگام** | انحراف از هدف را پیش از تبدیل‌شدن به بحران ببینید، ریشه ابعادی آن را بررسی کنید و اقدام ثبت کنید. |
| **پیش‌بینی فروش و سناریوسازی** | روند فروش و تقاضا را پیش‌بینی کنید و اثر سناریوهای مختلف را بسنجید. |
| **تحلیل مشتری و ریزش** | بخش‌های مشتری، ریسک ریزش و اقدام بعدی را با پرسش و داشبورد بررسی کنید. |
| **ریسک، تقلب و AML** | تراکنش‌ها و شاخص‌های ریسک را غربال کنید و موارد مشکوک را با شواهد بررسی کنید. |
| **تحلیل داده‌های مالی و کدال** | صورت‌های مالی و سری‌های ماهانه را وارد کنید و داشبورد و پرسش‌های مالی بسازید. |
| **توزیع و زنجیره تأمین** | فروش، جغرافیا، موجودی و وصول مطالبات را در یک نمای واحد ببینید. |
| **پاک‌سازی Excel و گزارش فصلی** | فایل‌های نامنظم را پاک‌سازی کنید، کیفیت داده را بسنجید و گزارش قابل اتکا بسازید. |

[قابلیت‌ها VERIFIED from بخش ۶ sources؛ اثر/کاربرد هر کارت ASSUMPTION تا زمان مطالعه موردی]

### ۱۱.۶ بخش معماری، امنیت و استقرار

**عنوان:**  
ساخته‌شده برای استقرار در محیط شما، با اعداد قابل بررسی.

**متن:**  
جانا بر پایه React، FastAPI، PostgreSQL برای کاتالوگ و DuckDB برای داده کاربر ساخته شده است. موتورهای داده، معنایی، پرس‌وجو، بینش، داشبورد، شاخص و هشدار منطق کسب‌وکار را اجرا می‌کنند و لایه هوش مصنوعی مبتنی بر LangGraph نقش هماهنگ‌کننده و راوی را دارد. اعداد از SQL می‌آیند و SQL قبل از اجرا با SQLGlot و Guard فقط‌خواندنی اعتبارسنجی می‌شود.  
[VERIFIED from docs/architecture/architecture.md, docs/architecture/ai-architecture.md, backend/app/engines/query_engine/sql_guard.py]

**کنترل‌های قابل ذکر:**  
- احراز هویت JWT با rotate/revoke و رمزنگاری اعتبارنامه‌های اتصال. [VERIFIED]
- TLS پیش‌فرض با امکان خروج صریح و ثبت در audit؛ نشست‌های خواندنی منبع. [VERIFIED from backend/app/connectors/tls.py]
- سیاست‌های دسترسی سطری و ستونی برای کاربران سازمان. [VERIFIED from backend/app/api/access_policies.py]
- گزارش عملیات و audit trail برای رویدادهای تعریف‌شده. [VERIFIED from docs/management-intelligence/security-governance.md]
- استقرار اختصاصی/درون‌سازمانی روی Docker Compose و امکان استفاده از مدل محلی. [VERIFIED from docs/management-intelligence/deployment.md]

**بند شفافیت (پیشنهاد برای سایت):**  
جانا در نسخه فعلی برای استقرار اختصاصی/درون‌سازمانی طراحی شده است. داده‌های تحلیلی در DuckDB همان استقرار تحلیل می‌شوند و پرس‌وجوی زنده/CDC روی منبع در این نسخه پیاده‌سازی نشده است. اگر از ارائه‌دهنده مدل زبانی بیرونی استفاده شود، متن پرامپت به آن ارائه‌دهنده ارسال می‌شود؛ استفاده از مدل محلی و مسیرهای قطعی قابل تنظیم است. قابلیت‌هایی مانند SSO/OIDC و تحویل پیام به Slack در نسخه فعلی پیاده‌سازی نشده‌اند.  
[VERIFIED from docs/management-intelligence/deployment.md, docs/management-intelligence/security-governance.md, docs/audit/JANA_DATA_CONNECTIVITY_AUDIT.md; SSO از security-governance.md]

### ۱۱.۷ تمایزها — متن آماده

1. **فارسی‌محور از پایه:** رابط RTL، پرسش فارسی، برچسب‌ها و اعلان‌های محلی‌شده. [VERIFIED]
2. **پاسخ مبتنی بر SQL، نه حدس:** SQL نمایش‌داده می‌شود، با Guard اعتبارسنجی می‌شود و اعداد از موتور محاسباتی می‌آیند. [VERIFIED from ai-architecture]
3. **از سؤال تا اقدام:** داشبورد، KPI، هشدار، ریشه‌یابی، گزارش اجرایی و مرکز اقدام در یک زنجیره. [VERIFIED]
4. **حکمرانی در طراحی:** مدل معنایی، مخزن سنجه، دسترسی سطری/ستونی و حسابرسی. [VERIFIED]
5. **استقرار در محیط سازمان:** Docker Compose اختصاصی، لایه LLM قابل تنظیم و مدل محلی. [VERIFIED]
6. **دو مسیر برای دو نوع کاربر:** پرسش ساده برای کسب‌وکار؛ SQL Studio، کاوشگر بصری، مدل معنایی و API برای تیم فنی. [VERIFIED]
7. **دامنه‌های آماده:** بانکداری، CODAL و دانش دامنه توزیع. [VERIFIED]

### ۱۱.۸ CTA Band

**عنوان:**  
آماده‌اید داده‌های سازمان را به تصمیم قابل اتکا تبدیل کنید؟

**متن:**  
یک جلسه دمو با تیم ISDS ترتیب دهید تا مسیر جانا را روی سناریوی داده‌ای سازمان شما بررسی کنیم و گزینه‌های استقرار، امنیت و یکپارچگی را شفاف مرور کنیم.  
[ASSUMPTION for CTA framing؛ قابلیت‌ها VERIFIED]

**دکمه اصلی:** درخواست دمو  
**دکمه ثانویه:** دریافت اطلاعات فنی استقرار

### ۱۱.۹ پرسش‌های متداول (FAQ)

**۱. جانا چیست و برای چه سازمان‌هایی مناسب است؟**  
جانا یک پلتفرم هوش تجاری هوش‌مصنوعی‌محور از ISDS شریف است برای سازمان‌هایی که می‌خواهند داده‌های فایل و پایگاه‌داده خود را با پرسش فارسی، داشبورد و پایش شاخص تحلیل کنند. سازمان‌های متوسط و بزرگ با چند منبع داده، تیم‌های داده، واحدهای مالی/عملیاتی و نهادهایی که استقرار درون‌سازمانی می‌خواهند، مخاطب اصلی آن هستند. [VERIFIED product description؛ ICP ASSUMPTION]

**۲. تفاوت جانا با ابزارهای BI سنتی چیست؟**  
در ابزارهای سنتی، ساخت مدل، داشبورد و گزارش عمدتاً دستی و در قالب کارهای از پیش تعیین‌شده است. جانا پرسش زبان طبیعی، تولید SQL قابل بررسی، ساخت و ویرایش داشبورد با AI، بینش و پایش شاخص را در یک زنجیره واحد ارائه می‌کند؛ در همان حال مسیرهای حرفه‌ای مثل SQL Studio، کاوشگر بصری و مدل معنایی را حفظ می‌کند. [VERIFIED capabilities from docs/architecture/ai-architecture.md, docs/product-discovery/02-frontend-routes-navigation-ux.md]

**۳. آیا می‌توانیم داده‌ها را درون سازمان نگه داریم؟**  
بله، استقرار اختصاصی/درون‌سازمانی روی Docker Compose پشتیبانی می‌شود و داده‌های تحلیلی در DuckDB همان استقرار قرار می‌گیرند. اگر ارائه‌دهنده مدل زبانی بیرونی متصل باشد، متن پرامپت به آن ارسال می‌شود؛ مدل محلی و مسیرهای قطعی قابل تنظیم‌اند. اجرای کامل air-gap برای همه قابلیت‌ها باید در معماری نهایی تأیید شود. [VERIFIED from docs/management-intelligence/deployment.md؛ air-gap NEEDS CONFIRMATION]

**۴. امنیت داده چگونه تأمین می‌شود؟**  
جانا از احراز هویت JWT، رمزنگاری اعتبارنامه‌های اتصال، TLS پیش‌فرض برای اتصال به پایگاه‌داده، نشست‌های خواندنی، SQL فقط SELECT و اعتبارسنجی با SQLGlot، سیاست‌های دسترسی سطری/ستونی، نقش‌های سازمانی و ثبت حسابرسی استفاده می‌کند. جزئیات معماری امنیتی در جلسه فنی ارائه می‌شود؛ ادعای گواهینامه خاص بدون مستندات رسمی مطرح نمی‌شود. [VERIFIED controls from backend/app/core/encryption.py, backend/app/connectors/tls.py, backend/app/api/access_policies.py؛ certifications NEEDS CONFIRMATION]

**۵. جانا به چه منابع داده‌ای وصل می‌شود؟**  
در نسخه فعلی ۱۰ نوع منبع پشتیبانی می‌شود: CSV، Excel، PDF، HTML، TXT، JSON، SQLite، PostgreSQL، MySQL و SQL Server. اتصال به سرورهای MCP، ورود داده CODAL و عامل داده سمت مشتری نیز وجود دارد. برای پایگاه‌های داده دیگر مانند Oracle یا Snowflake باید مسیر اختصاصی/MCP طراحی شود. [VERIFIED from backend/app/connectors/registry.py, docs/guides/CODAL-INGESTION.md, packages/jana-agent/README.md؛ سایر پایگاه‌ها NEEDS CONFIRMATION]

**۶. آیا رابط فارسی و RTL پشتیبانی می‌شود؟**  
بله؛ زبان پیش‌فرض فارسی و چیدمان RTL است و رابط انگلیسی نیز پشتیبانی می‌شود. پرسش‌های فارسی در مسیر NL→SQL پردازش می‌شوند و برچسب‌ها، اعلان‌ها و بخشی از منطق دوره شاخص‌ها محلی‌سازی شده‌اند. بازبینی نهایی پوشش کامل تقویم جلالی و همه رشته‌ها پیش از انتشار انجام می‌شود. [VERIFIED from docs/learned/sessions/2026-11-10-feat-jana-rebrand.md, frontend/src/i18n/locales/fa.json؛ تقویم کامل NEEDS CONFIRMATION]

**۷. چطور مطمئن شویم هوش مصنوعی عدد اشتباه نمی‌سازد؟**  
جانا اولویت را به منطق قطعی و SQL می‌دهد: SQL قبل از اجرا با Guard اعتبارسنجی می‌شود، نتیجه از DuckDB برمی‌گردد، SQL در پاسخ قابل مشاهده است و سنجه‌های منتشرشده با منشأ مشخص به زمینه اضافه می‌شوند. مدل زبانی برای توضیح، روایت و پیشنهاد استفاده می‌شود و در نبود آن، خلاصه‌های محاسباتی جایگزین می‌شوند. با این حال هیچ سامانه‌ای خطای صفر ندارد و بررسی نتایج مهم توصیه می‌شود. [VERIFIED from docs/architecture/ai-architecture.md, docs/management-intelligence/README.md؛ caveat ASSUMPTION]

**۸. آیا SSO، ورود سازمانی یا کنترل دسترسی کامل دارد؟**  
در نسخه فعلی احراز هویت با JWT، نقش‌های سازمانی admin/editor/viewer، API Key و سیاست‌های دسترسی سطری/ستونی پیاده‌سازی شده است. SSO/OIDC/SAML/SCIM در نسخه فعلی پیاده‌سازی نشده و برای استقرار سازمانی باید وضعیت آن با ISDS بررسی شود. [VERIFIED from docs/management-intelligence/security-governance.md؛ نقش‌ها from CHANGELOG/baseline]

**۹. استقرار جانا چه پیش‌نیازهایی دارد؟**  
استقرار اختصاصی/درون‌سازمانی با Docker Compose شامل nginx، backend، PostgreSQL، Valkey، 9router و سرویس اختیاری مدل محلی است. TLS در لبه سازمان خاتمه می‌یابد و حجم ذخیره‌سازی و sizing بر اساس بار کاری و پایلوت تعیین می‌شود. HA و multi-region در نسخه فعلی تأیید نشده‌اند. [VERIFIED from docs/management-intelligence/deployment.md, docker-compose.prod.yml؛ sizing/HA NEEDS CONFIRMATION]

**۱۰. قیمت‌گذاری، مجوز و پشتیبانی چگونه است؟**  
قیمت‌گذاری، مدل مجوز، دامنه پشتیبانی و شرایط پایلوت باید توسط تیم ISDS اعلام شود و در این گزارش عدد یا تعهدی برای آن ثبت نشده است. برای دریافت جزئیات با ISDS تماس بگیرید. [NEEDS CONFIRMATION]

---

### ۱۱.۱۰ SEO، متا و OG

| فیلد | فارسی | English |
|---|---|---|
| SEO Title | جانا | هوش مصنوعی تحلیل داده و هوش تجاری — ISDS شریف | Jana — AI Insight \| AI Business Intelligence by ISDS Sharif |
| Meta Description | جانا، پلتفرم هوش تجاری هوش‌مصنوعی‌محور ISDS شریف: پرسش فارسی از داده، SQL قابل بررسی، داشبورد، پایش شاخص و استقرار درون‌سازمانی. | Jana is an AI-native BI platform by ISDS Sharif: ask in Persian or English, inspect SQL-grounded answers, build dashboards, monitor KPIs, and deploy on-premise. |
| Slug | `isds-insightai` (طبق بریف موجود) | پیشنهاد: `/en/products/isds-insightai` یا `/en/product/jana-ai-insight` |
| Keywords | هوش تجاری، تحلیل داده فارسی، پرسش از داده، NL2SQL فارسی، داشبورد هوشمند، پایش شاخص، هوش مصنوعی سازمانی، استقرار درون‌سازمانی، جانا، ISDS شریف | AI business intelligence, natural language analytics, Persian BI, NL2SQL, KPI monitoring, on-premise analytics, data governance, Jana, ISDS Sharif |
| OG Title | جانا | از داده سازمان تا تصمیم قابل اتکا | Jana — AI Insight: from enterprise data to grounded decisions |
| OG Description | پرسش فارسی از داده، SQL قابل بررسی، داشبورد، پایش شاخص و اقدام؛ قابل استقرار در محیط سازمان. | Ask your data in Persian or English, inspect SQL-grounded answers, monitor KPIs, and deploy inside your own environment. |
| OG Image | تصویر Hero پیشنهادی بخش ۹.۲: قاب واقعی محصول با پرسش فارسی، SQL و نمودار + نشان جانا و مهر ISDS؛ ابعاد ۱۲۰۰×۶۳۰ | Same visual, English or bilingual variant |
| OG Locale | `fa_IR` | `en_US` |

**وضعیت Slug:** `isds-insightai` از بریف کاربر آمده است؛ چون `src/data/site.ts` در دسترس نبود، تطابق با مسیر فعلی سایت نیازمند تأیید است. [NEEDS CONFIRMATION]  
**وضعیت عنوان/متن SEO:** بر پایه قابلیت‌های تأییدشده نوشته شده؛ استفاده از نام رسمی «مرکز سیستم‌های اطلاعات و علوم داده شریف» و «دانشگاه صنعتی شریف» نیازمند تأیید برند ISDS است. [NEEDS CONFIRMATION for exact legal naming]

---

## ۱۲. بسته توانمندسازی فروش — Sales Enablement Snippets

### ۱۲.۱ پیچ ۳۰ ثانیه‌ای (فارسی)

جانا یک پلتفرم هوش تجاری از ISDS شریف است که برای سازمان‌هایی ساخته شده که داده‌شان در فایل‌ها و پایگاه‌های داده پخش است و برای هر گزارش به کار دستی و صف تحلیل وابسته‌اند. جانا داده را وارد و پاک‌سازی می‌کند، مدل معنایی و سنجه‌های واحد می‌سازد و به کاربران کسب‌وکار اجازه می‌دهد به زبان فارسی بپرسند، SQL و منشأ پاسخ را ببینند، داشبورد بسازند و شاخص‌ها را با هشدار، ریشه‌یابی و اقدام پایش کنند. نکته متمایز ما استقرار درون‌سازمانی، فارسی‌محوری و اتکای اعداد به SQL است، نه پاسخ‌های حدسی.  
[VERIFIED capabilities from docs/architecture/ai-architecture.md, docs/management-intelligence/feature-specifications.md, docs/management-intelligence/deployment.md؛ framing ASSUMPTION]

### ۱۲.۲ پیچ ۲ دقیقه‌ای (فارسی)

در بسیاری از سازمان‌ها، داده در فایل‌های Excel، چند پایگاه داده و گزارش‌های دستی پخش است. مدیر کسب‌وکار سؤال دارد، تیم داده صف درخواست دارد و رسیدن به پاسخ ممکن است روزها طول بکشد. حتی وقتی داشبورد ساخته می‌شود، اغلب به هشدار، ریشه‌یابی و اقدام متصل نیست.

جانا این چرخه را یکپارچه می‌کند. در گام اول، داده از ۱۰ نوع منبع شامل CSV، Excel، PDF، HTML، TXT، JSON و پایگاه‌های PostgreSQL، MySQL، SQL Server و SQLite وارد می‌شود؛ مسیرهای MCP، CODAL و عامل داده سمت مشتری هم برای سناریوهای خاص وجود دارد. داده پروفایل و پاک‌سازی می‌شود و کیفیت آن مشخص می‌گردد.

در گام دوم، یک مدل معنایی و مخزن سنجه‌های حاکمیت‌مند ساخته می‌شود تا تعریف‌ها واحد باشند و پاسخ‌ها قابل توضیح بمانند. کاربر کسب‌وکار سؤال خود را به فارسی می‌پرسد؛ جانا ابتدا با منطق قطعی تلاش می‌کند SQL بسازد، آن را با Guard فقط‌خواندنی اعتبارسنجی می‌کند، روی DuckDB اجرا می‌کند و نتیجه را همراه SQL، نمودار و توضیح نشان می‌دهد. اگر لازم باشد مدل زبانی وارد می‌شود، اما عدد از موتور محاسباتی می‌آید.

در گام سوم، نتیجه به داشبورد، بینش، هشدار شاخص، بررسی ریشه‌ای، گزارش اجرایی و مرکز اقدام می‌رسد. تیم‌ها می‌توانند دسترسی سطری و ستونی تعریف کنند، رویدادها را در audit ببینند و گزارش‌های زمان‌بندی‌شده دریافت کنند.

مزیت اصلی جانا ترکیب سه چیز است: فارسی‌محوری و RTL، شفافیت و اتکای اعداد به SQL، و امکان استقرار اختصاصی/درون‌سازمانی با لایه مدل زبانی قابل تنظیم. در عین حال صادقانه بگوییم که SSO/OIDC، HA چندمنطقه‌ای و برخی یکپارچگی‌های سازمانی هنوز در نسخه فعلی تأیید نشده‌اند و در جلسه فنی باید وضعیت آن‌ها شفاف شود.  
[VERIFIED capabilities from بخش‌های ۴ تا ۸؛ limitations from docs/management-intelligence/security-governance.md, baseline]

### ۱۲.۳ پرسش‌های کشف نیاز (Discovery Questions)

1. امروز داده‌های اصلی سازمان در چه منابعی ذخیره می‌شود و چند نفر به هر منبع دسترسی دارند؟
2. کدام گزارش‌ها یا پرسش‌ها بیشترین زمان تیم داده را می‌گیرند؟
3. آیا تعریف واحدی از شاخص‌های کلیدی مثل درآمد، حاشیه سود و مشتری فعال وجود دارد؟
4. تصمیم‌های مدیریتی امروز بر پایه کدام داشبورد یا گزارش گرفته می‌شود و چه کسی آن را به‌روز می‌کند؟
5. وقتی یک شاخص از هدف منحرف می‌شود، امروز چطور متوجه می‌شوید و چه کسی اقدام می‌کند؟
6. الزامات امنیتی و استقرار چیست؟ آیا داده باید درون شبکه سازمان بماند یا امکان اتصال به LLM بیرونی وجود دارد؟
7. چه کسانی کاربر روزمره هستند و چه سطحی از مهارت SQL دارند؟
8. کدام سامانه‌های سازمانی (ERP، CRM، بانک، پورتال) باید در فاز اول متصل شوند؟
9. نیاز به SSO/ورود سازمانی، گزارش‌های زمان‌بندی‌شده، تعبیه در پورتال یا API وجود دارد؟
10. معیار موفقیت پایلوت چه چیزی است: زمان پاسخ، تعداد گزارش دستی حذف‌شده، دقت شاخص یا پوشش کاربران؟
11. حجم داده و تازگی موردنیاز داده چقدر است؟ آیا داده لحظه‌ای لازم است یا به‌روزرسانی دوره‌ای کافی است؟
12. بودجه، زمان‌بندی و ذی‌نفعان تصمیم‌گیری چه کسانی هستند؟

[ASSUMPTION: پرسش‌های استاندارد کشف فروش؛ برای تأیید نیازمندی‌ها]

### ۱۲.۴ مدیریت اعتراض‌ها (Objection Handling)

| اعتراض | پاسخ پیشنهادی | وضعیت |
|---|---|---|
| «ما Power BI / Tableau داریم.» | جانا جایگزین کورکورانه نیست؛ اگر مشکل شما صف تحلیل، پرسش فارسی، اتصال بینش به اقدام یا حاکمیت سنجه‌هاست، می‌توانیم روی همان سناریو پایلوت کنیم. مسیرهای حرفه‌ای SQL و API هم برای تیم فنی شما وجود دارد. | [ASSUMPTION for positioning؛ capabilities VERIFIED] |
| «داده حساس است و اجازه ابر نداریم.» | جانا برای استقرار اختصاصی/درون‌سازمانی با Docker Compose طراحی شده و مدل محلی و مسیرهای قطعی دارد. اگر از LLM بیرونی استفاده شود، متن پرامپت خارج می‌شود؛ پس گزینه مدل محلی/داخلی را با هم بررسی می‌کنیم. ادعای air-gap کامل را قبل از تأیید فنی نمی‌کنیم. | [VERIFIED deployment/model flexibility؛ air-gap NEEDS CONFIRMATION] |
| «AI ممکن است عدد اشتباه بدهد.» | در جانا SQL قابل مشاهده است، قبل از اجرا با SQLGlot/SQL Guard اعتبارسنجی می‌شود و اعداد از DuckDB می‌آیند. سنجه‌های تأییدشده با منشأ به چت تزریق می‌شوند و مدل زبانی فقط توضیح می‌دهد. با این حال توصیه ما بررسی نتایج کلیدی است. | [VERIFIED from docs/architecture/ai-architecture.md, backend/app/engines/query_engine/sql_guard.py] |
| «فارسی و RTL واقعاً کار می‌کند؟» | رابط پیش‌فرض فارسی و RTL است، پرسش فارسی پردازش می‌شود و برچسب‌ها/اعلان‌ها محلی‌شده‌اند. در دمو همان زبان خودتان سؤال می‌پرسید. | [VERIFIED from docs/learned/sessions/2026-11-10-feat-jana-rebrand.md, frontend/src/i18n/locales/fa.json] |
| «راه‌اندازی و مهاجرت چقدر طول می‌کشد؟» | زمان‌به‌ارزش به منابع داده، حجم، تمیز بودن داده و الزامات استقرار بستگی دارد؛ عدد تعهدشده بدون کشف نیاز نمی‌دهیم. پایلوت را با یک دامنه محدود و معیار موفقیت روشن تعریف می‌کنیم. | [ASSUMPTION؛ زمان مشخص NEEDS CONFIRMATION] |
| «SSO و مدیریت هویت سازمانی دارید؟» | در نسخه فعلی JWT، نقش‌های سازمانی و سیاست‌های دسترسی سطری/ستونی وجود دارد، اما SSO/OIDC/SAML پیاده‌سازی نشده است. اگر SSO الزام قطعی است، باید جزو roadmap و توافق فازبندی بررسی شود. | [VERIFIED from docs/management-intelligence/security-governance.md] |
| «چرا این را از تیم خودمان نسازیم؟» | ساخت از صفر شامل موتور NL→SQL فارسی، Guard و امنیت، مدل معنایی، داشبورد، KPI/RCA، حاکمیت و استقرار است؛ جانا این‌ها را به‌صورت یکپارچه فراهم می‌کند و تیم شما می‌تواند روی SQL Studio و API تمرکز کند. مقایسه عددی هزینه بدون برآورد مشتری معتبر نیست. | [ASSUMPTION؛ capabilities VERIFIED] |

### ۱۲.۵ متن ایمیل تماس اولیه (فارسی)

**موضوع:** بررسی استفاده از جانا برای تحلیل داده‌های [نام سازمان]

سلام [نام مخاطب]،

ما در مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS) پلتفرم «جانا» را برای تحلیل داده‌های سازمانی توسعه داده‌ایم. جانا به فایل‌ها و پایگاه‌های داده متصل می‌شود، به زبان فارسی اجازه پرسش از داده می‌دهد و پاسخ را همراه SQL قابل بررسی، نمودار، داشبورد، شاخص و هشدار ارائه می‌کند. استقرار اختصاصی/درون‌سازمانی و لایه مدل زبانی قابل تنظیم از ویژگی‌های اصلی آن است.

اگر موضوع [نام یک نگرانی مشخص مثل «کندی گزارش‌های مدیریتی» یا «پراکندگی داده‌های فروش»] برای سازمان شما مطرح است، پیشنهاد می‌کنم یک جلسه ۳۰ دقیقه‌ای برای مرور نیازها و یک دمو کوتاه روی سناریوی خودتان داشته باشیم. لینک زمان‌های پیشنهادی: [لینک]

با احترام،  
[نام] — [سمت]  
مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS)  
[تلفن / ایمیل]

[VERIFIED for capabilities؛ متن ایمیل ASSUMPTION؛ نام‌های تماس/لینک NEEDS CONFIRMATION]

---

## ۱۳. پرسش‌های باز برای تیم ISDS — Open Questions

### برند، حقوقی و سایت
1. نام رسمی فارسی/انگلیسی محصول در سایت چیست؟ «جانا | Jana — AI Insight» یا «AI Insight (Jana)»؟ [NEEDS CONFIRMATION]
2. نام رسمی حقوقی مرکز/پژوهشکده/دانشگاه برای استفاده در فوتر و متادیتا چیست؟ [NEEDS CONFIRMATION]
3. دسترسی به مخزن `finback` و فایل `src/data/site.ts` و صفحات محصول برای تطبیق slug، برند و طراحی سایت چه زمانی فراهم می‌شود؟ [NEEDS CONFIRMATION]
4. آیا `docs/catalog/` یا کاتالوگ محصولات ISDS برای سازگاری محتوایی و یکپارچگی لینک‌ها وجود دارد؟ [NEEDS CONFIRMATION]
5. سبک بصری و توکن‌های سایت isds-sharif.ir چیست تا Hero و رنگ‌ها با جانا هم‌تراز شوند؟ [NEEDS CONFIRMATION]

### اثبات و محتوا
6. آیا مشتری پایلوت یا مطالعه موردی قابل انتشار وجود دارد؟ بدون نام مشتری، آیا داده‌های تجمیعی/ناشناس مجاز است؟ [NEEDS CONFIRMATION]
7. چه اعداد واقعی از پایلوت‌ها (زمان پاسخ، کاهش کار دستی، دقت) اندازه‌گیری شده است؟ [NEEDS CONFIRMATION]
8. آیا توصیه‌نامه یا نظر مشتریان وجود دارد؟ [NEEDS CONFIRMATION]
9. آیا می‌توانم از اسکرین‌شات‌های موجود مخزن (`docs/ux-redesign/screenshots/`) برای سایت استفاده کنم یا نسخه نهایی با داده نمونه/ناشناس لازم است؟ [NEEDS CONFIRMATION]

### محصول و قابلیت‌ها
10. وضعیت فعلی SSO/OIDC/SAML/SCIM و RBAC تفصیلی چیست؟ آیا در roadmap نزدیک است؟ [NEEDS CONFIRMATION]
11. وضعیت جداسازی فیزیکی داده هر مشتری/مستأجر چگونه به مشتریان توضیح داده می‌شود؟ [NEEDS CONFIRMATION]
12. پوشش کامل تقویم جلالی، اعداد فارسی و همه رشته‌های UI تا چه حد تست شده است؟ [NEEDS CONFIRMATION]
13. وضعیت نهایی RAG و پرسش‌وپاسخ روی اسناد PDF با ارجاع چیست؟ [NEEDS CONFIRMATION]
14. آیا webhook هشدارها، تحویل briefing از طریق ایمیل/Slack و SDK عمومی/OEM در نسخه قابل ارائه هستند؟ [NEEDS CONFIRMATION]
15. آیا فهرست رسمی سازگاری نسخه‌های پایگاه‌های داده، درایورها و TLS/auth methodها آماده است؟ [NEEDS CONFIRMATION]
16. وضعیت نهایی عامل داده برای شبکه مشتری (certification شبکه واقعی/chaos) چیست؟ [NEEDS CONFIRMATION]

### امنیت، انطباق و استقرار
17. چه گواهی‌ها یا ارزیابی‌های امنیتی/حریم خصوصی وجود دارد (ISO 27001، SOC 2، تست نفوذ، انطباق نهادهای مالی/دولتی)؟ [NEEDS CONFIRMATION]
18. سیاست رسمی پشتیبان‌گیری، رمزنگاری دیسک، نگهداری لاگ، RPO/RTO و SLA چیست؟ [NEEDS CONFIRMATION]
19. آیا استقرار HA/چندگره‌ای یا air-gap کامل برای مشتریان خاص پشتیبانی می‌شود؟ [NEEDS CONFIRMATION]
20. حداقل منابع سخت‌افزاری توصیه‌شده برای استقرار و پایلوت چیست؟ [NEEDS CONFIRMATION]

### تجاری و فروش
21. مدل قیمت‌گذاری و مجوز (لایسنس، اشتراک، پایلوت، OEM) چگونه است؟ [NEEDS CONFIRMATION]
22. دامنه پشتیبانی، آموزش، استقرار و SLA چه سطحی دارد؟ [NEEDS CONFIRMATION]
23. مسیر رسمی درخواست دمو/تماس و لینک CTA سایت چیست؟ [NEEDS CONFIRMATION]
24. آیا محدودیت حقوقی یا تأییدیه‌ای برای استفاده از نام «شریف» و «ISDS» در ادعاهای بازاریابی وجود دارد؟ [NEEDS CONFIRMATION]

---

## پیوست الف — نگاشت شواهد به فایل‌های کلیدی

| موضوع | فایل/مسیر شاهد |
|---|---|
| نسخه و تاریخ | `VERSION`, `CHANGELOG.md`, `git log` |
| چشم‌انداز و کاربران هدف | `docs/product/vision.md` |
| معماری کلی | `docs/architecture/architecture.md` |
| معماری AI و LangGraph | `docs/architecture/ai-architecture.md` |
| امنیت و حکمرانی | `docs/development/security.md`, `docs/management-intelligence/security-governance.md` |
| هوش مدیریتی | `docs/management-intelligence/README.md`, `docs/management-intelligence/feature-specifications.md` |
| استقرار و مدل hybrid | `docs/management-intelligence/deployment.md`, `docs/development/DEPLOYMENT.md`, `docker-compose.prod.yml` |
| کانکتورها | `backend/app/connectors/registry.py`, `backend/app/connectors/tls.py` |
| رمزنگاری | `backend/app/core/encryption.py` |
| سیاست دسترسی | `backend/app/api/access_policies.py`, `backend/app/catalog/policies.py` |
| SQL Guard | `backend/app/engines/query_engine/sql_guard.py` |
| داشبوردها و ویجت‌ها | `frontend/src/engines/dashboard/widgets/index.ts` |
| MCP | `docs/architecture/MCP-ARCHITECTURE.md`, `backend/app/api/mcp_connectors.py` |
| عامل داده | `packages/jana-agent/README.md`, `backend/app/api/agent.py` |
| CODAL | `docs/guides/CODAL-INGESTION.md` |
| توزیع دارو | `docs/guides/pharma.md` |
| موتور بانکداری | `backend/app/engines/banking_engine/__init__.py` |
| برند و بومی‌سازی | `docs/learned/sessions/2026-11-10-feat-jana-rebrand.md`, `frontend/src/i18n/locales/fa.json` |
| طراحی و توکن‌ها | `docs/design/DESIGN.md` |
| اسکرین‌شات‌های موجود | `docs/ux-redesign/screenshots/` |
| بیس‌لاین سازمانی | `docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md` |
| پرسش‌های باز فنی | `docs/strategy/JANA_ENTERPRISE_IMPLEMENTATION_BASELINE.md` §7 |

---

## پیوست ب — چک‌لیست انتشار قبل از رفتن به سایت

- [ ] تأیید نام رسمی محصول و نام حقوقی ISDS/پژوهشکده/دانشگاه.
- [ ] دریافت دسترسی به مخزن سایت و تطبیق `slug`، ساختار صفحه و توکن‌های طراحی.
- [ ] تأیید ادعاهای `[NEEDS CONFIRMATION]` در بخش‌های ۱۰ و ۱۳.
- [ ] جایگزینی متن‌های `[ASSUMPTION]` با شواهد مشتری/پایلوت در صورت وجود.
- [ ] تأیید حریم خصوصی و جمله دقیق درباره ارسال/عدم ارسال داده به LLM.
- [ ] تأیید نبود ادعای گواهی/SLA/قیمت/مشتری جعلی.
- [ ] انتخاب و تولید تصاویر Hero و اسکرین‌شات‌ها با داده نمونه ناشناس.
- [ ] تست RTL، موبایل، دسترس‌پذیری و خوانایی فارسی در قالب نهایی سایت.
- [ ] تنظیم SEO، OG، Canonical، hreflang فارسی/انگلیسی و نقشه سایت.
- [ ] بازبینی حقوقی متن‌های فروش و پاسخ اعتراض‌ها.

---

*پایان گزارش — تهیه‌شده بر پایه مخزن محصول `/home/masoud/jana` (نسخه 1.47.0، کامیت c84e2ef). سایت محصول `isds-sharif.ir/finback` در زمان تهیه در دسترس نبود و موارد وابسته به آن با `[NEEDS CONFIRMATION]` علامت‌گذاری شده‌اند.*

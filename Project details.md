منصة المعلم التعليمية — Detailed Frontend Development Prompt
Project Overview
Build the complete frontend of a fully Arabic, RTL-first educational platform called "منصة المعلم" (Teacher Platform). This is a large-scale SaaS web application targeting Arabic-speaking educators and students. The platform must feel premium, fluid, and polished — far beyond a basic CRUD interface. Every interaction should feel intentional and delightful.

Language: 100% Arabic (RTL layout). All UI text, labels, error messages, tooltips, and microcopy must be in Arabic. Direction: dir="rtl" on the HTML root. All layouts, paddings, margins, shadows, and icon placements must respect RTL. Stack: HTML5 + CSS3 (Vanilla) + Vanilla JavaScript (or React if a framework is requested). No backend required — use mock data / JSON files. Theme: White background (light mode) with a full dark mode toggle. Dark mode should be rich and deep (not just gray). Responsiveness: Mobile-first. Every page must be fully usable and beautiful on screens as small as 375px. Desktop layouts are secondary enhancements.

Design System & Aesthetic Direction
Color Palette
Primary: Deep royal blue #1E3A8A with accent teal #0EA5E9
Success: Emerald #10B981
Warning: Amber #F59E0B
Danger: Rose #F43F5E
Neutral: Slate scale #F8FAFC to #0F172A
Dark Mode Background: #0D1117 with surface cards at #161B22
Gradient Accent: linear-gradient(135deg, #1E3A8A, #0EA5E9)
Typography
Use Cairo (Google Fonts) as the primary Arabic typeface — it is clean, modern, and fully supports Arabic numerals.
Use Tajawal as a secondary weight variant for body text.
Font sizes: 12px base, scale using clamp() for fluid typography.
Line heights: generous (1.8–2.0) for Arabic readability.
Spacing & Layout
Use CSS custom properties (--spacing-xs through --spacing-2xl) for consistent spacing.
Cards with border-radius: 16px, subtle box shadow, and backdrop-filter: blur() for glassmorphism accents.
Sticky sidebar on desktop, bottom navigation bar on mobile.
Max content width: 1280px centered.
Animations & Micro-interactions
Page transitions: fade + slight upward slide (translateY(12px) to 0).
Sidebar items: active state with a sliding pill indicator.
Cards on hover: subtle scale(1.02) + shadow deepening.
Buttons: ripple effect on click, loading spinner states.
Skeleton loaders for all data-loading states (never show empty boxes).
Progress bars animate in on scroll using Intersection Observer.
Number counters (stats) animate from 0 to final value on page load.
Toast notifications slide in from top-right (top-left in RTL) with auto-dismiss.
Modal dialogs: backdrop blur + scale-in animation.
Form field focus: animated underline or border glow.
Charts animate on first render.
Application Structure & Pages
The app has two portals:

Teacher Portal (after teacher login)
Student Portal (after student login/registration)
Plus shared pages: Landing, Login, Register, 404.

SECTION 1: SHARED PAGES
Page 1.1 — Landing Page (الصفحة الرئيسية)
A stunning marketing page to attract both teachers and students.

Sections:

Hero Section: Full-screen with animated gradient background. Large Arabic headline. Two CTAs: "ابدأ كمعلم" and "سجّل كطالب". A floating mockup/screenshot of the dashboard animated with subtle parallax.
Features Section: 3-column grid (1 col on mobile) of feature cards with animated icons. Features: إدارة الكورسات, الاختبارات التفاعلية, متابعة الطلاب, الدفع الإلكتروني, تحليل الجلسات بالذكاء الاصطناعي, الملاحظات الشخصية.
How It Works: Numbered step flow (3 steps for teachers, 3 for students) with illustrated icons.
Testimonials Carousel: Auto-playing carousel of student/teacher quotes with star ratings and avatars.
Stats Bar: Animated counters — عدد المعلمين, عدد الطلاب, عدد الكورسات, ساعات التدريس.
Pricing Section (optional placeholder).
CTA Banner: Full-width gradient banner with a final signup button.
Footer: Links, social icons, copyright in Arabic.
Mobile: Hero stacks vertically. Features become single column. Testimonials become a swipeable carousel.

Page 1.2 — Login Page (تسجيل الدخول)
Clean centered card with logo at top.
Tabs: "معلم" | "طالب" — switching tabs updates the form context (color accent changes subtly).
Fields: البريد الإلكتروني, كلمة المرور.
"تذكرني" checkbox + "نسيت كلمة المرور؟" link.
Primary CTA: "تسجيل الدخول" with loading spinner state.
Divider: "أو سجّل الدخول بـ" → Google OAuth button (UI only).
Link to Register page.
Animated background: subtle floating geometric shapes or a soft gradient blob animation.
Page 1.3 — Student Registration Page (إنشاء حساب طالب)
Multi-step registration form with a progress bar at top:

Step 1 — البيانات الشخصية:

الاسم الأول والأخير (separate fields)
البريد الإلكتروني
رقم الهاتف
كلمة المرور + تأكيد كلمة المرور
تاريخ الميلاد (date picker)
الجنس (radio: ذكر / أنثى)
صورة شخصية (upload with preview)
Step 2 — بيانات ولي الأمر:

اسم ولي الأمر
رقم هاتف ولي الأمر (required — with phone number validation)
صلة القرابة (select: أب / أم / أخ / أخت / آخر)
البريد الإلكتروني لولي الأمر (optional)
Step 3 — التحقق والموافقة:

OTP input (6-digit animated boxes) sent to student's phone
Checkbox: الموافقة على الشروط والأحكام
Checkbox: ولي الأمر يوافق على التسجيل
Each step: smooth animated transition to next step, back button, validation with inline error messages in Arabic.

SECTION 2: TEACHER PORTAL
Teacher Sidebar Navigation
Desktop: Fixed sidebar on the right (RTL), 260px wide, collapsible to icon-only mode (64px). Mobile: Bottom tab bar with 5 icons + hamburger for full menu drawer.

Navigation Items:

الرئيسية (Dashboard)
الكورسات (Courses)
الطلاب (Students)
الاختبارات (Exams & Quizzes)
التقييمات (Assessments)
الجدول الزمني (Schedule)
المالية (Finance)
الرسائل (Messages)
الإعدادات (Settings)
Active state: pill-shaped highlight with smooth sliding animation when switching items.

Page 2.1 — Teacher Dashboard (لوحة تحكم المعلم)
The most important page. Must be dense with information but feel spacious and organized.

Top Stats Row (4 animated stat cards):

إجمالي الطلاب (with sparkline trend chart)
الكورسات النشطة
الدخل هذا الشهر (with % change vs last month)
متوسط نسبة الحضور
Quick Actions Bar: Icon buttons for — إضافة كورس, إضافة طالب, إنشاء اختبار, إنشاء جلسة.

Upcoming Sessions Widget: Timeline-style list of the next 5 sessions with course name, date, time, enrolled student count, and a "ابدأ الجلسة" button.

Recent Activity Feed: RTL timeline of recent events — طالب جديد انضم, جلسة مكتملة, دفعة مالية واردة, درجة اختبار منشورة. Each item has an icon, timestamp, and description.

Course Overview Grid: A responsive grid of course cards showing:

صورة الكورس (thumbnail)
اسم الكورس
عدد الطلاب المسجلين
عدد الجلسات المكتملة / الإجمالية (progress bar)
تاريخ الجلسة القادمة
Quick action: عرض الكورس
Attendance Heatmap: A GitHub-style contribution heatmap showing session activity over the past 3 months.

Income Chart: Line or area chart (ApexCharts or Chart.js) showing income over the past 6 months with month labels in Arabic.

Top Performing Students Widget: Mini leaderboard of top 5 students by grades/attendance.

Page 2.2 — Courses Page (صفحة الكورسات)
List/Grid Toggle: User can switch between card grid and table list view.

Course Cards display:

Thumbnail image
Course title and description (truncated)
Number of students enrolled
Number of sessions total
Duration / Start-End dates
Price
Status badge: نشط / مسودة / مؤرشف
Action menu (three-dot): عرض, تعديل, أرشفة, حذف
Filter & Search Bar: Search by name, filter by status, sort by date / students / name.

Add Course Button: Opens a large multi-section modal or a full-page form:

اسم الكورس
وصف الكورس (rich text editor area)
صورة الكورس (drag-and-drop upload)
السعر
تاريخ البداية والنهاية (date range picker)
الحد الأقصى للطلاب
الفئة العمرية المستهدفة
اللغة / المستوى
هل يتطلب اختباراً قبلياً؟ (toggle)
Page 2.3 — Single Course Page (صفحة الكورس التفصيلية)
Header: Course thumbnail, title, stats (طلاب, جلسات, تقييم), edit button.

Tabs inside the course:

Tab 1 — الجلسات (Sessions)
Ordered list of all sessions (videos) for this course.
Each session card shows: رقم الجلسة, العنوان, التاريخ, المدة, عدد المشاهدين, الحضور vs الغياب.
Button: "إضافة جلسة جديدة" → Modal form:
عنوان الجلسة
وصف الجلسة
رفع ملف الفيديو (drag-and-drop with upload progress bar)
أو رابط يوتيوب / Vimeo
تاريخ الجلسة ووقتها
مواد مرفقة (ملفات PDF، إلخ)
هل تتضمن اختباراً بعد الجلسة؟ (toggle → shows quiz builder)
Clicking a session row expands it to show: قائمة الطلاب الحاضرين, قائمة الغائبين with profile pictures and names.
Tab 2 — الطلاب (Students in Course)
Table with columns: الصورة, الاسم, تاريخ التسجيل, نسبة الحضور, آخر نشاط, حالة الدفع, إجراء.
Row click → opens Student Profile drawer/page.
"إضافة طالب يدوياً" button → Search existing students or create new one.
Bulk actions: إرسال تنبيه, تصدير البيانات.
Tab 3 — الجدول الزمني (Schedule)
Full calendar view (month / week / day views).
Sessions plotted on the calendar.
Click on a session slot → see session details popup.
Drag to reschedule (UI only).
Color coding by course (if multiple courses are shown in one calendar view).
Tab 4 — الاختبارات والتقييمات (Quizzes & Assessments)
List of all quizzes and exams linked to this course.
Status: مسودة, منشور, مغلق.
Stats: متوسط الدرجات, عدد الإجابات.
Button: "إنشاء اختبار جديد".
Page 2.4 — Students Page (صفحة الطلاب)
Master list of all students across all courses.

Search & Filters: By name, course, payment status, attendance rate, join date.

Table columns: الصورة, الاسم, رقم الهاتف, الكورسات المسجل فيها, نسبة الحضور الإجمالية, حالة الدفع, تاريخ آخر نشاط, إجراء.

"إضافة طالب يدوياً" Button: Modal form:

الاسم الكامل
البريد الإلكتروني
رقم الهاتف
اسم ولي الأمر ورقمه
اختيار الكورس/الكورسات للتسجيل
تاريخ البداية
رسوم الكورس وحالة الدفع (مدفوع / معلق / متأخر)
Page 2.5 — Student Profile Page (ملف الطالب — Teacher View)
Accessible by clicking on any student. A comprehensive profile page.

Header Section:

صورة الطالب (large avatar)
الاسم الكامل
البريد الإلكتروني، رقم الهاتف
بيانات ولي الأمر مع زر "اتصال"
تاريخ التسجيل
الحالة: نشط / غير نشط
Stats Row (animated cards):

نسبة الحضور الإجمالية
متوسط الدرجات
عدد الكورسات المسجل فيها
عدد الملاحظات المحفوظة
Tabs:

Tab: الكورسات والحضور
For each enrolled course: progress bar of completed sessions, attendance record as a mini heatmap.
Expandable: session-by-session attendance list.
Tab: الاختبارات والتقييمات
Table: اسم الاختبار, الكورس, التاريخ, الدرجة, الحالة.
Clicking a row shows full answer breakdown.
Tab: المالية (Payment History)
Timeline of all payments.
Each payment: المبلغ, التاريخ, الكورس, طريقة الدفع, الحالة (مدفوع / متأخر / معلق).
Overdue Alert Banner: Red banner at top of tab if there are overdue payments with amount and days overdue.
Button: "إضافة دفعة يدوياً".
Tab: الملاحظات
All notes this student has written (read-only for teacher — optional toggle to allow teacher to view).
Page 2.6 — Exams & Quizzes Builder (الاختبارات)
Exam List Page:

Cards for each exam/quiz showing: الاسم, الكورس, النوع (اختبار / كويز), التاريخ, الحالة, متوسط الدرجات.
Exam Builder Page (full page, not modal):

Sidebar: Question list with drag handles for reordering. "إضافة سؤال" button.

Main Area: Question editor for the selected question.

Question Types supported:

اختيار من متعدد (MCQ) — with option to mark one or multiple correct answers.
صح أو خطأ (True/False).
إجابة قصيرة (Short Answer).
إجابة طويلة (Essay).
ملء الفراغات (Fill in the blank) — with highlighted blanks in a text editor.
مطابقة (Matching) — drag to match left column to right column.
رفع ملف (File Upload question).
Question Editor Features:

Rich text for question body (bold, italic, images, math formulas via simple toolbar).
Per-question: النقاط المخصصة, وقت السؤال (optional timer per question).
Shuffle options toggle.
Explanation text field (shown after submission).
Exam Settings Panel (right sidebar or collapsible):

اسم الاختبار
الكورس المرتبط
التاريخ ووقت البداية والنهاية
المدة الكلية (timer)
عدد المحاولات المسموحة
هل يظهر الشرح بعد التسليم؟
هل الترتيب عشوائي؟
الحد الأدنى للنجاح
Preview Mode: Full student-facing exam preview inside the builder.

Results Page: After publishing, a results dashboard shows: توزيع الدرجات (bar chart), أصعب سؤال, أسرع مكتمل, قائمة الطلاب ودرجاتهم.

Page 2.7 — Assessments Platform (منصة التقييمات)
A more holistic assessment tool beyond timed exams.

Create Rubric-based assessments: Define criteria (المعيار), weights (الوزن), and performance levels (ممتاز / جيد / مقبول / ضعيف) with descriptors.
Competency tracking: Track skill progress over time per student.
Assessment submissions view: Teacher can see all student submissions for an assessment and score them using the rubric UI with click-to-select grade per criterion.
Progress reports: Per-student radar chart showing competency scores across multiple criteria.
Comparative analysis: Class-wide bar chart per criterion.
Export to PDF button (UI only, triggers print dialog).
Page 2.8 — Finance & Income Page (المالية والدخل)
Summary Cards at top:

إجمالي الدخل هذا الشهر
الدفعات المعلقة
المدفوعات المتأخرة (red badge)
متوسط الدخل الشهري
Charts Section:

Monthly Income Area Chart: Smooth area chart, 12 months, hoverable tooltips showing exact amount and # of transactions.
Income by Course Pie/Donut Chart: Breakdown of income per course with legend.
Payment Status Donut: مدفوع / معلق / متأخر percentages.
Transactions Table:

Columns: الطالب, الكورس, المبلغ, التاريخ, طريقة الدفع, الحالة, إجراء.
Search + filter by date range, course, status.
Status badge colors: green (مدفوع), yellow (معلق), red (متأخر).
Action: تأكيد الدفع / إرسال تذكير / عرض التفاصيل.
Overdue List: A prominent section or tab showing all students with late payments, sorted by days overdue, with a "إرسال تذكير" quick action button.

Export Buttons: تصدير CSV, تصدير PDF (UI buttons only).

Page 2.9 — Schedule Page (الجدول الزمني — Full View)
Full interactive calendar (month / week / day / agenda views).

All sessions across all courses plotted.
Color-coded by course.
Click on an event: popup card with session details — الكورس, العنوان, الوقت, عدد الطلاب.
"Add Session" button opens the session form (same as in course page).
Week view shows time slots clearly.
"اليوم" button returns to today.
Mini calendar widget in sidebar for navigation.
Page 2.10 — Teacher Settings (الإعدادات)
Tabs:

الملف الشخصي: Name, avatar, bio, phone, email, specialization.
الأمان: Change password, two-factor auth toggle (UI only).
الإشعارات: Toggle switches for each notification type (طالب جديد, دفعة واردة, موعد جلسة, نتيجة اختبار).
المظهر: Light/Dark mode toggle, color accent picker (3–4 preset palettes).
الدفع: Bank account / payment gateway info (UI placeholder fields).
SECTION 3: STUDENT PORTAL
Student Sidebar / Navigation
Desktop: Sidebar (collapsible), RTL. Mobile: Bottom tab bar with 5 items + hamburger drawer.

Navigation Items:

الرئيسية (Student Home/Dashboard)
كورساتي (My Courses)
الاختبارات (Exams & Quizzes)
ملفي الشخصي (My Profile)
ملاحظاتي (My Notes)
الدعم (Support / Chatbot)
Page 3.1 — Student Checkout / Payment Gate (صفحة الدفع)
This page appears BEFORE the student can access any course content.

After registration, student is directed here if they haven't paid.

Layout:

Course summary card on the right (or top on mobile): thumbnail, title, teacher name, # sessions, price.
Payment form on the left (or below on mobile).
Payment Form:

رقم البطاقة (card number field with Visa/Mastercard auto-detection icon)
اسم حامل البطاقة
تاريخ الانتهاء (MM/YY)
CVV (with tooltip icon)
"حفظ البطاقة للمرة القادمة" checkbox
Promo code field with "تطبيق" button
Order Summary Panel:

Course price
Discount (if promo applied, shown in green with strikethrough on original price)
Total
"أتم الدفع" primary button with secure payment icon
Trust badges: SSL Secured, 100% Money Back Guarantee (UI)
Success State: Full-page celebration animation (confetti or lottie) with a "ابدأ التعلم الآن" button.

Mobile: Stacked layout. Order summary collapses to a summary bar at top.

Page 3.2 — Student Dashboard (لوحة تحكم الطالب)
Welcome Banner: Personalized greeting "مرحباً، [اسم الطالب]!" with today's date and a motivational quote in Arabic.

Stats Row:

الكورسات المسجل فيها
الجلسات المكتملة
متوسط درجاتي
نسبة حضوري
Continue Watching Widget: Horizontally scrollable row of cards for in-progress courses, each showing: course thumbnail, title, last watched session title, and a progress bar with percentage.

Upcoming Sessions: List of next 3 sessions with date, time, course name, and a countdown timer.

Recent Quiz Results: Mini score cards for the last 3 quizzes with score badge (color-coded by score).

My Notes Preview: Last 3 notes with truncated text and "عرض الكل" link.

Page 3.3 — My Courses Page (كورساتي)
Grid of course cards. Each card:

Thumbnail
Course title
Teacher name + avatar
Overall progress bar (X جلسات من Y)
Status: جارٍ / مكتمل / لم يبدأ
"استمر" or "ابدأ" button
Clicking a course → Course Content Page.

Page 3.4 — Course Content Page (صفحة محتوى الكورس)
Two-panel layout on desktop:

Left panel (40%): Session list sidebar — ordered list of all sessions. Each session: رقم, عنوان, مدة, حالة (شاهدت / لم تشاهد / قيد المشاهدة). Clicking a session loads it in the right panel.
Right panel (60%): Video player + content area.
Mobile: Single-column. Session list collapses to an accordion below the player.

Video Player Area:

Custom-styled HTML5 video player (NOT browser default) with:
شريط تقدم (progress bar) with chapter markers
أزرار تشغيل/إيقاف, صوت, ملء الشاشة
سرعة التشغيل (0.75x, 1x, 1.25x, 1.5x, 2x)
Keyboard shortcuts support
الجودة (720p/1080p selector — UI only)
وضع الصورة في الصورة (Picture-in-Picture toggle)
Remember playback position
Below the Video (Tabbed):

Tab: وصف الجلسة
Session description, attachments (downloadable PDFs).
Tab: تحليل الذكاء الاصطناعي (AI Analysis)
This is a KEY feature. A panel below the video with:

"تحليل الجلسة" button → Shows animated loading state → Then displays:
ملخص الجلسة: A structured Arabic summary with bullet points.
النقاط الرئيسية: Key takeaways as a numbered list.
النسخة النصية (Transcript): Full timestamped transcript in Arabic, each line clickable to jump to that moment in the video. Transcript is displayed in a scrollable container that auto-highlights the current sentence as the video plays.
اسأل عن الجلسة: A small chat input where student can type a question about the session content and get an AI-generated answer (mock responses).
Toggle buttons for: عرض الملخص / عرض النسخ النصي / اسأل الذكاء الاصطناعي.
Copy button on summary and transcript.
Tab: الاختبار القصير (Session Quiz)
If the teacher added a quiz for this session, it appears here after video completion (or button unlocks).
Quiz questions displayed one at a time with progress bar.
Immediate feedback after submission with score.
Tab: ملاحظاتي (My Notes for This Session)
This is a KEY feature. A rich notes taking area:

A textarea/rich editor (bold, italic, bullet lists) anchored to this specific session.
"إضافة ملاحظة" button captures current video timestamp automatically and attaches it to the note.
Notes displayed as a list below the editor: each note shows the timestamp (clickable to jump to that moment), the note text, and delete/edit buttons.
All notes are saved to the student's profile.
Visual indicator: if student has notes for a session, a notes icon appears on that session in the sidebar.
Page 3.5 — Exams Page (صفحة الاختبارات)
List of all exams:

Tab: القادمة (upcoming) / السابقة (completed)
Each exam card: الاسم, الكورس, التاريخ, المدة, الحالة (upcoming/open/closed), درجتي (for completed).
Exam Taking Page:

Full-screen exam UI that hides the sidebar.
Header: exam title, timer countdown (red pulse when < 5 minutes left), question counter (X من Y).
Questions displayed one at a time OR all at once (per exam setting).
Question navigator panel (grid of numbered squares): answered (blue), current (white border), flagged (yellow), unanswered (gray).
Flag button per question.
Navigation: Previous / Next buttons.
"تسليم الاختبار" button with a confirmation modal listing unanswered questions.
Auto-submit when timer reaches 0 with a 10-second warning toast.
Anti-tab-switch warning (toast notification when student leaves tab — UI only).
Results Page (after submission):

Score display with animated circular progress gauge.
Pass/Fail badge (ناجح / راسب) with color coding.
Breakdown by question: correct answers shown in green, wrong in red.
If teacher enabled it: explanation shown for each question.
"أعد المحاولة" button if retries are allowed.
Page 3.6 — Assessment Page (صفحة التقييمات)
List of all rubric-based assessments assigned to the student.
Each assessment: الاسم, الكورس, تاريخ التسليم, الحالة (لم يبدأ / قيد المراجعة / تم التقييم).
Clicking an assessed one: shows their rubric scores with radar chart visualization.
Detailed feedback from teacher per criterion.
Page 3.7 — My Profile Page (الملف الشخصي للطالب)
Header: Avatar, name, join date, current active courses.

Edit Profile Section: All registration fields editable, avatar upload.

Tabs:

Tab: بيانات ولي الأمر
Guardian name, phone, relationship — editable.
Tab: سجل الدفع
Full payment history table: الكورس, المبلغ, التاريخ, الحالة.
Overdue payment alert with payment button.
Tab: إنجازاتي (Achievements)
Badges earned (شارة الحضور الكامل, شارة الدرجة الكاملة, etc.) displayed as a badge grid.
Locked badges shown with lock icon and completion criteria.
Tab: إحصائياتي
Radar chart: الحضور, الدرجات, المشاركة, النشاط.
Line chart: نشاطي خلال الأشهر الماضية.
Page 3.8 — My Notes Page (ملاحظاتي)
A dedicated page for all the student's notes across all sessions.

Layout:

Left column: Course/Session tree navigator (filter notes by course or session).
Right column: Notes list for the selected session.
Each Note Card:

الكورس (course name badge)
الجلسة (session name)
التوقيت (timestamp in video — clickable to open session at that timestamp)
نص الملاحظة
تاريخ الإنشاء
أزرار: تعديل, حذف
Search bar: Search across all notes by keyword.

Export: "تصدير ملاحظاتي" as a formatted PDF (UI button only, triggers print).

Page 3.9 — Support Chatbot (الدعم — المحادثة)
A floating chat bubble on all student pages (bottom-left, since RTL). Clicking it expands to a chat panel.

Chatbot Interface:

Bot avatar + "مساعد المنصة" title.
Chat bubbles: bot messages on right (RTL convention), student on left.
Pre-defined quick replies appear as chips: "مشكلة في الدفع", "لا أستطيع مشاهدة الفيديو", "سؤال عن الاختبار", "التواصل مع المعلم".
Typing indicator animation (3 dots bouncing).
Input field with send button.
Escalate to Human: "التحدث مع شخص حقيقي" button → shows a form to submit a support ticket.
Chat history persists within the session (mock).
Bot greets with: "مرحباً [اسم الطالب]، كيف يمكنني مساعدتك اليوم؟"
SECTION 4: GLOBAL UX & TECHNICAL REQUIREMENTS
Responsive Design Specifications
Mobile (375px–767px):
Bottom navigation bar replaces sidebar.
All cards go full width.
Tables become vertically stacked card lists or use horizontal scroll with sticky first column.
Modals are full-screen bottom sheets.
Video player is full width, aspect-ratio preserved.
Calendar switches to agenda/list view by default.
Charts resize responsively.
Touch-friendly: all tap targets minimum 44x44px.
Tablet (768px–1023px):
Sidebar collapses to icon-only.
2-column grids instead of 3-column.
Video player + session list stack vertically.
Desktop (1024px+):
Full sidebar (260px).
3–4 column grids.
Side-by-side panels for course content.
Accessibility
All images have Arabic alt text.
All form fields have <label> elements.
Color is never the sole indicator of information (always paired with text or icon).
Focus states clearly visible.
aria-label on icon-only buttons.
Keyboard navigation support on all interactive elements.
Dark Mode
Triggered by a toggle in the header (sun/moon icon) and in settings.
Persisted in localStorage.
Smooth transition: transition: background-color 0.3s ease, color 0.3s ease on all elements.
Dark palette: backgrounds #0D1117 / #161B22, cards #1C2128, borders #30363D, text #E6EDF3.
Charts colors adapt to dark mode.
All images have a slight overlay in dark mode to reduce harshness.
Notification System
Top-right toast notifications (top-left in RTL) for all actions: success, error, warning, info.
Each toast: icon + Arabic message + auto-dismiss (4 seconds) + manual X button.
Stacking: up to 3 toasts visible at once, older ones push down.
In-app notification bell in header: badge count, dropdown of recent notifications with read/unread states.
Loading & Empty States
Skeleton loaders: Every data-populated area has a skeleton version shown while data loads (simulated 1–2 second mock delay).
Empty states: Illustrated (SVG icon) + Arabic message + action button. Examples:
لا توجد كورسات بعد — "أنشئ أول كورس لك!"
لا توجد ملاحظات — "ابدأ بكتابة ملاحظاتك أثناء مشاهدة الجلسات"
لا توجد نتائج للبحث — "جرّب كلمات مختلفة"
Performance & Code Quality
CSS custom properties (variables) for all design tokens (colors, spacing, font sizes, border radii, shadows).
CSS: organize into logical files — reset.css, variables.css, layout.css, components.css, animations.css, pages.css.
JavaScript: modular — each page/component in its own JS module.
Lazy load images using loading="lazy".
Charts: loaded only on the pages that need them.
Avoid layout shifts (CLS): define width/height on images and media.
Use CSS Grid for major layouts, Flexbox for component-level alignment.
Smooth scrolling (scroll-behavior: smooth).
Mock Data Requirements
Create realistic Arabic mock data for all UI states:

3–5 teacher accounts
10–20 student profiles with Arabic names
4–6 courses with realistic names (رياضيات متقدمة, فيزياء الثانوية, لغة إنجليزية للمبتدئين, تاريخ الحضارات, إلخ)
5–10 sessions per course
Realistic payment amounts in Saudi Riyals (SAR) or Egyptian Pounds (EGP)
Quiz questions and answers
Attendance records
Income data for 12 months
Notes content
AI summary mock responses in Arabic
Summary of All Pages
#	Page	Portal
1	الصفحة الرئيسية (Landing)	Public
2	تسجيل الدخول	Public
3	إنشاء حساب طالب (Multi-step)	Public
4	لوحة تحكم المعلم	Teacher
5	صفحة الكورسات	Teacher
6	صفحة الكورس التفصيلية (مع تبويبات)	Teacher
7	صفحة الطلاب الكاملة	Teacher
8	ملف الطالب (من منظور المعلم)	Teacher
9	منشئ الاختبارات	Teacher
10	منصة التقييمات (Rubric)	Teacher
11	صفحة المالية والدخل	Teacher
12	الجدول الزمني الكامل	Teacher
13	إعدادات المعلم	Teacher
14	صفحة الدفع (Checkout)	Student
15	لوحة تحكم الطالب	Student
16	كورساتي	Student
17	صفحة محتوى الكورس + مشاهدة الفيديو	Student
18	صفحة الاختبارات (قائمة + أداء الاختبار + نتائج)	Student
19	صفحة التقييمات	Student
20	الملف الشخصي للطالب	Student
21	صفحة الملاحظات الكاملة	Student
22	دعم المحادثة (Chatbot)	Student
23	404 / Error Page	Public
This prompt is designed for a senior frontend developer or an AI coding agent. All features described are UI/UX only — no backend, no real authentication, no real payment processing. All data is mocked. The goal is a pixel-perfect, fully responsive, RTL Arabic educational platform frontend that demonstrates world-class design quality.
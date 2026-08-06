/* ===================================
   MOCK-DATA.JS — Arabic Mock Data
   منصة المعلم
   =================================== */

const DB = {

  /* ── Teachers ── */
  teachers: [
    { id: 'T1', name: 'أ. أحمد محمود سعيد', email: 'ahmed@teacher.com', phone: '0501234567', avatar: null, initials: 'أم', bio: 'مدرس رياضيات وفيزياء خبرة ١٥ سنة', specialization: 'الرياضيات والفيزياء', joinDate: '2023-01-15', courses: ['C1','C2','C5'] },
    { id: 'T2', name: 'أ. سارة حسين علي', email: 'sara@teacher.com', phone: '0507654321', avatar: null, initials: 'سح', bio: 'مدرسة لغة إنجليزية وتأسيس', specialization: 'اللغة الإنجليزية', joinDate: '2023-03-20', courses: ['C3'] },
    { id: 'T3', name: 'أ. محمد عبدالله الحسن', email: 'moh@teacher.com', phone: '0512345678', avatar: null, initials: 'مع', bio: 'مدرس تاريخ وجغرافيا', specialization: 'التاريخ والجغرافيا', joinDate: '2023-06-01', courses: ['C4'] },
  ],

  /* Current logged-in teacher */
  currentTeacher: 'T1',
  currentStudent: 'S1',

  /* ── Students ── */
  students: [
    { id:'S1',  firstName:'يوسف', lastName:'محمود', name:'يوسف محمود', email:'yousef@student.com', phone:'0551234567', avatar:null, initials:'يم', gender:'ذكر', dob:'2010-05-12', guardian:'محمود علي', guardianPhone:'0501111222', guardianRel:'أب', guardianEmail:'mahmoud@parent.com', joinDate:'2024-09-01', status:'active', courses:['C1','C3'], totalAttendance:88, avgGrade:82, notes:3 },
    { id:'S2',  firstName:'فاطمة', lastName:'أحمد', name:'فاطمة أحمد', email:'fatma@student.com', phone:'0552345678', avatar:null, initials:'فأ', gender:'أنثى', dob:'2009-11-25', guardian:'أحمد سالم', guardianPhone:'0502222333', guardianRel:'أب', joinDate:'2024-09-03', status:'active', courses:['C1','C2'], totalAttendance:95, avgGrade:94, notes:7 },
    { id:'S3',  firstName:'عمر', lastName:'خالد', name:'عمر خالد', email:'omar@student.com', phone:'0553456789', avatar:null, initials:'عخ', gender:'ذكر', dob:'2010-02-14', guardian:'خالد يوسف', guardianPhone:'0503333444', guardianRel:'أب', joinDate:'2024-09-05', status:'active', courses:['C1'], totalAttendance:72, avgGrade:65, notes:1 },
    { id:'S4',  firstName:'نور', lastName:'السيد', name:'نور السيد', email:'nour@student.com', phone:'0554567890', avatar:null, initials:'نس', gender:'أنثى', dob:'2011-07-30', guardian:'السيد محمد', guardianPhone:'0504444555', guardianRel:'أب', joinDate:'2024-09-10', status:'active', courses:['C2','C5'], totalAttendance:91, avgGrade:89, notes:4 },
    { id:'S5',  firstName:'كريم', lastName:'إبراهيم', name:'كريم إبراهيم', email:'karim@student.com', phone:'0555678901', avatar:null, initials:'كإ', gender:'ذكر', dob:'2009-12-05', guardian:'إبراهيم حسن', guardianPhone:'0505555666', guardianRel:'أب', joinDate:'2024-09-12', status:'active', courses:['C1','C2','C3'], totalAttendance:85, avgGrade:78, notes:2 },
    { id:'S6',  firstName:'ريم', lastName:'طارق', name:'ريم طارق', email:'reem@student.com', phone:'0556789012', avatar:null, initials:'رط', gender:'أنثى', dob:'2010-09-18', guardian:'طارق صالح', guardianPhone:'0506666777', guardianRel:'أب', joinDate:'2024-09-15', status:'inactive', courses:['C3'], totalAttendance:60, avgGrade:55, notes:0 },
    { id:'S7',  firstName:'أدم', lastName:'محمد', name:'أدم محمد', email:'adam@student.com', phone:'0557890123', avatar:null, initials:'أم', gender:'ذكر', dob:'2011-03-22', guardian:'محمد أحمد', guardianPhone:'0507777888', guardianRel:'أب', joinDate:'2024-10-01', status:'active', courses:['C1'], totalAttendance:79, avgGrade:72, notes:3 },
    { id:'S8',  firstName:'لينا', lastName:'عبدالعزيز', name:'لينا عبدالعزيز', email:'lina@student.com', phone:'0558901234', avatar:null, initials:'لع', gender:'أنثى', dob:'2010-06-08', guardian:'عبدالعزيز محمود', guardianPhone:'0508888999', guardianRel:'أب', joinDate:'2024-10-05', status:'active', courses:['C2','C5'], totalAttendance:93, avgGrade:91, notes:6 },
    { id:'S9',  firstName:'سلطان', lastName:'العمري', name:'سلطان العمري', email:'sultan@student.com', phone:'0559012345', avatar:null, initials:'سع', gender:'ذكر', dob:'2009-04-17', guardian:'العمري علي', guardianPhone:'0509999000', guardianRel:'أب', joinDate:'2024-10-10', status:'active', courses:['C1','C4'], totalAttendance:88, avgGrade:76, notes:2 },
    { id:'S10', firstName:'دانا', lastName:'القحطاني', name:'دانا القحطاني', email:'dana@student.com', phone:'0550123456', avatar:null, initials:'دق', gender:'أنثى', dob:'2011-01-30', guardian:'القحطاني سعد', guardianPhone:'0500000111', guardianRel:'أب', joinDate:'2024-10-15', status:'active', courses:['C3','C4'], totalAttendance:97, avgGrade:96, notes:8 },
    { id:'S11', firstName:'زياد', lastName:'حمدان', name:'زياد حمدان', email:'ziad@student.com', phone:'0561234567', avatar:null, initials:'زح', gender:'ذكر', dob:'2010-08-25', guardian:'حمدان عمر', guardianPhone:'0501234500', guardianRel:'أب', joinDate:'2024-11-01', status:'active', courses:['C1','C5'], totalAttendance:82, avgGrade:80, notes:1 },
    { id:'S12', firstName:'مريم', lastName:'الشريف', name:'مريم الشريف', email:'maryam@student.com', phone:'0562345678', avatar:null, initials:'مش', gender:'أنثى', dob:'2009-10-14', guardian:'الشريف أحمد', guardianPhone:'0502345600', guardianRel:'أب', joinDate:'2024-11-05', status:'active', courses:['C2'], totalAttendance:76, avgGrade:70, notes:0 },
  ],

  /* ── Courses ── */
  courses: [
    {
      id:'C1', teacherId:'T1', title:'رياضيات المرحلة الثانوية', desc:'كورس شامل لمنهج الرياضيات للمرحلة الثانوية يغطي الجبر والهندسة والتفاضل والتكامل بأسلوب مبسط وتفاعلي',
      thumb:'📐', color:'#1E3A8A', price:850, status:'active', maxStudents:30,
      startDate:'2024-09-15', endDate:'2025-06-30', sessions:24, completedSessions:18,
      students:['S1','S2','S3','S5','S7','S9','S11'], level:'ثانوي', ageGroup:'15-18 سنة', language:'عربي', requiresPreTest:true,
      rating: 4.8, category: 'رياضيات'
    },
    {
      id:'C2', teacherId:'T1', title:'فيزياء الثانوية — المرحلة المتقدمة', desc:'شرح مفاهيم الفيزياء بطريقة تفاعلية مع حل تمارين وافية وتجارب عملية لتقوية المفاهيم',
      thumb:'⚛️', color:'#0EA5E9', price:750, status:'active', maxStudents:25,
      startDate:'2024-09-20', endDate:'2025-06-30', sessions:20, completedSessions:14,
      students:['S2','S4','S5','S8','S12'], level:'ثانوي', ageGroup:'15-18 سنة', language:'عربي', requiresPreTest:false,
      rating: 4.7, category: 'علوم'
    },
    {
      id:'C3', teacherId:'T2', title:'لغة إنجليزية للمبتدئين', desc:'كورس تأسيسي في اللغة الإنجليزية يغطي القواعد والمفردات والمحادثة اليومية',
      thumb:'🔤', color:'#10B981', price:650, status:'active', maxStudents:20,
      startDate:'2024-10-01', endDate:'2025-05-31', sessions:18, completedSessions:12,
      students:['S1','S5','S6','S10'], level:'مبتدئ', ageGroup:'12-16 سنة', language:'عربي/إنجليزي', requiresPreTest:false,
      rating: 4.9, category: 'لغات'
    },
    {
      id:'C4', teacherId:'T3', title:'تاريخ الحضارات القديمة', desc:'رحلة عبر الزمن لدراسة أبرز الحضارات القديمة — الفرعونية والإغريقية والرومانية والإسلامية',
      thumb:'🏛️', color:'#F59E0B', price:550, status:'active', maxStudents:30,
      startDate:'2024-10-05', endDate:'2025-05-31', sessions:16, completedSessions:10,
      students:['S9','S10'], level:'متوسط', ageGroup:'13-17 سنة', language:'عربي', requiresPreTest:false,
      rating: 4.6, category: 'علوم إنسانية'
    },
    {
      id:'C5', teacherId:'T1', title:'تأسيس البرمجة بلغة Python', desc:'مدخل للبرمجة بلغة بايثون مع مشاريع تطبيقية وتمارين يومية تناسب الطلاب الجدد في عالم الكود',
      thumb:'🐍', color:'#7C3AED', price:900, status:'draft', maxStudents:20,
      startDate:'2025-01-01', endDate:'2025-07-31', sessions:22, completedSessions:0,
      students:['S4','S8','S11'], level:'مبتدئ', ageGroup:'14-18 سنة', language:'عربي', requiresPreTest:false,
      rating: null, category: 'تكنولوجيا'
    },
  ],

  /* ── Sessions ── */
  sessions: [
    // C1 sessions
    { id:'Sess1',  courseId:'C1', title:'مقدمة في الجبر الخطي', date:'2024-09-22', time:'17:00', duration:60, viewers:6, link:null, youtubeId:null, status:'completed', attendance:{present:['S1','S2','S5','S7','S9'], absent:['S3','S11']}, attachments:[], hasQuiz:true, quizId:'Q1' },
    { id:'Sess2',  courseId:'C1', title:'المعادلات التربيعية وحلولها', date:'2024-09-29', time:'17:00', duration:75, viewers:7, status:'completed', attendance:{present:['S1','S2','S3','S5','S7','S9','S11'], absent:[]}, attachments:['ملخص_الدرس.pdf'], hasQuiz:false },
    { id:'Sess3',  courseId:'C1', title:'الدوال وأنواعها', date:'2024-10-06', time:'17:00', duration:60, viewers:6, status:'completed', attendance:{present:['S1','S2','S5','S9','S11'], absent:['S3','S7']}, hasQuiz:true, quizId:'Q2' },
    { id:'Sess4',  courseId:'C1', title:'التفاضل — المشتقات الأساسية', date:'2024-10-13', time:'17:00', duration:90, viewers:5, status:'completed', attendance:{present:['S2','S5','S7','S9','S11'], absent:['S1','S3']}, hasQuiz:false },
    { id:'Sess5',  courseId:'C1', title:'قواعد التفاضل المتقدمة', date:'2024-10-20', time:'17:00', duration:90, viewers:7, status:'completed', attendance:{present:['S1','S2','S3','S5','S7','S9','S11'], absent:[]}, hasQuiz:true, quizId:'Q3' },
    { id:'Sess6',  courseId:'C1', title:'التكامل والمساحات', date:'2024-10-27', time:'17:00', duration:60, viewers:6, status:'completed', attendance:{present:['S1','S2','S5','S7','S9'], absent:['S3','S11']}, hasQuiz:false },
    { id:'Sess7',  courseId:'C1', title:'المثلثات — الأساسيات', date:'2024-11-03', time:'17:00', duration:75, viewers:7, status:'completed', attendance:{present:['S1','S2','S3','S5','S7','S9','S11'], absent:[]}, hasQuiz:false },
    { id:'Sess8',  courseId:'C1', title:'القوانين المثلثية وتطبيقاتها', date:'2024-11-10', time:'17:00', duration:60, viewers:6, status:'completed', attendance:{present:['S1','S2','S5','S9','S11'], absent:['S3','S7']}, hasQuiz:true, quizId:'Q4' },
    { id:'Sess9',  courseId:'C1', title:'الهندسة التحليلية — الدوائر', date:'2024-11-17', time:'17:00', duration:90, viewers:5, status:'completed', attendance:{present:['S2','S5','S7','S9','S11'], absent:['S1','S3']}, hasQuiz:false },
    { id:'Sess10', courseId:'C1', title:'مراجعة شاملة للنصف الأول', date:'2024-12-01', time:'17:00', duration:120, viewers:7, status:'completed', attendance:{present:['S1','S2','S3','S5','S7','S9','S11'], absent:[]}, hasQuiz:false },
    { id:'Sess11', courseId:'C1', title:'الاحتمالات والإحصاء', date:'2024-12-08', time:'17:00', duration:75, viewers:6, status:'completed', attendance:{present:['S1','S2','S5','S7','S9'], absent:['S3','S11']}, hasQuiz:true, quizId:'Q5' },
    { id:'Sess12', courseId:'C1', title:'الحسابات المصفوفية', date:'2024-12-15', time:'17:00', duration:90, viewers:5, status:'completed', attendance:{present:['S2','S5','S9','S11'], absent:['S1','S3','S7']}, hasQuiz:false },
    { id:'Sess13', courseId:'C1', title:'الأعداد المركبة', date:'2025-01-05', time:'17:00', duration:60, viewers:7, status:'completed', attendance:{present:['S1','S2','S3','S5','S7','S9','S11'], absent:[]}, hasQuiz:false },
    { id:'Sess14', courseId:'C1', title:'تطبيقات الجبر الخطي', date:'2025-01-12', time:'17:00', duration:75, viewers:6, status:'completed', attendance:{present:['S1','S2','S5','S7','S11'], absent:['S3','S9']}, hasQuiz:true, quizId:'Q6' },
    { id:'Sess15', courseId:'C1', title:'التفاضل العالي الرتبة', date:'2025-01-19', time:'17:00', duration:90, viewers:5, status:'completed', attendance:{present:['S2','S5','S9','S11'], absent:['S1','S3','S7']}, hasQuiz:false },
    { id:'Sess16', courseId:'C1', title:'التكامل المحدد والتطبيقات', date:'2025-01-26', time:'17:00', duration:90, viewers:6, status:'completed', attendance:{present:['S1','S2','S5','S7','S9'], absent:['S3','S11']}, hasQuiz:false },
    { id:'Sess17', courseId:'C1', title:'مراجعة نهاية العام', date:'2025-02-02', time:'17:00', duration:120, viewers:7, status:'completed', attendance:{present:['S1','S2','S3','S5','S7','S9','S11'], absent:[]}, hasQuiz:false },
    { id:'Sess18', courseId:'C1', title:'الاختبار التطبيقي الأخير', date:'2025-02-09', time:'17:00', duration:60, viewers:6, status:'completed', attendance:{present:['S1','S2','S5','S7','S9'], absent:['S3','S11']}, hasQuiz:true, quizId:'Q7' },
    { id:'Sess19', courseId:'C1', title:'مقدمة في حساب التفاضل المتعدد', date:'2025-02-16', time:'17:00', duration:75, viewers:6, status:'upcoming', attendance:{present:[], absent:[]}, hasQuiz:false },
    { id:'Sess20', courseId:'C1', title:'تطبيقات هندسية متقدمة', date:'2025-02-23', time:'17:00', duration:90, viewers:0, status:'upcoming', attendance:{present:[], absent:[]}, hasQuiz:false },
    // C2 sessions
    { id:'Sess21', courseId:'C2', title:'الميكانيكا الكلاسيكية — القوانين الأساسية', date:'2024-09-25', time:'18:00', duration:60, status:'completed', viewers:4, attendance:{present:['S2','S4','S5','S8'], absent:['S12']}, hasQuiz:false },
    { id:'Sess22', courseId:'C2', title:'قوانين نيوتن للحركة', date:'2024-10-02', time:'18:00', duration:75, status:'completed', viewers:5, attendance:{present:['S2','S4','S5','S8','S12'], absent:[]}, hasQuiz:true, quizId:'Q8' },
    // upcoming C1
    { id:'Sess_U1', courseId:'C1', title:'مراجعة نهائية للفصل', date:'2025-08-10', time:'17:00', duration:90, viewers:0, status:'upcoming', attendance:{present:[], absent:[]}, hasQuiz:false },
    { id:'Sess_U2', courseId:'C2', title:'الكهرومغناطيسية المتقدمة', date:'2025-08-11', time:'18:00', duration:75, viewers:0, status:'upcoming', attendance:{present:[], absent:[]}, hasQuiz:false },
    { id:'Sess_U3', courseId:'C3', title:'محادثات يومية', date:'2025-08-12', time:'16:00', duration:60, viewers:0, status:'upcoming', attendance:{present:[], absent:[]}, hasQuiz:false },
  ],

  /* ── Exams / Quizzes ── */
  exams: [
    {
      id:'E1', courseId:'C1', title:'اختبار منتصف الفصل — الرياضيات', type:'اختبار', status:'published', date:'2025-01-15', duration:60, totalPoints:100, passScore:60, attempts:1,
      showExplanation:true, shuffleQuestions:false,
      results:{ avgGrade:74, submissions:6, topStudent:'S2', hardestQ:'SQ3' },
      questions:['SQ1','SQ2','SQ3','SQ4','SQ5']
    },
    {
      id:'E2', courseId:'C1', title:'كويز سريع — التفاضل', type:'كويز', status:'published', date:'2025-01-20', duration:20, totalPoints:30, passScore:18, attempts:2,
      showExplanation:true, shuffleQuestions:true,
      results:{ avgGrade:22, submissions:7, topStudent:'S2', hardestQ:'SQ6' },
      questions:['SQ6','SQ7','SQ8']
    },
    {
      id:'E3', courseId:'C2', title:'اختبار الفيزياء — الميكانيكا', type:'اختبار', status:'published', date:'2025-01-18', duration:45, totalPoints:80, passScore:50, attempts:1,
      showExplanation:false, shuffleQuestions:false,
      results:{ avgGrade:62, submissions:5, topStudent:'S2', hardestQ:'SQ9' },
      questions:['SQ9','SQ10','SQ11']
    },
    {
      id:'E4', courseId:'C1', title:'اختبار نهاية الفصل — الرياضيات', type:'اختبار', status:'draft', date:'2025-06-01', duration:90, totalPoints:150, passScore:90, attempts:1,
      showExplanation:true, shuffleQuestions:true,
      results:null,
      questions:[]
    },
  ],

  /* ── Sample Questions ── */
  questions: [
    { id:'SQ1', examId:'E1', type:'mcq', text:'ما هو مشتق الدالة f(x) = x² + 3x ؟', points:20, options:['2x + 3','x + 3','2x','3x'], correct:0, explanation:'نستخدم قاعدة الأس: d/dx(xⁿ) = n·xⁿ⁻¹' },
    { id:'SQ2', examId:'E1', type:'mcq', text:'ما هو التكامل النهائي ∫(2x)dx ؟', points:20, options:['x² + C','2x² + C','x + C','2 + C'], correct:0, explanation:'∫(2x)dx = x² + C' },
    { id:'SQ3', examId:'E1', type:'trueFalse', text:'مشتق الدالة الثابتة يساوي صفر', points:20, correct:'صح', explanation:'نعم، مشتق أي ثابت هو صفر' },
    { id:'SQ4', examId:'E1', type:'short', text:'ما هو ناتج تفاضل sin(x) ؟', points:20, correct:'cos(x)', explanation:'d/dx(sin x) = cos x' },
    { id:'SQ5', examId:'E1', type:'long', text:'اشرح قاعدة السلسلة في التفاضل مع مثال تطبيقي', points:20 },
    { id:'SQ6', examId:'E2', type:'mcq', text:'إذا كانت f(x) = 3x³ فما هو f\'(x) ؟', points:10, options:['9x²','3x²','9x','6x'], correct:0 },
    { id:'SQ7', examId:'E2', type:'trueFalse', text:'قاعدة المنتج تقول: (fg)\' = f\'g\'', points:10, correct:'خطأ', explanation:'القاعدة الصحيحة: (fg)\' = f\'g + fg\'' },
    { id:'SQ8', examId:'E2', type:'short', text:'ما النقطة التي تكون عندها الدالة f(x)=x²-4x قيمتها الصغرى ؟', points:10, correct:'x = 2' },
    { id:'SQ9', examId:'E3', type:'mcq', text:'ما هو قانون نيوتن الثاني للحركة ؟', points:30, options:['F = ma','F = mv','F = m/a','F = m+a'], correct:0 },
    { id:'SQ10', examId:'E3', type:'trueFalse', text:'الطاقة الحركية تساوي ½mv²', points:25, correct:'صح' },
    { id:'SQ11', examId:'E3', type:'long', text:'اشرح قانون الحفاظ على الزخم مع مثال', points:25 },
  ],

  /* ── Payments ── */
  payments: [
    { id:'P1',  studentId:'S1',  courseId:'C1', amount:850,  date:'2024-09-14', method:'بطاقة ائتمانية', status:'paid',    notes:'' },
    { id:'P2',  studentId:'S2',  courseId:'C1', amount:850,  date:'2024-09-14', method:'تحويل بنكي',    status:'paid',    notes:'' },
    { id:'P3',  studentId:'S3',  courseId:'C1', amount:850,  date:'2024-09-16', method:'بطاقة ائتمانية', status:'overdue', notes:'تأخر 45 يوم' },
    { id:'P4',  studentId:'S4',  courseId:'C2', amount:750,  date:'2024-09-19', method:'بطاقة ائتمانية', status:'paid',    notes:'' },
    { id:'P5',  studentId:'S5',  courseId:'C1', amount:850,  date:'2024-09-14', method:'نقداً',         status:'paid',    notes:'' },
    { id:'P6',  studentId:'S5',  courseId:'C2', amount:750,  date:'2024-09-20', method:'نقداً',         status:'paid',    notes:'' },
    { id:'P7',  studentId:'S6',  courseId:'C3', amount:650,  date:'2024-10-02', method:'بطاقة ائتمانية', status:'overdue', notes:'تأخر 30 يوم' },
    { id:'P8',  studentId:'S7',  courseId:'C1', amount:850,  date:'2024-10-01', method:'تحويل بنكي',    status:'paid',    notes:'' },
    { id:'P9',  studentId:'S8',  courseId:'C2', amount:750,  date:'2024-10-05', method:'بطاقة ائتمانية', status:'paid',    notes:'' },
    { id:'P10', studentId:'S9',  courseId:'C1', amount:850,  date:'2024-10-10', method:'نقداً',         status:'paid',    notes:'' },
    { id:'P11', studentId:'S10', courseId:'C3', amount:650,  date:'2024-10-15', method:'بطاقة ائتمانية', status:'paid',    notes:'' },
    { id:'P12', studentId:'S11', courseId:'C1', amount:850,  date:'2024-11-01', method:'تحويل بنكي',    status:'pending', notes:'قيد المراجعة' },
    { id:'P13', studentId:'S12', courseId:'C2', amount:750,  date:'2024-11-05', method:'بطاقة ائتمانية', status:'paid',    notes:'' },
    { id:'P14', studentId:'S2',  courseId:'C2', amount:750,  date:'2024-09-18', method:'بطاقة ائتمانية', status:'paid',    notes:'' },
    { id:'P15', studentId:'S8',  courseId:'C5', amount:900,  date:'2024-11-20', method:'بطاقة ائتمانية', status:'paid',    notes:'' },
  ],

  /* ── Monthly Income (EGP) ── */
  monthlyIncome: [
    { month:'أغسطس 2024',   amount: 0    },
    { month:'سبتمبر 2024',  amount: 9650 },
    { month:'أكتوبر 2024',  amount: 6150 },
    { month:'نوفمبر 2024',  amount: 2500 },
    { month:'ديسمبر 2024',  amount: 0    },
    { month:'يناير 2025',   amount: 850  },
    { month:'فبراير 2025',  amount: 0    },
    { month:'مارس 2025',    amount: 0    },
    { month:'أبريل 2025',   amount: 0    },
    { month:'مايو 2025',    amount: 0    },
    { month:'يونيو 2025',   amount: 0    },
    { month:'يوليو 2025',   amount: 0    },
  ],

  /* ── Student Results ── */
  studentResults: [
    { id:'R1', studentId:'S1',  examId:'E1', score:78, maxScore:100, date:'2025-01-15', answers:[{q:'SQ1',a:0,correct:true},{q:'SQ2',a:0,correct:true},{q:'SQ3',a:'صح',correct:true},{q:'SQ4',a:'cos(x)',correct:true},{q:'SQ5',a:'...',correct:null}] },
    { id:'R2', studentId:'S2',  examId:'E1', score:95, maxScore:100, date:'2025-01-15', answers:[{q:'SQ1',a:0,correct:true},{q:'SQ2',a:0,correct:true},{q:'SQ3',a:'صح',correct:true},{q:'SQ4',a:'cos(x)',correct:true},{q:'SQ5',a:'...',correct:null}] },
    { id:'R3', studentId:'S3',  examId:'E1', score:55, maxScore:100, date:'2025-01-15', answers:[{q:'SQ1',a:2,correct:false},{q:'SQ2',a:1,correct:false},{q:'SQ3',a:'صح',correct:true},{q:'SQ4',a:'sin(x)',correct:false},{q:'SQ5',a:'...',correct:null}] },
    { id:'R4', studentId:'S1',  examId:'E2', score:22, maxScore:30,  date:'2025-01-20', answers:[{q:'SQ6',a:0,correct:true},{q:'SQ7',a:'خطأ',correct:true},{q:'SQ8',a:'x=2',correct:true}] },
    { id:'R5', studentId:'S2',  examId:'E2', score:30, maxScore:30,  date:'2025-01-20', answers:[{q:'SQ6',a:0,correct:true},{q:'SQ7',a:'خطأ',correct:true},{q:'SQ8',a:'x=2',correct:true}] },
  ],

  /* ── Student Notes ── */
  notes: [
    { id:'N1', studentId:'S1', sessionId:'Sess1', courseId:'C1', timestamp:'00:04:32', text:'مشتق x² هو 2x — قاعدة الأس. يجب حفظها!', date:'2024-09-22T17:04:32' },
    { id:'N2', studentId:'S1', sessionId:'Sess3', courseId:'C1', timestamp:'00:12:15', text:'الدالة الخطية f(x)=mx+c حيث m هو الميل و c هو قاطع المحور', date:'2024-10-06T17:12:15' },
    { id:'N3', studentId:'S1', sessionId:'Sess3', courseId:'C1', timestamp:'00:27:40', text:'ملاحظة مهمة: الدوال الزوجية متماثلة حول محور y', date:'2024-10-06T17:27:40' },
    { id:'N4', studentId:'S2', sessionId:'Sess1', courseId:'C1', timestamp:'00:08:10', text:'قاعدة المشتقات الأساسية: d/dx(xⁿ)=nxⁿ⁻¹', date:'2024-09-22T17:08:10' },
    { id:'N5', studentId:'S1', sessionId:'Sess5', courseId:'C1', timestamp:'00:15:22', text:'قاعدة السلسلة: إذا كانت g(f(x)) فمشتقها g\'(f(x))·f\'(x)', date:'2024-10-20T17:15:22' },
  ],

  /* ── AI Summaries (mock) ── */
  aiSummaries: {
    'Sess1': {
      summary: `تناولت هذه الجلسة مقدمة شاملة في الجبر الخطي مع التركيز على المفاهيم الأساسية:

**أولاً: مفهوم المتجهات**
- المتجه هو كيان له اتجاه ومقدار في الفضاء
- يُمثَّل في المستوى بمركبتين (x, y)

**ثانياً: العمليات الأساسية على المتجهات**
- الجمع والطرح بإضافة المركبات المقابلة
- الضرب في عدد حقيقي (قياس)

**ثالثاً: الفضاء المتجهي**
- تعريف الفضاء المتجهي وخصائصه الثماني
- أمثلة تطبيقية من الهندسة والفيزياء`,
      keyPoints: [
        'المتجه له اتجاه ومقدار — على عكس المقدار العددي العادي',
        'جمع المتجهات: (a,b) + (c,d) = (a+c, b+d)',
        'الضرب في عدد حقيقي: k(a,b) = (ka, kb)',
        'الفضاء المتجهي يجب أن يستوفي 8 خصائص محددة',
        'قاعدة الضرب الداخلي: A·B = |A||B|cos(θ)',
      ],
      transcript: [
        { time:'00:00:15', text:'مرحباً بكم في جلسة اليوم — سنتحدث عن مقدمة في الجبر الخطي' },
        { time:'00:01:30', text:'الجبر الخطي هو أحد الأعمدة الأساسية في الرياضيات الحديثة' },
        { time:'00:03:00', text:'أول مفهوم سنتناوله هو المتجه — ما هو المتجه؟' },
        { time:'00:04:32', text:'المتجه هو كيان رياضي له اتجاه ومقدار في نفس الوقت' },
        { time:'00:06:00', text:'مثلاً: السرعة هي متجه لأن لها قيمة واتجاه' },
        { time:'00:08:15', text:'في المقابل، الكتلة مقدار عددي فقط بدون اتجاه' },
        { time:'00:10:00', text:'الآن نتحدث عن كيفية تمثيل المتجه في الإحداثيات الديكارتية' },
        { time:'00:12:30', text:'المتجه في المستوى يُمثَّل بمركبتين: المركبة الأفقية والمركبة الرأسية' },
        { time:'00:15:00', text:'جمع المتجهات يتم بإضافة المركبات المقابلة' },
        { time:'00:18:00', text:'الضرب في عدد حقيقي يضرب كل مركبة في ذلك العدد' },
        { time:'00:22:00', text:'الآن ننتقل للفضاء المتجهي وتعريفه الصارم' },
        { time:'00:25:00', text:'الفضاء المتجهي مجموعة تحقق 8 خصائص أساسية' },
        { time:'00:30:00', text:'مثال على الفضاء المتجهي: مجموعة كل متعددات الحدود' },
        { time:'00:35:00', text:'الضرب الداخلي بين متجهين: A·B = |A||B|cosθ' },
        { time:'00:40:00', text:'المتجهان متعامدان إذا كان ضربهما الداخلي = صفر' },
        { time:'00:45:00', text:'ملخص الدرس: المتجهات والعمليات الأساسية والفضاء المتجهي' },
        { time:'00:50:00', text:'الجلسة القادمة: التحويلات الخطية والمصفوفات' },
      ]
    }
  },

  /* ── Assessments (Rubric) ── */
  assessments: [
    {
      id:'A1', courseId:'C1', title:'مشروع تطبيقي — نمذجة رياضية', dueDate:'2025-02-28', status:'active',
      criteria:[
        { id:'CR1', name:'الدقة الرياضية', weight:40, levels:[{label:'ممتاز',score:4,desc:'حل مثالي بلا أخطاء'},{label:'جيد',score:3,desc:'أخطاء طفيفة'},{label:'مقبول',score:2,desc:'أخطاء متوسطة'},{label:'ضعيف',score:1,desc:'أخطاء جوهرية'}] },
        { id:'CR2', name:'التنظيم والعرض', weight:25, levels:[{label:'ممتاز',score:4,desc:'عرض منظم ومنطقي'},{label:'جيد',score:3,desc:'تنظيم جيد'},{label:'مقبول',score:2,desc:'بعض عدم الترتيب'},{label:'ضعيف',score:1,desc:'غير منظم'}] },
        { id:'CR3', name:'الإبداع والتطبيق', weight:20, levels:[{label:'ممتاز',score:4,desc:'إبداع واضح'},{label:'جيد',score:3,desc:'بعض الإبداع'},{label:'مقبول',score:2,desc:'تطبيق أساسي'},{label:'ضعيف',score:1,desc:'لا إبداع'}] },
        { id:'CR4', name:'توثيق المصادر', weight:15, levels:[{label:'ممتاز',score:4,desc:'توثيق كامل'},{label:'جيد',score:3,desc:'توثيق جيد'},{label:'مقبول',score:2,desc:'توثيق جزئي'},{label:'ضعيف',score:1,desc:'لا توثيق'}] },
      ],
      submissions:[
        { studentId:'S1', scores:{CR1:3,CR2:4,CR3:3,CR4:2}, feedback:'عمل جيد في الدقة، يحتاج تحسين في التوثيق', submitted:'2025-02-20', status:'scored' },
        { studentId:'S2', scores:{CR1:4,CR2:4,CR3:4,CR4:4}, feedback:'ممتاز في جميع المعايير — عمل احترافي', submitted:'2025-02-18', status:'scored' },
        { studentId:'S5', scores:{CR1:3,CR2:3,CR3:2,CR4:3}, feedback:'أداء معقول، الإبداع يحتاج دفعة', submitted:'2025-02-22', status:'scored' },
      ]
    }
  ],

  /* ── Activity Feed ── */
  activities: [
    { id:'Act1', type:'student_joined', icon:'👤', color:'blue',   text:'يوسف محمود انضم لكورس رياضيات الثانوية',     time:'منذ ٣٠ دقيقة' },
    { id:'Act2', type:'session_done',   icon:'📹', color:'green',  text:'اكتملت الجلسة ١٨ — الاختبار التطبيقي',       time:'منذ ساعتين'   },
    { id:'Act3', type:'payment',        icon:'💳', color:'teal',   text:'دفعة مالية واردة — فاطمة أحمد ٨٥٠ ج.م',     time:'منذ ٤ ساعات'  },
    { id:'Act4', type:'exam_result',    icon:'📝', color:'amber',  text:'نشر نتائج كويز التفاضل — متوسط ٧٣٪',        time:'أمس ٣:٢٠ م'   },
    { id:'Act5', type:'student_joined', icon:'👤', color:'blue',   text:'مريم الشريف انضمت لكورس الفيزياء',           time:'أمس ١٠:٠٠ ص'  },
    { id:'Act6', type:'payment',        icon:'💳', color:'teal',   text:'دفعة مالية واردة — لينا عبدالعزيز ٩٠٠ ج.م', time:'منذ يومين'    },
    { id:'Act7', type:'overdue',        icon:'⚠️', color:'red',    text:'تذكير: ٢ طلاب لديهم دفعات متأخرة',           time:'منذ يومين'    },
  ],

  /* ── Motivational Quotes ── */
  quotes: [
    'العلم سلاح لا يُهزم، واستخدامه يفتح أبواب المستقبل',
    'كل يوم تتعلم فيه شيئاً جديداً هو يوم أضاف قيمة لحياتك',
    'النجاح ليس نهاية الطريق، بل هو حافز للمزيد من التميز',
    'من صبر على ألم التعلم نال لذة المعرفة',
    'العلم نور يضيء درب كل من يسعى إليه بجد',
    'ابدأ الآن — الوقت المثالي كان بالأمس، والوقت التالي هو الآن',
    'كل خبير كان في يوم ما مبتدئاً — تعلّم بلا توقف',
  ],

  /* ── Heatmap data (last 90 days) ── */
  generateHeatmap() {
    const data = [];
    const today = new Date();
    for (let i = 89; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const random = Math.random();
      data.push({
        date: d.toISOString().split('T')[0],
        level: random < 0.4 ? 0 : random < 0.6 ? 1 : random < 0.75 ? 2 : random < 0.9 ? 3 : 4
      });
    }
    return data;
  },

  /* ── Helpers ── */
  getStudent(id)   { return this.students.find(s => s.id === id); },
  getCourse(id)    { return this.courses.find(c => c.id === id); },
  getSession(id)   { return this.sessions.find(s => s.id === id); },
  getExam(id)      { return this.exams.find(e => e.id === id); },
  getTeacher(id)   { return this.teachers.find(t => t.id === id); },

  getCourseStudents(courseId) {
    const course = this.getCourse(courseId);
    if (!course) return [];
    return course.students.map(id => this.getStudent(id)).filter(Boolean);
  },

  getStudentCourses(studentId) {
    return this.courses.filter(c => c.students.includes(studentId));
  },

  getStudentPayments(studentId) {
    return this.payments.filter(p => p.studentId === studentId);
  },

  getStudentResults(studentId) {
    return this.studentResults.filter(r => r.studentId === studentId);
  },

  getStudentNotes(studentId) {
    return this.notes.filter(n => n.studentId === studentId);
  },

  getCourseSessions(courseId) {
    return this.sessions.filter(s => s.courseId === courseId);
  },

  getUpcomingSessions(teacherId, limit = 5) {
    const teacher = this.getTeacher(teacherId);
    if (!teacher) return [];
    const now = new Date();
    return this.sessions
      .filter(s => teacher.courses.includes(s.courseId) && (s.status === 'upcoming' || new Date(s.date) >= now))
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, limit);
  },

  getTotalIncome() {
    return this.payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  },

  getThisMonthIncome() {
    const now = new Date();
    return this.payments
      .filter(p => p.status === 'paid' && new Date(p.date).getMonth() === now.getMonth() && new Date(p.date).getFullYear() === now.getFullYear())
      .reduce((sum, p) => sum + p.amount, 0);
  },

  getOverduePayments() {
    return this.payments.filter(p => p.status === 'overdue');
  },

  getPendingPayments() {
    return this.payments.filter(p => p.status === 'pending');
  },

  getTopStudents(limit = 5) {
    return [...this.students]
      .sort((a, b) => b.avgGrade - a.avgGrade)
      .slice(0, limit);
  },

  formatCurrency(amount) {
    return amount.toLocaleString('ar-EG') + ' ج.م';
  },

  formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('ar-EG', { year:'numeric', month:'long', day:'numeric' });
  },

  formatDateShort(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('ar-EG', { month:'short', day:'numeric' });
  },

  statusLabel: {
    'active':   'نشط',
    'draft':    'مسودة',
    'archived': 'مؤرشف',
    'inactive': 'غير نشط',
    'paid':     'مدفوع',
    'pending':  'معلق',
    'overdue':  'متأخر',
    'published':'منشور',
    'closed':   'مغلق',
    'upcoming': 'قادمة',
    'completed':'مكتملة',
  },

  statusColor: {
    'active':   'green',
    'draft':    'gray',
    'archived': 'gray',
    'inactive': 'red',
    'paid':     'green',
    'pending':  'amber',
    'overdue':  'red',
    'published':'blue',
    'closed':   'gray',
    'upcoming': 'teal',
    'completed':'green',
  }
};

/* Make globally accessible */
if (typeof window !== 'undefined') window.DB = DB;
if (typeof module !== 'undefined') module.exports = DB;

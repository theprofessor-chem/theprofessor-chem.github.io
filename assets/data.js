/* Two tracks: "ar" (كيمياء عربي) and "lang" (كيمياء لغات). Each item needs track, chapter ("1".."5") and level.
   Edit this file to add content. See README.md.
   */
window.PROF = {
  tracks: { ar: { title: "كيمياء عربي" }, lang: { title: "كيمياء لغات", en: "Chemistry (Languages)" } },
  videos: [
    // youtube: the video ID (the part after v=). Leave "" for a placeholder.
    { track: "ar", chapter: "1", title: "العناصر الانتقالية: مقدمة", level: "ثانوية عامة", topic: "Transition elements", youtube: "" },
    { track: "lang", chapter: "1", title: "Transition Elements: Introduction", level: "General Secondary", topic: "Transition elements", youtube: "" }
  ],
  notes: [
    // link: a PDF or page URL. Leave "" until the file exists.
    { track: "ar", chapter: "1", title: "ملخص العناصر الانتقالية", level: "ثانوية عامة", note: "مثال مؤقت. أضف رابط الملف هنا.", link: "" },
    { track: "lang", chapter: "1", title: "Transition Elements Summary", level: "General Secondary", note: "Placeholder example. Add the file link here.", link: "" }
  ],
  homework: [
    // due: YYYY-MM-DD
    { track: "ar", chapter: "1", title: "الدرس الأول: الأهمية الاقتصادية لعناصر السلسلة الانتقالية الأولى", level: "ثانوية عامة", due: "", note: "69 سؤال اختيار من متعدد + 5 أسئلة مقالية. تصحيح فوري ودرجة في الآخر.", link: "hw-ch1-l1.html" },
    { track: "ar", chapter: "1", title: "الدرس الأول: واجب استرشادي وأسئلة سنوات سابقة (الأهمية الاقتصادية والسبائك)", level: "ثانوية عامة", due: "", note: "12 سؤال اختيار من متعدد من الأسئلة الاسترشادية وسنوات سابقة، كلها عن الأهمية الاقتصادية واستخدامات الفلزات والسبائك. تصحيح فوري.", link: "hw-ch1-l1-guide.html" },
    { track: "lang", chapter: "1", title: "Lesson 1: The economic importance of the first transition series elements", level: "General Secondary", due: "", note: "69 multiple-choice questions + 5 essay questions. Instant marking and a final score.", link: "hw-ch1-l1-en.html" },
    { track: "lang", chapter: "1", title: "Lesson 1: Guided homework and past-paper questions (economic importance and alloys)", level: "General Secondary", due: "", note: "12 multiple-choice questions from the guided and past-paper bank, all on economic importance, uses of the metals and alloys. Instant marking.", link: "hw-ch1-l1-guide-en.html" },
  ],
  chapters: [
    // Folders for the exams page. id is used in each exam's "chapter" field.
    { id: "1", title: "الباب الأول", en: "Chapter One" },
    { id: "2", title: "الباب الثاني", en: "Chapter Two" },
    { id: "3", title: "الباب الثالث", en: "Chapter Three" },
    { id: "4", title: "الباب الرابع", en: "Chapter Four" },
    { id: "5", title: "الباب الخامس", en: "Chapter Five" }
  ],
  exams: [
    // Every Arabic item has a matching English item (track "lang") in the same chapter. Add both when you add one.
    // track: "ar" or "lang". chapter: "1" to "5". url: "" shows "قريبًا" (no link yet).
    { track: "ar", chapter: "1", title: "امتحان حصة: الدرس الأول والتوزيع الإلكتروني", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد (١٠ من التدريبات + ١٠ من الاسترشادي) · ٢٠ دقيقة · درجة فورية.", url: "quiz-ch1-l1.html" },
    { track: "ar", chapter: "1", title: "امتحان العناصر الانتقالية", level: "ثانوية عامة", note: "٢٥ سؤال اختيار من متعدد.", url: "exam-ch1-ar.html" },
    { track: "lang", chapter: "1", title: "Class quiz: Lesson 1 and the electronic distribution", level: "General Secondary", note: "20 multiple-choice questions (10 from the exercises + 10 from the past papers) · 20 minutes · instant score.", url: "quiz-ch1-l1-en.html" },
    { track: "lang", chapter: "1", title: "Transition Elements Exam", level: "General Secondary", note: "25 multiple-choice questions.", url: "" }
  ],
  reports: [
    // Add real results or reports only. date: YYYY-MM-DD, link optional.
    // Example: { track: "ar", chapter: "1", title: "تقرير شهر يناير", date: "2027-02-01", note: "ملخص الأداء.", link: "https://..." }
  ]
};

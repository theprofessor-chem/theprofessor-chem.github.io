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
    { track: "ar", chapter: "1", title: "الدرس الأول: الأهمية الاقتصادية لعناصر السلسلة الانتقالية الأولى", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد + 5 أسئلة مقالية. تصحيح فوري ودرجة في الآخر.", link: "hw-ch1-l1.html" },
    { track: "ar", chapter: "1", title: "الدرس الأول: واجب استرشادي وأسئلة سنوات سابقة (الأهمية الاقتصادية والسبائك)", level: "ثانوية عامة", due: "", note: "12 سؤال اختيار من متعدد من الأسئلة الاسترشادية وسنوات سابقة، كلها عن الأهمية الاقتصادية واستخدامات الفلزات والسبائك. تصحيح فوري.", link: "hw-ch1-l1-guide.html" },
    { track: "ar", chapter: "1", title: "الدرس الثاني: التوزيع الإلكتروني وأعداد تأكسد عناصر السلسلة الانتقالية الأولى", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد + 3 أسئلة مقالية. تصحيح فوري ودرجة في الآخر.", link: "hw-ch1-l2.html" },
    { track: "ar", chapter: "1", title: "الدرس الثالث: الخواص العامة لعناصر السلسلة الانتقالية الأولى", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد + سؤالان مقاليان. تصحيح فوري ودرجة في الآخر.", link: "hw-ch1-l3.html" },
    { track: "ar", chapter: "1", title: "الدرس الثالث: واجب استرشادي وأسئلة سنوات سابقة (الخواص العامة)", level: "ثانوية عامة", due: "", note: "29 سؤال اختيار من متعدد + 8 أسئلة مقالية من الأسئلة الاسترشادية وسنوات سابقة. تصحيح فوري.", link: "hw-ch1-l3-guide.html" },
    { track: "ar", chapter: "1", title: "الدرس الرابع: استخلاص الحديد والسبائك", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد من تدريبات الدرس. تصحيح فوري ودرجة في الآخر.", link: "hw-ch1-l4.html" },
    { track: "ar", chapter: "1", title: "الدرس الرابع: واجب استرشادي وأسئلة سنوات سابقة (استخلاص الحديد والسبائك)", level: "ثانوية عامة", due: "", note: "37 سؤال اختيار من متعدد من الأسئلة الاسترشادية وسنوات سابقة. تصحيح فوري.", link: "hw-ch1-l4-guide.html" },
    { track: "ar", chapter: "1", title: "الدرس الخامس: خواص الحديد وأكاسيده", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد + سؤالان مقاليان من تدريبات الدرس. تصحيح فوري ودرجة في الآخر.", link: "hw-ch1-l5.html" },
    { track: "ar", chapter: "1", title: "الدرس الخامس: واجب استرشادي وأسئلة سنوات سابقة (خواص الحديد وأكاسيده)", level: "ثانوية عامة", due: "", note: "36 سؤال اختيار من متعدد من الأسئلة الاسترشادية وسنوات سابقة. تصحيح فوري.", link: "hw-ch1-l5-guide.html" },
    { track: "lang", chapter: "1", title: "Lesson 1: The economic importance of the first transition series elements", level: "General Secondary", due: "", note: "30 multiple-choice questions + 5 essay questions. Instant marking and a final score.", link: "hw-ch1-l1-en.html" },
    { track: "lang", chapter: "1", title: "Lesson 1: Guided homework and past-paper questions (economic importance and alloys)", level: "General Secondary", due: "", note: "12 multiple-choice questions from the guided and past-paper bank, all on economic importance, uses of the metals and alloys. Instant marking.", link: "hw-ch1-l1-guide-en.html" },
    { track: "lang", chapter: "1", title: "Lesson 2: Electronic configuration and oxidation numbers of the first transition series elements", level: "General Secondary", due: "", note: "30 multiple-choice questions + 3 essay questions. Instant marking and a final score.", link: "hw-ch1-l2-en.html" },
    { track: "lang", chapter: "1", title: "Lesson 3: General properties of the first transition series elements", level: "General Secondary", due: "", note: "30 multiple-choice questions + 2 essay questions. Instant marking and a final score.", link: "hw-ch1-l3-en.html" },
    { track: "lang", chapter: "1", title: "Lesson 3: Guided homework and past-paper questions (general properties)", level: "General Secondary", due: "", note: "29 multiple-choice questions + 8 essay questions from the guided and past-paper bank. Instant marking.", link: "hw-ch1-l3-guide-en.html" },
    { track: "lang", chapter: "1", title: "Lesson 4: Extraction of iron and alloys", level: "General Secondary", due: "", note: "30 multiple-choice questions from the lesson exercises. Instant marking and a final score.", link: "hw-ch1-l4-en.html" },
    { track: "lang", chapter: "1", title: "Lesson 4: Guided homework and past-paper questions (iron extraction and alloys)", level: "General Secondary", due: "", note: "37 multiple-choice questions from the guided and past-paper bank. Instant marking.", link: "hw-ch1-l4-guide-en.html" },
    { track: "lang", chapter: "1", title: "Lesson 5: Properties of iron and its oxides", level: "General Secondary", due: "", note: "30 multiple-choice questions + 2 essay questions from the lesson exercises. Instant marking and a final score.", link: "hw-ch1-l5-en.html" },
    { track: "lang", chapter: "1", title: "Lesson 5: Guided homework and past-paper questions (properties of iron and its oxides)", level: "General Secondary", due: "", note: "36 multiple-choice questions from the guided and past-paper bank. Instant marking.", link: "hw-ch1-l5-guide-en.html" },
    { track: "ar", chapter: "2", title: "الدرس الأول: كشف الشق الحمضي (حتى نهاية مجموعة حمض الهيدروكلوريك المخفف)", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد + ٣ أسئلة مقالية. تصحيح فوري ودرجة في الآخر.", link: "hw-ch2-l1.html" },
    { track: "ar", chapter: "2", title: "الدرس الأول: واجب استرشادي وأسئلة سنوات سابقة (كشف الشق الحمضي)", level: "ثانوية عامة", due: "", note: "٢٦ سؤال اختيار من متعدد من الأسئلة الاسترشادية وسنوات سابقة. تصحيح فوري.", link: "hw-ch2-l1-guide.html" },
    { track: "lang", chapter: "2", title: "Lesson 1: Identification of the acid radical (up to the dilute hydrochloric acid group)", level: "General Secondary", due: "", note: "30 multiple-choice questions + 3 essay questions. Instant marking and a final score.", link: "hw-ch2-l1-en.html" },
    { track: "lang", chapter: "2", title: "Lesson 1: Guided homework and past-paper questions (acid radical identification)", level: "General Secondary", due: "", note: "26 multiple-choice questions from the guided and past-paper bank. Instant marking.", link: "hw-ch2-l1-guide-en.html" },
    { track: "ar", chapter: "2", title: "الدرس الثاني: كشف باقي الأنيونات (من حمض الكبريتيك المركز إلى نهاية الأنيونات)", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد + ٤ أسئلة مقالية. تصحيح فوري ودرجة في الآخر.", link: "hw-ch2-l2.html" },
    { track: "ar", chapter: "2", title: "الدرس الثاني: واجب استرشادي وأسئلة سنوات سابقة (باقي الأنيونات)", level: "ثانوية عامة", due: "", note: "٣٤ سؤال اختيار من متعدد من الأسئلة الاسترشادية وسنوات سابقة. تصحيح فوري.", link: "hw-ch2-l2-guide.html" },
    { track: "lang", chapter: "2", title: "Lesson 2: Identification of the remaining anions (from concentrated sulphuric acid to the end of the anions)", level: "General Secondary", due: "", note: "30 multiple-choice questions + 4 essay questions. Instant marking and a final score.", link: "hw-ch2-l2-en.html" },
    { track: "lang", chapter: "2", title: "Lesson 2: Guided homework and past-paper questions (the remaining anions)", level: "General Secondary", due: "", note: "34 multiple-choice questions from the guided and past-paper bank. Instant marking.", link: "hw-ch2-l2-guide-en.html" },
    { track: "ar", chapter: "2", title: "الدرس الثالث: بداية مجموعة الكاتيونات (حتى نهاية التحليل الكيفي)", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد + سؤالان مقاليان. تصحيح فوري ودرجة في الآخر.", link: "hw-ch2-l3.html" },
    { track: "ar", chapter: "2", title: "الدرس الثالث: واجب استرشادي وأسئلة سنوات سابقة (مجموعة الكاتيونات)", level: "ثانوية عامة", due: "", note: "٤٨ سؤال اختيار من متعدد من الأسئلة الاسترشادية وسنوات سابقة. تصحيح فوري.", link: "hw-ch2-l3-guide.html" },
    { track: "lang", chapter: "2", title: "Lesson 3: The beginning of the cation group (up to the end of qualitative analysis)", level: "General Secondary", due: "", note: "30 multiple-choice questions + 2 essay questions. Instant marking and a final score.", link: "hw-ch2-l3-en.html" },
    { track: "lang", chapter: "2", title: "Lesson 3: Guided homework and past-paper questions (the cation group)", level: "General Secondary", due: "", note: "48 multiple-choice questions from the guided and past-paper bank. Instant marking.", link: "hw-ch2-l3-guide-en.html" },
    { track: "ar", chapter: "2", title: "الدرس الرابع: التحليل الكمي (المعايرة والصيغ الكيميائية)", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد + ٢٣ سؤالاً مقالياً. تصحيح فوري ودرجة في الآخر.", link: "hw-ch2-l4.html" },
    { track: "ar", chapter: "2", title: "الدرس الرابع: واجب استرشادي وأسئلة سنوات سابقة (التحليل الكمي)", level: "ثانوية عامة", due: "", note: "٥٣ سؤال اختيار من متعدد من الأسئلة الاسترشادية وسنوات سابقة. تصحيح فوري.", link: "hw-ch2-l4-guide.html" },
    { track: "lang", chapter: "2", title: "Lesson 4: Quantitative analysis (titration and chemical formulae)", level: "General Secondary", due: "", note: "30 multiple-choice questions + 23 essay questions. Instant marking and a final score.", link: "hw-ch2-l4-en.html" },
    { track: "lang", chapter: "2", title: "Lesson 4: Guided homework and past-paper questions (quantitative analysis)", level: "General Secondary", due: "", note: "53 multiple-choice questions from the guided and past-paper bank. Instant marking.", link: "hw-ch2-l4-guide-en.html" },
    { track: "ar", chapter: "3", title: "الدرس الأول: الاتزان الكيميائي ومعدل التفاعل", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد + ٣ أسئلة مقالية من تدريبات الدرس، مع الأشكال البيانية من الكتاب. تصحيح فوري ودرجة في الآخر.", link: "hw-ch3-l1.html" },
    { track: "lang", chapter: "3", title: "Lesson 1: Chemical equilibrium and the rate of reaction", level: "General Secondary", due: "", note: "30 multiple-choice questions + 3 essay questions from the lesson exercises, with the book's figures. Instant marking and a final score.", link: "hw-ch3-l1-en.html" },
    { track: "ar", chapter: "3", title: "الدرس الثاني: تأثير تركيز المواد المتفاعلة على معدل التفاعل الكيميائي", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد + ٣ أسئلة مقالية من تدريبات الدرس، مع الأشكال البيانية من الكتاب. تصحيح فوري ودرجة في الآخر.", link: "hw-ch3-l2.html" },
    { track: "lang", chapter: "3", title: "Lesson 2: The effect of the concentration of the reactants on the rate of a chemical reaction", level: "General Secondary", due: "", note: "30 multiple-choice questions + 3 essay questions from the lesson exercises, with the book figures. Instant marking and a score at the end.", link: "hw-ch3-l2-en.html" },
    { track: "ar", chapter: "3", title: "الدرس الثالث: تأثير درجة الحرارة على معدل التفاعل الكيميائي", level: "ثانوية عامة", due: "", note: "٣٠ سؤال اختيار من متعدد + ٣ أسئلة مقالية من تدريبات الدرس الثالث. تصحيح فوري ودرجة في الآخر.", link: "hw-ch3-l3.html" },
    { track: "lang", chapter: "3", title: "Lesson 3: The effect of temperature on the rate of a chemical reaction", level: "General Secondary", due: "", note: "30 multiple-choice questions + 3 essay questions from the Lesson Three exercises. Instant marking and a score at the end.", link: "hw-ch3-l3-en.html" },
    { track: "ar", chapter: "3", title: "واجب الدرس الرابع: من الاتزان الأيوني إلى نهاية الباب", level: "ثانوية عامة", note: "٣٠ سؤال اختيار من متعدد + أسئلة مقالية · تصحيح فوري.", due: "", link: "hw-ch3-l4.html" },
    { track: "lang", chapter: "3", title: "Homework: Lesson 4 - from ionic equilibrium to the end of the chapter", level: "General Secondary", note: "30 multiple-choice questions + essay questions · instant score.", due: "", link: "hw-ch3-l4-en.html" },
    { track: "ar", chapter: "4", title: "واجب الدرس الأول: من بداية الباب إلى ما قبل الخلايا الجلفانية وإنتاج الطاقة الكهربية", level: "ثانوية عامة", note: "٣٠ سؤال اختيار من متعدد + ٥ أسئلة مقالية من تدريبات الدرس (ص٢١٦–٢٣٦) · تصحيح فوري.", due: "", link: "hw-ch4-l1.html" },
    { track: "ar", chapter: "4", title: "واجب الدرس الثاني: الخلايا الجلفانية وإنتاج الطاقة الكهربية", level: "ثانوية عامة", note: "٣٠ سؤال اختيار من متعدد + ٥ أسئلة مقالية من تدريبات الدرس (ص٢٣٧–٢٤٧) · تصحيح فوري.", due: "", link: "hw-ch4-l2.html" },
    { track: "lang", chapter: "4", title: "Homework: Lesson 1 - from the beginning of the chapter to before galvanic cells and the production of electrical energy", level: "General Secondary", note: "30 multiple-choice questions + 5 essay questions from the lesson exercises (pp. 216-236) · instant score.", due: "", link: "hw-ch4-l1-en.html" },
    { track: "lang", chapter: "4", title: "Homework: Lesson 2 - galvanic cells and the production of electrical energy", level: "General Secondary", note: "30 multiple-choice questions + 5 essay questions from the lesson exercises (pp. 237-247) · instant score.", due: "", link: "hw-ch4-l2-en.html" },
    { track: "ar", chapter: "4", title: "واجب الدرس الثالث: تآكل المعادن وحمايتها", level: "ثانوية عامة", note: "٣٠ سؤال اختيار من متعدد + ٤ أسئلة مقالية من تدريبات الدرس (ص٢٤٨–٢٥٧) · تصحيح فوري.", due: "", link: "hw-ch4-l3.html" },
    { track: "lang", chapter: "4", title: "Homework: Lesson 3 - corrosion of metals and their protection", level: "General Secondary", note: "30 multiple-choice questions + 4 essay questions from the lesson exercises (pp. 248-257) · instant score.", due: "", link: "hw-ch4-l3-en.html" },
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
    { track: "ar", chapter: "1", title: "امتحان حصة: الدرس الثاني", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد (١٠ من التدريبات + ١٠ من الاسترشادي) · ٢٠ دقيقة · درجة فورية.", url: "quiz-ch1-l2.html" },
    { track: "ar", chapter: "1", title: "امتحان حصة: الدرس الثالث", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد (١٠ من التدريبات + ١٠ من الاسترشادي) · ٢٠ دقيقة · درجة فورية.", url: "quiz-ch1-l3.html" },
    { track: "ar", chapter: "1", title: "امتحان حصة: الدرس الرابع", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد (١٠ من التدريبات + ١٠ من الاسترشادي) · ٢٠ دقيقة · درجة فورية.", url: "quiz-ch1-l4.html" },
    { track: "ar", chapter: "1", title: "امتحان حصة: الدرس الخامس", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد (١٠ من التدريبات + ١٠ من الاسترشادي) · ٢٠ دقيقة · درجة فورية.", url: "quiz-ch1-l5.html" },
    { track: "ar", chapter: "1", title: "امتحان شامل: الباب الأول (العناصر الانتقالية)", level: "ثانوية عامة", note: "٤٥ سؤال اختيار من متعدد موزعة على دروس الباب الخمسة · ٤٥ دقيقة · درجة فورية.", url: "exam-ch1-ar.html" },
    { track: "lang", chapter: "1", title: "Class quiz: Lesson 1 and the electronic distribution", level: "General Secondary", note: "20 multiple-choice questions (10 from the exercises + 10 from the past papers) · 20 minutes · instant score.", url: "quiz-ch1-l1-en.html" },
    { track: "lang", chapter: "1", title: "Class quiz: Lesson 2", level: "General Secondary", note: "20 multiple-choice questions (10 from the exercises + 10 from the past papers) · 20 minutes · instant score.", url: "quiz-ch1-l2-en.html" },
    { track: "lang", chapter: "1", title: "Class quiz: Lesson 3", level: "General Secondary", note: "20 multiple-choice questions (10 from the exercises + 10 from the past papers) · 20 minutes · instant score.", url: "quiz-ch1-l3-en.html" },
    { track: "lang", chapter: "1", title: "Class quiz: Lesson 4", level: "General Secondary", note: "20 multiple-choice questions (10 from the exercises + 10 from the past papers) · 20 minutes · instant score.", url: "quiz-ch1-l4-en.html" },
    { track: "lang", chapter: "1", title: "Class quiz: Lesson 5", level: "General Secondary", note: "20 multiple-choice questions (10 from the exercises + 10 from the past papers) · 20 minutes · instant score.", url: "quiz-ch1-l5-en.html" },
    { track: "lang", chapter: "1", title: "Comprehensive exam: Chapter One (transition elements)", level: "General Secondary", note: "45 multiple-choice questions across the five lessons of the chapter · 45 minutes · instant score.", url: "exam-ch1-en.html" },
    { track: "ar", chapter: "2", title: "امتحان حصة: الدرس الأول (الباب الثاني)", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد (١٠ من التدريبات + ١٠ من الاسترشادي) · ٢٠ دقيقة · درجة فورية.", url: "quiz-ch2-l1.html" },
    { track: "lang", chapter: "2", title: "Class quiz: Lesson 1 (Chapter Two)", level: "General Secondary", note: "20 multiple-choice questions (10 from the exercises + 10 from the past papers) · 20 minutes · instant score.", url: "quiz-ch2-l1-en.html" },
    { track: "ar", chapter: "2", title: "امتحان حصة: الدرس الثاني (الباب الثاني)", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد (١٠ من التدريبات + ١٠ من الاسترشادي) · ٢٠ دقيقة · درجة فورية.", url: "quiz-ch2-l2.html" },
    { track: "lang", chapter: "2", title: "Class quiz: Lesson 2 (Chapter Two)", level: "General Secondary", note: "20 multiple-choice questions (10 from the exercises + 10 from the past papers) · 20 minutes · instant score.", url: "quiz-ch2-l2-en.html" },
    { track: "ar", chapter: "2", title: "امتحان حصة: الدرس الثالث (الباب الثاني)", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد (١٠ من التدريبات + ١٠ من الاسترشادي) · ٢٠ دقيقة · درجة فورية.", url: "quiz-ch2-l3.html" },
    { track: "lang", chapter: "2", title: "Class quiz: Lesson 3 (Chapter Two)", level: "General Secondary", note: "20 multiple-choice questions (10 from the exercises + 10 from the past papers) · 20 minutes · instant score.", url: "quiz-ch2-l3-en.html" },
    { track: "ar", chapter: "2", title: "امتحان حصة: الدرس الرابع (الباب الثاني)", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد (١٠ من التدريبات + ١٠ من الاسترشادي) · ٢٠ دقيقة · درجة فورية.", url: "quiz-ch2-l4.html" },
    { track: "lang", chapter: "2", title: "Class quiz: Lesson 4 (Chapter Two)", level: "General Secondary", note: "20 multiple-choice questions (10 from the exercises + 10 from the past papers) · 20 minutes · instant score.", url: "quiz-ch2-l4-en.html" },
    { track: "ar", chapter: "2", title: "امتحان شامل: الباب الثاني (التحليل الكيميائي)", level: "ثانوية عامة", note: "٤٥ سؤال اختيار من متعدد موزعة على دروس الباب الأربعة · ٤٥ دقيقة · درجة فورية.", url: "exam-ch2.html" },
    { track: "lang", chapter: "2", title: "Comprehensive exam: Chapter Two (chemical analysis)", level: "General Secondary", note: "45 multiple-choice questions across the four lessons of the chapter · 45 minutes · instant score.", url: "exam-ch2-en.html" },
    { track: "ar", chapter: "3", title: "امتحان حصة: الدرس الأول - الاتزان الكيميائي ومعدل التفاعل", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد (١٠ من تدريبات الدرس + ١٠ من أسئلة الشاملين) · ٢٠ دقيقة · درجة فورية.", url: "quiz-ch3-l1.html" },
    { track: "lang", chapter: "3", title: "Class quiz: Lesson 1 - chemical equilibrium and the rate of reaction", level: "General Secondary", note: "20 multiple-choice questions (10 from the lesson exercises + 10 from the chapter exams) · 20 minutes · instant score.", url: "quiz-ch3-l1-en.html" },
    { track: "ar", chapter: "3", title: "امتحان حصة: الدرس الثاني - تأثير تركيز المواد المتفاعلة على معدل التفاعل الكيميائي", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد · ٢٠ دقيقة · أسئلة مختلفة عن الواجب · درجة فورية.", url: "quiz-ch3-l2.html" },
    { track: "lang", chapter: "3", title: "Class quiz: Lesson 2 - the effect of the concentration of the reactants on the rate of a chemical reaction", level: "General Secondary", note: "20 multiple-choice questions · 20 minutes · different from the homework · instant score.", url: "quiz-ch3-l2-en.html" },
    { track: "ar", chapter: "3", title: "امتحان حصة: الدرس الثالث - تأثير درجة الحرارة على معدل التفاعل الكيميائي", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد · ٢٠ دقيقة · أسئلة مختلفة عن الواجب · درجة فورية.", url: "quiz-ch3-l3.html" },
    { track: "lang", chapter: "3", title: "Class quiz: Lesson 3 - the effect of temperature on the rate of a chemical reaction", level: "General Secondary", note: "20 multiple-choice questions \u00b7 20 minutes \u00b7 different from the homework \u00b7 instant score.", url: "quiz-ch3-l3-en.html" },
    { track: "ar", chapter: "3", title: "امتحان حصة: الدرس الرابع - من الاتزان الأيوني إلى نهاية الباب", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد · ٢٠ دقيقة · أسئلة مختلفة عن الواجب · درجة فورية.", url: "quiz-ch3-l4.html" },
    { track: "lang", chapter: "3", title: "Class quiz: Lesson 4 - from ionic equilibrium to the end of the chapter", level: "General Secondary", note: "20 multiple-choice questions · 20 minutes · different from the homework · instant score.", url: "quiz-ch3-l4-en.html" },
    { track: "ar", chapter: "3", title: "امتحان شامل: الباب الثالث (الاتزان الكيميائي)", level: "ثانوية عامة", note: "٤٥ سؤال اختيار من متعدد موزعة على دروس الباب الأربعة · ٤٥ دقيقة · درجة فورية.", url: "exam-ch3-ar.html" },
    { track: "lang", chapter: "3", title: "Comprehensive exam: Chapter Three (chemical equilibrium)", level: "General Secondary", note: "45 multiple-choice questions across the four lessons of the chapter · 45 minutes · instant score.", url: "exam-ch3-en.html" },
    { track: "ar", chapter: "4", title: "امتحان حصة: الدرس الأول - من بداية الباب إلى ما قبل الخلايا الجلفانية وإنتاج الطاقة الكهربية", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد · ٢٠ دقيقة · أسئلة مختلفة عن الواجب · درجة فورية.", url: "quiz-ch4-l1.html" },
    { track: "ar", chapter: "4", title: "امتحان حصة: الدرس الثاني - الخلايا الجلفانية وإنتاج الطاقة الكهربية", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد · ٢٠ دقيقة · أسئلة مختلفة عن الواجب · درجة فورية.", url: "quiz-ch4-l2.html" },
    { track: "lang", chapter: "4", title: "Class quiz: Lesson 1 - from the beginning of the chapter to before galvanic cells and the production of electrical energy", level: "General Secondary", note: "20 multiple-choice questions · 20 minutes · different from the homework · instant score.", url: "quiz-ch4-l1-en.html" },
    { track: "lang", chapter: "4", title: "Class quiz: Lesson 2 - galvanic cells and the production of electrical energy", level: "General Secondary", note: "20 multiple-choice questions · 20 minutes · different from the homework · instant score.", url: "quiz-ch4-l2-en.html" },
    { track: "ar", chapter: "4", title: "امتحان حصة: الدرس الثالث - تآكل المعادن وحمايتها", level: "ثانوية عامة", note: "٢٠ سؤال اختيار من متعدد · ٢٠ دقيقة · درجة فورية.", url: "quiz-ch4-l3.html" },
    { track: "lang", chapter: "4", title: "Class quiz: Lesson 3 - corrosion of metals and their protection", level: "General Secondary", note: "20 multiple-choice questions · 20 minutes · instant score.", url: "quiz-ch4-l3-en.html" },
  ],
  reports: [
    // Add real results or reports only. date: YYYY-MM-DD, link optional.
    // Example: { track: "ar", chapter: "1", title: "تقرير شهر يناير", date: "2027-02-01", note: "ملخص الأداء.", link: "https://..." }
  ]
};



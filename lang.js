// نظام اللغة: عربي / English
// - الاختيار بيتحفظ في المتصفح (junior-code-lang)
// - الترجمة بتتطبق على الصفحة بعد ما تتحمل، وأي نص ملوش ترجمة بيفضل إنجليزي
// - لإضافة ترجمة: ضيف سطر في القاموس DICT تحت (النص الإنجليزي: الترجمة)
(function () {
  var KEY = 'junior-code-lang';
  var lang = 'en';
  try { if (localStorage.getItem(KEY) === 'ar') lang = 'ar'; } catch (e) {}

  var root = document.documentElement;
  if (lang === 'ar') {
    root.setAttribute('lang', 'ar');
    root.setAttribute('dir', 'rtl');
  }

  // ===== القاموس =====
  var DICT = {
  "Back to courses": "العودة إلى الكورسات",
  "Beginner": "مبتدئ",
  "CSS styling": "تنسيق CSS",
  "Add colors, spacing and layouts, and make your pages look good on any screen.": "أضف الألوان والمسافات والتخطيطات، واجعل صفحاتك تبدو جميلة على أي شاشة.",
  "lessons": "درس",
  "Lessons": "الدروس",
  "What is CSS?": "ما هو CSS؟",
  "Not completed": "غير مكتمل",
  "Selectors": "المحددات",
  "Colors and backgrounds": "الألوان والخلفيات",
  "Text and fonts": "النصوص والخطوط",
  "The box model": "نموذج الصندوق",
  "Margin and padding": "الهوامش والحشو",
  "Borders and shadows": "الحدود والظلال",
  "Display and position": "العرض والموضع",
  "Flexbox basics": "أساسيات Flexbox",
  "Flexbox layouts": "تخطيطات Flexbox",
  "Grid basics": "أساسيات Grid",
  "Media queries": "استعلامات الوسائط",
  "Hover effects and transitions": "تأثيرات التمرير والانتقالات",
  "CSS variables": "متغيرات CSS",
  "Project: a landing page": "مشروع: صفحة هبوط",
  "Ready to test what you learned?": "هل أنت مستعد لاختبار ما تعلمته؟",
  "Practice with challenges": "تدرّب مع التحديات",
  "Git and GitHub": "Git وGitHub",
  "Save your work, track changes and share your projects with others.": "احفظ عملك، وتتبّع التغييرات، وشارك مشاريعك مع الآخرين.",
  "What is version control?": "ما هو التحكم في الإصدارات؟",
  "Installing and setting up Git": "تثبيت Git وإعداده",
  "Your first commit": "أول Commit لك",
  "Checking status and history": "فحص الحالة والسجل",
  "Branches": "الفروع",
  "Merging": "الدمج",
  "GitHub basics: push and pull": "أساسيات GitHub: الرفع والسحب",
  "Undoing mistakes": "التراجع عن الأخطاء",
  "HTML basics": "أساسيات HTML",
  "Build your first web page with headings, links, images and forms.": "ابنِ أول صفحة ويب لك بالعناوين والروابط والصور والنماذج.",
  "What is HTML?": "ما هو HTML؟",
  "Page structure": "هيكل الصفحة",
  "Comments": "التعليقات",
  "Text formatting": "تنسيق النصوص",
  "Images": "الصور",
  "Headings and paragraphs": "العناوين والفقرات",
  "Links": "الروابط",
  "Lists": "القوائم",
  "Tables": "الجداول",
  "Forms and inputs": "النماذج وحقول الإدخال",
  "More form elements": "المزيد من عناصر النماذج",
  "Page structure with sections": "هيكلة الصفحة بالأقسام",
  "Semantic HTML": "HTML الدلالي",
  "Project: a personal page": "مشروع: صفحة شخصية",
  "Intermediate": "متوسط",
  "JavaScript essentials": "أساسيات JavaScript",
  "Learn variables, functions and events, and make your pages interactive.": "تعلّم المتغيرات والدوال والأحداث، واجعل صفحاتك تفاعلية.",
  "What is JavaScript?": "ما هي JavaScript؟",
  "Variables": "المتغيرات",
  "Data types": "أنواع البيانات",
  "Operators": "العوامل",
  "Strings": "السلاسل النصية",
  "Numbers and math": "الأرقام والرياضيات",
  "Conditions: if and else": "الشروط: if وelse",
  "Comparison and logic": "المقارنة والمنطق",
  "Loops": "الحلقات التكرارية",
  "Functions": "الدوال",
  "Parameters and return values": "المعاملات والقيم المُرجَعة",
  "Arrays": "المصفوفات",
  "Array methods": "دوال المصفوفات",
  "Objects": "الكائنات",
  "The DOM": "الـ DOM",
  "Selecting elements": "اختيار العناصر",
  "Events": "الأحداث",
  "Changing styles and content": "تغيير الأنماط والمحتوى",
  "Working with forms": "العمل مع النماذج",
  "Project: a to-do list": "مشروع: قائمة مهام",
  "Python for beginners": "Python للمبتدئين",
  "Write your first programs and solve small problems step by step.": "اكتب أول برامجك وحلّ مسائل صغيرة خطوة بخطوة.",
  "What is Python?": "ما هي Python؟",
  "Your first program": "برنامجك الأول",
  "Numbers and text": "الأرقام والنصوص",
  "Input and output": "الإدخال والإخراج",
  "If statements": "جمل if الشرطية",
  "While loops": "حلقات while",
  "For loops": "حلقات for",
  "Dictionaries": "القواميس",
  "Tuples and sets": "الـ Tuples والمجموعات",
  "Reading and writing files": "قراءة الملفات وكتابتها",
  "Errors and exceptions": "الأخطاء والاستثناءات",
  "Modules and imports": "الوحدات والاستيراد",
  "Project: a guessing game": "مشروع: لعبة تخمين",
  "SQL and databases": "SQL وقواعد البيانات",
  "Store data in tables and get exactly what you need with queries.": "خزّن البيانات في جداول واحصل على ما تحتاجه بالضبط باستخدام الاستعلامات.",
  "What is a database?": "ما هي قاعدة البيانات؟",
  "Tables, rows and columns": "الجداول والصفوف والأعمدة",
  "SELECT basics": "أساسيات SELECT",
  "Filtering with WHERE": "التصفية باستخدام WHERE",
  "Sorting with ORDER BY": "الترتيب باستخدام ORDER BY",
  "Limiting results": "تحديد عدد النتائج",
  "Counting and totals": "العدّ والمجاميع",
  "GROUP BY": "GROUP BY",
  "INSERT": "INSERT",
  "UPDATE and DELETE": "UPDATE وDELETE",
  "Creating tables": "إنشاء الجداول",
  "Primary and foreign keys": "المفاتيح الأساسية والأجنبية",
  "JOINs": "الـ JOIN",
  "Project: a student database": "مشروع: قاعدة بيانات طلاب",
  "Back to course": "العودة إلى الكورس",
  "HTML stands for HyperText Markup Language. It is the language that gives every web page its structure: the headings, the paragraphs, the links and the images you see on a page.": "HTML اختصار HyperText Markup Language. هي اللغة التي تمنح كل صفحة ويب هيكلها: العناوين والفقرات والروابط والصور التي تراها في الصفحة.",
  "HTML is a markup language": "HTML لغة ترميز",
  "HTML is not a programming language, because it does not make decisions or do calculations. Instead, it describes your content using tags, so the browser knows what each part is.": "HTML ليست لغة برمجة، لأنها لا تتخذ قرارات ولا تُجري عمليات حسابية. بدلًا من ذلك، تصف محتواك باستخدام الوسوم (tags)، ليعرف المتصفح ماهية كل جزء.",
  "Tags and elements": "الوسوم والعناصر",
  "A tag is a word inside angle brackets. Most elements have an opening tag, some content, and a closing tag with a slash:": "الوسم (tag) هو كلمة بين قوسين زاويين. معظم العناصر لها وسم فتح، ومحتوى، ووسم إغلاق بشرطة مائلة:",
  "<p> is the opening tag.": "<code>&lt;p&gt;</code> هو وسم الفتح.",
  "The text between the tags is the content.": "النص الموجود بين الوسمين هو المحتوى.",
  "</p> is the closing tag.": "<code>&lt;/p&gt;</code> هو وسم الإغلاق.",
  "Together, all three make one element: a paragraph.": "هذه الأجزاء الثلاثة معًا تكوّن عنصرًا واحدًا: فقرة.",
  "Different tags, different meanings": "وسوم مختلفة، معانٍ مختلفة",
  "The tag you choose tells the browser what kind of content it is. For example, a heading and a paragraph look different because they use different tags:": "الوسم الذي تختاره يخبر المتصفح بنوع المحتوى. مثلًا، يبدو العنوان والفقرة مختلفين لأنهما يستخدمان وسمين مختلفين:",
  "Quick recap": "مراجعة سريعة",
  "HTML describes the structure of a web page.": "HTML تصف بنية صفحة الويب.",
  "Elements are made of tags, usually an opening tag and a closing tag.": "العناصر تتكون من وسوم، وعادةً وسم فتح ووسم إغلاق.",
  "Different tags tell the browser what kind of content you wrote.": "الوسوم المختلفة تخبر المتصفح بنوع المحتوى الذي كتبته.",
  "Try it yourself": "جرّب بنفسك",
  "Open the code editor, type <p>Hello, I am learning HTML.</p> in the HTML tab, then press Run. Change the text and run it again to see the result.": "افتح محرر الأكواد، واكتب <code>&lt;p&gt;Hello, I am learning HTML.&lt;/p&gt;</code> في تبويب HTML، ثم اضغط تشغيل. غيّر النص وشغّله مرة أخرى لترى النتيجة.",
  "Open the code editor": "افتح محرر الأكواد",
  "Challenge": "تحدٍّ",
  "✓ Completed": "✓ مكتمل",
  "Worth": "تساوي",
  "points": "نقطة",
  "Introduce yourself": "عرّف بنفسك",
  "Write a short page about yourself in the editor.": "اكتب صفحة قصيرة عن نفسك في المحرر.",
  "A heading (h1) with your name": "عنوان (h1) باسمك",
  "A paragraph (p) about you, with at least 5 words": "فقرة (p) عنك، لا تقل عن 5 كلمات",
  "Need a hint?": "تحتاج تلميحًا؟",
  "Use an h1 tag for your name and a p tag for the sentences about you. Do not forget the closing tags.": "استخدم وسم h1 لاسمك ووسم p للجمل التي تتحدث عنك. لا تنس وسوم الإغلاق.",
  "Start the challenge": "ابدأ التحدي",
  "Lesson navigation": "التنقل بين الدروس",
  "← All lessons": "→ كل الدروس",
  "Next: Page structure →": "التالي: هيكل الصفحة ←",
  "Every HTML page is built on the same skeleton. Once you learn it, you can use it for every page you create.": "كل صفحة HTML مبنية على نفس الهيكل. بمجرد أن تتعلمه، يمكنك استخدامه في كل صفحة تنشئها.",
  "The skeleton": "الهيكل الأساسي",
  "The main parts": "الأجزاء الرئيسية",
  "<!DOCTYPE html> tells the browser this is a modern HTML page. It always comes first.": "<code>&lt;!DOCTYPE html&gt;</code> يخبر المتصفح أن هذه صفحة HTML حديثة. ويأتي دائمًا أولًا.",
  "<html> wraps the whole page. The lang attribute tells browsers and screen readers the language of the page.": "<code>&lt;html&gt;</code> يحيط بالصفحة كلها. والخاصية <code>lang</code> تخبر المتصفحات وقارئات الشاشة بلغة الصفحة.",
  "<head> holds information about the page. Visitors do not see it on the page.": "<code>&lt;head&gt;</code> يحتوي على معلومات عن الصفحة. ولا يراها الزوار في الصفحة.",
  "<body> holds everything visitors see: headings, text, images and links.": "<code>&lt;body&gt;</code> يحتوي على كل ما يراه الزوار: العناوين والنصوص والصور والروابط.",
  "Inside the head": "داخل الـ head",
  "<meta charset=\"UTF-8\"> lets the page show letters from many languages correctly.": "<code>&lt;meta charset=\"UTF-8\"&gt;</code> يجعل الصفحة تعرض حروف لغات كثيرة بشكل صحيح.",
  "<meta name=\"viewport\" ...> makes the page fit well on phone screens.": "<code>&lt;meta name=\"viewport\" ...&gt;</code> يجعل الصفحة تناسب شاشات الهاتف.",
  "<title> is the text shown in the browser tab.": "<code>&lt;title&gt;</code> هو النص الذي يظهر في تبويب المتصفح.",
  "Inside the body": "داخل الـ body",
  "Everything you want people to see goes inside <body>. In the next lessons you will add headings, paragraphs, links and images here.": "كل ما تريد أن يراه الناس يوضع داخل <code>&lt;body&gt;</code>. في الدروس القادمة ستضيف هنا العناوين والفقرات والروابط والصور.",
  "Indent your code": "نسّق كودك بالمسافات البادئة",
  "When one element is inside another, move it two spaces to the right. Indentation does not change how the page looks, but it makes your code much easier to read.": "عندما يكون عنصر داخل عنصر آخر، حرّكه مسافتين إلى اليمين. المسافات البادئة لا تغيّر شكل الصفحة، لكنها تجعل الكود أسهل في القراءة بكثير.",
  "Every page starts with <!DOCTYPE html> and is wrapped in <html>.": "كل صفحة تبدأ بـ <code>&lt;!DOCTYPE html&gt;</code> وتُحاط بـ <code>&lt;html&gt;</code>.",
  "The head holds information about the page, and the body holds what people see.": "الـ <code>head</code> يحتوي معلومات عن الصفحة، والـ <code>body</code> يحتوي ما يراه الناس.",
  "Indent nested elements so your code stays easy to read.": "أزِح العناصر المتداخلة لتبقى شيفرتك سهلة القراءة.",
  "The editor opens with the full skeleton. Press Run, then change the heading text, or add a second paragraph inside the body. The title does not appear in the preview, because on a real page it shows in the browser tab.": "يفتح المحرر بالهيكل الكامل. اضغط تشغيل، ثم غيّر نص العنوان، أو أضف فقرة ثانية داخل الـ body. لا يظهر العنوان title في المعاينة لأنه في الصفحة الحقيقية يظهر في تبويب المتصفح.",
  "Build the skeleton": "ابنِ الهيكل",
  "Write a complete HTML page from scratch, with every part of the skeleton.": "اكتب صفحة HTML كاملة من الصفر، بكل أجزاء الهيكل.",
  "The page starts with a doctype": "تبدأ الصفحة بـ doctype",
  "The html tag has a lang attribute": "وسم html له خاصية lang",
  "The head has a title with some text": "الـ head فيه title به نص",
  "The head has a meta charset tag": "الـ head فيه وسم meta charset",
  "The body has an h1 heading with some text": "الـ body فيه عنوان h1 به نص",
  "Start with the doctype, then wrap everything in html. Put head first and body second. Put title and meta inside the head, and the heading inside the body.": "ابدأ بـ doctype، ثم ضع كل شيء داخل html. ضع head أولًا ثم body. وضع title وmeta داخل head، والعنوان داخل body.",
  "← Previous lesson": "→ الدرس السابق",
  "Next: Comments →": "التالي: التعليقات ←",
  "A comment is a note you write inside your code, for yourself or for other people. The browser ignores it, so visitors never see it on the page.": "التعليق هو ملاحظة تكتبها داخل الكود، لنفسك أو للآخرين. المتصفح يتجاهله، فلا يراه الزوار في الصفحة.",
  "How to write a comment": "كيف تكتب تعليقًا",
  "A comment starts with <!-- and ends with -->. Everything in between is part of the comment:": "يبدأ التعليق بـ <code>&lt;!--</code> وينتهي بـ <code>--&gt;</code>. كل ما بينهما جزء من التعليق:",
  "Comments are not shown": "التعليقات لا تظهر",
  "In this example, only the heading appears on the page. Both comments stay hidden:": "في هذا المثال، يظهر العنوان فقط في الصفحة. أما التعليقان فيبقيان مخفيين:",
  "Why use comments": "لماذا نستخدم التعليقات",
  "To explain what a part of the page does.": "لشرح وظيفة جزء من الصفحة.",
  "To leave a reminder for yourself, like what you still need to add.": "لترك تذكير لنفسك، مثل ما لا يزال عليك إضافته.",
  "To divide a long page into clear sections.": "لتقسيم صفحة طويلة إلى أقسام واضحة.",
  "Hide code without deleting it": "أخفِ الكود دون حذفه",
  "You can turn code into a comment to hide it for a moment. This is called commenting out. The browser skips it, and you can bring it back any time:": "يمكنك تحويل الكود إلى تعليق لإخفائه مؤقتًا. وهذا يسمى التعليق على الكود (commenting out). المتصفح يتخطاه، ويمكنك إرجاعه في أي وقت:",
  "Comments on several lines": "تعليقات على عدة أسطر",
  "A comment can take more than one line:": "يمكن أن يمتد التعليق على أكثر من سطر:",
  "Comments are not private": "التعليقات ليست سرية",
  "Anyone can open the source of your page and read your comments. Never write passwords or secrets in them.": "يمكن لأي شخص فتح مصدر صفحتك وقراءة تعليقاتك. لا تكتب كلمات مرور أو أسرارًا فيها أبدًا.",
  "Good habits": "عادات جيدة",
  "Keep comments short and useful.": "اجعل التعليقات قصيرة ومفيدة.",
  "Do not comment things that are obvious.": "لا تعلّق على الأشياء الواضحة.",
  "Update or delete a comment when the code changes.": "حدّث التعليق أو احذفه عندما يتغير الكود.",
  "A comment starts with <!-- and ends with -->.": "يبدأ التعليق بـ <code>&lt;!--</code> وينتهي بـ <code>--&gt;</code>.",
  "The browser ignores comments, but anyone can read them in the page source.": "المتصفح يتجاهل التعليقات، لكن يمكن لأي شخص قراءتها في مصدر الصفحة.",
  "You can comment out code to hide it without deleting it.": "يمكنك تحويل الكود إلى تعليق لإخفائه دون حذفه.",
  "The editor opens with an example. Press Run, then write your own comment above the heading and turn the first paragraph into a comment. The paragraph disappears from the preview, but the code is still there.": "يفتح المحرر بمثال. اضغط تشغيل، ثم اكتب تعليقك الخاص فوق العنوان وحوّل الفقرة الأولى إلى تعليق. ستختفي الفقرة من المعاينة، لكن الكود لا يزال موجودًا.",
  "Hide the secret": "أخفِ السر",
  "Add a comment above the heading, then hide the secret note by turning it into a comment. The first paragraph must stay visible.": "أضف تعليقًا فوق العنوان، ثم أخفِ الملاحظة السرية بتحويلها إلى تعليق. يجب أن تبقى الفقرة الأولى ظاهرة.",
  "A comment above the heading": "تعليق فوق العنوان",
  "The secret note is hidden on the page, but still in your code": "الملاحظة السرية مخفية في الصفحة، لكنها لا تزال في الكود",
  "The first paragraph is still visible": "الفقرة الأولى لا تزال ظاهرة",
  "A comment starts with a less-than sign, an exclamation mark and two dashes, and ends with two dashes and a greater-than sign. Put the whole secret paragraph inside one comment.": "يبدأ التعليق بعلامة أصغر من، وعلامة تعجب، وشرطتين، وينتهي بشرطتين وعلامة أكبر من. ضع الفقرة السرية كاملة داخل تعليق واحد.",
  "Next: Text formatting →": "التالي: تنسيق النصوص ←",
  "HTML has special tags that change how text looks or what it means. They help you show which words are important, which are highlighted, and which are only side notes.": "في HTML وسوم خاصة تغيّر شكل النص أو معناه. وهي تساعدك على إظهار الكلمات المهمة، والمميزة، وتلك التي هي مجرد ملاحظات جانبية.",
  "Important text": "النص المهم",
  "Use <strong> for text that is important. Browsers usually show it in bold.": "استخدم <code>&lt;strong&gt;</code> للنص المهم. تعرضه المتصفحات عادةً بخط عريض.",
  "There is also <b>. It makes text bold too, but it does not say the text is important. Use it only when you want bold text and nothing more.": "يوجد أيضًا <code>&lt;b&gt;</code>. وهو يجعل النص عريضًا كذلك، لكنه لا يعني أن النص مهم. استخدمه فقط عندما تريد نصًا عريضًا لا أكثر.",
  "Emphasized text": "النص المؤكَّد",
  "Use <em> to stress a word, like when you say it louder in a sentence. Browsers usually show it in italics.": "استخدم <code>&lt;em&gt;</code> للتشديد على كلمة، كأنك تنطقها بصوت أعلى في الجملة. تعرضه المتصفحات عادةً بخط مائل.",
  "The <i> tag is also italic, and it is used for things like technical terms or words from another language.": "وسم <code>&lt;i&gt;</code> مائل أيضًا، ويُستخدم للمصطلحات التقنية أو الكلمات من لغة أخرى.",
  "Highlighted text": "النص المميَّز",
  "Use <mark> to highlight something that matters, like a search result.": "استخدم <code>&lt;mark&gt;</code> لتمييز شيء مهم، مثل نتيجة بحث.",
  "Smaller text": "نص أصغر",
  "Use <small> for side notes and fine print.": "استخدم <code>&lt;small&gt;</code> للملاحظات الجانبية والنص الصغير.",
  "Deleted and inserted text": "النص المحذوف والمضاف",
  "Use <del> for text that was removed, and <ins> for text that was added. Browsers usually draw a line through deleted text and an underline under inserted text.": "استخدم <code>&lt;del&gt;</code> للنص الذي حُذف، و<code>&lt;ins&gt;</code> للنص الذي أُضيف. تعرض المتصفحات عادةً خطًا فوق النص المحذوف وخطًا تحت النص المضاف.",
  "Small text above and below the line": "نص صغير أعلى السطر وأسفله",
  "Use <sub> to write text below the line, like in chemical formulas, and <sup> to write text above the line, like in powers.": "استخدم <code>&lt;sub&gt;</code> لكتابة نص أسفل السطر، كما في الصيغ الكيميائية، و<code>&lt;sup&gt;</code> لكتابة نص أعلى السطر، كما في الأسس.",
  "Line breaks": "فواصل الأسطر",
  "Use <br> to start a new line inside a paragraph. It has no closing tag.": "استخدم <code>&lt;br&gt;</code> لبدء سطر جديد داخل فقرة. وليس له وسم إغلاق.",
  "Choose tags by meaning": "اختر الوسوم حسب المعنى",
  "Pick a tag because of what the text means, not just how it looks. For example, <strong> and <em> tell browsers and screen readers that the text matters. If you only want to change how something looks, use CSS later on.": "اختر الوسم بسبب معنى النص، لا لمجرد شكله. مثلًا، <code>&lt;strong&gt;</code> و<code>&lt;em&gt;</code> يخبران المتصفحات وقارئات الشاشة أن النص مهم. وإذا أردت تغيير الشكل فقط، فاستخدم CSS لاحقًا.",
  "<strong> and <em> show important and emphasized text.": "<code>&lt;strong&gt;</code> و<code>&lt;em&gt;</code> يعرضان النص المهم والمؤكَّد.",
  "<mark>, <small>, <del> and <ins> highlight, shrink, remove and add text.": "<code>&lt;mark&gt;</code> و<code>&lt;small&gt;</code> و<code>&lt;del&gt;</code> و<code>&lt;ins&gt;</code> تُميّز النص وتصغّره وتحذفه وتضيفه.",
  "<sub> and <sup> write text below and above the line.": "<code>&lt;sub&gt;</code> و<code>&lt;sup&gt;</code> تكتبان النص أسفل السطر وأعلاه.",
  "<br> starts a new line.": "<code>&lt;br&gt;</code> يبدأ سطرًا جديدًا.",
  "The editor opens with an example of each tag from this lesson. Press Run, then change the words and write your own sentence using <strong>, <em> and <mark>.": "يفتح المحرر بمثال لكل وسم في هذا الدرس. اضغط تشغيل، ثم غيّر الكلمات واكتب جملتك الخاصة باستخدام <code>&lt;strong&gt;</code> و<code>&lt;em&gt;</code> و<code>&lt;mark&gt;</code>.",
  "Format the text": "نسّق النص",
  "Use formatting tags to complete every item in the list below.": "استخدم وسوم التنسيق لإكمال كل عنصر في القائمة أدناه.",
  "The word \"Important\" is inside a strong tag": "كلمة \"Important\" داخل وسم strong",
  "The word \"laptop\" is inside an em tag": "كلمة \"laptop\" داخل وسم em",
  "The time \"10:00\" is highlighted with a mark tag": "الوقت \"10:00\" مميَّز بوسم mark",
  "The 2 in H2O is written with a sub tag": "الرقم 2 في H2O مكتوب بوسم sub",
  "Wrap only the word or number you want to format. For example, wrap just the word Important with the strong tag, and keep the colon outside it.": "ضع حول الكلمة أو الرقم الذي تريد تنسيقه فقط. مثلًا، ضع وسم strong حول كلمة Important فقط، واترك النقطتين خارجه.",
  "Next: Images →": "التالي: الصور ←",
  "Images make a page more interesting and easier to understand. In HTML you add an image with the <img> tag.": "الصور تجعل الصفحة أكثر إثارة وأسهل فهمًا. في HTML تضيف صورة بوسم <code>&lt;img&gt;</code>.",
  "The img tag": "وسم img",
  "The <img> tag has no closing tag and no content. It gets everything it needs from attributes:": "وسم <code>&lt;img&gt;</code> ليس له وسم إغلاق ولا محتوى. يأخذ كل ما يحتاجه من الخصائص:",
  "src is the source: the path to the image file.": "<code>src</code> هو المصدر: مسار ملف الصورة.",
  "alt is the alternative text: a short description of the image.": "<code>alt</code> هو النص البديل: وصف قصير للصورة.",
  "The src attribute": "خاصية src",
  "The src attribute tells the browser where to find the image. If the image is in the same folder as your page, write just the file name. If it is inside a folder, write the folder name first:": "خاصية <code>src</code> تخبر المتصفح أين يجد الصورة. إذا كانت الصورة في نفس مجلد صفحتك، فاكتب اسم الملف فقط. وإذا كانت داخل مجلد، فاكتب اسم المجلد أولًا:",
  "The alt attribute": "خاصية alt",
  "The alt text describes the image. It is shown if the image cannot load, it is read aloud by screen readers, and search engines use it too. Write a short description of what is in the picture.": "نص <code>alt</code> يصف الصورة. يظهر إذا تعذّر تحميل الصورة، وتقرؤه قارئات الشاشة بصوت عالٍ، وتستخدمه محركات البحث أيضًا. اكتب وصفًا قصيرًا لما في الصورة.",
  "If an image is only decoration and adds no information, leave the alt text empty:": "إذا كانت الصورة للزينة فقط ولا تضيف معلومات، فاترك النص البديل فارغًا:",
  "Width and height": "العرض والارتفاع",
  "Use width and height to set the size of the image in pixels. If you set only one of them, the browser keeps the picture in proportion.": "استخدم <code>width</code> و<code>height</code> لتحديد حجم الصورة بالبكسل. وإذا حددت واحدًا منهما فقط، فسيحافظ المتصفح على تناسب الصورة.",
  "Common image formats": "صيغ الصور الشائعة",
  "JPG is good for photos.": "JPG مناسبة للصور الفوتوغرافية.",
  "PNG is good for sharp graphics and for images with a transparent background.": "PNG مناسبة للرسومات الحادة والصور ذات الخلفية الشفافة.",
  "GIF is used for simple animations.": "GIF تُستخدم للرسوم المتحركة البسيطة.",
  "SVG is good for logos and icons, because it stays sharp at any size.": "SVG مناسبة للشعارات والأيقونات، لأنها تبقى حادة بأي حجم.",
  "WebP is a modern format with small file sizes.": "WebP صيغة حديثة بأحجام ملفات صغيرة.",
  "When the image does not show": "عندما لا تظهر الصورة",
  "If you see a broken image icon, check these things:": "إذا رأيت أيقونة صورة مكسورة، فتحقق من الآتي:",
  "The file name is spelled exactly right, including the extension, like .jpg.": "اسم الملف مكتوب بدقة تامة، بما فيه الامتداد، مثل <code>.jpg</code>.",
  "The path is right, and the image is in the folder you wrote.": "المسار صحيح، والصورة موجودة في المجلد الذي كتبته.",
  "The capital and small letters match, because Sun.jpg and sun.jpg are different names on many servers.": "الأحرف الكبيرة والصغيرة متطابقة، لأن <code>Sun.jpg</code> و<code>sun.jpg</code> اسمان مختلفان على كثير من الخوادم.",
  "Use clear file names without spaces, like bright-sun.jpg.": "استخدم أسماء ملفات واضحة بلا مسافات، مثل <code>bright-sun.jpg</code>.",
  "Keep image files small, so your page loads fast.": "اجعل ملفات الصور صغيرة، لتُحمَّل صفحتك بسرعة.",
  "Always write a useful alt text.": "اكتب دائمًا نصًا بديلًا مفيدًا.",
  "<img> adds an image, and it has no closing tag.": "<code>&lt;img&gt;</code> يضيف صورة، وليس له وسم إغلاق.",
  "src is the path to the file, and alt describes the image.": "<code>src</code> هو مسار الملف، و<code>alt</code> يصف الصورة.",
  "width and height set the size in pixels.": "<code>width</code> و<code>height</code> يحددان الحجم بالبكسل.",
  "The editor opens with two images. The first one is stored inside the code, so it loads and you see the picture. The second one points to sun.jpg, a file that does not exist in the editor, so the browser shows its alt text instead. Change the alt text of the second image and press Run to see it change. On your own pages, the file will be in your folder and the picture will load.": "يفتح المحرر بصورتين. الأولى مخزّنة داخل الكود، فتُحمَّل وتراها. والثانية تشير إلى <code>sun.jpg</code>، وهو ملف غير موجود في المحرر، لذلك يعرض المتصفح نص <code>alt</code> بدلًا منها. غيّر نص <code>alt</code> للصورة الثانية واضغط تشغيل لترى التغيير. وفي صفحاتك الخاصة، سيكون الملف في مجلدك وستُحمَّل الصورة.",
  "Add an image": "أضف صورة",
  "Add an image of the sun below the heading.": "أضف صورة للشمس أسفل العنوان.",
  "An img tag": "وسم img",
  "The src is sun.jpg": "قيمة src هي sun.jpg",
  "The image has an alt text": "للصورة نص alt",
  "The width is 300": "العرض 300",
  "The img tag has no closing tag. Add the attributes src, alt and width inside it, each one with a value in quotes.": "وسم img ليس له وسم إغلاق. أضف الخصائص src وalt وwidth بداخله، وكل واحدة بقيمة بين علامتي اقتباس.",
  "Next lesson (coming soon)": "الدرس التالي (قريبًا)",
  "← Back": "→ رجوع",
  "Code editor": "محرر الأكواد",
  "Reset": "إعادة تعيين",
  "Run": "تشغيل",
  "Code files": "ملفات الكود",
  "Your code runs automatically as you type. Press Esc then Tab to leave the editor.": "يعمل كودك تلقائيًا أثناء الكتابة. اضغط Esc ثم Tab للخروج من المحرر.",
  "Preview": "المعاينة",
  "Console": "الكونسول",
  "Clear": "مسح",
  "Main navigation": "التنقل الرئيسي",
  "Courses": "الكورسات",
  "Challenges": "التحديات",
  "Leaderboard": "لوحة الصدارة",
  "Ranking": "الترتيب",
  "About": "عنّا",
  "Blog": "المدونة",
  "Help": "المساعدة",
  "Contact": "تواصل",
  "Editor": "المحرر",
  "Create a free account to use the editor": "أنشئ حسابًا مجانيًا لاستخدام المحرر",
  "Log in": "تسجيل الدخول",
  "Open menu": "فتح القائمة",
  "Learn coding step by step": "تعلّم البرمجة خطوة بخطوة",
  "Notifications": "الإشعارات",
  "No new notifications": "لا توجد إشعارات جديدة",
  "Guest": "زائر",
  "Log in to save your progress": "سجّل الدخول لحفظ تقدمك",
  "Courses and challenges made for beginners.": "كورسات وتحديات مصممة للمبتدئين.",
  "Start free": "ابدأ مجانًا",
  "Browse courses": "تصفّح الكورسات",
  "Start with a course": "ابدأ بكورس",
  "Pick a topic and learn it one short lesson at a time.": "اختر موضوعًا وتعلّمه درسًا قصيرًا في كل مرة.",
  "Start course": "ابدأ الكورس",
  "Every course has its own challenges. Pick a course to see them.": "لكل كورس تحدياته الخاصة. اختر كورسًا لتراها.",
  "Build a personal page": "ابنِ صفحة شخصية",
  "Easy": "سهل",
  "Create a page with your name, a photo, a short intro and a list of links.": "أنشئ صفحة فيها اسمك وصورة ومقدمة قصيرة وقائمة روابط.",
  "Try it": "جرّبه",
  "Make a navigation menu": "اصنع قائمة تنقل",
  "Build a menu with five links using a list.": "ابنِ قائمة بخمسة روابط باستخدام قائمة.",
  "Create a contact form": "أنشئ نموذج تواصل",
  "Medium": "متوسط",
  "Build a form with name, email and message fields and a submit button.": "ابنِ نموذجًا فيه حقول الاسم والبريد والرسالة وزر إرسال.",
  "Build a pricing table": "ابنِ جدول أسعار",
  "Show three plans in an HTML table with headings and rows.": "اعرض ثلاث خطط في جدول HTML بعناوين وصفوف.",
  "Make a portfolio page": "اصنع صفحة أعمال",
  "Hard": "صعب",
  "Combine sections, images, a form and a footer into one complete page.": "اجمع الأقسام والصور ونموذجًا وتذييلًا في صفحة واحدة كاملة.",
  "Center a div": "وسّط عنصر div",
  "Place a box in the exact center of the page, horizontally and vertically.": "ضع صندوقًا في منتصف الصفحة تمامًا، أفقيًا ورأسيًا.",
  "Style a button": "نسّق زرًّا",
  "Make a button with a hover color, rounded corners and a smooth transition.": "اصنع زرًّا بلون عند التمرير وزوايا مستديرة وانتقال سلس.",
  "Build a profile card": "ابنِ بطاقة تعريف",
  "Combine an image, a name and a short bio in a clean card layout.": "اجمع صورة واسمًا ونبذة قصيرة في بطاقة بتصميم نظيف.",
  "Make a responsive grid": "اصنع شبكة متجاوبة",
  "Arrange cards in a grid that changes its columns by screen size.": "رتّب البطاقات في شبكة يتغير عدد أعمدتها حسب حجم الشاشة.",
  "Design a landing page": "صمّم صفحة هبوط",
  "Build a full page with a navbar, a hero section and cards, responsive on mobile.": "ابنِ صفحة كاملة بشريط تنقل وقسم رئيسي وبطاقات، متجاوبة على الموبايل.",
  "Counter button": "زر عدّاد",
  "Make a button that adds one to a number every time it is clicked.": "اصنع زرًّا يضيف واحدًا إلى رقم في كل مرة يُضغط عليه.",
  "Change text on click": "غيّر النص عند الضغط",
  "Click a button to change the text and color of a heading.": "اضغط زرًّا لتغيير نص عنوان ولونه.",
  "To-do list": "قائمة مهام",
  "Add and remove tasks from a list using a text box and buttons.": "أضف مهام إلى قائمة واحذفها باستخدام مربع نص وأزرار.",
  "Digital clock": "ساعة رقمية",
  "Show the current time and update it every second.": "اعرض الوقت الحالي وحدّثه كل ثانية.",
  "Memory card game": "لعبة بطاقات الذاكرة",
  "Flip cards, match pairs and count the moves.": "اقلب البطاقات، وطابق الأزواج، واحسب الحركات.",
  "Greet by name": "رحّب بالاسم",
  "Ask for a name and print a personal greeting.": "اسأل عن الاسم واطبع تحية شخصية.",
  "Simple calculator": "آلة حاسبة بسيطة",
  "Take two numbers and an operator, then print the result.": "خذ رقمين وعملية حسابية، ثم اطبع النتيجة.",
  "Number guessing game": "لعبة تخمين الرقم",
  "Let the player guess a secret number and say if they are too high or too low.": "دع اللاعب يخمّن رقمًا سريًّا، وأخبره إن كان تخمينه أعلى أو أقل.",
  "Word counter": "عدّاد الكلمات",
  "Count how many times each word appears in a sentence.": "احسب كم مرة تظهر كل كلمة في جملة.",
  "Hangman game": "لعبة الكلمة المخفية",
  "Guess a hidden word letter by letter with a limited number of tries.": "خمّن كلمة مخفية حرفًا بحرف بعدد محدود من المحاولات.",
  "Make your first commit": "اعمل أول Commit",
  "Create a repository, add a file and save your first commit.": "أنشئ مستودعًا وأضف ملفًا واحفظ أول Commit لك.",
  "Check your history": "افحص سجلك",
  "Use the log to see past commits and what changed in each one.": "استخدم السجل لترى الـ Commits السابقة وما تغيّر في كل واحد.",
  "Branch and merge": "فرّع وادمج",
  "Work on a new branch, then merge it back into main.": "اعمل على فرع جديد، ثم ادمجه في الفرع الرئيسي main.",
  "Undo a mistake": "تراجع عن خطأ",
  "Restore a deleted file and undo your last commit.": "استعد ملفًا محذوفًا وتراجع عن آخر Commit.",
  "Resolve a merge conflict": "حلّ تعارضًا في الدمج",
  "Fix a conflict between two branches and complete the merge.": "أصلح تعارضًا بين فرعين وأكمل الدمج.",
  "Select from a table": "اختر من جدول",
  "Read every row of a students table with a simple query.": "اقرأ كل صفوف جدول الطلاب باستعلام بسيط.",
  "Count the rows": "عُدّ الصفوف",
  "Find out how many students are in the table.": "اعرف كم طالبًا في الجدول.",
  "Filter and sort rows": "صفِّ الصفوف ورتّبها",
  "Find students above a certain grade and sort them from highest to lowest.": "ابحث عن الطلاب فوق درجة معينة ورتّبهم من الأعلى إلى الأقل.",
  "Group and total": "جمّع واحسب المجموع",
  "Group sales by month and calculate the total for each one.": "جمّع المبيعات حسب الشهر واحسب المجموع لكل شهر.",
  "Join two tables": "اربط جدولين",
  "Combine the students and courses tables to list who takes what.": "اجمع جدولي الطلاب والكورسات لتعرض من يدرس ماذا.",
  "About junior code": "عن junior code",
  "junior code is a place for beginners who want to learn programming without feeling lost. Everything is explained in simple words and in small steps.": "junior code مكان للمبتدئين الذين يريدون تعلّم البرمجة دون أن يشعروا بالضياع. كل شيء مشروح بكلمات بسيطة وخطوات صغيرة.",
  "Every course is split into short lessons, and every course comes with its own challenges so you can practice what you just learned.": "كل كورس مقسّم إلى دروس قصيرة، ولكل كورس تحدياته الخاصة لتتدرب على ما تعلمته للتو.",
  "Step by step": "خطوة بخطوة",
  "Short lessons that build on each other, from the basics to real projects.": "دروس قصيرة يبني بعضها على بعض، من الأساسيات إلى المشاريع الحقيقية.",
  "Practice every lesson": "تدرّب في كل درس",
  "Each course has easy, medium and hard challenges to test yourself.": "لكل كورس تحديات سهلة ومتوسطة وصعبة لتختبر نفسك.",
  "Write code in your browser": "اكتب الكود في متصفحك",
  "Use the built-in editor to try HTML, CSS and JavaScript and see the result right away.": "استخدم المحرر المدمج لتجرب HTML وCSS وJavaScript وترى النتيجة فورًا.",
  "Made for beginners": "مصمم للمبتدئين",
  "No experience needed. Start from zero and learn at your own speed.": "لا تحتاج إلى خبرة. ابدأ من الصفر وتعلّم بالسرعة التي تناسبك.",
  "From the blog": "من المدونة",
  "Short reads to help you learn faster.": "مقالات قصيرة تساعدك على التعلّم أسرع.",
  "Learning tips": "نصائح للتعلّم",
  "How to learn coding without feeling lost": "كيف تتعلم البرمجة دون أن تشعر بالضياع",
  "Feeling stuck is normal. Here is a simple way to keep moving.": "الشعور بالتعثر أمر طبيعي. إليك طريقة بسيطة لتواصل التقدم.",
  "Read the article": "اقرأ المقال",
  "Start with one language and finish one course before you jump to another. Switching all the time makes everything feel new and hard.": "ابدأ بلغة واحدة وأنهِ كورسًا واحدًا قبل أن تنتقل إلى غيره. التنقل المستمر يجعل كل شيء يبدو جديدًا وصعبًا.",
  "Type the code yourself instead of copying it. When something breaks, read the error message slowly: it usually tells you the line and the problem.": "اكتب الكود بنفسك بدلًا من نسخه. وعندما يتعطل شيء، اقرأ رسالة الخطأ ببطء: فهي غالبًا تخبرك بالسطر والمشكلة.",
  "Study a little every day. Thirty focused minutes beat one long weekend session, because your brain needs time to remember.": "ادرس قليلًا كل يوم. ثلاثون دقيقة مركّزة أفضل من جلسة طويلة في عطلة نهاية الأسبوع، لأن عقلك يحتاج وقتًا ليتذكر.",
  "5 tips for your first web page": "5 نصائح لأول صفحة ويب",
  "Small habits that make your first HTML pages cleaner.": "عادات صغيرة تجعل أولى صفحات HTML أنظف.",
  "1. Always start with the page skeleton: doctype, html, head and body.": "<strong>1.</strong> ابدأ دائمًا بهيكل الصفحة: doctype وhtml وhead وbody.",
  "2. Close every tag you open, and indent the code inside it.": "<strong>2.</strong> أغلق كل وسم تفتحه، وأزح الكود الذي بداخله.",
  "3. Use one h1 per page, then h2 for the sections under it.": "<strong>3.</strong> استخدم h1 واحدًا في كل صفحة، ثم h2 للأقسام تحته.",
  "4. Write a useful alt text for every image.": "<strong>4.</strong> اكتب نصًا بديلًا مفيدًا لكل صورة.",
  "5. Save and refresh often. Small steps make mistakes easy to find.": "<strong>5.</strong> احفظ وحدّث الصفحة كثيرًا. الخطوات الصغيرة تسهّل اكتشاف الأخطاء.",
  "Practice": "تدريب",
  "Why challenges teach more than videos": "لماذا تعلّمك التحديات أكثر من الفيديوهات",
  "Watching feels like learning. Building is where it sticks.": "المشاهدة تبدو كأنها تعلّم. أما البناء ففيه يثبت ما تعلمته.",
  "When you watch a lesson, everything looks easy because someone else is doing it. The real learning starts when you face an empty editor.": "عندما تشاهد درسًا، يبدو كل شيء سهلًا لأن شخصًا آخر هو من ينفذه. التعلّم الحقيقي يبدأ حين تواجه محررًا فارغًا.",
  "Challenges make you recall what you learned and use it right away. Even a small page you build yourself teaches more than an hour of reading.": "التحديات تجعلك تتذكر ما تعلمته وتستخدمه فورًا. حتى صفحة صغيرة تبنيها بنفسك تعلّمك أكثر من ساعة قراءة.",
  "Do not worry about mistakes. Fixing them is the part you will remember most.": "لا تقلق من الأخطاء. إصلاحها هو أكثر ما ستتذكره.",
  "Help center": "مركز المساعدة",
  "Quick answers to common questions.": "إجابات سريعة عن الأسئلة الشائعة.",
  "Is junior code free?": "هل junior code مجاني؟",
  "Yes. All courses, lessons and challenges are free to use.": "نعم. كل الكورسات والدروس والتحديات مجانية الاستخدام.",
  "Do I need an account?": "هل أحتاج إلى حساب؟",
  "You can read the courses without one. An account lets you save your progress, collect points and use the code editor.": "يمكنك قراءة الكورسات بدون حساب. الحساب يتيح لك حفظ تقدمك وجمع النقاط واستخدام محرر الأكواد.",
  "Where is my progress saved?": "أين يُحفظ تقدمي؟",
  "Your progress is saved in your browser on this device. It does not move to another phone or computer, and clearing your browser data will erase it.": "يُحفظ تقدمك في متصفحك على هذا الجهاز. ولا ينتقل إلى هاتف أو حاسوب آخر، ومسح بيانات المتصفح سيمحوه.",
  "How do challenges and points work?": "كيف تعمل التحديات والنقاط؟",
  "Open a lesson, scroll to its challenge and press Start the challenge. Write your code in the editor and press Finish when it meets the list of requirements. You earn points for each completed challenge.": "افتح درسًا، وانزل إلى تحديه، واضغط ابدأ التحدي. اكتب كودك في المحرر واضغط إنهاء عندما يحقق قائمة المتطلبات. تكسب نقاطًا عن كل تحدٍّ تُكمله.",
  "I forgot my password. What can I do?": "نسيت كلمة المرور. ماذا أفعل؟",
  "Accounts are stored in your browser, so a password cannot be reset. If you cannot remember it, create a new account with a different email.": "الحسابات مخزّنة في متصفحك، لذلك لا يمكن إعادة تعيين كلمة المرور. إذا لم تتذكرها، فأنشئ حسابًا جديدًا ببريد مختلف.",
  "Why are some lessons not available yet?": "لماذا بعض الدروس غير متاحة بعد؟",
  "We are adding new lessons all the time. Lessons that are ready have a link in the course page, and the others are coming soon.": "نضيف دروسًا جديدة طوال الوقت. الدروس الجاهزة لها رابط في صفحة الكورس، والباقي قريبًا.",
  "Did not find your answer?": "لم تجد إجابتك؟",
  "Contact us": "تواصل معنا",
  "Have a question or an idea? Send us a message.": "لديك سؤال أو فكرة؟ أرسل لنا رسالة.",
  "Name": "الاسم",
  "Your name": "اسمك",
  "Please enter your name.": "من فضلك أدخل اسمك.",
  "Email": "البريد الإلكتروني",
  "Please enter a valid email address.": "من فضلك أدخل بريدًا إلكترونيًا صحيحًا.",
  "Message": "الرسالة",
  "Please write your message.": "من فضلك اكتب رسالتك.",
  "Send message": "إرسال الرسالة",
  "Back to home": "العودة إلى الرئيسية",
  "Top learners": "أفضل المتعلمين",
  "See where you stand and climb the ranking by completing challenges.": "شاهد مكانك في الترتيب وتقدّم بإكمال التحديات.",
  "The other learners here are samples, only to keep you motivated. They are not real accounts. Your own points are saved on this device.": "المتعلمون الآخرون هنا نماذج تجريبية فقط لتحفيزك، وليسوا حسابات حقيقية. نقاطك الخاصة محفوظة على هذا الجهاز.",
  "Welcome back": "أهلًا بعودتك",
  "Log in to continue learning.": "سجّل الدخول لتواصل التعلّم.",
  "Password": "كلمة المرور",
  "Your password": "كلمة مرورك",
  "Please enter your password.": "من فضلك أدخل كلمة المرور.",
  "Remember me": "تذكّرني",
  "New here?": "جديد هنا؟",
  "Create an account": "أنشئ حسابًا",
  "Create your account": "أنشئ حسابك",
  "Start learning to code for free.": "ابدأ تعلّم البرمجة مجانًا.",
  "Full name": "الاسم الكامل",
  "At least 8 characters": "8 أحرف على الأقل",
  "Password must be at least 8 characters.": "يجب ألا تقل كلمة المرور عن 8 أحرف.",
  "I agree to the terms of use": "أوافق على شروط الاستخدام",
  "You need to agree to continue.": "يجب أن توافق للمتابعة.",
  "Create account": "إنشاء الحساب",
  "Already have an account?": "لديك حساب بالفعل؟",
  "Sign up": "إنشاء حساب",
  "Log out": "تسجيل الخروج",
  "Continue learning": "واصل التعلّم",
  "Student": "طالب",
  "Close menu": "إغلاق القائمة",
  "This email is already registered. Try logging in instead.": "هذا البريد مسجّل بالفعل. جرّب تسجيل الدخول بدلًا من ذلك.",
  "Email or password is incorrect.": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  "Your browser blocked saving data, so the account could not be saved.": "منع المتصفح حفظ البيانات، لذلك تعذّر حفظ الحساب.",
  "Open this site from localhost or https so passwords can be protected.": "افتح الموقع من localhost أو https حتى تُحمى كلمات المرور.",
  "Something went wrong. Please try again.": "حدث خطأ ما. حاول مرة أخرى.",
  "Account created. Log in to continue.": "تم إنشاء الحساب. سجّل الدخول للمتابعة.",
  "Your email app should open with the message ready to send.": "يجب أن يفتح تطبيق البريد برسالة جاهزة للإرسال.",
  "How can we help?": "كيف يمكننا مساعدتك؟",
  "Preview of your code": "معاينة الكود الذي كتبته",
  "HTML code": "كود HTML",
  "CSS code": "كود CSS",
  "JavaScript code": "كود JavaScript",
  "Sample learner": "متعلم تجريبي",
  "sample": "تجريبي",
  "(you)": "(أنت)",
  "pts": "نقطة",
  "You are at the top. Keep going!": "أنت في الصدارة. واصل!",
  "Complete a challenge to get your first points.": "أكمل تحديًا لتحصل على أولى نقاطك.",
  "to see where you rank and start climbing.": "لترى مكانك في الترتيب وتبدأ بالصعود.",
  "Sara": "سارة",
  "Omar": "عمر",
  "Nour": "نور",
  "Youssef": "يوسف",
  "Mona": "منى",
  "Karim": "كريم",
  "Hana": "هنا",
  "Adam": "آدم",
  "console.log() output will appear here.": "ستظهر هنا مخرجات console.log().",
  "Challenge complete! Press Finish to collect your points.": "اكتمل التحدي! اضغط إنهاء لتحصل على نقاطك.",
  "Finish": "إنهاء",
  "Challenge complete!": "اكتمل التحدي!",
  "Back to lesson": "العودة إلى الدرس",
  "Keep editing": "تابع التعديل",
  "Reset all code to the starter example?": "هل تريد إعادة كل الكود إلى المثال الابتدائي؟",
  "Lesson read, challenge not done": "تمت قراءة الدرس والتحدي غير منجز",
  "Challenge done, lesson not read": "التحدي منجز والدرس غير مقروء",
  "Completed": "مكتمل",
  "Audio": "الصوت",
  "Next: Audio →": "التالي: الصوت ←",
  "Audio lets your page play sound: a song, a podcast or a short sound effect. In HTML you add it with the <audio> tag, and the browser gives you a ready-made player.": "الصوت يتيح لصفحتك تشغيل أصوات: أغنية أو بودكاست أو مؤثر صوتي قصير. في HTML تضيفه بوسم <code>&lt;audio&gt;</code>، ويعطيك المتصفح مشغّلًا جاهزًا.",
  "The audio tag": "وسم audio",
  "The <audio> tag gets what it needs from attributes. Unlike <img>, it has a closing tag:": "وسم <code>&lt;audio&gt;</code> يأخذ ما يحتاجه من الخصائص. وعلى عكس <code>&lt;img&gt;</code>، له وسم إغلاق:",
  "src is the source: the path to the sound file.": "<code>src</code> هو المصدر: مسار ملف الصوت.",
  "controls shows the player buttons: play, pause, volume and the progress bar.": "<code>controls</code> يُظهر أزرار المشغّل: تشغيل وإيقاف مؤقت والصوت وشريط التقدم.",
  "The controls attribute": "خاصية controls",
  "Without controls, the player is invisible and visitors cannot play the sound. It is a boolean attribute: you write just the word, with no value.": "بدون <code>controls</code> يكون المشغّل غير مرئي ولا يستطيع الزوار تشغيل الصوت. وهي خاصية منطقية (boolean): تكتب الكلمة فقط، بدون قيمة.",
  "It works like the src of an image. If the file is in the same folder as your page, write just the file name. If it is inside a folder, write the folder name first:": "تعمل مثل <code>src</code> الخاصة بالصورة. إذا كان الملف في نفس مجلد صفحتك، فاكتب اسم الملف فقط. وإذا كان داخل مجلد، فاكتب اسم المجلد أولًا:",
  "More attributes": "خصائص إضافية",
  "loop plays the sound again when it ends.": "<code>loop</code> يعيد تشغيل الصوت عندما ينتهي.",
  "muted starts the sound with the volume off.": "<code>muted</code> يبدأ الصوت وهو مكتوم.",
  "preload tells the browser how much to load early: none, metadata or auto.": "<code>preload</code> يخبر المتصفح بمقدار ما يحمّله مسبقًا: <code>none</code> أو <code>metadata</code> أو <code>auto</code>.",
  "autoplay starts the sound by itself. Most browsers block it, and it annoys visitors, so avoid it.": "<code>autoplay</code> يشغّل الصوت تلقائيًا. معظم المتصفحات تمنعه، وهو يزعج الزوار، لذلك تجنّبه.",
  "Several formats with source": "عدة صيغ مع source",
  "Not every browser plays every format. Put several <source> tags inside <audio>, and the browser uses the first one it can play. The text after them is a fallback for very old browsers:": "ليست كل المتصفحات تشغّل كل الصيغ. ضع عدة وسوم <code>&lt;source&gt;</code> داخل <code>&lt;audio&gt;</code>، وسيستخدم المتصفح أول صيغة يستطيع تشغيلها. والنص الذي بعدها بديل للمتصفحات القديمة جدًا:",
  "Common audio formats": "صيغ الصوت الشائعة",
  "MP3 works almost everywhere. It is good for music and podcasts.": "MP3 تعمل تقريبًا في كل مكان. وهي مناسبة للموسيقى والبودكاست.",
  "OGG is an open format with good quality at small sizes.": "OGG صيغة مفتوحة بجودة جيدة وأحجام صغيرة.",
  "WAV is not compressed, so the files are big. It is fine for very short sounds.": "WAV غير مضغوطة، لذلك ملفاتها كبيرة. ولا بأس بها للأصوات القصيرة جدًا.",
  "M4A is common on Apple devices and works in most browsers.": "M4A شائعة على أجهزة آبل وتعمل في معظم المتصفحات.",
  "When the audio does not play": "عندما لا يعمل الصوت",
  "If the player is grey or nothing happens, check these things:": "إذا كان المشغّل رماديًا أو لم يحدث شيء، فتحقق من الآتي:",
  "The file name is spelled exactly right, including the extension, like .mp3.": "اسم الملف مكتوب بدقة تامة، بما فيه الامتداد، مثل <code>.mp3</code>.",
  "The path is right, and the file is in the folder you wrote.": "المسار صحيح، والملف موجود في المجلد الذي كتبته.",
  "You added the controls attribute.": "أضفت خاصية <code>controls</code>.",
  "The browser supports the format of the file.": "المتصفح يدعم صيغة الملف.",
  "Do not start sound automatically. Let the visitor press play.": "لا تشغّل الصوت تلقائيًا. دع الزائر يضغط تشغيل.",
  "Keep audio files small, so your page loads fast.": "اجعل ملفات الصوت صغيرة، لتُحمَّل صفحتك بسرعة.",
  "For speech, offer a text version for people who cannot hear the audio.": "إذا كان الصوت كلامًا، فوفّر نسخة نصية لمن لا يستطيعون السماع.",
  "<audio> adds sound, and it has a closing tag.": "<code>&lt;audio&gt;</code> يضيف صوتًا، وله وسم إغلاق.",
  "src is the path to the file, and controls shows the player.": "<code>src</code> هو مسار الملف، و<code>controls</code> يُظهر المشغّل.",
  "Use several <source> tags when you want more than one format.": "استخدم عدة وسوم <code>&lt;source&gt;</code> عندما تريد أكثر من صيغة.",
  "The editor opens with three players. The editor has a sound file called beep.wav ready for you, so press play on the first player and listen. The second player points to song.mp3, a file that does not exist, so it cannot play. The third one uses a <source> tag and loop. Press Run, then add the muted attribute to one of the players and see what changes. On your own pages, the sound file will be in your folder.": "يفتح المحرر بثلاثة مشغّلات. في المحرر ملف صوتي جاهز اسمه <code>beep.wav</code>، فاضغط تشغيل على المشغّل الأول واستمع. المشغّل الثاني يشير إلى <code>song.mp3</code>، وهو ملف غير موجود، لذلك لا يستطيع تشغيله. والثالث يستخدم وسم <code>&lt;source&gt;</code> وخاصية <code>loop</code>. اضغط تشغيل، ثم أضف خاصية <code>muted</code> إلى أحد المشغّلات وشاهد ما يتغير. وفي صفحاتك الخاصة، سيكون ملف الصوت في مجلدك.",
  "Add a podcast player": "أضف مشغّل بودكاست",
  "Add an audio player for a podcast episode below the heading.": "أضف مشغّل صوت لحلقة بودكاست أسفل العنوان.",
  "An audio tag": "وسم audio",
  "The player has the controls attribute": "المشغّل فيه خاصية controls",
  "The src is episode.mp3": "قيمة src هي episode.mp3",
  "There is a fallback text inside the audio tag": "يوجد نص بديل داخل وسم audio",
  "The audio tag needs a closing tag. Add src and controls inside the opening tag, then write a short message between the opening and closing tags.": "وسم audio يحتاج وسم إغلاق. أضف src وcontrols داخل وسم الفتح، ثم اكتب رسالة قصيرة بين وسمي الفتح والإغلاق."
};
  var INLINE = { code: 1, strong: 1, em: 1, b: 1, i: 1, mark: 1, small: 1, br: 1, sub: 1, sup: 1, kbd: 1, del: 1, ins: 1 };
  var SKIP = { script: 1, style: 1, pre: 1, textarea: 1, svg: 1, noscript: 1, iframe: 1, head: 1 };
  var ATTRS = ['placeholder', 'aria-label', 'title'];
  var NOISE = /^[\d\s\W]*$/; // أرقام ورموز بس (والعربي كمان، فمفيش ترجمة مرتين)

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function plain(html) {
    if (html.indexOf('<') === -1 && html.indexOf('&') === -1) return html;
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.textContent;
  }

  // عدد + معدود بالعربي: 1 / 2 / 3-10 / 11+
  function plural(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    return n + ' ' + (n >= 3 && n <= 10 ? few : many);
  }

  function has(k) { return Object.prototype.hasOwnProperty.call(DICT, k); }

  // أنماط فيها أرقام (مش ينفع تتحط في القاموس)
  var PATTERNS = [
    [/^(\d+) min$/, function (m) { return m[1] + ' دقيقة'; }],
    [/^(\d+) min · (.+)$/, function (m) { return m[1] + ' دقيقة · ' + esc(m[2]); }],
    [/^(\d+) min read$/, function (m) { return 'قراءة ' + m[1] + ' دقائق'; }],
    [/^(\d+) hours?$/, function (m) { return plural(+m[1], 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة'); }],
    [/^(\d+) points$/, function (m) { return plural(+m[1], 'نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة'); }],
    [/^HTML basics · Lesson (\d+) of$/, function (m) { return 'أساسيات HTML · الدرس ' + m[1] + ' من'; }],
    [/^(\d+) challenges? completed$/, function (m) {
      var n = +m[1];
      return n === 0 ? 'لم يتم إنجاز أي تحدٍّ بعد' : 'تم إنجاز ' + plural(n, 'تحدٍّ واحد', 'تحديين', 'تحديات', 'تحديًا');
    }],
    [/^Code editor · (Challenge|HTML)$/, function (m) { return 'محرر الأكواد · ' + (m[1] === 'HTML' ? 'HTML' : 'تحدٍّ'); }],
    [/^Challenge: (.+)$/, function (m) { var t = lookup(m[1]); return 'التحدي: ' + (t !== null ? t : esc(m[1])); }],
    [/^Your total: (\d+) points$/, function (m) {
      return 'إجمالي نقاطك: ' + plural(+m[1], 'نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة');
    }],
    [/^You already earned these points before\. Your total: (\d+) points$/, function (m) {
      return 'لقد حصلت على هذه النقاط من قبل. إجمالي نقاطك: ' + plural(+m[1], 'نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة');
    }],
    [/^Your rank: #(\d+) · (\d+) points\. (.+)$/, function (m) {
      var rest = lookup(m[3]);
      return 'ترتيبك: <strong>#' + m[1] + '</strong> · ' +
        plural(+m[2], 'نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة') + '. ' + (rest !== null ? rest : esc(m[3]));
    }],
    [/^Earn (\d+) more points to reach #(\d+)\. You can do it!$/, function (m) {
      return 'اكسب ' + plural(+m[1], 'نقطة واحدة', 'نقطتين', 'نقاط', 'نقطة') + ' إضافية لتصل إلى المركز #' + m[2] + '. تقدر تعملها!';
    }]
  ];

  // بيرجّع الترجمة (HTML) أو null لو مفيش
  function lookup(key) {
    if (has(key)) return DICT[key];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = key.match(PATTERNS[i][0]);
      if (m) return PATTERNS[i][1](m);
    }
    return null;
  }

  function isLeaf(el) {
    var c = el.children;
    for (var i = 0; i < c.length; i++) {
      if (!INLINE[c[i].tagName.toLowerCase()]) return false;
    }
    return !el.querySelector('[data-lessons],[data-points]');
  }

  function translateText(node) {
    var raw = node.nodeValue;
    var key = norm(raw);
    if (!key || NOISE.test(key)) return;
    var t = lookup(key);
    if (t === null) return;
    node.nodeValue = raw.match(/^\s*/)[0] + plain(t) + raw.match(/\s*$/)[0];
  }

  function walk(el) {
    if (!el || el.nodeType !== 1) return;
    var tag = el.tagName.toLowerCase();

    for (var a = 0; a < ATTRS.length; a++) {
      var v = el.getAttribute(ATTRS[a]);
      if (v) {
        var key = norm(v);
        if (key && !NOISE.test(key)) {
          var t = lookup(key);
          if (t !== null) el.setAttribute(ATTRS[a], plain(t));
        }
      }
    }

    if (SKIP[tag] || INLINE[tag] || el.id === 'console') return;

    if (tag !== 'body' && isLeaf(el)) {
      var k = norm(el.textContent);
      if (k && !NOISE.test(k)) {
        var tr = lookup(k);
        if (tr !== null) el.innerHTML = tr;
      }
      return;
    }

    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) translateText(n);
      else if (n.nodeType === 1) walk(n);
    }
  }

  function translateTitle() {
    var parts = document.title.split(' | ');
    var t = lookup(norm(parts[0]));
    if (t !== null) {
      parts[0] = plain(t);
      document.title = parts.join(' | ');
    }
  }

  // ===== زرار تبديل اللغة =====
  function setLang(l) {
    try { localStorage.setItem(KEY, l); } catch (e) {}
    window.location.reload();
  }

  function setupButton() {
    var btn = document.querySelector('.app-lang') || document.getElementById('lang-toggle');
    if (!btn) {
      var bar = document.querySelector('.navbar, .topbar');
      if (!bar) return;
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'lang-toggle';
      btn.className = bar.classList.contains('topbar') ? 'btn btn-ghost' : 'app-lang';
      var spacer = bar.querySelector('.spacer');
      if (spacer && spacer.nextSibling) bar.insertBefore(btn, spacer.nextSibling);
      else bar.appendChild(btn);
    }
    if (lang === 'ar') {
      btn.textContent = 'English';
      btn.setAttribute('lang', 'en');
      btn.setAttribute('title', 'التبديل إلى الإنجليزية');
    } else {
      btn.textContent = 'عربي';
      btn.setAttribute('lang', 'ar');
      btn.setAttribute('title', 'Switch to Arabic');
    }
    btn.addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });
  }

  // ===== تطبيق الترجمة + متابعة أي نص بيتضاف بعد كده بالـ JavaScript =====
  var observer = null;

  function observe() {
    observer.observe(document.body, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  function startObserver() {
    observer = new MutationObserver(function (records) {
      observer.disconnect();
      var seen = [];
      records.forEach(function (r) {
        var el = r.type === 'characterData' ? r.target.parentNode : r.target;
        while (el && el.nodeType === 1 && INLINE[el.tagName.toLowerCase()] && el.parentNode) el = el.parentNode;
        if (!el || el.nodeType !== 1 || seen.indexOf(el) !== -1) return;
        seen.push(el);
        walk(el);
      });
      observe();
    });
    observe();
  }

  function init() {
    setupButton();
    if (lang !== 'ar') return;
    translateTitle();
    walk(document.body);
    startObserver();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.JuniorLang = {
    lang: lang,
    set: setLang,
    // ترجمة نص من الكود (للرسائل زي confirm)
    t: function (en) {
      if (lang !== 'ar') return en;
      var t = lookup(norm(en));
      return t === null ? en : plain(t);
    }
  };
})();
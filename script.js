/* ==========================================================================
   ENGLISH LIFE - COMPLETE APPLICATION LOGIC (script.js)
   Includes: 3 Languages (UZ/EN/RU), Light/Dark Theme, Auth (Register/Login/Profile),
   20 Courses, 10 Teachers, Schedule, 40-Question Interactive Test, Results, 10 Blogs
   ========================================================================== */

$(document).ready(function () {

    // ----------------------------------------------------------------------
    // 1. IMAGE FALLBACK PROTECTION
    // ----------------------------------------------------------------------
    const FALLBACK_IMG = "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80";

    function attachImageFallbacks() {
        $("img").off("error").on("error", function () {
            if ($(this).attr("src") !== FALLBACK_IMG) {
                $(this).attr("src", FALLBACK_IMG);
            }
        });
    }

    // ----------------------------------------------------------------------
    // 2. TRANSLATION DICTIONARY (O'ZBEK, ENGLISH, РУССКИЙ)
    // ----------------------------------------------------------------------
    const i18nData = {
        uz: {
            brand_sub: "TIL AKADEMIYASI",
            nav_home: "Bosh sahifa",
            nav_about: "Biz haqimizda",
            nav_courses: "Kurslar",
            nav_teachers: "O‘qituvchilar",
            nav_schedule: "Dars jadvali",
            nav_test: "Online test",
            nav_results: "Natijalar",
            nav_blog: "Blog",
            nav_contact: "Aloqa",
            nav_login: "Kirish",
            nav_register: "Ro‘yxatdan o‘tish",
            nav_profile: "Mening profilim",
            nav_logout: "Chiqish",

            hero_badge: "#1 Zamonaviy Ingliz Tili Akademiyasi",
            hero_title: "Kelajagingiz eshiklarini <span>ENGLISH LIFE</span> bilan oching!",
            hero_desc: "Xalqaro IELTS 8.5+ va CEFR C1/C2 darajasidagi tajribali ustozlar, innovatsion metodika va kafolatlangan natija. Noldan professional darajagacha biz bilan o‘rganing!",
            hero_btn_courses: "Kurslarni ko‘rish",
            hero_btn_test: "Bepul daraja testi",
            hero_stat_1: "Maksimal IELTS",
            hero_stat_2: "Muvaffaqiyat",
            hero_stat_3: "Maxsus kurslar",
            hero_float_1: "Rasmiy tayyorlov markazi",
            hero_float_2: "Mamnun bitiruvchilar",

            about_badge: "BIZ HAQIMIZDA",
            about_title: "Nima uchun aynan ENGLISH LIFE o‘quv markazi?",
            about_history: "<strong>ENGLISH LIFE</strong> 2018-yilda tashkil etilgan bo‘lib, qisqa vaqt ichida minglab yoshlarning xalqaro universitetlarga kirishi va ingliz tilida erkin muloqot qilishiga yo‘l ochdi. Bizning maqsadimiz — har bir o‘quvchiga individual yondashuv asosida sifatli va zamonaviy ta’lim berish.",
            about_exp_years: "Yillik Tajriba",
            about_feat_1_title: "Tajribali o‘qituvchilar",
            about_feat_1_desc: "IELTS 8.0 - 9.0 va CELTA sertifikatiga ega ustozlar.",
            about_feat_2_title: "Zamonaviy ta’lim",
            about_feat_2_desc: "Oxford va Cambridge interaktiv dasturlari asosida.",
            about_feat_3_title: "Maqsad va vazifalar",
            about_feat_3_desc: "Til to‘sig‘ini yo‘qotish va yuqori xalqaro ballar olish.",
            about_feat_4_title: "O‘quvchilar yutuqlari",
            about_feat_4_desc: "1200+ dan ortiq IELTS 7.0+ va CEFR C1 egalari.",
            about_cta: "Bepul sinov darsiga yozilish",
            stat_students: "O‘quvchilar soni",
            stat_teachers: "O‘qituvchilar soni",
            stat_courses: "Kurslar soni",
            stat_graduates: "Bitiruvchilar soni",

            courses_badge: "O‘QUV DASTURLARI",
            courses_title: "Barcha Ingliz Tili Kurslarimiz",
            courses_desc: "Har bir yosh va bilim darajasi uchun maxsus ishlab chiqilgan 20 ta mukammal o‘quv kursidan o‘zingizga mosini tanlang.",
            filter_all: "Barchasi (20)",
            filter_general: "General & Darajalar",
            filter_exam: "IELTS & CEFR",
            filter_skills: "Skills & Speaking",
            filter_special: "Bolalar, Biznes & Pro",
            search_course_placeholder: "Kurs nomini qidiring...",
            btn_details: "Batafsil",
            btn_enroll: "Kursga yozilish",
            lbl_duration: "Davomiyligi",
            lbl_weekly: "Haftada",
            lbl_lessons: "dars",
            lbl_month: "/ oy",

            teachers_badge: "PROFESSIONAL JAMOA",
            teachers_title: "Bizning Tajribali O‘qituvchilarimiz",
            teachers_desc: "Xalqaro sertifikatlarga ega, ko‘p yillik pedagogik tajribali va o‘z ishining haqiqiy ustalari bilan tanishing.",
            lbl_exp: "Tajriba",
            lbl_teaches: "Kurslar",

            schedule_badge: "QULAY VAQT VA FORMAT",
            schedule_title: "Darslar Jadvali (Online va Offline)",
            schedule_desc: "O‘zingizga qulay vaqt va formatdagi (markazda offline yoki masofaviy online) guruhlarni tanlang va joy band qiling.",
            sched_all: "Barcha guruhlar",
            sched_offline: "Offline (Markazda)",
            sched_online: "Online (Zoom/Platforma)",
            th_course: "Kurs nomi",
            th_teacher: "O‘qituvchi",
            th_days: "Dars kunlari",
            th_time: "Boshlanish vaqti",
            th_duration: "Davomiyligi",
            th_group: "Guruh nomi",
            th_format: "Dars turi",
            th_action: "Amal",

            test_badge: "INTERAKTIV SINOV",
            test_title: "Online Ingliz Tili Daraja Testi",
            test_desc: "4 ta yo‘nalishdan birini tanlang, 10 ta savolga javob bering va o‘z darajangiz hamda mos kurs tavsiyasini darhol bilib oling!",
            test_grammar_desc: "Zamonlar, artikllar, modal fe’llar va murakkab grammatik konstruksiyalar bo‘yicha 10 ta savol.",
            test_vocab_desc: "So‘z boyligi, sinonimlar, idiomalar va akademik iboralar bo‘yicha 10 ta savol.",
            test_reading_desc: "Matnlarni tushunish, tahlil qilish va asosiy g‘oyani topishga qaratilgan 10 ta savol.",
            test_listening_desc: "Audio dialog va nutqlarni eshitib tushunish (audio ssenariy + ovozli o‘qish) bo‘yicha 10 ta savol.",
            btn_start_test: "Testni boshlash",
            btn_exit_test: "Chiqish",
            btn_listen_audio: "Audioni tinglash",
            btn_prev: "Oldingi savol",
            btn_next: "Keyingi savol",
            btn_finish: "Testni yakunlash",
            test_result_title: "Test Natijangiz Tayyor!",
            res_percent: "Natija foizi",
            res_correct: "To‘g‘ri javob",
            res_wrong: "Noto‘g‘ri javob",
            btn_enroll_now: "Kursga yozilish",
            res_review_title: "Savollar tahlili:",
            btn_retake: "Testni qayta ishlash",
            btn_other_test: "Boshqa test tanlash",

            results_badge: "FAXRLI BITIRUVCHILAR",
            results_title: "O‘quvchilarimizning Yuqori Natijalari",
            results_desc: "ENGLISH LIFE o‘quvchilari tomonidan qo‘lga kiritilgan haqiqiy xalqaro IELTS va CEFR sertifikatlari.",

            blog_badge: "FOYDALI RESURSLAR",
            blog_title: "Blog va Foydali Maslahatlar",
            blog_desc: "Ingliz tilini tez o‘rganish, IELTS sirlari, grammatika va so‘z boyligini oshirish bo‘yicha 10 ta foydali maqola.",
            btn_read_more: "Batafsil o‘qish",

            contact_badge: "BOG‘LANISH",
            contact_title: "Biz Bilan Aloqaga Chiqing",
            contact_desc: "Savollaringiz bormi? Bizga xabar qoldiring yoki markazimizga tashrif buyuring. Mutaxassislarimiz sizga bajonidil yordam berishadi.",
            contact_info_title: "Aloqa ma’lumotlari",
            contact_address_lbl: "Manzilimiz:",
            contact_address_val: "Toshkent shahri, Amir Temur shoh ko‘chasi, 108-uy (Bodomzor metro yonida)",
            contact_phone_lbl: "Telefon raqamlar:",
            contact_hours_lbl: "Ish vaqti:",
            contact_hours_val: "Dushanba – Shanba: 08:00 dan 21:00 gacha",
            contact_socials_lbl: "Ijtimoiy tarmoqlarimiz:",
            contact_form_title: "Xabar yuborish",
            form_name: "Ismingiz *",
            form_phone: "Telefon raqamingiz *",
            form_subject: "Mavzu",
            form_message: "Xabaringiz *",
            btn_send_msg: "Xabarni yuborish",

            footer_desc: "ENGLISH LIFE — zamonaviy metodika, xalqaro darajadagi ustozlar va kafolatlangan natijalar maskani. Ingliz tilini biz bilan oson va samarali o‘rganing!",
            footer_links_title: "Bo‘limlar",
            footer_courses_title: "Mashhur kurslar",
            footer_contact_title: "Tezkor aloqa",
            footer_rights: "Barcha huquqlar himoyalangan.",

            reg_modal_title: "Ro‘yxatdan o‘tish",
            reg_firstname: "Ism *",
            reg_lastname: "Familiya *",
            reg_phone: "Telefon raqam *",
            reg_email: "Email *",
            reg_age: "Yosh *",
            reg_level: "Ingliz tili darajasi *",
            reg_password: "Parol *",
            reg_confirm_password: "Parolni tasdiqlash *",
            btn_register_submit: "Ro‘yxatdan o‘tish",
            have_account: "Allaqachon hisobingiz bormi?",
            login_modal_title: "Shaxsiy kabinetga kirish",
            login_identifier: "Telefon raqam yoki Email *",
            btn_login_submit: "Kirish",
            no_account: "Hisobingiz yo‘qmi?",
            profile_modal_title: "O‘quvchi Profili",
            prof_enrolled_courses: "Yozilgan kurslarim:",
            prof_test_history: "Oxirgi test natijalarim:",
            enroll_modal_title: "Kursga yozilish",
            enroll_selected_course: "Tanlangan kurs *",
            enroll_format: "Dars turi *",
            enroll_comment: "Izoh (ixtiyoriy)",
            btn_submit_enroll: "Arizani yuborish",
            btn_close: "Yopish"
        },
        en: {
            brand_sub: "LANGUAGE ACADEMY",
            nav_home: "Home",
            nav_about: "About Us",
            nav_courses: "Courses",
            nav_teachers: "Teachers",
            nav_schedule: "Schedule",
            nav_test: "Online Test",
            nav_results: "Results",
            nav_blog: "Blog",
            nav_contact: "Contact",
            nav_login: "Login",
            nav_register: "Sign Up",
            nav_profile: "My Profile",
            nav_logout: "Logout",

            hero_badge: "#1 Modern English Language Academy",
            hero_title: "Unlock the doors to your future with <span>ENGLISH LIFE</span>!",
            hero_desc: "Experienced instructors with IELTS 8.5+ and CEFR C1/C2, innovative methodology, and guaranteed results. Learn from scratch to mastery with us!",
            hero_btn_courses: "Explore Courses",
            hero_btn_test: "Free Level Test",
            hero_stat_1: "Highest IELTS",
            hero_stat_2: "Success Rate",
            hero_stat_3: "Specialized Courses",
            hero_float_1: "Official Prep Center",
            hero_float_2: "Happy Graduates",

            about_badge: "ABOUT US",
            about_title: "Why choose ENGLISH LIFE Academy?",
            about_history: "Founded in 2018, <strong>ENGLISH LIFE</strong> has helped thousands of students enter top international universities and speak English fluently. Our mission is to deliver high-quality modern education tailored to every learner.",
            about_exp_years: "Years Experience",
            about_feat_1_title: "Expert Teachers",
            about_feat_1_desc: "Instructors certified with IELTS 8.0 - 9.0 and CELTA.",
            about_feat_2_title: "Modern Education",
            about_feat_2_desc: "Based on interactive Oxford and Cambridge programs.",
            about_feat_3_title: "Goals & Mission",
            about_feat_3_desc: "Overcoming language barriers and achieving top exam scores.",
            about_feat_4_title: "Student Achievements",
            about_feat_4_desc: "Over 1,200+ holders of IELTS 7.0+ and CEFR C1.",
            about_cta: "Book a Free Trial Lesson",
            stat_students: "Active Students",
            stat_teachers: "Expert Teachers",
            stat_courses: "Total Courses",
            stat_graduates: "Graduates",

            courses_badge: "ACADEMIC PROGRAMS",
            courses_title: "All Our English Courses",
            courses_desc: "Choose the perfect fit from 20 comprehensive English courses designed for every age and proficiency level.",
            filter_all: "All Courses (20)",
            filter_general: "General & Levels",
            filter_exam: "IELTS & CEFR",
            filter_skills: "Skills & Speaking",
            filter_special: "Kids, Business & Pro",
            search_course_placeholder: "Search course name...",
            btn_details: "Details",
            btn_enroll: "Enroll Now",
            lbl_duration: "Duration",
            lbl_weekly: "Weekly",
            lbl_lessons: "lessons",
            lbl_month: "/ mo",

            teachers_badge: "PROFESSIONAL TEAM",
            teachers_title: "Meet Our Experienced Teachers",
            teachers_desc: "Learn from internationally certified educators with years of teaching excellence.",
            lbl_exp: "Experience",
            lbl_teaches: "Courses",

            schedule_badge: "FLEXIBLE TIME & FORMAT",
            schedule_title: "Class Schedule (Online & Offline)",
            schedule_desc: "Pick a convenient time and format (in-center offline or live online) and reserve your seat today.",
            sched_all: "All Groups",
            sched_offline: "Offline (In-Center)",
            sched_online: "Online (Zoom/Live)",
            th_course: "Course Name",
            th_teacher: "Teacher",
            th_days: "Days",
            th_time: "Start Time",
            th_duration: "Duration",
            th_group: "Group",
            th_format: "Format",
            th_action: "Action",

            test_badge: "INTERACTIVE ASSESSMENT",
            test_title: "Online English Level Test",
            test_desc: "Select one of the 4 sections, answer 10 questions, and instantly discover your level and recommended course!",
            test_grammar_desc: "10 questions covering tenses, articles, modals, and complex grammatical structures.",
            test_vocab_desc: "10 questions testing vocabulary depth, synonyms, idioms, and academic expressions.",
            test_reading_desc: "10 questions focused on reading comprehension, analysis, and identifying main ideas.",
            test_listening_desc: "10 questions evaluating audio dialogue comprehension with voice playback.",
            btn_start_test: "Start Test",
            btn_exit_test: "Exit",
            btn_listen_audio: "Listen Audio",
            btn_prev: "Previous",
            btn_next: "Next Question",
            btn_finish: "Finish Test",
            test_result_title: "Your Test Results Are Ready!",
            res_percent: "Score Percentage",
            res_correct: "Correct Answers",
            res_wrong: "Wrong Answers",
            btn_enroll_now: "Enroll in Course",
            res_review_title: "Answer Review:",
            btn_retake: "Retake Test",
            btn_other_test: "Choose Another Test",

            results_badge: "HALL OF FAME",
            results_title: "Our Students' Top Results",
            results_desc: "Verified international IELTS and CEFR certificates achieved by ENGLISH LIFE students.",

            blog_badge: "USEFUL RESOURCES",
            blog_title: "Blog & Learning Tips",
            blog_desc: "10 expert articles on fast English learning, IELTS strategies, grammar rules, and vocabulary building.",
            btn_read_more: "Read More",

            contact_badge: "GET IN TOUCH",
            contact_title: "Contact Us",
            contact_desc: "Have questions? Leave us a message or visit our campus. Our team will gladly assist you.",
            contact_info_title: "Contact Information",
            contact_address_lbl: "Our Address:",
            contact_address_val: "108 Amir Temur Avenue, Tashkent (Near Bodomzor Metro)",
            contact_phone_lbl: "Phone Numbers:",
            contact_hours_lbl: "Working Hours:",
            contact_hours_val: "Monday – Saturday: 08:00 AM to 09:00 PM",
            contact_socials_lbl: "Follow Us:",
            contact_form_title: "Send a Message",
            form_name: "Your Name *",
            form_phone: "Phone Number *",
            form_subject: "Subject",
            form_message: "Your Message *",
            btn_send_msg: "Send Message",

            footer_desc: "ENGLISH LIFE — a hub of modern methodology, internationally certified instructors, and guaranteed results. Master English effectively with us!",
            footer_links_title: "Quick Links",
            footer_courses_title: "Popular Courses",
            footer_contact_title: "Quick Contact",
            footer_rights: "All rights reserved.",

            reg_modal_title: "Create an Account",
            reg_firstname: "First Name *",
            reg_lastname: "Last Name *",
            reg_phone: "Phone Number *",
            reg_email: "Email *",
            reg_age: "Age *",
            reg_level: "English Level *",
            reg_password: "Password *",
            reg_confirm_password: "Confirm Password *",
            btn_register_submit: "Register",
            have_account: "Already have an account?",
            login_modal_title: "Login to Student Portal",
            login_identifier: "Phone Number or Email *",
            btn_login_submit: "Login",
            no_account: "Don't have an account?",
            profile_modal_title: "Student Profile",
            prof_enrolled_courses: "My Enrolled Courses:",
            prof_test_history: "Recent Test Results:",
            enroll_modal_title: "Course Enrollment",
            enroll_selected_course: "Selected Course *",
            enroll_format: "Class Format *",
            enroll_comment: "Comment (optional)",
            btn_submit_enroll: "Submit Application",
            btn_close: "Close"
        },
        ru: {
            brand_sub: "ЯЗЫКОВАЯ АКАДЕМИЯ",
            nav_home: "Главная",
            nav_about: "О нас",
            nav_courses: "Курсы",
            nav_teachers: "Учителя",
            nav_schedule: "Расписание",
            nav_test: "Онлайн тест",
            nav_results: "Результаты",
            nav_blog: "Блог",
            nav_contact: "Контакты",
            nav_login: "Войти",
            nav_register: "Регистрация",
            nav_profile: "Мой профиль",
            nav_logout: "Выйти",

            hero_badge: "#1 Современная Академия Английского Языка",
            hero_title: "Откройте двери в будущее вместе с <span>ENGLISH LIFE</span>!",
            hero_desc: "Опытные преподаватели с IELTS 8.5+ и CEFR C1/C2, инновационная методика и гарантированный результат. Изучайте английский с нуля до профи!",
            hero_btn_courses: "Смотреть курсы",
            hero_btn_test: "Бесплатный тест",
            hero_stat_1: "Макс. IELTS",
            hero_stat_2: "Успешность",
            hero_stat_3: "Спец. курсов",
            hero_float_1: "Официальный центр",
            hero_float_2: "Довольных выпускников",

            about_badge: "О НАС",
            about_title: "Почему выбирают учебный центр ENGLISH LIFE?",
            about_history: "Основанный в 2018 году, центр <strong>ENGLISH LIFE</strong> помог тысячам студентов поступить в международные вузы и свободно заговорить на английском. Наша цель — качественное современное образование с индивидуальным подходом.",
            about_exp_years: "Лет Опыта",
            about_feat_1_title: "Опытные учителя",
            about_feat_1_desc: "Преподаватели с сертификатами IELTS 8.0 - 9.0 и CELTA.",
            about_feat_2_title: "Современное обучение",
            about_feat_2_desc: "На основе интерактивных программ Oxford и Cambridge.",
            about_feat_3_title: "Цели и задачи",
            about_feat_3_desc: "Преодоление языкового барьера и высокие баллы на экзаменах.",
            about_feat_4_title: "Успехи учеников",
            about_feat_4_desc: "Более 1200+ обладателей IELTS 7.0+ и CEFR C1.",
            about_cta: "Записаться на пробный урок",
            stat_students: "Учеников",
            stat_teachers: "Учителей",
            stat_courses: "Курсов",
            stat_graduates: "Выпускников",

            courses_badge: "УЧЕБНЫЕ ПРОГРАММЫ",
            courses_title: "Все Наши Курсы Английского Языка",
            courses_desc: "Выберите подходящую программу из 20 специализированных курсов для любого возраста и уровня знаний.",
            filter_all: "Все курсы (20)",
            filter_general: "Общий и Уровни",
            filter_exam: "IELTS и CEFR",
            filter_skills: "Навыки и Разговорный",
            filter_special: "Дети, Бизнес и Профи",
            search_course_placeholder: "Поиск названия курса...",
            btn_details: "Подробнее",
            btn_enroll: "Записаться",
            lbl_duration: "Длительность",
            lbl_weekly: "В неделю",
            lbl_lessons: "уроков",
            lbl_month: "/ мес",

            teachers_badge: "ПРОФЕССИОНАЛЬНАЯ КОМАНДА",
            teachers_title: "Наши Опытные Преподаватели",
            teachers_desc: "Познакомьтесь с сертифицированными специалистами с многолетним опытом преподавания.",
            lbl_exp: "Опыт",
            lbl_teaches: "Курсы",

            schedule_badge: "УДОБНОЕ ВРЕМЯ И ФОРМАТ",
            schedule_title: "Расписание Занятий (Online и Offline)",
            schedule_desc: "Выберите удобное время и формат обучения (офлайн в центре или онлайн в Zoom) и забронируйте место.",
            sched_all: "Все группы",
            sched_offline: "Offline (В центре)",
            sched_online: "Online (Zoom/Платформа)",
            th_course: "Название курса",
            th_teacher: "Преподаватель",
            th_days: "Дни занятий",
            th_time: "Время начала",
            th_duration: "Длительность",
            th_group: "Группа",
            th_format: "Формат",
            th_action: "Действие",

            test_badge: "ИНТЕРАКТИВНЫЙ ТЕСТ",
            test_title: "Онлайн Тест на Уровень Английского",
            test_desc: "Выберите одно из 4 направлений, ответьте на 10 вопросов и мгновенно узнайте свой уровень и рекомендацию!",
            test_grammar_desc: "10 вопросов по временам, артиклям, модальным глаголам и сложной грамматике.",
            test_vocab_desc: "10 вопросов на словарный запас, синонимы, идиомы и академическую лексику.",
            test_reading_desc: "10 вопросов на понимание текста, анализ и поиск главной мысли.",
            test_listening_desc: "10 вопросов на восприятие речи на слух с озвучиванием диалогов.",
            btn_start_test: "Начать тест",
            btn_exit_test: "Выйти",
            btn_listen_audio: "Слушать аудио",
            btn_prev: "Назад",
            btn_next: "Следующий вопрос",
            btn_finish: "Завершить тест",
            test_result_title: "Ваши Результаты Готовы!",
            res_percent: "Процент",
            res_correct: "Правильных",
            res_wrong: "Ошибок",
            btn_enroll_now: "Записаться на курс",
            res_review_title: "Разбор ответов:",
            btn_retake: "Пройти заново",
            btn_other_test: "Выбрать другой тест",

            results_badge: "ДОСКА ПОЧЕТА",
            results_title: "Высокие Результаты Наших Учеников",
            results_desc: "Реальные международные сертификаты IELTS и CEFR, полученные студентами ENGLISH LIFE.",

            blog_badge: "ПОЛЕЗНЫЕ РЕСУРСЫ",
            blog_title: "Блог и Полезные Советы",
            blog_desc: "10 полезных статей о быстром изучении английского, секретах IELTS, грамматике и лексике.",
            btn_read_more: "Читать далее",

            contact_badge: "СВЯЗАТЬСЯ С НАМИ",
            contact_title: "Контакты",
            contact_desc: "Есть вопросы? Оставьте сообщение или посетите наш центр. Наши специалисты с радостью помогут вам.",
            contact_info_title: "Контактная информация",
            contact_address_lbl: "Наш адрес:",
            contact_address_val: "г. Ташкент, проспект Амира Темура, 108 (рядом с метро Бодомзор)",
            contact_phone_lbl: "Телефоны:",
            contact_hours_lbl: "Режим работы:",
            contact_hours_val: "Понедельник – Суббота: с 08:00 до 21:00",
            contact_socials_lbl: "Мы в соцсетях:",
            contact_form_title: "Отправить сообщение",
            form_name: "Ваше имя *",
            form_phone: "Номер телефона *",
            form_subject: "Тема",
            form_message: "Ваше сообщение *",
            btn_send_msg: "Отправить сообщение",

            footer_desc: "ENGLISH LIFE — центр современных методик, сертифицированных преподавателей и гарантированных результатов!",
            footer_links_title: "Разделы",
            footer_courses_title: "Популярные курсы",
            footer_contact_title: "Быстрая связь",
            footer_rights: "Все права защищены.",

            reg_modal_title: "Регистрация",
            reg_firstname: "Имя *",
            reg_lastname: "Фамилия *",
            reg_phone: "Номер телефона *",
            reg_email: "Email *",
            reg_age: "Возраст *",
            reg_level: "Уровень английского *",
            reg_password: "Пароль *",
            reg_confirm_password: "Подтвердите пароль *",
            btn_register_submit: "Зарегистрироваться",
            have_account: "Уже есть аккаунт?",
            login_modal_title: "Вход в личный кабинет",
            login_identifier: "Телефон или Email *",
            btn_login_submit: "Войти",
            no_account: "Нет аккаунта?",
            profile_modal_title: "Профиль ученика",
            prof_enrolled_courses: "Мои курсы:",
            prof_test_history: "Последние результаты тестов:",
            enroll_modal_title: "Запись на курс",
            enroll_selected_course: "Выбранный курс *",
            enroll_format: "Формат обучения *",
            enroll_comment: "Комментарий (необязательно)",
            btn_submit_enroll: "Отправить заявку",
            btn_close: "Закрыть"
        }
    };

    let currentLang = localStorage.getItem("el_lang") || "uz";

    function applyTranslations(lang) {
        currentLang = lang;
        localStorage.setItem("el_lang", lang);
        $("#languageSelector").val(lang);

        $("[data-i18n]").each(function () {
            const key = $(this).data("i18n");
            if (i18nData[lang] && i18nData[lang][key]) {
                $(this).html(i18nData[lang][key]);
            }
        });

        $("[data-i18n-placeholder]").each(function () {
            const key = $(this).data("i18n-placeholder");
            if (i18nData[lang] && i18nData[lang][key]) {
                $(this).attr("placeholder", i18nData[lang][key]);
            }
        });

        renderCourses();
        renderTeachers();
        renderSchedule();
        renderStudentResults();
        renderBlog();
    }

    $("#languageSelector").on("change", function () {
        applyTranslations($(this).val());
        showToast("Til o'zgartirildi / Language updated", "info");
    });

    // ----------------------------------------------------------------------
    // 3. DARK / LIGHT THEME TOGGLE
    // ----------------------------------------------------------------------
    let currentTheme = localStorage.getItem("el_theme") || "light";

    function applyTheme(theme) {
        currentTheme = theme;
        localStorage.setItem("el_theme", theme);
        $("html").attr("data-theme", theme);
        if (theme === "dark") {
            $("#themeIcon").removeClass("fa-moon").addClass("fa-sun text-warning");
        } else {
            $("#themeIcon").removeClass("fa-sun text-warning").addClass("fa-moon");
        }
    }

    applyTheme(currentTheme);

    $("#themeToggleBtn").on("click", function () {
        const nextTheme = currentTheme === "light" ? "dark" : "light";
        applyTheme(nextTheme);
    });

    // ----------------------------------------------------------------------
    // 4. DATA: 20 DISTINCT ENGLISH COURSES
    // ----------------------------------------------------------------------
    const coursesData = [
        {
            id: 1, title: "Beginner A1", category: "general", level: "A1", duration: "3 oy", weekly: 3, price: "450,000 UZS",
            img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Ingliz tilini mutlaqo noldan o‘rganuvchilar uchun alifbo, asosiy so‘zlar va kundalik iboralar kursi.", en: "For complete beginners: alphabet, core vocabulary, and everyday expressions.", ru: "Для начинающих с нуля: алфавит, базовая лексика и повседневные фразы." },
            syllabus: ["Alphabet & Phonetics", "Present Simple & To Be", "Daily Routines & Introductions", "Basic Listening & Reading"]
        },
        {
            id: 2, title: "Elementary A2", category: "general", level: "A2", duration: "3 oy", weekly: 3, price: "480,000 UZS",
            img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Oddiy suhbatlar qurish, o‘tgan va kelasi zamonlarda erkin fikr bildirish ko‘nikmasini shakllantiradi.", en: "Build ability to hold simple conversations and express past/future events.", ru: "Формирование навыков простых диалогов и общения в прошедшем и будущем времени." },
            syllabus: ["Past Simple & Future Forms", "Travel & Shopping Dialogues", "1,200+ Essential Words", "Short Story Comprehension"]
        },
        {
            id: 3, title: "Pre-Intermediate", category: "general", level: "A2+", duration: "3 oy", weekly: 3, price: "520,000 UZS",
            img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Til to‘sig‘ini yengish va grammatik poydevorni mustahkamlash uchun ko‘prik vazifasini o‘tovchi kurs.", en: "A bridge course to overcome language barriers and solidify core grammar.", ru: "Переходный курс для преодоления языкового барьера и укрепления грамматики." },
            syllabus: ["Present Perfect vs Past Simple", "Modal Verbs & Conditionals", "Active Speaking Debates", "Paragraph Writing"]
        },
        {
            id: 4, title: "Intermediate B1", category: "general", level: "B1", duration: "4 oy", weekly: 3, price: "550,000 UZS",
            img: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Mustaqil muloqot qilish, murakkab mavzularda bahslashish va IELTS tayyorloviga zamin yaratish.", en: "Independent communication, debating complex topics, and pre-IELTS foundation.", ru: "Самостоятельное общение, дискуссии на сложные темы и база для IELTS." },
            syllabus: ["Passive Voice & Reported Speech", "2,500+ Active Vocabulary", "Essay Structuring", "Fluency Workshops"]
        },
        {
            id: 5, title: "Upper-Intermediate B2", category: "general", level: "B2", duration: "4 oy", weekly: 3, price: "600,000 UZS",
            img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Ravon va tabiiy nutq, akademik matnlar tahlili va yuqori darajadagi grammatik aniqlik kursi.", en: "Fluent natural speech, academic text analysis, and high grammatical accuracy.", ru: "Беглая естественная речь, анализ академических текстов и точная грамматика." },
            syllabus: ["Mixed Conditionals & Inversion", "Idioms & Phrasal Verbs", "Critical Reading", "Formal & Informal Writing"]
        },
        {
            id: 6, title: "Advanced C1", category: "general", level: "C1", duration: "4 oy", weekly: 3, price: "680,000 UZS",
            img: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Ona tili sohiblariga yaqin darajada erkin muloqot, professional taqdimotlar va ilmiy tahlil kursi.", en: "Near-native fluency, professional presentations, and advanced discourse.", ru: "Свободное владение на уровне носителя, презентации и научный дискурс." },
            syllabus: ["Nuanced C1 Grammar", "Rhetoric & Public Speaking", "Academic Research Papers", "C1 Lexical Mastery"]
        },
        {
            id: 7, title: "IELTS Preparation", category: "exam", level: "IELTS 7.5+", duration: "3 oy", weekly: 4, price: "750,000 UZS",
            img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Listening, Reading, Writing va Speaking bo‘limlari bo‘yicha intensiv strategiyalar va haftalik Mock imtihonlar.", en: "Intensive strategies for all 4 IELTS modules plus weekly full Mock exams.", ru: "Интенсивные стратегии по всем 4 модулям IELTS и еженедельные Mock-экзамены." },
            syllabus: ["Writing Task 1 & Task 2 Mastery", "Reading True/False/Not Given Tactics", "Speaking Part 1-2-3 Mock", "Weekly Real Exam Simulations"]
        },
        {
            id: 8, title: "CEFR Preparation", category: "exam", level: "B2 / C1", duration: "3 oy", weekly: 4, price: "700,000 UZS",
            img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Milliy sertifikat (Multilevel B2/C1) imtihonidan yuqori ball olish uchun maxsus tayyorlov dasturi.", en: "Specialized preparation for the National Multilevel CEFR B2/C1 examination.", ru: "Специальная подготовка к национальному экзамену Multilevel CEFR B2/C1." },
            syllabus: ["Multilevel Listening & Reading", "Lexical Resource & Grammar", "Letter & Essay Writing", "Speaking Monologue Practice"]
        },
        {
            id: 9, title: "General English", category: "general", level: "A1 - C1", duration: "6 oy", weekly: 3, price: "500,000 UZS",
            img: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Barcha 4 ko‘nikmani (o‘qish, yozish, tinglash, gapirish) muvozanatli rivojlantiruvchi kompleks dastur.", en: "Comprehensive program balancing Reading, Writing, Listening, and Speaking.", ru: "Комплексная программа, развивающая все 4 языковых навыка в балансе." },
            syllabus: ["Oxford English File Curriculum", "Interactive Group Projects", "Weekly Progress Quizzing", "Free Sunday Speaking Club"]
        },
        {
            id: 10, title: "Speaking Club", category: "skills", level: "A2 - C1", duration: "2 oy", weekly: 3, price: "350,000 UZS",
            img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "100% ingliz tilidagi jonli debatlar, rol o‘yinlari va qiziqarli mavzular orqali erkin gapirish klubi.", en: "100% English live debates, role-plays, and engaging discussions for fluency.", ru: "Живые дебаты, ролевые игры и дискуссии на 100% английском для беглой речи." },
            syllabus: ["Oxford-Style Debates", "Real-Life Situational Roleplay", "Slang & Natural Idioms", "Confidence & Fluency Drills"]
        },
        {
            id: 11, title: "Grammar Course", category: "skills", level: "A1 - B2", duration: "2 oy", weekly: 3, price: "400,000 UZS",
            img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Ingliz tili grammatikasini sodda formulalar va amaliy mashqlar orqali mukammal o‘zlashtirish kursi.", en: "Master English grammar through clear formulas and intensive practice.", ru: "Освоение английской грамматики через понятные формулы и практику." },
            syllabus: ["All 12 English Tenses", "Articles, Prepositions & Clauses", "Error Correction Labs", "Grammar in Speaking"]
        },
        {
            id: 12, title: "English for Kids", category: "special", level: "6-12 yosh", duration: "6 oy", weekly: 3, price: "420,000 UZS",
            img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Bolajonlar uchun qiziqarli o‘yinlar, multfilmlar, qo‘shiqlar va interaktiv kartochkalar asosidagi darslar.", en: "Fun lessons for kids using games, cartoons, songs, and interactive flashcards.", ru: "Увлекательные уроки для детей с играми, мультфильмами и карточками." },
            syllabus: ["Phonics & Early Reading", "Interactive Educational Games", "Cartoon Storytelling", "Creative Speaking Tasks"]
        },
        {
            id: 13, title: "English for Teenagers", category: "special", level: "13-17 yosh", duration: "4 oy", weekly: 3, price: "480,000 UZS",
            img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Maktab o‘quvchilari va litsey talabalari uchun zamonaviy mavzular va xalqaro olimpiadalarga tayyorlov.", en: "Modern topics and olympiad/exam prep tailored for teenagers.", ru: "Современные темы и подготовка к экзаменам для подростков." },
            syllabus: ["Youth Culture & Tech Topics", "Pre-IELTS Foundation", "Team Presentations", "Digital Grammar Quests"]
        },
        {
            id: 14, title: "English for Adults", category: "special", level: "18+ yosh", duration: "4 oy", weekly: 3, price: "540,000 UZS",
            img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Ishlaydigan mutaxassislar va kattalar uchun kechki qulay guruhlarda amaliy muloqot kursi.", en: "Practical communication course in convenient evening groups for adults.", ru: "Практический разговорный курс в удобных вечерних группах для взрослых." },
            syllabus: ["Travel & International Networking", "Everyday Practical English", "Stress-Free Speaking Practice", "Flexible Evening Schedule"]
        },
        {
            id: 15, title: "Business English", category: "special", level: "B1 - C1", duration: "3 oy", weekly: 3, price: "650,000 UZS",
            img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Xalqaro muzokaralar, biznes yozishmalar, rezyume va intervyular uchun professional biznes ingliz tili.", en: "Professional English for international negotiations, emails, CVs, and interviews.", ru: "Деловой английский для переговоров, бизнес-переписки, резюме и интервью." },
            syllabus: ["Negotiation & Pitching", "Formal Business Emails", "Job Interview Mastery", "Corporate Vocabulary"]
        },
        {
            id: 16, title: "Academic English", category: "special", level: "B2 - C1", duration: "3 oy", weekly: 3, price: "650,000 UZS",
            img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Xorijiy universitetlarda o‘qish, ilmiy maqola yozish va akademik ma’ruzalarni tushunish kursi.", en: "For studying abroad: writing research papers and understanding lectures.", ru: "Для учебы за рубежом: написание научных работ и понимание лекций." },
            syllabus: ["Academic Essay & Citations", "Lecture Note-Taking", "Critical Thinking Seminars", "University Seminar Skills"]
        },
        {
            id: 17, title: "Pronunciation", category: "skills", level: "A2 - C1", duration: "1.5 oy", weekly: 3, price: "380,000 UZS",
            img: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "British va American aksentlar, to‘g‘ri talaffuz, intonatsiya va urg‘u ustida maxsus amaliy mashg‘ulotlar.", en: "Master British/American accents, clear articulation, stress, and intonation.", ru: "Постановка британского/американского произношения, интонации и ударения." },
            syllabus: ["IPA Phonetic Symbols", "Connected Speech & Linking", "Intonation & Sentence Stress", "Shadowing Technique"]
        },
        {
            id: 18, title: "Listening Course", category: "skills", level: "A2 - B2", duration: "2 oy", weekly: 3, price: "400,000 UZS",
            img: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Tezkor ingliz nutqini, podkastlar, filmlar va IELTS audio matnlarini qiynalmasdan tushunish kursi.", en: "Understand fast native speech, podcasts, movies, and IELTS audio effortlessly.", ru: "Понимание беглой речи носителей, подкастов, фильмов и аудио IELTS." },
            syllabus: ["Native Accent Decoding", "Podcast & News Analysis", "Note-Taking While Listening", "IELTS Listening Drills"]
        },
        {
            id: 19, title: "Writing Course", category: "skills", level: "B1 - C1", duration: "2 oy", weekly: 3, price: "450,000 UZS",
            img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Akademik esse, xatlar, hisobotlar va IELTS Writing Task 1/2 dan 7.5+ olish sirlari.", en: "Craft compelling essays, reports, and score 7.5+ in IELTS Writing.", ru: "Написание академических эссе, отчетов и секреты 7.5+ в IELTS Writing." },
            syllabus: ["Paragraph Cohesion & Coherence", "Graph & Data Description", "Argumentative Essays", "Individual Essay Feedback"]
        },
        {
            id: 20, title: "Intensive English", category: "general", level: "Tezkor", duration: "2 oy", weekly: 5, price: "820,000 UZS",
            img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80",
            desc: { uz: "Haftasiga 5 kunlik super-intensiv dastur! Qisqa muddat ichida 2 ta darajani zabt eting.", en: "5-days-a-week super-intensive program! Master 2 levels in record time.", ru: "Супер-интенсив 5 раз в неделю! Освойте 2 уровня в кратчайшие сроки." },
            syllabus: ["Daily 2-Hour Immersion", "Personal Mentor Support", "Weekly Level Assessments", "Fast-Track Fluency"]
        }
    ];

    function renderCourses() {
        const searchTerm = $("#courseSearchInput").val().toLowerCase().trim();
        const activeFilter = $(".filter-btn.active").data("filter") || "all";
        const $container = $("#coursesContainer");
        $container.empty();

        const filtered = coursesData.filter(c => {
            const matchesCat = activeFilter === "all" || c.category === activeFilter;
            const matchesSearch = c.title.toLowerCase().includes(searchTerm) || c.desc[currentLang].toLowerCase().includes(searchTerm);
            return matchesCat && matchesSearch;
        });

        if (filtered.length === 0) {
            $container.html(`<div class="col-12 text-center py-5"><h5 class="text-muted-custom">Hech qanday kurs topilmadi / No courses found.</h5></div>`);
            return;
        }

        filtered.forEach(course => {
            const cardHtml = `
                <div class="col-md-6 col-lg-4 col-xl-3">
                    <div class="card custom-card course-card h-100">
                        <div class="card-img-wrapper">
                            <img src="${course.img}" alt="${course.title}" loading="lazy">
                            <span class="course-level-badge">${course.level}</span>
                            <span class="course-price-tag">${course.price}</span>
                        </div>
                        <div class="card-body d-flex flex-column p-4">
                            <h5 class="fw-bold mb-2">${course.title}</h5>
                            <p class="small text-muted-custom mb-3 flex-grow-1">${course.desc[currentLang]}</p>
                            <div class="course-meta-grid mb-3">
                                <div><i class="fa-regular fa-clock text-primary me-1"></i> ${course.duration}</div>
                                <div><i class="fa-regular fa-calendar-check text-primary me-1"></i> ${course.weekly} ${i18nData[currentLang].lbl_lessons}</div>
                            </div>
                            <div class="d-flex gap-2 mt-auto">
                                <button class="btn btn-outline-primary btn-sm rounded-pill w-50 fw-semibold view-course-btn" data-id="${course.id}">
                                    ${i18nData[currentLang].btn_details}
                                </button>
                                <button class="btn btn-primary btn-sm rounded-pill w-50 fw-semibold enroll-trigger-btn" data-course="${course.title}">
                                    ${i18nData[currentLang].btn_enroll}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            $container.append(cardHtml);
        });

        attachImageFallbacks();
    }

    // Populate Enrollment Modal Select with all 20 courses
    function populateEnrollSelect() {
        const $select = $("#enrollCourseSelect");
        $select.empty();
        coursesData.forEach(c => {
            $select.append(`<option value="${c.title}">${c.title} (${c.price})</option>`);
        });
    }
    populateEnrollSelect();

    $(".filter-btn").on("click", function () {
        $(".filter-btn").removeClass("active btn-primary").addClass("btn-outline-primary");
        $(this).removeClass("btn-outline-primary").addClass("active btn-primary");
        renderCourses();
    });

    $("#courseSearchInput").on("input", renderCourses);

    // Course Details Modal
    $(document).on("click", ".view-course-btn", function () {
        const id = $(this).data("id");
        const course = coursesData.find(c => c.id === id);
        if (!course) return;

        $("#detailsModalTitle").text(course.title);
        const syllabusItems = course.syllabus.map(s => `<li class="mb-1"><i class="fa-solid fa-circle-check text-success me-2"></i>${s}</li>`).join("");

        $("#detailsModalBody").html(`
            <div class="row g-4 align-items-center">
                <div class="col-md-5">
                    <img src="${course.img}" alt="${course.title}" class="img-fluid rounded-4 shadow-sm w-100" style="height:230px; object-fit:cover;">
                </div>
                <div class="col-md-7">
                    <div class="d-flex gap-2 mb-2">
                        <span class="badge bg-primary">${course.level}</span>
                        <span class="badge bg-info text-dark">${course.duration}</span>
                        <span class="badge bg-success">${course.price}</span>
                    </div>
                    <p class="text-muted-custom">${course.desc[currentLang]}</p>
                    <h6 class="fw-bold mt-3">Dastur tarkibi / Syllabus:</h6>
                    <ul class="list-unstyled small mb-0">${syllabusItems}</ul>
                </div>
            </div>
        `);

        $("#detailsModalFooter").html(`
            <button type="button" class="btn btn-outline-secondary rounded-pill px-4" data-bs-dismiss="modal">${i18nData[currentLang].btn_close}</button>
            <button type="button" class="btn btn-primary rounded-pill px-4 enroll-trigger-btn" data-bs-dismiss="modal" data-course="${course.title}">
                ${i18nData[currentLang].btn_enroll}
            </button>
        `);

        attachImageFallbacks();
        new bootstrap.Modal("#detailsModal").show();
    });

    // ----------------------------------------------------------------------
    // 5. DATA: 10 EXPERIENCED TEACHERS
    // ----------------------------------------------------------------------
    const teachersData = [
        {
            id: 1, name: "Azizbek Rakhmonov", role: "Head IELTS Instructor", exp: "9 yil", score: "IELTS 8.5 (C2)",
            courses: "IELTS Preparation, Academic English",
            img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
            bio: "Buyuk Britaniyaning Manchester universiteti bitiruvchisi. 500 dan ortiq o‘quvchilarni IELTS 7.5+ natijaga olib chiqqan."
        },
        {
            id: 2, name: "Malika Karimova", role: "Senior CEFR & Speaking Coach", exp: "7 yil", score: "CEFR C2 / CELTA",
            courses: "CEFR Preparation, Speaking Club",
            img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
            bio: "Cambridge CELTA sertifikati sohibasi. Talaffuz va erkin muloqot bo‘yicha maxsus metodika muallifi."
        },
        {
            id: 3, name: "James Anderson", role: "Native Speaking & Pronunciation", exp: "11 yil", score: "Native Speaker (UK)",
            courses: "Speaking Club, Pronunciation, Business English",
            img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
            bio: "Londondan tashrif buyurgan tajribali pedagog. O‘quvchilarga haqiqiy British aksent va biznes muloqot sirlarini o‘rgatadi."
        },
        {
            id: 4, name: "Dilnoza Tursunova", role: "General English & Grammar Expert", exp: "6 yil", score: "IELTS 8.0 / TKT",
            courses: "Beginner A1, Elementary A2, Grammar Course",
            img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
            bio: "Ingliz tilini noldan o‘rganuvchilar uchun eng murakkab grammatik qoidalarni sodda va tushunarli usulda tushuntiradi."
        },
        {
            id: 5, name: "Sardor Alimov", role: "IELTS Writing & Reading Mentor", exp: "8 yil", score: "IELTS 8.5 (Reading 9.0)",
            courses: "IELTS Preparation, Writing Course",
            img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
            bio: "Akademik esse va tanqidiy o‘qish strategiyalari bo‘yicha yetakchi mutaxassis."
        },
        {
            id: 6, name: "Madina Yusupova", role: "Kids & Teenagers Specialist", exp: "5 yil", score: "IELTS 7.5 / TESOL",
            courses: "English for Kids, English for Teenagers",
            img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
            bio: "Bolalar psixologiyasi va o‘yinli ta’lim texnologiyalari bo‘yicha xalqaro TESOL sertifikatiga ega."
        },
        {
            id: 7, name: "Javohir Qodirov", role: "Intensive & Upper-Level Coach", exp: "7 yil", score: "IELTS 8.0 / CEFR C1",
            courses: "Intermediate B1, Upper-Intermediate B2, Intensive",
            img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
            bio: "Qisqa muddatda yuqori natija ko‘rsatishni istagan talabalar uchun intensiv dasturlar kuratori."
        },
        {
            id: 8, name: "Elena Smirnova", role: "Business & Corporate Trainer", exp: "10 yil", score: "Cambridge CPE (C2)",
            courses: "Business English, English for Adults",
            img: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?auto=format&fit=crop&w=600&q=80",
            bio: "Xalqaro kompaniyalar xodimlari uchun korporativ ingliz tili va muzokaralar olib borish treneri."
        },
        {
            id: 9, name: "Bekzod Nematov", role: "Listening & Vocabulary Instructor", exp: "6 yil", score: "IELTS 8.0 (Listening 9.0)",
            courses: "Listening Course, Pre-Intermediate",
            img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
            bio: "Eshitish ko‘nikmasini rivojlantirish va zamonaviy akademik so‘z boyligini oshirish bo‘yicha mutaxassis."
        },
        {
            id: 10, name: "Nilufar Abdullayeva", role: "Advanced C1 & Academic Mentor", exp: "8 yil", score: "IELTS 8.5 / DELTA",
            courses: "Advanced C1, Academic English",
            img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
            bio: "Xorijiy grantlar va magistratura dasturlariga hujjat topshiruvchi talabalar uchun akademik ustoz."
        }
    ];

    function renderTeachers() {
        const $container = $("#teachersContainer");
        $container.empty();

        teachersData.forEach(t => {
            const html = `
                <div class="col-md-6 col-lg-4 col-xl-3">
                    <div class="card custom-card teacher-card h-100">
                        <div class="card-img-wrapper teacher-img-wrapper">
                            <img src="${t.img}" alt="${t.name}" loading="lazy">
                            <span class="teacher-badge">${t.score}</span>
                        </div>
                        <div class="card-body d-flex flex-column p-4">
                            <h5 class="fw-bold mb-1">${t.name}</h5>
                            <p class="text-primary small fw-semibold mb-2">${t.role}</p>
                            <p class="small text-muted-custom mb-1"><strong>${i18nData[currentLang].lbl_exp}:</strong> ${t.exp}</p>
                            <p class="small text-muted-custom mb-3 flex-grow-1"><strong>${i18nData[currentLang].lbl_teaches}:</strong> ${t.courses}</p>
                            <button class="btn btn-outline-primary btn-sm rounded-pill w-100 fw-semibold view-teacher-btn" data-id="${t.id}">
                                ${i18nData[currentLang].btn_details}
                            </button>
                        </div>
                    </div>
                </div>
            `;
            $container.append(html);
        });

        attachImageFallbacks();
    }

    $(document).on("click", ".view-teacher-btn", function () {
        const id = $(this).data("id");
        const t = teachersData.find(item => item.id === id);
        if (!t) return;

        $("#detailsModalTitle").text(t.name);
        $("#detailsModalBody").html(`
            <div class="row g-4 align-items-center">
                <div class="col-md-4 text-center">
                    <img src="${t.img}" alt="${t.name}" class="img-fluid rounded-4 shadow" style="height:240px; width:100%; object-fit:cover;">
                </div>
                <div class="col-md-8">
                    <span class="badge bg-primary mb-2">${t.score}</span>
                    <h4 class="fw-bold mb-1">${t.name}</h4>
                    <p class="text-primary fw-semibold mb-3">${t.role}</p>
                    <p class="text-muted-custom">${t.bio}</p>
                    <div class="p-3 rounded-3 bg-alt small">
                        <div class="mb-1"><strong>Pedagogik tajriba:</strong> ${t.exp}</div>
                        <div><strong>O‘qitadigan kurslari:</strong> ${t.courses}</div>
                    </div>
                </div>
            </div>
        `);
        $("#detailsModalFooter").html(`
            <button type="button" class="btn btn-secondary rounded-pill px-4" data-bs-dismiss="modal">${i18nData[currentLang].btn_close}</button>
        `);
        attachImageFallbacks();
        new bootstrap.Modal("#detailsModal").show();
    });

    // ----------------------------------------------------------------------
    // 6. CLASS SCHEDULE DATA & FILTERING
    // ----------------------------------------------------------------------
    const scheduleData = [
        { course: "Beginner A1", teacher: "Dilnoza Tursunova", days: "Dush - Chor - Jum", time: "09:00", duration: "90 daqiqa", group: "A1-Morning", type: "Offline" },
        { course: "Elementary A2", teacher: "Dilnoza Tursunova", days: "Sesh - Pay - Shan", time: "14:00", duration: "90 daqiqa", group: "A2-Day", type: "Offline" },
        { course: "Intermediate B1", teacher: "Javohir Qodirov", days: "Dush - Chor - Jum", time: "16:00", duration: "90 daqiqa", group: "B1-Pro", type: "Offline" },
        { course: "Upper-Intermediate B2", teacher: "Javohir Qodirov", days: "Sesh - Pay - Shan", time: "18:30", duration: "90 daqiqa", group: "B2-Evening", type: "Online" },
        { course: "IELTS Preparation", teacher: "Azizbek Rakhmonov", days: "Dush - Chor - Jum - Shan", time: "10:00", duration: "120 daqiqa", group: "IELTS-8.5", type: "Offline" },
        { course: "IELTS Preparation", teacher: "Sardor Alimov", days: "Sesh - Pay - Jum - Yak", time: "19:00", duration: "120 daqiqa", group: "IELTS-Online", type: "Online" },
        { course: "CEFR Preparation", teacher: "Malika Karimova", days: "Dush - Chor - Jum - Shan", time: "15:00", duration: "120 daqiqa", group: "CEFR-C1", type: "Offline" },
        { course: "Speaking Club", teacher: "James Anderson", days: "Sesh - Pay - Shan", time: "17:30", duration: "90 daqiqa", group: "Speak-UK", type: "Offline" },
        { course: "English for Kids", teacher: "Madina Yusupova", days: "Dush - Chor - Jum", time: "10:30", duration: "60 daqiqa", group: "Kids-Stars", type: "Offline" },
        { course: "Business English", teacher: "Elena Smirnova", days: "Sesh - Pay - Shan", time: "20:00", duration: "90 daqiqa", group: "Biz-Exec", type: "Online" }
    ];

    function renderSchedule() {
        const activeType = $(".schedule-filter-btn.active").data("type") || "all";
        const $tbody = $("#scheduleTableBody");
        $tbody.empty();

        const filtered = scheduleData.filter(s => activeType === "all" || s.type === activeType);

        filtered.forEach(item => {
            const badgeClass = item.type === "Offline" ? "bg-primary-subtle text-primary" : "bg-success-subtle text-success";
            const row = `
                <tr>
                    <td class="fw-bold">${item.course}</td>
                    <td>${item.teacher}</td>
                    <td>${item.days}</td>
                    <td><span class="fw-semibold">${item.time}</span></td>
                    <td>${item.duration}</td>
                    <td><span class="badge bg-secondary-subtle text-secondary">${item.group}</span></td>
                    <td><span class="badge ${badgeClass} rounded-pill px-3">${item.type}</span></td>
                    <td class="text-end">
                        <button class="btn btn-primary btn-sm rounded-pill px-3 enroll-trigger-btn" data-course="${item.course}">
                            ${i18nData[currentLang].btn_enroll}
                        </button>
                    </td>
                </tr>
            `;
            $tbody.append(row);
        });
    }

    $(".schedule-filter-btn").on("click", function () {
        $(".schedule-filter-btn").removeClass("active btn-primary").addClass("btn-outline-primary");
        $(this).removeClass("btn-outline-primary").addClass("active btn-primary");
        renderSchedule();
    });

    // ----------------------------------------------------------------------
    // 7. ONLINE TEST SYSTEM (4 CATEGORIES x 10 QUESTIONS = 40 QUESTIONS)
    // ----------------------------------------------------------------------
    const testBank = {
        grammar: [
            { q: "She _____ to London three times since 2022.", options: ["went", "has been", "was going", "goes"], ans: 1 },
            { q: "If I _____ enough money, I would buy a new laptop.", options: ["have", "will have", "had", "would have"], ans: 2 },
            { q: "The report _____ by the manager yesterday afternoon.", options: ["was signed", "signed", "is signed", "has signed"], ans: 0 },
            { q: "He insisted _____ paying for the dinner.", options: ["in", "at", "on", "for"], ans: 2 },
            { q: "By the time we arrived at the station, the train _____.", options: ["left", "has left", "had already left", "was leaving"], ans: 2 },
            { q: "Neither the teacher nor the students _____ ready for the sudden drill.", options: ["was", "were", "is", "has been"], ans: 1 },
            { q: "I look forward to _____ from you soon.", options: ["hear", "heard", "hearing", "be heard"], ans: 2 },
            { q: "You _____ wear a seatbelt while driving; it's the law.", options: ["can", "might", "must", "could"], ans: 2 },
            { q: "This is the university _____ I studied Computer Science.", options: ["which", "where", "who", "whose"], ans: 1 },
            { q: "Hardly _____ entered the room when the phone rang.", options: ["I had", "had I", "I have", "did I"], ans: 1 }
        ],
        vocabulary: [
            { q: "Choose the closest synonym for 'ABUNDANT':", options: ["Scarce", "Plentiful", "Tiny", "Fragile"], ans: 1 },
            { q: "To 'call it a day' means:", options: ["To start working early", "To stop working for the rest of the day", "To celebrate a birthday", "To make a phone call"], ans: 1 },
            { q: "Her explanation was so _____ that everyone understood immediately.", options: ["ambiguous", "lucid", "obscure", "vague"], ans: 1 },
            { q: "The scientist made a _____ discovery that changed modern medicine.", options: ["groundbreaking", "mundane", "trivial", "obsolete"], ans: 0 },
            { q: "Which word means 'able to recover quickly from difficulties'?", options: ["Vulnerable", "Resilient", "Hesitant", "Rigid"], ans: 1 },
            { q: "The company decided to _____ the new product next spring.", options: ["launch", "lunch", "lurch", "leech"], ans: 0 },
            { q: "He is known for his _____ attention to detail.", options: ["careless", "meticulous", "hasty", "reckless"], ans: 1 },
            { q: "What is the antonym of 'EXPAND'?", options: ["Enlarge", "Contract", "Stretch", "Broaden"], ans: 1 },
            { q: "The manager praised her for taking the _____ to solve the problem.", options: ["initiative", "hesitation", "excuse", "delay"], ans: 0 },
            { q: "A person who speaks several languages fluently is a _____.", options: ["monolingual", "polyglot", "linguist", "novice"], ans: 1 }
        ],
        reading: [
            { context: "Passage: Urban vertical farming is rapidly gaining popularity as cities expand. By growing crops in stacked indoor layers using LED lighting and hydroponics, vertical farms use up to 95% less water than traditional agriculture and eliminate the need for long-distance transportation.", q: "What is the primary advantage of vertical farming mentioned in the text?", options: ["It requires more land area", "It reduces water usage by up to 95%", "It relies entirely on natural sunlight", "It increases transport costs"], ans: 1 },
            { context: "Passage: Sleep plays a critical role in memory consolidation. During deep sleep cycles, the brain processes newly acquired information and transfers it from short-term to long-term storage.", q: "According to the passage, what happens during deep sleep?", options: ["Short-term memories are erased", "Information moves to long-term memory", "Brain activity completely stops", "Stress hormones increase"], ans: 1 },
            { context: "Passage: Unlike traditional fossil fuels, solar and wind energy produce zero direct greenhouse gas emissions during operation. However, energy storage batteries remain essential to ensure power supply when the sun is not shining.", q: "Why are batteries still necessary for renewable energy?", options: ["To generate greenhouse gases", "To store power for periods without sunlight", "To replace wind turbines", "To increase fuel consumption"], ans: 1 },
            { context: "Passage: Bilingual individuals often demonstrate superior executive control in the brain, allowing them to switch between tasks more efficiently and filter out irrelevant distractions.", q: "What cognitive benefit do bilingual people often have?", options: ["Better task-switching ability", "Slower reaction times", "Reduced memory capacity", "Difficulty focusing"], ans: 0 },
            { context: "Passage: The Industrial Revolution transformed agrarian societies into industrialized urban centers in the 18th and 19th centuries, driven by steam power and mechanized manufacturing.", q: "What drove the transformation during the Industrial Revolution?", options: ["Digital computing", "Steam power and machines", "Solar panels", "Agricultural decline"], ans: 1 },
            { context: "Passage: Coral reefs cover less than 1% of the ocean floor, yet they support approximately 25% of all marine species, earning them the nickname 'rainforests of the sea'.", q: "Why are coral reefs called 'rainforests of the sea'?", options: ["They grow above water", "They support a quarter of marine biodiversity", "They cover half the ocean", "They receive heavy rainfall"], ans: 1 },
            { context: "Passage: Remote work has shifted corporate culture worldwide. While employees appreciate flexible schedules and zero commute time, companies must invest in digital collaboration tools to maintain team cohesion.", q: "What challenge must companies address in remote work?", options: ["Longer employee commutes", "Maintaining team cohesion", "Eliminating digital tools", "Reducing flexibility"], ans: 1 },
            { context: "Passage: Reading fiction regularly has been linked to higher levels of empathy, as readers mentally simulate the emotions and perspectives of diverse characters.", q: "How does reading fiction boost empathy?", options: ["By teaching historical dates", "By simulating characters' emotions", "By improving math skills", "By reducing vocabulary"], ans: 1 },
            { context: "Passage: Honey never spoils when stored in a sealed container. Archaeologists have discovered 3,000-year-old pots of honey in ancient Egyptian tombs that remain completely edible.", q: "What proves honey's extraordinary shelf life?", options: ["Modern refrigeration", "3,000-year-old edible honey found in tombs", "High water content", "Plastic packaging"], ans: 1 },
            { context: "Passage: Public libraries today have evolved beyond book lending; they now serve as community innovation hubs offering free internet, coding workshops, and language clubs.", q: "How have modern public libraries changed?", options: ["They stopped lending books", "They act as community learning hubs", "They charge high membership fees", "They removed internet access"], ans: 1 }
        ],
        listening: [
            { audioText: "Receptionist: Good morning, English Life Academy. How can I help you? Student: Hi, I'd like to register for the evening IELTS class starting next Monday at 6 PM.", q: "When does the student's IELTS class start?", options: ["Next Monday at 6 PM", "Tomorrow at 9 AM", "Next Friday at 5 PM", "This Saturday at 2 PM"], ans: 0 },
            { audioText: "Announcement: Attention passengers, Flight BA-402 to London Heathrow has been delayed by 45 minutes due to heavy fog. Please proceed to Gate 14.", q: "Why is Flight BA-402 delayed?", options: ["Technical maintenance", "Heavy fog", "Late crew arrival", "Security check"], ans: 1 },
            { audioText: "Professor: Remember that your final research essay must be submitted online before Friday midnight. Late submissions will lose 10 percent per day.", q: "What is the deadline for the research essay?", options: ["Thursday morning", "Friday midnight", "Monday noon", "Sunday evening"], ans: 1 },
            { audioText: "Tour Guide: Welcome to the British Museum. Entry to the permanent galleries is completely free, though special exhibitions require a ticket from the main desk.", q: "What does the tour guide say about permanent galleries?", options: ["They are closed today", "Entry is free of charge", "Tickets cost 20 pounds", "Photography is banned"], ans: 1 },
            { audioText: "Doctor: Take one tablet twice a day after meals for five days, and make sure to drink plenty of water.", q: "How often should the patient take the medicine?", options: ["Once a day before sleep", "Twice a day after meals", "Three times a week", "Every two hours"], ans: 1 },
            { audioText: "Sarah: Are we still meeting at the coffee shop near the library? Tom: Actually, it's packed. Let's meet at the bookstore across the street instead.", q: "Where do Sarah and Tom decide to meet?", options: ["Inside the library", "At the coffee shop", "At the bookstore across the street", "At the train station"], ans: 2 },
            { audioText: "Weather Report: Expect sunny skies this morning with temperatures reaching 24 degrees, followed by light rain showers late in the evening.", q: "What will the weather be like in the evening?", options: ["Heavy snow", "Light rain showers", "Clear and hot", "Strong winds"], ans: 1 },
            { audioText: "Librarian: You can borrow up to five books at a time for three weeks. If you need more time, you can renew them online.", q: "How long can a student keep borrowed books?", options: ["One week", "Two weeks", "Three weeks", "One month"], ans: 2 },
            { audioText: "Manager: Our quarterly sales increased by 18 percent, largely thanks to our new digital marketing campaign.", q: "What caused the 18% increase in sales?", options: ["Lower product prices", "A new digital marketing campaign", "Opening new stores", "Hiring more staff"], ans: 1 },
            { audioText: "Coach: Great effort today, team! Tomorrow's practice is moved from 4 PM to 5:30 PM because the main hall is booked.", q: "What time is tomorrow's practice?", options: ["4:00 PM", "5:30 PM", "6:00 PM", "3:30 PM"], ans: 1 }
        ]
    };

    let activeTestCategory = "grammar";
    let currentQuestionIdx = 0;
    let userAnswers = [];

    $(".start-test-btn").on("click", function () {
        activeTestCategory = $(this).data("category");
        currentQuestionIdx = 0;
        userAnswers = new Array(10).fill(null);

        $("#testSelectionArea, #quizResultArea").addClass("d-none");
        $("#quizWorkspace").removeClass("d-none");
        renderQuizQuestion();
    });

    function renderQuizQuestion() {
        const questions = testBank[activeTestCategory];
        const qObj = questions[currentQuestionIdx];

        const catLabels = {
            grammar: "Grammar Test",
            vocabulary: "Vocabulary Test",
            reading: "Reading Test",
            listening: "Listening Test"
        };

        $("#quizCategoryBadge").text(catLabels[activeTestCategory]);
        $("#quizQuestionCounter").text(`Savol ${currentQuestionIdx + 1} / ${questions.length}`);
        $("#quizProgressBar").css("width", `${((currentQuestionIdx + 1) / questions.length) * 100}%`);

        // Handle Reading Context or Listening Audio
        if (activeTestCategory === "reading" && qObj.context) {
            $("#quizContextBox").removeClass("d-none");
            $("#quizContextTitle").html(`<i class="fa-solid fa-book-open me-2"></i>Reading Passage`);
            $("#quizContextText").text(qObj.context);
            $("#playAudioBtn").addClass("d-none");
        } else if (activeTestCategory === "listening" && qObj.audioText) {
            $("#quizContextBox").removeClass("d-none");
            $("#quizContextTitle").html(`<i class="fa-solid fa-headphones me-2"></i>Audio Transcript / Voice`);
            $("#quizContextText").text(qObj.audioText);
            $("#playAudioBtn").removeClass("d-none");
        } else {
            $("#quizContextBox").addClass("d-none");
        }

        $("#quizQuestionText").text(`${currentQuestionIdx + 1}. ${qObj.q}`);

        const letters = ["A", "B", "C", "D"];
        const $optionsBox = $("#quizOptionsContainer");
        $optionsBox.empty();

        qObj.options.forEach((opt, idx) => {
            const isSelected = userAnswers[currentQuestionIdx] === idx ? "selected" : "";
            $optionsBox.append(`
                <div class="quiz-option-card ${isSelected}" data-opt-idx="${idx}">
                    <span class="option-letter">${letters[idx]}</span>
                    <span>${opt}</span>
                </div>
            `);
        });

        $("#prevQuestionBtn").prop("disabled", currentQuestionIdx === 0);
        if (currentQuestionIdx === questions.length - 1) {
            $("#nextQuestionBtn").addClass("d-none");
            $("#finishQuizBtn").removeClass("d-none");
        } else {
            $("#nextQuestionBtn").removeClass("d-none");
            $("#finishQuizBtn").addClass("d-none");
        }
    }

    // Speech Synthesis for Listening Test
    $("#playAudioBtn").on("click", function () {
        const text = $("#quizContextText").text();
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = "en-US";
            utterance.rate = 0.95;
            window.speechSynthesis.speak(utterance);
        } else {
            showToast("Brauzeringiz ovozli o'qishni qo'llab-quvvatlamaydi.", "warning");
        }
    });

    $(document).on("click", ".quiz-option-card", function () {
        const chosen = $(this).data("opt-idx");
        userAnswers[currentQuestionIdx] = chosen;
        $(".quiz-option-card").removeClass("selected");
        $(this).addClass("selected");
    });

    $("#nextQuestionBtn").on("click", function () {
        if (userAnswers[currentQuestionIdx] === null) {
            showToast("Iltimos, avval javob variantini tanlang!", "warning");
            return;
        }
        if (currentQuestionIdx < 9) {
            currentQuestionIdx++;
            renderQuizQuestion();
        }
    });

    $("#prevQuestionBtn").on("click", function () {
        if (currentQuestionIdx > 0) {
            currentQuestionIdx--;
            renderQuizQuestion();
        }
    });

    $("#exitQuizBtn, #chooseAnotherTestBtn").on("click", function () {
        $("#quizWorkspace, #quizResultArea").addClass("d-none");
        $("#testSelectionArea").removeClass("d-none");
    });

    $("#retakeQuizBtn").on("click", function () {
        currentQuestionIdx = 0;
        userAnswers = new Array(10).fill(null);
        $("#quizResultArea").addClass("d-none");
        $("#quizWorkspace").removeClass("d-none");
        renderQuizQuestion();
    });

    $("#finishQuizBtn").on("click", function () {
        if (userAnswers[currentQuestionIdx] === null) {
            showToast("Iltimos, oxirgi savolga ham javob belgilang!", "warning");
            return;
        }

        const questions = testBank[activeTestCategory];
        let correctCount = 0;
        const $reviewList = $("#quizReviewList");
        $reviewList.empty();

        questions.forEach((qObj, idx) => {
            const isCorrect = userAnswers[idx] === qObj.ans;
            if (isCorrect) correctCount++;

            const userText = userAnswers[idx] !== null ? qObj.options[userAnswers[idx]] : "Belgilanmagan";
            const correctText = qObj.options[qObj.ans];

            $reviewList.append(`
                <div class="p-3 rounded-3 border ${isCorrect ? 'border-success bg-success-subtle' : 'border-danger bg-danger-subtle'}">
                    <div class="fw-bold small mb-1">${idx + 1}. ${qObj.q}</div>
                    <div class="small">
                        <span class="${isCorrect ? 'text-success' : 'text-danger'} fw-semibold">
                            <i class="fa-solid ${isCorrect ? 'fa-check' : 'fa-xmark'} me-1"></i> Sizning javobingiz: ${userText}
                        </span>
                        ${!isCorrect ? `<br><span class="text-success fw-semibold"><i class="fa-solid fa-check me-1"></i> To‘g‘ri javob: ${correctText}</span>` : ''}
                    </div>
                </div>
            `);
        });

        const wrongCount = questions.length - correctCount;
        const percentage = Math.round((correctCount / questions.length) * 100);

        let recLevel = "Beginner (A1)";
        let recCourse = "Beginner A1";
        let recDesc = "Sizga ingliz tilini mustahkam poydevordan boshlash tavsiya etiladi.";

        if (percentage >= 90) {
            recLevel = "Advanced (C1 / IELTS 7.5+)";
            recCourse = "IELTS Preparation";
            recDesc = "Ajoyib natija! Siz xalqaro IELTS yoki CEFR C1 imtihonlariga tayyorsiz.";
        } else if (percentage >= 70) {
            recLevel = "Upper-Intermediate (B2)";
            recCourse = "Upper-Intermediate B2";
            recDesc = "Yuqori bilim darajasi! B2 yoki CEFR kurslarida mahoratingizni oshiring.";
        } else if (percentage >= 50) {
            recLevel = "Intermediate (B1)";
            recCourse = "Intermediate B1";
            recDesc = "Yaxshi natija! Endi erkin so‘zlashuv va B1 grammatikasini rivojlantiring.";
        } else if (percentage >= 30) {
            recLevel = "Elementary (A2)";
            recCourse = "Elementary A2";
            recDesc = "Boshlang‘ich bilimlaringiz bor. Elementary A2 kursi siz uchun eng mos tanlov.";
        }

        $("#resultCategoryText").text(`${activeTestCategory.toUpperCase()} TEST NATIJASI`);
        $("#resultPercentage").text(`${percentage}%`);
        $("#resultCorrectCount").text(correctCount);
        $("#resultWrongCount").text(wrongCount);
        $("#recommendedLevelBadge").text(`Daraja: ${recLevel}`);
        $("#recommendedCourseTitle").text(`Tavsiya etilgan kurs: ${recCourse}`);
        $("#recommendedCourseDesc").text(recDesc);
        $("#enrollRecommendedBtn").attr("data-course", recCourse);

        // Save test history to localStorage
        const history = JSON.parse(localStorage.getItem("el_test_history") || "[]");
        history.unshift({
            category: activeTestCategory.toUpperCase(),
            score: `${percentage}% (${correctCount}/10)`,
            level: recLevel,
            date: new Date().toLocaleDateString()
        });
        localStorage.setItem("el_test_history", JSON.stringify(history.slice(0, 10)));

        $("#quizWorkspace").addClass("d-none");
        $("#quizResultArea").removeClass("d-none");
    });

    // ----------------------------------------------------------------------
    // 8. STUDENT RESULTS (IELTS & CEFR HALL OF FAME)
    // ----------------------------------------------------------------------
    const studentResultsData = [
        { name: "Kamola Mirzayeva", score: "IELTS 8.5", course: "IELTS Preparation", detail: "L: 9.0 | R: 8.5 | W: 7.5 | S: 8.5", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80" },
        { name: "Shahzod Ismoilov", score: "IELTS 8.0", course: "IELTS Preparation", detail: "L: 8.5 | R: 8.5 | W: 7.0 | S: 8.0", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80" },
        { name: "Sevara Olimova", score: "CEFR C1 (68)", course: "CEFR Preparation", detail: "National Multilevel Certificate", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80" },
        { name: "Diyorbek Xolmatov", score: "IELTS 7.5", course: "Intensive English", detail: "L: 8.0 | R: 7.5 | W: 7.0 | S: 7.5", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80" },
        { name: "Zarina Rasulova", score: "CEFR C1 (66)", course: "CEFR Preparation", detail: "National Multilevel Certificate", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
        { name: "Temur Normurodov", score: "IELTS 8.0", course: "Academic English", detail: "L: 8.5 | R: 8.0 | W: 7.5 | S: 8.0", img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80" },
        { name: "Mohinur Saidova", score: "IELTS 7.5", course: "Upper-Intermediate B2", detail: "L: 8.0 | R: 8.0 | W: 6.5 | S: 7.5", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80" },
        { name: "Bobur Rahmatullayev", score: "CEFR B2 (62)", course: "General English", detail: "National Multilevel Certificate", img: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=400&q=80" }
    ];

    function renderStudentResults() {
        const $container = $("#studentResultsContainer");
        $container.empty();

        studentResultsData.forEach(st => {
            $container.append(`
                <div class="col-md-6 col-lg-3">
                    <div class="card custom-card result-card text-center p-4 h-100">
                        <img src="${st.img}" alt="${st.name}" class="student-avatar mx-auto mb-3" loading="lazy">
                        <h5 class="fw-bold mb-1">${st.name}</h5>
                        <p class="small text-muted-custom mb-3">${st.course}</p>
                        <div class="mb-2"><span class="score-pill">${st.score}</span></div>
                        <small class="text-muted-custom">${st.detail}</small>
                    </div>
                </div>
            `);
        });
        attachImageFallbacks();
    }

    // ----------------------------------------------------------------------
    // 9. BLOG ARTICLES (10 DISTINCT ARTICLES)
    // ----------------------------------------------------------------------
    const blogData = [
        {
            id: 1, title: "Ingliz tilini 3 oyda tez va samarali o‘rganish sirlari", category: "Tez o‘rganish", date: "12 Dekabr, 2026",
            img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=700&q=80",
            summary: "Har kuni atigi 45 daqiqa vaqt ajratib, til muhitini yaratish orqali qanday qilib tez gapirish mumkin?",
            content: "Ingliz tilini tez o‘rganishning eng muhim qoidasi — passiv o‘qishdan faol amaliyotga o‘tishdir. Telefon tilini inglizchaga o‘tkazing, har kuni 10 ta yangi iborani gap ichida yodlang va kamida 15 daqiqa ovoz chiqarib o‘qing. Shadowing texnikasi esa talaffuzingizni 2 barobar tezlashtiradi."
        },
        {
            id: 2, title: "IELTS imtihonidan 8.0+ olish uchun 7 ta oltin maslahat", category: "IELTS Maslahatlari", date: "10 Dekabr, 2026",
            img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=700&q=80",
            summary: "IELTS imtihonida vaqtni to‘g‘ri taqsimlash va har bir bo‘limda yuqori ball to‘plash strategiyalari.",
            content: "IELTS shunchaki ingliz tili emas, balki strategik imtihondir. Reading bo‘limida Skimming va Scanning usullaridan foydalaning, Writing Task 2 da esa murakkab gap tuzilmalari bilan birga aniq mantiqiy bog‘liqlikni (Coherence) saqlang."
        },
        {
            id: 3, title: "Ingliz tili grammatikasidagi 12 zamonni oson tushunish", category: "Grammar Qoidalari", date: "8 Dekabr, 2026",
            img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=80",
            summary: "Zamonlarni quruq yodlamasdan, ularni mantiqiy jadval va hayotiy misollar orqali o‘zlashtiring.",
            content: "Ingliz tilida aslida 3 ta asosiy vaqt (Present, Past, Future) va 4 ta holat (Simple, Continuous, Perfect, Perfect Continuous) mavjud. Har bir zamonning asosiy 'signal so‘zlari' va vaziyatini tushunsangiz, xato qilish ehtimoli keskin kamayadi."
        },
        {
            id: 4, title: "Kuniga 30 ta yangi so‘z yodlashning ilmiy usuli", category: "Vocabulary", date: "5 Dekabr, 2026",
            img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=700&q=80",
            summary: "Spaced Repetition (interval takrorlash) tizimi yordamida so‘zlarni umrbod xotirada saqlab qoling.",
            content: "Yangi so‘zlarni ro‘yxat qilib yodlash samarasiz. Buning o‘rniga 'Spaced Repetition' usulidan foydalaning: yangi so‘zni 1-kun, 3-kun, 7-kun va 21-kuni qayta takrorlang hamda uni albatta 2 ta shaxsiy gapda ishlating."
        },
        {
            id: 5, title: "Speaking qo‘rquvini yengish uchun 5 ta samarali mashq", category: "Speaking", date: "2 Dekabr, 2026",
            img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80",
            summary: "Xato qilishdan uyalmasdan ravon va ishonch bilan gapirishni boshlash bo‘yicha amaliy qo‘llanma.",
            content: "Ko‘pchilik o‘quvchilar grammatik xato qilishdan qo‘rqib jim turishadi. Har kuni ko‘zgu oldida 3 daqiqa davomida biror mavzuda to‘xtamasdan gapiring va ovozingizni diktofonga yozib eshiting."
        },
        {
            id: 6, title: "Listening ko‘nikmasini rivojlantirish: qanday eshitish kerak?", category: "Listening", date: "29 Noyabr, 2026",
            img: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=80",
            summary: "Podkastlar, TED Talks va filmlar orqali native speakerlar nutqini 100% tushunish usullari.",
            content: "Listeningni rivojlantirish uchun avval subtitrsiz tinglang, keyin inglizcha subtitr bilan eshitib, tushunmagan joylaringizni belgilang. BBC Learning English va TED Talks eng yaxshi bepul manbalardir."
        },
        {
            id: 7, title: "IELTS Reading: True/False/Not Given savollarini yechish siri", category: "Reading", date: "25 Noyabr, 2026",
            img: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=700&q=80",
            summary: "Eng ko‘p xato qilinadigan Reading savol turida 100% aniqlikka erishish algoritmi.",
            content: "False va Not Given o‘rtasidagi farq shundaki: False — matndagi ma’lumotga to‘g‘ridan-to‘g‘ri zid bo‘ladi, Not Given esa matnda umuman tilga olinmagan faktdir. Hech qachon o‘z taxminingizga tayanmang!"
        },
        {
            id: 8, title: "Uyda mustaqil ingliz tilini o‘rganish rejasi (Self-Study)", category: "Mustaqil ta’lim", date: "20 Noyabr, 2026",
            img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80",
            summary: "O‘quv markaziga qo‘shimcha ravishda uyda kunlik 1 soatlik ideal o‘quv jadvali.",
            content: "Haftaning dushanba va chorshanba kunlari grammatika va o‘qishga, seshanba va payshanba kunlari tinglash va so‘z yodlashga, juma-shanba kunlari esa esse yozish va gapirishga ajrating."
        },
        {
            id: 9, title: "Academic Writing: Esse yozishda eng ko‘p uchraydigan 10 xato", category: "Writing", date: "15 Noyabr, 2026",
            img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=80",
            summary: "Qisqartma so‘zlar (don't, can't) ishlatmaslik va akademik leksikani to‘g‘ri qo‘llash qoidalari.",
            content: "Akademik esseda norasmiy iboralar va qisqartmalardan voz keching. Har bir tana xatboshisi (Body Paragraph) aniq Topic Sentence, tushuntirish va real misoldan iborat bo‘lishi shart."
        },
        {
            id: 10, title: "CEFR Multilevel B2/C1 imtihoniga tayyorlanish bo‘yicha qo‘llanma", category: "CEFR", date: "10 Noyabr, 2026",
            img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80",
            summary: "O‘zbekistonda o‘tkaziladigan Milliy sertifikat imtihonining tuzilishi va baholash mezonlari.",
            content: "CEFR imtihoni 4 ta ko‘nikmani baholaydi va C1 darajasini olish sizga oliy ta’lim muassasalariga kirishda maksimal ball hamda ustozlar uchun 50% ustama olish imkonini beradi."
        }
    ];

    function renderBlog() {
        const $container = $("#blogContainer");
        $container.empty();

        blogData.forEach(art => {
            $container.append(`
                <div class="col-md-6 col-lg-4">
                    <div class="card custom-card blog-card h-100">
                        <div class="card-img-wrapper">
                            <img src="${art.img}" alt="${art.title}" loading="lazy">
                            <span class="course-level-badge">${art.category}</span>
                        </div>
                        <div class="card-body d-flex flex-column p-4">
                            <small class="text-muted-custom mb-2"><i class="fa-regular fa-calendar me-1"></i> ${art.date}</small>
                            <h5 class="fw-bold mb-2">${art.title}</h5>
                            <p class="small text-muted-custom mb-3 flex-grow-1">${art.summary}</p>
                            <button class="btn btn-outline-primary btn-sm rounded-pill align-self-start px-4 fw-semibold read-blog-btn" data-id="${art.id}">
                                ${i18nData[currentLang].btn_read_more} <i class="fa-solid fa-arrow-right ms-1"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `);
        });
        attachImageFallbacks();
    }

    $(document).on("click", ".read-blog-btn", function () {
        const id = $(this).data("id");
        const art = blogData.find(b => b.id === id);
        if (!art) return;

        $("#detailsModalTitle").text(art.title);
        $("#detailsModalBody").html(`
            <img src="${art.img}" alt="${art.title}" class="img-fluid rounded-4 mb-3 w-100" style="max-height:300px; object-fit:cover;">
            <div class="d-flex gap-2 mb-3">
                <span class="badge bg-primary">${art.category}</span>
                <span class="badge bg-secondary">${art.date}</span>
            </div>
            <p class="lead fs-6 fw-semibold">${art.summary}</p>
            <p class="text-muted-custom">${art.content}</p>
        `);
        $("#detailsModalFooter").html(`
            <button type="button" class="btn btn-secondary rounded-pill px-4" data-bs-dismiss="modal">${i18nData[currentLang].btn_close}</button>
        `);
        attachImageFallbacks();
        new bootstrap.Modal("#detailsModal").show();
    });

    // ----------------------------------------------------------------------
    // 10. AUTHENTICATION (REGISTER, LOGIN, LOGOUT, PROFILE) WITH LOCALSTORAGE
    // ----------------------------------------------------------------------
    function updateAuthUI() {
        const loggedUser = JSON.parse(localStorage.getItem("el_current_user") || "null");

        if (loggedUser) {
            $("#guestAuthButtons, #mobileAuthButtons").addClass("d-none").removeClass("d-md-flex d-flex");
            $("#userProfileDropdown").removeClass("d-none");
            $("#navUserName").text(loggedUser.firstName);

            // Populate Profile Modal
            $("#profFullName").text(`${loggedUser.firstName} ${loggedUser.lastName}`);
            $("#profLevel").text(loggedUser.level);
            $("#profPhone").text(loggedUser.phone);
            $("#profEmail").text(loggedUser.email);
            $("#profAge").text(`${loggedUser.age} yosh`);

            // Populate Enrolled Courses in Profile
            const enrolled = JSON.parse(localStorage.getItem("el_enrolled_courses") || "[]");
            if (enrolled.length > 0) {
                const listHtml = enrolled.map(e => `
                    <div class="p-2 mb-2 rounded-3 bg-alt border d-flex justify-content-between align-items-center">
                        <div><strong>${e.course}</strong><br><small class="text-muted-custom">${e.format} • ${e.date}</small></div>
                        <span class="badge bg-success">Faol</span>
                    </div>
                `).join("");
                $("#profCoursesList").html(listHtml);
            }

            // Populate Test History in Profile
            const history = JSON.parse(localStorage.getItem("el_test_history") || "[]");
            if (history.length > 0) {
                const histHtml = history.map(h => `
                    <div class="p-2 mb-2 rounded-3 bg-alt border d-flex justify-content-between align-items-center">
                        <div><strong>${h.category}</strong> (${h.level})<br><small class="text-muted-custom">${h.date}</small></div>
                        <span class="badge bg-primary">${h.score}</span>
                    </div>
                `).join("");
                $("#profTestsList").html(histHtml);
            }
        } else {
            $("#guestAuthButtons").removeClass("d-none").addClass("d-md-flex");
            $("#mobileAuthButtons").removeClass("d-none").addClass("d-flex");
            $("#userProfileDropdown").addClass("d-none");
        }
    }

    // Register Form Submit
    $("#registerForm").on("submit", function (e) {
        e.preventDefault();
        const firstName = $("#regFirstName").val().trim();
        const lastName = $("#regLastName").val().trim();
        const phone = $("#regPhone").val().trim();
        const email = $("#regEmail").val().trim();
        const age = $("#regAge").val().trim();
        const level = $("#regLevel").val();
        const password = $("#regPassword").val();
        const confirmPassword = $("#regConfirmPassword").val();

        const $err = $("#regErrorAlert");
        $err.addClass("d-none");

        if (!firstName || !lastName || !phone || !email || !age || !password) {
            $err.text("Iltimos, barcha majburiy maydonlarni to'ldiring!").removeClass("d-none");
            return;
        }
        if (password.length < 6) {
            $err.text("Parol kamida 6 ta belgidan iborat bo'lishi kerak!").removeClass("d-none");
            return;
        }
        if (password !== confirmPassword) {
            $err.text("Parollar bir-biriga mos kelmadi!").removeClass("d-none");
            return;
        }

        const users = JSON.parse(localStorage.getItem("el_users") || "[]");
        if (users.some(u => u.email === email || u.phone === phone)) {
            $err.text("Ushbu telefon raqam yoki email allaqachon ro'yxatdan o'tgan!").removeClass("d-none");
            return;
        }

        const newUser = { firstName, lastName, phone, email, age, level, password };
        users.push(newUser);
        localStorage.setItem("el_users", JSON.stringify(users));
        localStorage.setItem("el_current_user", JSON.stringify(newUser));

        bootstrap.Modal.getInstance(document.getElementById("registerModal")).hide();
        this.reset();
        updateAuthUI();
        showToast(`Xush kelibsiz, ${firstName}! Ro‘yxatdan o‘tish muvaffaqiyatli yakunlandi.`, "success");
    });

    // Login Form Submit
    $("#loginForm").on("submit", function (e) {
        e.preventDefault();
        const identifier = $("#loginIdentifier").val().trim();
        const password = $("#loginPassword").val();
        const $err = $("#loginErrorAlert");
        $err.addClass("d-none");

        const users = JSON.parse(localStorage.getItem("el_users") || "[]");
        const found = users.find(u => (u.email === identifier || u.phone === identifier) && u.password === password);

        if (!found) {
            $err.text("Telefon/Email yoki parol noto‘g‘ri! Avval ro‘yxatdan o‘ting.").removeClass("d-none");
            return;
        }

        localStorage.setItem("el_current_user", JSON.stringify(found));
        bootstrap.Modal.getInstance(document.getElementById("loginModal")).hide();
        this.reset();
        updateAuthUI();
        showToast(`Xush kelibsiz, ${found.firstName}!`, "success");
    });

    // Logout
    $("#logoutBtn").on("click", function () {
        localStorage.removeItem("el_current_user");
        updateAuthUI();
        showToast("Siz tizimdan chiqdingiz.", "info");
    });

    // Refresh Profile Data when Profile Modal opens
    $("#profileModal").on("show.bs.modal", updateAuthUI);

    // ----------------------------------------------------------------------
    // 11. COURSE ENROLLMENT MODAL & FORM SUBMISSION
    // ----------------------------------------------------------------------
    $(document).on("click", ".enroll-trigger-btn", function () {
        const courseName = $(this).data("course");
        if (courseName) {
            $("#enrollCourseSelect").val(courseName);
        }

        // Pre-fill if logged in
        const loggedUser = JSON.parse(localStorage.getItem("el_current_user") || "null");
        if (loggedUser) {
            $("#enrollFirstName").val(loggedUser.firstName);
            $("#enrollLastName").val(loggedUser.lastName);
            $("#enrollPhone").val(loggedUser.phone);
            $("#enrollAge").val(loggedUser.age);
        }

        new bootstrap.Modal("#enrollModal").show();
    });

    $("#enrollForm").on("submit", function (e) {
        e.preventDefault();
        const firstName = $("#enrollFirstName").val().trim();
        const lastName = $("#enrollLastName").val().trim();
        const phone = $("#enrollPhone").val().trim();
        const age = $("#enrollAge").val().trim();
        const course = $("#enrollCourseSelect").val();
        const format = $("#enrollFormat").val();
        const comment = $("#enrollComment").val().trim();

        if (!firstName || !lastName || !phone || !age) {
            showToast("Iltimos, barcha majburiy maydonlarni to‘ldiring!", "danger");
            return;
        }

        const enrolled = JSON.parse(localStorage.getItem("el_enrolled_courses") || "[]");
        enrolled.unshift({
            firstName, lastName, phone, age, course, format, comment,
            date: new Date().toLocaleDateString()
        });
        localStorage.setItem("el_enrolled_courses", JSON.stringify(enrolled));

        bootstrap.Modal.getInstance(document.getElementById("enrollModal")).hide();
        this.reset();
        updateAuthUI();
        showToast(`Tabriklaymiz! "${course}" kursiga arizangiz qabul qilindi. Operatorimiz tez orada bog‘lanadi.`, "success");
    });

    // ----------------------------------------------------------------------
    // 12. CONTACT FORM SUBMISSION
    // ----------------------------------------------------------------------
    $("#contactForm").on("submit", function (e) {
        e.preventDefault();
        const name = $("#contactName").val().trim();
        const phone = $("#contactPhone").val().trim();
        const message = $("#contactMessage").val().trim();

        if (!name || !phone || !message) {
            showToast("Iltimos, ism, telefon va xabar maydonlarini to‘ldiring!", "danger");
            return;
        }

        this.reset();
        showToast("Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog‘lanamiz.", "success");
    });

    // ----------------------------------------------------------------------
    // 13. TOAST NOTIFICATION & NAVBAR ACTIVE SCROLLSPY
    // ----------------------------------------------------------------------
    function showToast(message, type = "primary") {
        const bgMap = {
            success: "bg-success text-white",
            danger: "bg-danger text-white",
            warning: "bg-warning text-dark",
            info: "bg-primary text-white",
            primary: "bg-primary text-white"
        };

        const toastId = "toast_" + Date.now();
        const toastHtml = `
            <div id="${toastId}" class="toast align-items-center ${bgMap[type]} border-0 shadow-lg mb-2" role="alert" aria-live="assertive" aria-atomic="true">
                <div class="d-flex">
                    <div class="toast-body fw-semibold">${message}</div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
            </div>
        `;
        $("#toastContainer").append(toastHtml);
        const toastEl = document.getElementById(toastId);
        const bsToast = new bootstrap.Toast(toastEl, { delay: 4000 });
        bsToast.show();
        toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
    }

    // Close mobile navbar on link click
    $(".navbar-nav .nav-link").on("click", function () {
        const navbarCollapse = document.getElementById("navbarNavContent");
        if (navbarCollapse.classList.contains("show")) {
            bootstrap.Collapse.getInstance(navbarCollapse).hide();
        }
    });

    // Highlight active nav link on scroll
    $(window).on("scroll", function () {
        const scrollPos = $(document).scrollTop() + 120;
        $(".navbar-nav .nav-link").each(function () {
            const currLink = $(this);
            const refElement = $(currLink.attr("href"));
            if (refElement.length && refElement.position().top <= scrollPos && refElement.position().top + refElement.height() > scrollPos) {
                $(".navbar-nav .nav-link").removeClass("active");
                currLink.addClass("active");
            }
        });
    });

    // ----------------------------------------------------------------------
    // 14. INITIALIZE APPLICATION
    // ----------------------------------------------------------------------
    applyTranslations(currentLang);
    updateAuthUI();
});

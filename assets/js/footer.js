const footerHTML = `
<footer class="bg-gray-100 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

            <!-- Column 1: About & CV Download -->
            <div class="space-y-6">
                <a href="https://eahmedalsorori.vercel.app/" class="flex items-center gap-3">
                    <!-- Light Mode Logo -->
             <!-- Light Mode Avatar -->
<img src="assets/img/pic.png" alt="Ahmed Abdullah Al-Sorori"
    class="h-10 w-10 rounded-full object-cover ring-2 ring-green-500/30 dark:hidden">

<!-- Dark Mode Avatar -->
<img src="assets/img/pic.png" alt="Ahmed Abdullah Al-Sorori Dark"
    class="h-10 w-10 rounded-full object-cover ring-2 ring-green-400/30 hidden dark:block">
                    <span class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
                        data-lang-en="Ahmed Al-Sorori"
                        data-lang-ar="م. أحمد السروري">Ahmed Al-Sorori</span>
                </a>
                <p class="text-gray-600 dark:text-gray-400 leading-relaxed text-sm"
                    data-lang-en="Full-Stack Web Developer & Software Engineer (B.Sc. in Computer Science) specializing in PHP (OOP), Laravel, Livewire, JavaScript, Tailwind CSS, and MySQL. Open to international Remote & Relocation roles in Europe."
                    data-lang-ar="مطور ويب شامل ومهندس برمجيات (بكالوريوس علوم الحاسوب) متخصص في PHP و Laravel و Livewire و JavaScript و Tailwind CSS و MySQL، ومتاح للعمل عن بُعد والانتقال إلى أوروبا.">
                    Full-Stack Web Developer &amp; Software Engineer (B.Sc. in Computer Science) specializing in PHP (OOP), Laravel, Livewire, JavaScript, Tailwind CSS, and MySQL. Open to international Remote &amp; Relocation roles in Europe.
                </p>

                <!-- Download CV Button -->
                <div>
                    <a href="file/cv.pdf" download="Ahmed_Abdullah_Al_Sorori_CV.pdf"
                        class="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold shadow-md shadow-green-600/20 transition-all duration-300 group">
                        <i class="fa-solid fa-file-arrow-down text-base group-hover:translate-y-0.5 transition-transform"></i>
                        <span data-lang-en="Download CV (PDF)"
                            data-lang-ar="تحميل السيرة الذاتية (PDF)">Download CV (PDF)</span>
                    </a>
                </div>
            </div>

            <!-- Column 2: Quick Links -->
            <div class="space-y-6">
                <h3 class="text-lg font-bold border-b-2 border-green-500 pb-2 inline-block text-gray-900 dark:text-white"
                    data-lang-en="Quick Links"
                    data-lang-ar="روابط سريعة">Quick Links</h3>
                <ul class="grid grid-cols-2 gap-y-3 text-sm text-gray-600 dark:text-gray-400">
                    <li><a href="index.html" class="hover:text-green-500 transition"
                            data-lang-en="Home" data-lang-ar="الرئيسية">Home</a></li>
                    <li><a href="services.html" class="hover:text-green-500 transition"
                            data-lang-en="Services" data-lang-ar="خدماتي">Services</a></li>
                    <li><a href="who.html" class="hover:text-green-500 transition"
                            data-lang-en="About Me" data-lang-ar="من أنا">About Me</a></li>
                    <li><a href="my-skills.html" class="hover:text-green-500 transition"
                            data-lang-en="Skills" data-lang-ar="مهاراتي">Skills</a></li>
                    <li><a href="my-portfolio.html" class="hover:text-green-500 transition"
                            data-lang-en="Portfolio" data-lang-ar="معرض أعمالي">Portfolio</a></li>
                    <li><a href="contact.html" class="hover:text-green-500 transition"
                            data-lang-en="Contact" data-lang-ar="تواصل معي">Contact</a></li>
                </ul>
            </div>

            <!-- Column 3: Connect & Quick Message -->
            <div class="space-y-6">
                <h3 class="text-lg font-bold border-b-2 border-green-500 pb-2 inline-block text-gray-900 dark:text-white"
                    data-lang-en="Connect With Me"
                    data-lang-ar="تواصل معي">Connect With Me</h3>

                <!-- Social Icons -->
                <div class="flex flex-wrap gap-3">
                    <a href="https://www.linkedin.com/in/eahmed-alsorori" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                        class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-blue-600 hover:text-white transition">
                        <i class="fa-brands fa-linkedin-in text-lg"></i>
                    </a>
                    <a href="https://github.com/eahmedalsorori" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                        class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-900 hover:text-white transition">
                        <i class="fa-brands fa-github text-lg"></i>
                    </a>
                    <a href="https://eahmedalsorori.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Portfolio Website"
                        class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-green-600 hover:text-white transition">
                        <i class="fa-solid fa-globe text-lg"></i>
                    </a>
                    <a href="mailto:ahmedalsarori881@gmail.com" aria-label="Email"
                        class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-green-600 hover:text-white transition">
                        <i class="fa-solid fa-envelope text-lg"></i>
                    </a>
                    <a href="https://wa.me/967737762223?text=Hello%20Ahmed,%20I%20would%20like%20to%20connect:" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                        class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-emerald-500 hover:text-white transition">
                        <i class="fa-brands fa-whatsapp text-lg"></i>
                    </a>
                    <a href="https://t.me/Eahmeda" target="_blank" rel="noopener noreferrer" aria-label="Telegram"
                        class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-sky-500 hover:text-white transition">
                        <i class="fa-brands fa-telegram text-lg"></i>
                    </a>
                </div>

                <!-- Quick Message Form -->
                <form action="contact.html" method="GET" class="space-y-3">
                    <h4 class="text-sm font-semibold text-gray-800 dark:text-gray-200"
                        data-lang-en="Send a quick message"
                        data-lang-ar="أرسل لي رسالة سريعة">Send a quick message</h4>
                    <div class="flex gap-2">
                        <input
                            class="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
                            type="text" name="message" placeholder="Write a message or role inquiry...">
                        <button type="submit" aria-label="Send Message"
                            class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-bold transition">
                            <i class="fa-solid fa-paper-plane"></i>
                        </button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Professional Direct Contact Strip -->
        <div class="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <a href="mailto:ahmedalsarori881@gmail.com"
                class="flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-green-600 hover:text-white transition group">
                <span class="truncate">ahmedalsarori881@gmail.com</span>
                <i class="fa-solid fa-envelope text-lg text-green-600 group-hover:text-white"></i>
            </a>

            <div class="flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-gray-200 dark:bg-gray-800 transition">
                <span class="truncate"
                    data-lang-en="Open to Remote &amp; Relocation (EU)"
                    data-lang-ar="متاح للعمل عن بُعد والانتقال إلى أوروبا">Open to Remote &amp; Relocation (EU)</span>
                <i class="fa-solid fa-location-dot text-lg text-green-600"></i>
            </div>

            <a href="tel:+967772223904" dir="ltr"
                class="flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-green-600 hover:text-white transition group">
                <span>+967 772 223 904</span>
                <i class="fa-solid fa-phone text-lg text-green-600 group-hover:text-white"></i>
            </a>

            <a href="https://www.linkedin.com/in/eahmed-alsorori" target="_blank" rel="noopener noreferrer"
                class="flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-blue-600 hover:text-white transition group">
                <span class="truncate">linkedin.com/in/eahmed-alsorori</span>
                <i class="fa-brands fa-linkedin text-lg text-blue-600 group-hover:text-white"></i>
            </a>
        </div>

        <!-- Copyright -->
        <div class="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500">
            <p data-lang-en="© 2026 Ahmed Abdullah Al-Sorori. All rights reserved."
                data-lang-ar="جميع الحقوق محفوظة © 2026 أحمد عبدالله السروري">
                © 2026 Ahmed Abdullah Al-Sorori. All rights reserved.
            </p>
        </div>
    </div>
</footer>
`;

// حقن الفوتر تلقائياً في العنصر المخصص عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", function () {
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        footerContainer.innerHTML = footerHTML;
    }
});

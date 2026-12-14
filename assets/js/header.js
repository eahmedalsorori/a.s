const headerHTML = `
    <!-- Start Header -->
    <header class="sticky top-0 z-50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

      <!-- Light Mode Avatar -->
<img src="assets/img/pic.png" alt="Ahmed Abdullah Al-Sorori"
    class="h-10 w-10 rounded-full object-cover ring-2 ring-green-500/30 dark:hidden">

<!-- Dark Mode Avatar -->
<img src="assets/img/pic.png" alt="Ahmed Abdullah Al-Sorori Dark"
    class="h-10 w-10 rounded-full object-cover ring-2 ring-green-400/30 hidden dark:block">
               <span class="text-xl font-bold tracking-wide text-gray-900 dark:text-white"
                    data-lang-en="Ahmed Al-Sorori"
                    data-lang-ar="م. أحمد السروري">En.Ahmed Al-Sorori</span>
            </a>

            <!-- Desktop Nav -->
            <nav class="hidden md:flex items-center gap-8 font-medium">
                <a href="index.html" class="hover:text-green-500 dark:hover:text-green-400 transition"
                    data-lang-en="Home" data-lang-ar="الرئيسية">Home</a>
                <a href="services.html" class="hover:text-green-500 dark:hover:text-green-400 transition"
                    data-lang-en="Services" data-lang-ar="خدماتي">Services</a>
                <a href="who.html" class="hover:text-green-500 dark:hover:text-green-400 transition"
                    data-lang-en="About Me" data-lang-ar="من أنا">About Me</a>
                <a href="my-skills.html" class="hover:text-green-500 dark:hover:text-green-400 transition"
                    data-lang-en="Skills" data-lang-ar="مهاراتي">Skills</a>
                <a href="my-portfolio.html" class="hover:text-green-500 dark:hover:text-green-400 transition"
                    data-lang-en="Portfolio" data-lang-ar="معرض أعمالي">Portfolio</a>
                <a href="contact.html" class="hover:text-green-500 dark:hover:text-green-400 transition"
                    data-lang-en="Contact" data-lang-ar="تواصل معي">Contact</a>
            </nav>

            <!-- Actions (Lang, DarkMode, Mobile Menu Button) -->
            <div class="flex items-center gap-3">
                <button type="button" onclick="toggleLanguage()"
                    class="px-3 py-1.5 text-sm font-semibold rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                    <i class="fa-solid fa-globe mr-1"></i> <span id="lang-btn-text">AR</span>
                </button>
                <button type="button" onclick="toggleDarkMode()" aria-label="Toggle Dark Mode"
                    class="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                    <i class="fa-solid fa-moon dark:hidden text-gray-700"></i>
                    <i class="fa-solid fa-sun hidden dark:block text-yellow-400"></i>
                </button>
                <!-- Mobile Menu Button -->
                <button type="button" onclick="toggleMobileMenu()" aria-label="Toggle Mobile Menu"
                    class="md:hidden p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition focus:outline-none">
                    <i class="fa-solid fa-bars text-xl text-gray-700 dark:text-gray-300"></i>
                </button>
            </div>
        </div>

        <!-- Mobile Menu Dropdown -->
        <div id="mobile-menu"
            class="hidden md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 space-y-3 font-medium">
            <a href="index.html" class="block hover:text-green-500 transition py-1"
                data-lang-en="Home" data-lang-ar="الرئيسية">Home</a>
            <a href="services.html" class="block hover:text-green-500 transition py-1"
                data-lang-en="Services" data-lang-ar="خدماتي">Services</a>
            <a href="who.html" class="block hover:text-green-500 transition py-1"
                data-lang-en="About Me" data-lang-ar="من أنا">About Me</a>
            <a href="my-skills.html" class="block hover:text-green-500 transition py-1"
                data-lang-en="Skills" data-lang-ar="مهاراتي">Skills</a>
            <a href="my-portfolio.html" class="block hover:text-green-500 transition py-1"
                data-lang-en="Portfolio" data-lang-ar="معرض أعمالي">Portfolio</a>
            <a href="contact.html" class="block hover:text-green-500 transition py-1"
                data-lang-en="Contact" data-lang-ar="تواصل معي">Contact</a>
        </div>
    </header>
`;

// دالة لحقن الهيدر تلقائياً في عنصر يحمل id معين (مثلاً id="header-container")
document.addEventListener("DOMContentLoaded", () => {
    const headerContainer = document.getElementById("header-container");
    if (headerContainer) {
        headerContainer.innerHTML = headerHTML;
    }
});

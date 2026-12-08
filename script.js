// JavaScript for Premium Travel Website

document.addEventListener("DOMContentLoaded", function () {
  // ========== Navbar Languages ==========
  const translations = {
    en: {
      home: "Home",
      destinations: "Destinations",
      allDestinations: "All Destinations",
      seoul: "Seoul",
      busan: "Busan",
      jeju: "Jeju Island",
      gyeongju: "Gyeongju",
      muslimEssentials: "Muslim Essentials",
      hotels: "Hotels",
      halalFood: "Halal Food",
      prayer: "Prayer",
      muslimMap: "Muslim Travel Map",
      travelGuides: "Travel Guides",
      community: "Community",
      about: "About",
      contact: "Contact",
      planTrip: "Plan Your Trip",
      // ========== Hero Section Languages ==========
      travel: "Travel",
      TheWorldWithUs: "The World With Us",
      startJourney: "Start Your Journey",
      hotel: "Hotel",
      halalFood: "Halal Food",
      prayer: "Prayer",
      // ========== slider-controls ==========
      planKoreanJourney: "Plan Your Korean Journey",
      findUnforgettableTrip: "Find your next unforgettable trip",
      destination: "Destination",
      seoul: "Seoul",
      busan: "Busan",
      jeju: "Jeju Island",
      gyeongju: "Gyeongju",
      bookingDate: "Booking Date",
      travelers: "Travellers",
      "1Person": "1 Person",
      "2People": "2 People",
      "3People": "3 People",
      "4People": "4 People",
      "5People": "5 People",
      "6People": "6 People",
      "7People": "7 People",
      "8People": "8 People",
      booknow: "Book Now",
      // ========== Explore Destination Section ==========
      exploreDestinations: "Explore Destinations",
      discoverourmost:
        "Discover our most sought-after destinations, each offering unique experiences and breathtaking views.",
      seoulDestination: "Seoul Special City, Seoul",
      seoulDescription: "The Heart of Korean Culture",
      busanDestination: "Busan Metropolitan City, Busan",
      busanDescription: "Where the City Meets the Ocean",
      jejuDestination: "Jeju Special Self-Governing Province, Jeju Island",
      jejuDescription: "Discover Nature's Paradise",
      gyeongjuDestination: "Gyeongsangbuk-do, Gyeongju",
      gyeongjuDescription: "A Journey Through Ancient Korea",
      // ========== HOTEL COLUMN ==========
      featuredHotelsSeoul: "Featured Hotels in Seoul",
      stayInComfort: "Stay in Comfort and Style",
      topRatedHotels: "Top rated hotels for your journey in Seoul.",
      fromPriceHotel: "From ₩320,000 / night",
      viewMoreHotels: "View More Hotels",
      // ========== HALAL FOOD COLUMN ==========
      halalFoodDiscovery: "Halal Food Discovery",
      tasteWithConfidence: "Taste with Confidence",
      recommendedHalalRestaurants:
        "Recommended halal restaurants across Korea.",
      fromPriceHalalFood: "From ₩12,000 / person",
      viewMoreRestaurants: "View More Restaurants",
      // ========== PRAYER TIMES COLUMN ==========
      prayerTimesToday: "Prayer Times Today",
      prayerLocation: "Seoul, South Korea",
      prayerTimezone: "KST (UTC+9)",
      seeDetails: "See Details",
      prayerFajr: "Fajr",
      prayerDhuhr: "Dhuhr",
      prayerAsr: "Asr",
      prayerMaghrib: "Maghrib",
      prayerIsha: "Isha",
      MuslimTravelGuide: "Muslim Travel Guide",
      travelKoreaWithConfidence: "Travel Korea with Confidence",
      practicalTipsGuides:
        "Get practical tips, guides, and insights for a smooth journey.",
      readOurGuide: "Read Our Guide",
      CommunityExperiences: "Community Experiences",
      realExperiencesSharedJourneys: "Real Experiences, Shared Journeys",
      joinOurCommunity: "Join our global Muslim travelers community in Korea.",
      joinCommunity: "Join Community",
      subscribeToNewsletter: "Subscribe to Our Newsletter",
      latestTravelTips:
        "Get the latest travel tips, halal updates, and exclusive offers.",
      yourEmailAddress: "Your email address",
      subscribe: "Subscribe",
      readyForNextJourney: "Ready for your next journey?",
      letUsCraftYourPerfectTravelExperience:
        "Let us craft your perfect travel experience. Contact our travel experts today to start planning your unforgettable adventure.",
      planYourTrip: "Plan Your Trip",
      // ========== Footer ==========
      footerDescription:
        "A Muslim travel platform to explore South Korea with confidence.",
      quickLinks: "Quick Links",
      destinations: "Destinations",
      muslimEssentials: "Muslim Essentials",
      travelGuides: "Travel Guides",
      community: "Community",
      support: "Support",
      faq: "FAQ",
      contact: "Contact",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
      sitemap: "Sitemap",
      stayConnected: "Stay Connected",
      Allrightsreserved: "© 2026 Rihla Korea. All rights reserved."
    },
    id: {
      home: "Beranda",
      destinations: "Destinasi",
      allDestinations: "Semua Destinasi",
      seoul: "Seoul",
      busan: "Busan",
      jeju: "Pulau Jeju",
      gyeongju: "Gyeongju",
      muslimEssentials: "Kebutuhan Muslim",
      hotels: "Hotel",
      halalFood: "Makanan Halal",
      prayer: "Tempat Salat",
      muslimMap: "Peta Wisata Muslim",
      travelGuides: "Panduan Wisata",
      community: "Komunitas",
      about: "Tentang",
      contact: "Kontak",
      planTrip: "Rencanakan Perjalanan",
      // ========== Hero Section Languages ==========
      travel: "Wisata",
      TheWorldWithUs: "Jelajahi Korea Bersama Kami",
      startJourney: "Mulai Perjalananmu",
      hotel: "Hotel",
      halalFood: "Makanan Halal",
      prayer: "Tempat Ibadah",
      // ========== slider-controls ==========
      planKoreanJourney: "Rencanakan Perjalananmu ke Korea",
      findUnforgettableTrip: "Temukan perjalanan tak terlupakan berikutnya",
      destination: "Destinasi",
      seoul: "Seoul",
      busan: "Busan",
      jeju: "	Pulau Jeju",
      gyeongju: "Gyeongju",
      bookingDate: "Tanggal Pemesanan",
      travelers: "Wisatawan",
      "1Person": "1 Orang",
      "2People": "2 Orang",
      "3People": "3 Orang",
      "4People": "4 Orang",
      "5People": "5 Orang",
      "6People": "6 Orang",
      "7People": "7 Orang",
      "8People": "8 Orang",
      booknow: "Pesan Sekarang",
      // ========== Explore Destination Section ==========
      exploreDestinations: "Jelajahi Destinasi",
      discoverourmost:
        "Temukan destinasi paling populer kami, masing-masing menawarkan pengalaman unik dan pemandangan yang menakjubkan.",
      seoulDestination: "Kota Khusus Seoul, Seoul",
      seoulDescription: "Pusat Kebudayaan Korea",
      busanDestination: "Kota Metropolitan Busan, Busan",
      busanDescription: "Tempat Kota Bertemu dengan Laut",
      jejuDestination: "Provinsi Otonomi Khusus Jeju, Pulau Jeju",
      jejuDescription: "Temukan Surga Alam",
      gyeongjuDestination: "Provinsi Gyeongsang Utara, Gyeongju",
      gyeongjuDescription: "Perjalanan Menelusuri Korea Kuno",
      // ========== HOTEL COLUMN ==========
      featuredHotelsSeoul: "Hotel Pilihan di Seoul",
      stayInComfort: "Menginap dengan Nyaman",
      topRatedHotels:
        "Hotel dengan rating tertinggi untuk perjalananmu di Seoul.",
      fromPriceHotel: "Mulai dari ₩320.000 / malam",
      viewMoreHotels: "Lihat Hotel Lainnya",
      // ========== HALAL FOOD COLUMN ==========
      halalFoodDiscovery: "Jelajahi Kuliner Halal",
      tasteWithConfidence: "Nikmati Makanan dengan Tenang",
      recommendedHalalRestaurants:
        "Rekomendasi restoran halal di seluruh Korea.",
      fromPriceHalalFood: "Mulai dari ₩12.000 / orang",
      viewMoreRestaurants: "Lihat Restoran Lainnya",
      // ========== PRAYER TIMES COLUMN ==========
      prayerTimesToday: "Jadwal Salat Hari Ini",
      prayerLocation: "Seoul, Korea Selatan",
      prayerTimezone: "Waktu Korea (UTC+9)",
      seeDetails: "Lihat Detail",
      prayerFajr: "Subuh",
      prayerDhuhr: "Zuhur",
      prayerAsr: "Asar",
      prayerMaghrib: "Magrib",
      prayerIsha: "Isya",
      MuslimTravelGuide: "Panduan Wisata Muslim",
      travelKoreaWithConfidence: "Jelajahi Korea dengan Percaya Diri",
      practicalTipsGuides:
        "Dapatkan tips praktis, panduan, dan informasi untuk perjalanan yang lancar dan nyaman.",
      readOurGuide: "Baca Panduan Kami",
      CommunityExperiences: "Pengalaman Komunitas",
      realExperiencesSharedJourneys: "Pengalaman Nyata, Perjalanan Bersama",
      joinOurCommunity:
        "Bergabunglah dengan komunitas wisatawan Muslim dari seluruh dunia di Korea.",
      joinCommunity: "Bergabung dengan Komunitas",
      subscribeToNewsletter: "Berlangganan Newsletter Kami",
      latestTravelTips:
        "Dapatkan tips perjalanan terbaru, pembaruan halal, dan penawaran eksklusif.",
      yourEmailAddress: "Alamat Email Anda",
      subscribe: "Berlangganan",
      readyForNextJourney: "Siap untuk Perjalanan Berikutnya?",
      letUsCraftYourPerfectTravelExperience:
        "Biarkan kami membantu merancang pengalaman perjalanan terbaik untuk Anda. Hubungi tim ahli perjalanan kami hari ini untuk mulai merencanakan petualangan yang tak terlupakan.",
      planYourTrip: "Rencanakan Perjalanan Anda",
      // ========== Footer ==========
      footerDescription:
        "Platform wisata Muslim untuk menjelajahi Korea Selatan dengan nyaman dan percaya diri.",
      quickLinks: "Tautan Cepat",
      support: "Bantuan",
      faq: "Pertanyaan Umum",
      privacyPolicy: "Kebijakan Privasi",
      termsOfService: "Ketentuan Layanan",
      sitemap: "Peta Situs",
      stayConnected: "Tetap Terhubung",
      Allrightsreserved: "© 2026 Rihla Korea. Hak cipta dilindungi."
    },
    ko: {
      home: "홈",
      destinations: "여행지",
      allDestinations: "전체 여행지",
      seoul: "서울",
      busan: "부산",
      jeju: "제주도",
      gyeongju: "경주",
      muslimEssentials: "무슬림 여행 필수 정보",
      hotels: "호텔",
      halalFood: "할랄 음식",
      prayer: "기도",
      muslimMap: "무슬림 여행 지도",
      travelGuides: "여행 가이드",
      community: "커뮤니티",
      about: "소개",
      contact: "문의하기",
      planTrip: "여행 계획하기",
      // ========== Hero Section Languages ==========
      travel: "여행",
      TheWorldWithUs: "우리와 함께 한국을 탐험하세요",
      startJourney: "여행 시작하기",
      hotel: "호텔",
      halalFood: "할랄 음식",
      prayer: "기도 장소",
      // ========== slider-controls ==========
      planKoreanJourney: "한국 여행을 계획하세요",
      findUnforgettableTrip: "잊지 못할 다음 여행을 찾아보세요",
      destination: "여행지",
      seoul: "서울",
      busan: "부산",
      jeju: "제주도",
      gyeongju: "경주",
      bookingDate: "예약 날짜",
      travelers: "여행객",
      "1Person": "1명",
      "2People": "2명",
      "3People": "3명",
      "4People": "4명",
      "5People": "5명",
      "6People": "6명",
      "7People": "7명",
      "8People": "8명",
      booknow: "지금 예약하기",
      // ========== Explore Destination Section ==========
      exploreDestinations: "여행지 둘러보기",
      discoverourmost:
        "가장 인기 있는 여행지를 만나보세요. 각 여행지는 특별한 경험과 아름다운 풍경을 선사합니다.",
      seoulDestination: "서울특별시, 서울",
      seoulDescription: "한국 문화의 중심지",
      busanDestination: "부산광역시, 부산",
      busanDescription: "도시와 바다가 만나는 곳",
      jejuDestination: "제주특별자치도, 제주도",
      jejuDescription: "자연의 낙원을 만나보세요",
      gyeongjuDestination: "경상북도, 경주",
      gyeongjuDescription: "고대 한국의 역사 속으로 떠나는 여행",
      // ========== HOTEL COLUMN ==========
      featuredHotelsSeoul: "서울 추천 호텔",
      stayInComfort: "편안한 숙박",
      topRatedHotels: "서울 여행을 위한 평점 높은 호텔을 만나보세요.",
      fromPriceHotel: "1박 ₩320,000부터",
      viewMoreHotels: "더 많은 호텔 보기",
      // ========== HALAL FOOD COLUMN ==========
      halalFoodDiscovery: "할랄 음식 탐방",
      tasteWithConfidence: "안심하고 맛있게 즐기세요",
      recommendedHalalRestaurants:
        "한국 전역의 추천 할랄 레스토랑을 만나보세요.",
      fromPriceHalalFood: "1인 ₩12,000부터",
      viewMoreRestaurants: "더 많은 레스토랑 보기",
      // ========== PRAYER TIMES COLUMN ==========
      prayerTimesToday: "오늘의 기도 시간",
      prayerLocation: "대한민국 서울",
      prayerTimezone: "한국 표준시 (UTC+9)",
      seeDetails: "자세히 보기",
      prayerFajr: "파즈르 (새벽 기도)",
      prayerDhuhr: "두흐르 (정오 기도)",
      prayerAsr: "아스르 (오후 기도)",
      prayerMaghrib: "마그리브 (일몰 기도)",
      prayerIsha: "	이샤 (밤 기도)",
      MuslimTravelGuide: "무슬림 여행 가이드",
      travelKoreaWithConfidence: "자신 있게 떠나는 한국 여행",
      practicalTipsGuides:
        "편안하고 순조로운 여행을 위한 실용적인 팁과 가이드를 확인하세요.",
      readOurGuide: "여행 가이드 보기",
      CommunityExperiences: "커뮤니티 여행 경험",
      realExperiencesSharedJourneys: "실제 경험을 나누고 함께하는 여행",
      joinOurCommunity:
        "한국을 여행하는 전 세계 무슬림 여행자 커뮤니티에 참여하세요.",
      joinCommunity: "커뮤니티 참여하기",
      subscribeToNewsletter: "뉴스레터 구독하기",
      latestTravelTips:
        "최신 여행 팁과 할랄 관련 소식 및 특별 혜택을 받아보세요.",
      yourEmailAddress: "이메일 주소를 입력하세요",
      subscribe: "구독하기",
      readyForNextJourney: "다음 여행을 떠날 준비가 되셨나요?",
      letUsCraftYourPerfectTravelExperience:
        "완벽한 여행 경험을 만들어 드리겠습니다. 잊지 못할 여행을 계획할 수 있도록 지금 여행 전문가에게 문의하세요.",
      planYourTrip: "여행 계획하기",
      // ========== Footer ==========
      footerDescription:
        "안심하고 자신 있게 대한민국을 여행할 수 있도록 돕는 무슬림 여행 플랫폼입니다.",
      quickLinks: "바로가기",
      support: "고객 지원",
      faq: "자주 묻는 질문",
      privacyPolicy: "개인정보 처리방침",
      termsOfService: "이용약관",
      sitemap: "소통하기",
      stayConnected: "소통하기",
      Allrightsreserved: "© 2026 Rihla Korea. 모든 권리 보유."
    },
  };
  const languageSelector = document.querySelector(".language-selector");
  const languageSwitch = languageSelector.querySelector(".language-switch");
  const languageMenu = languageSelector.querySelector(".language-menu");
  const languageCode = languageSelector.querySelector(".current-language");

  function setLanguage(language) {
    const selectedTranslations = translations[language];
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = selectedTranslations[element.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.placeholder =
        selectedTranslations[element.dataset.i18nPlaceholder];
    });
    languageCode.textContent = language.toUpperCase();
    const languageNames = {
      en: "English",
      id: "Bahasa Indonesia",
      ko: "Korean",
    };
    languageSwitch.setAttribute(
      "aria-label",
      `Change language (${languageNames[language]})`,
    );
    languageMenu.querySelectorAll("[data-language]").forEach((option) => {
      option.setAttribute(
        "aria-current",
        option.dataset.language === language ? "true" : "false",
      );
    });
  }

  languageSwitch.addEventListener("click", function () {
    const isOpen = languageMenu.classList.toggle("is-open");
    languageSwitch.setAttribute("aria-expanded", isOpen);
  });

  languageMenu.querySelectorAll("[data-language]").forEach((option) => {
    option.addEventListener("click", function () {
      setLanguage(this.dataset.language);
      languageMenu.classList.remove("is-open");
      languageSwitch.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", function (event) {
    if (!languageSelector.contains(event.target)) {
      languageMenu.classList.remove("is-open");
      languageSwitch.setAttribute("aria-expanded", "false");
    }
  });

  languageSwitch.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      languageMenu.classList.remove("is-open");
      languageSwitch.setAttribute("aria-expanded", "false");
    }
  });

  setLanguage("en");

  // ========== Mobile Navigation ==========
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNavigation = document.getElementById("primary-navigation");
  const navigationDropdowns =
    primaryNavigation.querySelectorAll(".nav-dropdown");

  menuToggle.addEventListener("click", function () {
    const isOpen = primaryNavigation.classList.toggle("is-open");
    navigationDropdowns.forEach((dropdown) => {
      dropdown.classList.remove("is-open");
      dropdown
        .querySelector(".dropdown-trigger")
        .setAttribute("aria-expanded", "false");
    });
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
  });

  navigationDropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector(".dropdown-trigger");
    trigger.addEventListener("click", function () {
      const isOpen = dropdown.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", isOpen);
    });
  });

  primaryNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", function () {
      primaryNavigation.classList.remove("is-open");
      navigationDropdowns.forEach((dropdown) => {
        dropdown.classList.remove("is-open");
        dropdown
          .querySelector(".dropdown-trigger")
          .setAttribute("aria-expanded", "false");
      });
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });

  // ========== Header Scroll Effect ==========
  const header = document.getElementById("header");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // ========== Booking Search ==========
  const bookingForm = document.getElementById("booking-form");
  const bookingDate = document.getElementById("booking-date");
  const bookingFeedback = document.getElementById("booking-feedback");
  const today = new Date();
  bookingDate.min = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const destination = document.getElementById("booking-destination");
    const travelers = document.getElementById("booking-travelers");
    const destinationName = destination.selectedOptions[0].textContent;
    const travelerCount = Number(travelers.value);
    const travelerLabel = travelerCount === 1 ? "traveler" : "travelers";
    const destinationCard = document.getElementById(destination.value);

    bookingFeedback.textContent = `Showing ${destinationName} for ${bookingDate.value} with ${travelerCount} ${travelerLabel}.`;
    destinationCard.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // ========== Newsletter Signup ==========
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterFeedback = document.getElementById("newsletter-feedback");

  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    newsletterFeedback.textContent = "Newsletter sign-up is coming soon.";
  });

  // ========== Hero Slider ==========
  const heroCards = document.querySelectorAll(".hero .card");
  const heroDots = document.querySelectorAll(".hero .dot");
  const prevArrow = document.querySelector(".prev-arrow");
  const nextArrow = document.querySelector(".next-arrow");
  const pageNumber = document.querySelector(".page-number");

  let currentSlide = 0;
  const totalSlides = heroCards.length;

  // Initialize hero slider
  function initHeroSlider() {
    updateHeroSlider();

    // Auto slide every 5 seconds
    setInterval(() => {
      nextHeroSlide();
    }, 5000);
  }

  // Update hero slider based on current slide
  function updateHeroSlider() {
    // Remove active class from all cards and dots
    heroCards.forEach((card) => card.classList.remove("active"));
    heroDots.forEach((dot) => dot.classList.remove("active"));

    // Add active class to current slide
    heroCards[currentSlide].classList.add("active");
    heroDots[currentSlide].classList.add("active");

    // Update page number (with leading zero)
    pageNumber.textContent = (currentSlide + 1).toString().padStart(2, "0");
  }

  // Go to specific slide in hero
  function goToHeroSlide(slideIndex) {
    currentSlide = slideIndex;
    if (currentSlide >= totalSlides) currentSlide = 0;
    if (currentSlide < 0) currentSlide = totalSlides - 1;

    updateHeroSlider();
  }

  // Next slide in hero
  function nextHeroSlide() {
    currentSlide++;
    if (currentSlide >= totalSlides) currentSlide = 0;
    updateHeroSlider();
  }

  // Previous slide in hero
  function prevHeroSlide() {
    currentSlide--;
    if (currentSlide < 0) currentSlide = totalSlides - 1;
    updateHeroSlider();
  }

  // Event Listeners for hero slider
  prevArrow.addEventListener("click", prevHeroSlide);
  nextArrow.addEventListener("click", nextHeroSlide);

  // Dot click events for hero slider
  heroDots.forEach((dot) => {
    dot.addEventListener("click", function () {
      const slideIndex = parseInt(this.getAttribute("data-index"));
      goToHeroSlide(slideIndex);
    });
  });

  // Card click events for hero slider
  heroCards.forEach((card) => {
    card.addEventListener("click", function () {
      const slideIndex = parseInt(this.getAttribute("data-index"));
      goToHeroSlide(slideIndex);
    });
  });

  // Initialize the hero slider
  initHeroSlider();

  // ========== Testimonials Slider ==========
  const testimonials = document.querySelectorAll(".testimonial");
  const testimonialDots = document.querySelectorAll(".testimonial-dot");
  let currentTestimonial = 0;

  // Initialize testimonials slider
  function initTestimonialSlider() {
    updateTestimonialSlider();

    // Auto slide every 7 seconds
    setInterval(() => {
      nextTestimonial();
    }, 7000);
  }

  // Update testimonial slider
  function updateTestimonialSlider() {
    // Hide all testimonials
    testimonials.forEach((testimonial) => {
      testimonial.style.display = "none";
    });

    // Remove active class from all dots
    testimonialDots.forEach((dot) => {
      dot.classList.remove("active");
    });

    // Show current testimonial and activate dot
    testimonials[currentTestimonial].style.display = "block";
    testimonialDots[currentTestimonial].classList.add("active");
  }

  // Next testimonial
  function nextTestimonial() {
    currentTestimonial++;
    if (currentTestimonial >= testimonials.length) currentTestimonial = 0;
    updateTestimonialSlider();
  }

  // Dot click events for testimonials
  testimonialDots.forEach((dot) => {
    dot.addEventListener("click", function () {
      const testimonialIndex = parseInt(this.getAttribute("data-index"));
      currentTestimonial = testimonialIndex;
      updateTestimonialSlider();
    });
  });

  // Initialize testimonials slider
  initTestimonialSlider();

  // ========== Smooth Scrolling for Navigation Links ==========
  document.querySelectorAll("nav a, .btn, .book-now").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Only handle internal links
      if (href.startsWith("#")) {
        e.preventDefault();

        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // ========== Search Functionality ==========
  const searchIcon = document.querySelector(".search-icon");
  searchIcon.addEventListener("click", function () {
    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.placeholder = "Search destinations...";
    searchInput.style.cssText = `
                    position: absolute;
                    top: 100%;
                    right: 0;
                    padding: 0.5rem 1rem;
                    border: 1px solid #ddd;
                    border-radius: 20px;
                    outline: none;
                    width: 200px;
                    transition: all 0.3s ease;
                `;

    this.parentElement.style.position = "relative";
    this.parentElement.appendChild(searchInput);

    searchInput.focus();

    searchInput.addEventListener("blur", function () {
      this.remove();
    });

    searchInput.addEventListener("keyup", function (e) {
      if (e.key === "Enter") {
        alert(
          "Search functionality would be implemented here. Searching for: " +
            this.value,
        );
        this.remove();
      }
    });
  });

  // ========== Destination Card Hover Effects ==========
  const destinationCards = document.querySelectorAll(".destination-card");
  destinationCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

  // ========== Plan Your Trip Button ==========
  const planTripBtn = document.querySelector(".cta .btn");
  planTripBtn.addEventListener("click", function (e) {
    e.preventDefault();
    alert(
      "Contact form would open here for you to plan your trip with our travel experts.",
    );
  });
});

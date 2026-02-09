const WHATSAPP_PHONE = "7XXXXXXXXXX";
const BRAND_NAME = "BRAND_NAME_HERE";
const MODELS = [
  { name: "Model One", description: "Компактный гидравлический механизм, мягкий контур, стабильный результат." },
  { name: "Model Two", description: "Трёхкомпонентная система для индивидуальной настройки уровня жёсткости." },
  { name: "Model Three", description: "Универсальная модель для устойчивого контроля и комфорта в быту." },
];
const DOCTORS = [
  {
    id: "d1",
    name: "Алексей Савинов",
    title: "Уролог-андролог, руководитель направления",
    city: "Москва",
    experienceYears: 18,
    credentials: ["К.м.н.", "Стаж хирургии 18 лет", "100+ операций"],
    photo: "assets/doctor-1.svg",
  },
  {
    id: "d2",
    name: "Марина Рощина",
    title: "Уролог, эксперт по реконструктивной хирургии",
    city: "Санкт-Петербург",
    experienceYears: 15,
    credentials: ["Стаж 15 лет", "Международные стажировки", "Фокус на безопасности"],
    photo: "assets/doctor-2.svg",
  },
  {
    id: "d3",
    name: "Игорь Нестеров",
    title: "Уролог-андролог",
    city: "Казань",
    experienceYears: 12,
    credentials: ["Стаж 12 лет", "Член профильных обществ", "Персональные протоколы"],
    photo: "assets/doctor-3.svg",
  },
  {
    id: "d4",
    name: "Елена Горчакова",
    title: "Уролог, хирург",
    city: "Екатеринбург",
    experienceYears: 14,
    credentials: ["Стаж 14 лет", "Автор методик", "Работа в мультидисциплинарной команде"],
    photo: "assets/doctor-4.svg",
  },
  {
    id: "d5",
    name: "Олег Тихонов",
    title: "Уролог-андролог",
    city: "Новосибирск",
    experienceYears: 11,
    credentials: ["Стаж 11 лет", "Фокус на диагностике", "Индивидуальный план"],
    photo: "assets/doctor-5.svg",
  },
  {
    id: "d6",
    name: "София Демина",
    title: "Уролог, консультант сети",
    city: "Ростов-на-Дону",
    experienceYears: 10,
    credentials: ["Стаж 10 лет", "Сопровождение пациентов", "Мягкая коммуникация"],
    photo: "assets/doctor-6.svg",
  },
];

const buildWhatsAppLink = ({ city = "", doctorName = "" } = {}) => {
  const message = `Здравствуйте. Хочу узнать о фаллопротезировании. Прошу сохранить конфиденциальность. Город: ${city || "[ваш город]"}. ${doctorName ? `Врач: ${doctorName}.` : ""}`;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
};

const attachWhatsAppButtons = () => {
  document.querySelectorAll("[data-whatsapp]").forEach((button) => {
    button.addEventListener("click", () => {
      const doctorName = button.getAttribute("data-doctor") || "";
      const city = button.getAttribute("data-city") || "";
      window.open(buildWhatsAppLink({ city, doctorName }), "_blank");
    });
  });
};

const smoothScroll = () => {
  document.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
  document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.querySelector(button.getAttribute("data-scroll"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
};

const initMobileMenu = () => {
  const burger = document.querySelector(".burger");
  const menu = document.getElementById("mobileMenu");
  const closeBtn = document.querySelector(".mobile-menu__close");
  const toggleMenu = (open) => {
    menu.style.display = open ? "flex" : "none";
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => toggleMenu(true));
  closeBtn.addEventListener("click", () => toggleMenu(false));
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
  });
};

const initFaq = () => {
  document.querySelectorAll(".faq__question").forEach((button) => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      const answer = button.nextElementSibling;
      if (answer) {
        answer.style.display = expanded ? "none" : "block";
      }
    });
  });
};

const initReveal = () => {
  const items = document.querySelectorAll(".section, .tile, .card, .implant, .timeline__item, .doctor-item");
  items.forEach((item) => item.classList.add("reveal"));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
        }
      });
    },
    { threshold: 0.2 }
  );
  items.forEach((item) => observer.observe(item));
};

const initDoctorsHero = () => {
  let currentIndex = 0;
  const nameEl = document.querySelector("[data-doctor-name]");
  const titleEl = document.querySelector("[data-doctor-title]");
  const metaEl = document.querySelector("[data-doctor-meta]");
  const photoEl = document.querySelector("[data-doctor-photo]");
  const secondaryEl = document.querySelector("[data-doctor-photo-secondary]");
  const prevBtn = document.getElementById("doctorPrev");
  const nextBtn = document.getElementById("doctorNext");
  const heroCTA = document.querySelector("[data-whatsapp='doctor']");

  const render = () => {
    const doctor = DOCTORS[currentIndex];
    const secondary = DOCTORS[(currentIndex + 1) % DOCTORS.length];
    nameEl.textContent = doctor.name;
    titleEl.textContent = `${doctor.title} · ${doctor.city}`;
    metaEl.textContent = `${doctor.experienceYears} лет опыта · ${doctor.credentials.join(" · ")}`;
    photoEl.innerHTML = `<img src="${doctor.photo}" alt="${doctor.name}" />`;
    secondaryEl.innerHTML = `<img src="${secondary.photo}" alt="${secondary.name}" />`;
    heroCTA.setAttribute("data-doctor", doctor.name);
    heroCTA.setAttribute("data-city", doctor.city);
  };

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + DOCTORS.length) % DOCTORS.length;
    render();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % DOCTORS.length;
    render();
  });

  render();
};

const initDoctorGrid = () => {
  const list = document.getElementById("doctorList");
  const filter = document.getElementById("cityFilter");
  const cities = [...new Set(DOCTORS.map((doctor) => doctor.city))];
  cities.forEach((city) => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    filter.appendChild(option);
  });

  const render = () => {
    const selected = filter.value;
    list.innerHTML = "";
    DOCTORS.filter((doctor) => selected === "all" || doctor.city === selected).forEach((doctor) => {
      const item = document.createElement("article");
      item.className = "doctor-item";
      item.innerHTML = `
        <img src="${doctor.photo}" alt="${doctor.name}" />
        <h4>${doctor.name}</h4>
        <p>${doctor.title}</p>
        <p>${doctor.city} · ${doctor.experienceYears} лет опыта</p>
        <button class="btn btn--primary" data-whatsapp="grid" data-doctor="${doctor.name}" data-city="${doctor.city}">Написать анонимно</button>
      `;
      list.appendChild(item);
    });
    attachWhatsAppButtons();
  };

  filter.addEventListener("change", render);
  render();
};

const initBrand = () => {
  document.querySelectorAll("[data-brand='text']").forEach((el) => {
    el.textContent = BRAND_NAME;
  });
};

const initModal = () => {
  const modal = document.getElementById("policyModal");
  const openBtn = document.getElementById("openPolicy");
  const closeBtn = document.querySelector(".modal__close");
  const toggle = (open) => {
    modal.style.display = open ? "flex" : "none";
    modal.setAttribute("aria-hidden", open ? "false" : "true");
  };
  openBtn.addEventListener("click", () => toggle(true));
  closeBtn.addEventListener("click", () => toggle(false));
  modal.addEventListener("click", (event) => {
    if (event.target === modal) toggle(false);
  });
};

initBrand();
attachWhatsAppButtons();
smoothScroll();
initMobileMenu();
initFaq();
initReveal();
initDoctorsHero();
initDoctorGrid();
initModal();

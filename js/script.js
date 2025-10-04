document.addEventListener('DOMContentLoaded', () => {

  const RUB_TO_USD_RATE = 90;
  const switcher = document.getElementById("language-switcher");
  let currentLang = localStorage.getItem('language') || 'ru';
  
  const translations = {
    ru: {
      catalog: "Каталог",
      about: "О нас",
      why: "Почему мы",
      contact: "Контакты",
      home: "Главная",
      cart: "Корзина",
      "hero-title": "Аутентичные туркменские ковры",
      "hero-sub": "Ручная работа с традиционными узорами",
      "hero-btn": "Перейти в каталог",
      "why-title": "Почему выбирают нас",
      "why1": "🧵 100% ручная работа",
      "why2": "🎨 Аутентичные туркменские узоры",
      "why3": "✈️ Доставка по всему миру",
      "why4": "🌍 Поддержка на русском и английском",
      "catalog-title": "Наши ковры",
      "cart-title": "Ваша корзина",
      total: "Итого:",
      "add-to-cart": "В корзину" // <-- ДОБАВЛЕНО
    },
    en: {
      catalog: "Catalog",
      about: "About Us",
      why: "Why Us",
      contact: "Contact",
      home: "Home",
      cart: "Cart",
      "hero-title": "Authentic Turkmen Carpets",
      "hero-sub": "Handmade with traditional patterns",
      "hero-btn": "Go to Catalog",
      "why-title": "Why Choose Us",
      "why1": "🧵 100% Handmade",
      "why2": "🎨 Authentic Turkmen Patterns",
      "why3": "✈️ Worldwide Shipping",
      "why4": "🌍 Support in Russian & English",
      "catalog-title": "Our Carpets",
      "cart-title": "Your Cart",
      total: "Total:",
      "add-to-cart": "Order Now" 
    }
  };

  const formatCurrency = (amount, lang) => {
    if (lang === 'en') {
      const amountUSD = amount / RUB_TO_USD_RATE;
      return `$${amountUSD.toFixed(2)}`;
    }
    return `${amount.toFixed(0)} ₽`;
  };

  const setLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem('language', lang);
    if(switcher) switcher.value = lang;
    document.querySelectorAll("[data-translate]").forEach((el) => {
      const key = el.getAttribute("data-translate");
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });
    updateAllPrices(lang);
  };
  
  const updateAllPrices = (lang) => {
    document.querySelectorAll('.price[data-price]').forEach(priceEl => {
      const priceInRub = parseFloat(priceEl.dataset.price);
      priceEl.textContent = formatCurrency(priceInRub, lang);
    });
    document.querySelectorAll('#cart-items li[data-price-rub]').forEach(itemEl => {
      const priceInRub = parseFloat(itemEl.dataset.priceRub);
      const name = itemEl.dataset.name;
      itemEl.textContent = `${name} — ${formatCurrency(priceInRub, lang)}`;
    });
    updateCartTotalDisplay();
  };
  
  if (switcher) {
    switcher.addEventListener("change", (e) => setLanguage(e.target.value));
  }

  const cartOverlay = document.querySelector('.cart-overlay');
  const openCartBtn = document.querySelector('.header-cart-btn');
  const closeCartBtn = document.querySelector('.close-cart-btn');
  const cartItemsEl = document.getElementById("cart-items");
  const cartTotalEl = document.getElementById("cart-total");
  const headerCartTotalEl = document.getElementById("header-cart-total");
  let totalInRub = 0;

  const openCart = () => cartOverlay?.classList.add('is-visible');
  const closeCart = () => cartOverlay?.classList.remove('is-visible');

  if(openCartBtn) openCartBtn.addEventListener('click', openCart);
  if(closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if(cartOverlay) {
    cartOverlay.addEventListener('click', (e) => {
      if (e.target === cartOverlay) closeCart();
    });
  }

  const updateCartTotalDisplay = () => {
    const formattedTotal = formatCurrency(totalInRub, currentLang);
    if (cartTotalEl) cartTotalEl.textContent = formattedTotal;
    if (headerCartTotalEl) headerCartTotalEl.textContent = formattedTotal;
  };
  
  document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
      const product = button.closest('.product');
      if (!product) return;
      const name = product.querySelector("h3").textContent;
      const priceEl = product.querySelector(".price");
      if (!priceEl || !priceEl.dataset.price) return;
      const priceInRub = parseInt(priceEl.dataset.price);
      
      if(cartItemsEl) {
        const li = document.createElement("li");
        li.dataset.priceRub = priceInRub;
        li.dataset.name = name;
        li.textContent = `${name} — ${formatCurrency(priceInRub, currentLang)}`;
        cartItemsEl.appendChild(li);
      }
      
      totalInRub += priceInRub;
      updateCartTotalDisplay();
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.startsWith('#') && document.querySelector(targetId)) {
        e.preventDefault();
        document.querySelector(targetId).scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.animate').forEach(el => observer.observe(el));

  const burger = document.querySelector('.burger-menu');
  const nav = document.querySelector('.main-nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('is-active');
      nav.classList.toggle('is-active');
    });
  }

  setLanguage(currentLang);
});
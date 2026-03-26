tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: "#A3CB3A",
        primarymidume: "#EDF5D8",
        primaryLight: "#A3CB3A1A",
        secondary: "#0A0A0A",
        secondaryLight: "#757575",
        tertiary: "#45556C",
        quaternary: "#004071",
        neutral: "#212121",
        neutral700: "#424242",
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
        condensed: ["Barlow Condensed", "sans-serif"],
      },
    },
  },
};

// <!-- Products Slider Section -->
document.addEventListener("DOMContentLoaded", function () {
  // Select every container that holds a slider
  const sliderContainers = document.querySelectorAll(".slider-container");

  sliderContainers.forEach((container) => {
    // Find elements ONLY inside this specific container
    const slider = container.querySelector(".productSlider");
    const dotsContainer = container.querySelector(".dotsContainer");
    const prevBtn = container.querySelector(".prodPrev");
    const nextBtn = container.querySelector(".prodNext");

    // If this specific section doesn't have a slider, skip it
    if (!slider) return;

    let index = 0;

    function getVisibleCards() {
      if (window.innerWidth < 640) return 1;
      if (window.innerWidth < 1024) return 2;
      if (window.innerWidth < 1280) return 3;
      return 4;
    }

    function createDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = "";
      const total = slider.children.length;
      const visible = getVisibleCards();
      const dotCount = Math.ceil(total / visible);

      for (let i = 0; i < dotCount; i++) {
        const dot = document.createElement("span");
        dot.className =
          "w-3 h-3 rounded-full border border-gray-400 cursor-pointer transition-colors";
        dot.addEventListener("click", () => {
          index = i * visible;
          updateSlider();
          resetInterval();
        });
        dotsContainer.appendChild(dot);
      }
    }

    function updateDots() {
      if (!dotsContainer) return;
      const dots = dotsContainer.children;
      const visible = getVisibleCards();
      const activeDot = Math.floor(index / visible);

      Array.from(dots).forEach((dot, i) => {
        dot.classList.remove("bg-[#0b436b]", "border-[#0b436b]");
        if (i === activeDot) {
          dot.classList.add("bg-[#0b436b]", "border-[#0b436b]");
        }
      });
    }

    function updateSlider() {
      const cardWidth = slider.children[0].offsetWidth;
      slider.style.transform = `translateX(-${index * cardWidth}px)`;
      updateDots();
    }

    function nextSlide() {
      const total = slider.children.length;
      const visible = getVisibleCards();
      if (index < total - visible) {
        index++;
      } else {
        index = 0;
      }
      updateSlider();
    }

    function prevSlide() {
      const total = slider.children.length;
      const visible = getVisibleCards();
      if (index > 0) {
        index--;
      } else {
        index = total - visible;
      }
      updateSlider();
    }

    // Attach listeners to buttons for THIS container
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        nextSlide();
        resetInterval();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        prevSlide();
        resetInterval();
      });
    }

    // Auto-slide logic for THIS container
    let autoSlide = setInterval(nextSlide, 3000);
    function resetInterval() {
      clearInterval(autoSlide);
      autoSlide = setInterval(nextSlide, 5000);
    }

    // Initialize
    createDots();
    updateSlider();

    // Handle Resize
    window.addEventListener("resize", () => {
      index = 0;
      createDots();
      updateSlider();
    });
  });
});
// <!-- Products Slider Section -->

// <!-- testimonial card slider -->

(function () {
  // 1. Grab all elements
  const t_slider = document.getElementById("testimonialSlider");
  const t_items = document.querySelectorAll(".testimonial-item");
  const t_dotsContainer = document.getElementById("testimonialDotsContainer");
  const t_prevBtn = document.getElementById("testimonialPrev");
  const t_nextBtn = document.getElementById("testimonialNext");

  // 2. SAFETY CHECK: If the container or slider doesn't exist, stop everything.
  // This prevents errors on pages that don't use the testimonial slider.
  if (!t_slider || !t_dotsContainer || t_items.length === 0) {
    return; 
  }

  let t_currentIndex = 0;
  let t_autoPlay;

  function createTestimonialDots() {
    t_dotsContainer.innerHTML = ""; // Now safe to use because of the check above
    t_items.forEach((_, i) => {
      const dot = document.createElement("div");
      dot.className =
        "testimonial-dot h-2 w-2 bg-gray-300 rounded-full transition-all duration-300 cursor-pointer";
      dot.onclick = () => {
        t_currentIndex = i;
        updateTestimonialSlider();
        resetTimer();
      };
      t_dotsContainer.appendChild(dot);
    });
  }

  function getCardsPerView() {
    if (window.innerWidth >= 1280) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function updateTestimonialSlider() {
    const cardsPerView = getCardsPerView();
    const move = 100 / cardsPerView;
    t_slider.style.transform = `translateX(-${t_currentIndex * move}%)`;

    t_items.forEach((item, i) => {
      item.classList.toggle("testimonial-active-card", i === t_currentIndex);
    });

    const dots = t_dotsContainer.querySelectorAll(".testimonial-dot");
    dots.forEach((dot, i) => {
      dot.classList.toggle("testimonial-dot-active", i === t_currentIndex);
    });
  }

  // SAFE BUTTON CLICK LOGIC
  if (t_nextBtn) {
    t_nextBtn.addEventListener("click", () => {
      t_currentIndex = (t_currentIndex + 1) % t_items.length;
      updateTestimonialSlider();
      resetTimer();
    });
  }

  if (t_prevBtn) {
    t_prevBtn.addEventListener("click", () => {
      t_currentIndex = (t_currentIndex - 1 + t_items.length) % t_items.length;
      updateTestimonialSlider();
      resetTimer();
    });
  }

  function startTimer() {
    t_autoPlay = setInterval(() => {
      t_currentIndex = (t_currentIndex + 1) % t_items.length;
      updateTestimonialSlider();
    }, 4000);
  }

  function resetTimer() {
    clearInterval(t_autoPlay);
    startTimer();
  }

  // Initialize
  createTestimonialDots();
  updateTestimonialSlider();
  startTimer();

  window.addEventListener("resize", () => {
    t_currentIndex = 0;
    updateTestimonialSlider();
  });
})();
// <!-- testimonial card slider -->

// nav bar toggle menu \

const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("translate-x-full");
});

closeBtn.addEventListener("click", () => {
  mobileMenu.classList.add("translate-x-full");
});
// nav bar toggle menu

// home hero banneer
document.addEventListener("DOMContentLoaded", () => {
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const radioNames = ["tab1", "tab2", "tab3", "tab4"];

  const handleSlide = (direction) => {
    // Find which radio is currently checked
    let currentIndex = radioNames.findIndex(
      (id) => document.getElementById(id).checked,
    );

    if (direction === "next") {
      currentIndex = (currentIndex + 1) % radioNames.length;
    } else {
      currentIndex = (currentIndex - 1 + radioNames.length) % radioNames.length;
    }

    // Check the new radio button
    const targetRadio = document.getElementById(radioNames[currentIndex]);
    targetRadio.checked = true;

    // Manually dispatch a change event in case other scripts need to know
    targetRadio.dispatchEvent(new Event("change"));
  };

  if (nextBtn) nextBtn.addEventListener("click", () => handleSlide("next"));
  if (prevBtn) prevBtn.addEventListener("click", () => handleSlide("prev"));
});

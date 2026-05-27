document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const toggle = document.querySelector("[data-theme-toggle]");
  const results = document.getElementById("results");
  const resultsCount = document.getElementById("resultsCount");

  if (toggle) {
    toggle.addEventListener("click", () => {
      root.setAttribute(
        "data-theme",
        root.getAttribute("data-theme") === "dark" ? "light" : "dark"
      );
    });
  }

  const barbers = [
    {
      title: "Licensed Barber",
      firstName: "Nitisia",
      image: "/img/tisia.jpg",
      booksy: "https://square.site/book/YJN0X1EKYVP23/nkg-barbershop-llc-west-allis-wi",
      page: "/barbers/barber-profile.html"
    },
    {
      title: "Licensed Barber",
      firstName: "Vic Styles",
      image: "/img/vicstyles.jpeg",
      booksy: "https://booksy.com/en-us/446813_vicstylez-nkg-barbershop_barber-shop_39947_milwaukee",
      page: "/barbers/barber-profile2.html"
    },
    {
      title: "Licensed Barber",
      firstName: "Gio",
      image: "/img/gio.jpeg",
      booksy: "https://app.thecut.co/barbers/giothebarber",
      page: "/barbers/barber-profile3.html"
    },
    {
      title: "Licensed Barber",
      firstName: "Vik Cutz",
      image: "/img/vik.jpeg",
      booksy: "https://booksy.com/en-us/879157_v-v-cutz-montoya-silva-nkg-barbershop_barber-shop_39947_milwaukee#ba_s=sh_1",
      page: "/barbers/barber-profile4.html"
    },
    {
      title: "Licensed Barber",
      firstName: "Faded Studio by Abe",
      image: "/img/abe.jpeg",
      booksy: "https://booksy.com/en-us/788897_faded-studio-by-abe-nkg-barbershop_barber-shop_39947_milwaukee#ba_s=sh_1",
      page: "/barbers/barber-profile5.html"
    },
    {
      title: "Licensed Barber",
      firstName: "Barber Jaz",
      image: "/img/jaz.jpg",
      booksy: "https://booksy.com/en-us/1557352_fades-by-jaz-nkg-barbershop_barber-shop_39947_milwaukee#ba_s=sr_1",
      page: "/barbers/barber-profile6.html"
    }
  ];

  function renderBarbers(list) {
    if (!results) return;

    if (list.length === 0) {
      results.innerHTML = `<p class="no-results">No barbers matched your filters.</p>`;
      if (resultsCount) {
        resultsCount.textContent = "Showing 0 barbers";
      }
      return;
    }

    results.innerHTML = list.map((barber) => {
      return `
        <div class="game-card">
          <img 
            src="${barber.image}" 
            alt="${barber.firstName}" 
            class="game-image"
            data-page="${barber.page}"
          >
          <div class="card-body">
            <h3 class="game-title">${barber.firstName}</h3>
            <p class="game-genre">${barber.title}</p>
            <p class="game-platform">Book an appointment online</p>

            <div class="tag-row">
              <a class="portfolio-link" href="${barber.page}">Portfolio</a>
            </div>

            <a class="booksy-link" href="${barber.booksy}" target="_blank" rel="noopener noreferrer">
              Book Appointment
            </a>
          </div>
        </div>
      `;
    }).join("");

    if (resultsCount) {
      resultsCount.textContent =
        list.length === 1 ? "Showing 1 barber" : `Showing ${list.length} barbers`;
    }

    const barberImages = document.querySelectorAll(".game-image");

    barberImages.forEach((image) => {
      image.addEventListener("click", () => {
        const page = image.dataset.page;
        if (page) {
          window.location.href = page;
        }
      });
    });
  }

  renderBarbers(barbers);
});
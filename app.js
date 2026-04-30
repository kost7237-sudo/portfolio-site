(function () {
  const data = window.SITE_DATA;

  function mediaMarkup(media, className, opts) {
    if (!media) {
      return "";
    }

    const options = opts || {};
    const classes = className ? ` class="${className}"` : "";

    if (media.type === "youtube") {
      const title = media.title ? ` title="${media.title}"` : ' title="YouTube video"';
      return `<iframe${classes} src="${media.src}"${title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    }

    if (media.type === "video") {
      const poster = media.poster ? ` poster="${media.poster}"` : "";
      const autoplay = options.autoplay
        ? " autoplay muted loop playsinline"
        : ' controls playsinline preload="metadata"';
      return `<video${classes} src="${media.src}"${poster}${autoplay}></video>`;
    }

    return `<img${classes} src="${media.src}" alt="" loading="lazy">`;
  }

  function renderFeaturedReel() {
    const root = document.querySelector("[data-featured-reel]");
    if (!root || !data || !data.featuredReel) {
      return;
    }

    root.innerHTML = `
      <div class="reel-media">
        ${mediaMarkup(data.featuredReel.media, "reel-video", { autoplay: false })}
      </div>
      <div class="reel-head">
        <p>Шоурил 2026</p>
      </div>
    `;
  }

  function renderCasesGrid() {
    const root = document.querySelector("[data-cases-grid]");
    if (!root || !data || !data.cases) {
      return;
    }

    root.innerHTML = data.cases.map(function (item, index) {
      const mod = index % 5;
      const sizeClass = mod === 0
        ? "case-tile case-tile-wide"
        : mod === 3
          ? "case-tile case-tile-tall"
          : "case-tile";

      return `
        <a class="${sizeClass}" href="case.html?slug=${item.slug}" aria-label="${item.title}">
          <span class="case-tile-media">
            ${mediaMarkup(item.cover, "case-tile-asset", { autoplay: true })}
          </span>
        </a>
      `;
    }).join("");
  }

  function renderRD() {
    const root = document.querySelector("[data-rd-grid]");
    if (!root || !data || !data.rd) {
      return;
    }

    root.innerHTML = data.rd.map(function (item) {
      return `
        <article class="rd-card">
          <div class="rd-card-media">
            ${mediaMarkup(item.media, "rd-card-asset", { autoplay: true })}
          </div>
        </article>
      `;
    }).join("");
  }

  function caseNavMarkup() {
    return `
      <div class="site-nav-shell">
        <nav class="site-nav" aria-label="Навигация">
          <a href="index.html">Главная</a>
          <a href="about.html">Обо мне</a>
          <a href="cases.html">Кейсы</a>
          <a href="contacts.html">Контакты</a>
        </nav>
      </div>
    `;
  }

  function renderGrinvichCase() {
    return `
      <div class="case-page-shell">
        ${caseNavMarkup()}

        <section class="case-intro-project">
          <h1>Гринвич</h1>
        </section>

        <section class="case-hero case-hero-wide case-hero-cover">
          <img class="case-hero-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/MAIN%20TITLE.png" alt="" loading="lazy">
        </section>

        <section class="case-copy-block">
          <p>
            CG-маскот для торгового центра «Гринвич» в Екатеринбурге. Мы разработали оригинального персонажа —
            зелёного пушистого маскота, который со временем стал узнаваемым образом торгового центра. За год с небольшим
            выпустили с ним много различного контента: от коротких роликов для соцсетей до двух крупных новогодних кампаний.
          </p>
          <p>
            Персонаж существует не только в рекламе, но и внутри самой среды «Гринвича»: появляется в праздничных
            локациях, взаимодействует с пространством и посетителями, живёт в сюжетах, связанных с атмосферой торгового центра.
            Кроме digital-, ТВ- и outdoor-форматов, образ используется и офлайн — в навигации внутри ТЦ, на промо-материалах и мерче.
          </p>
        </section>

        <section class="case-section">
          <h2 class="case-section-title">Process</h2>
          <div class="grinvich-process-grid">
            <figure class="case-media-block process-card process-card-a">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/4%203.png" alt="" loading="lazy">
            </figure>
            <figure class="case-media-block process-card process-card-b">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/3%205.png" alt="" loading="lazy">
            </figure>
            <figure class="case-media-block process-card process-card-c">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/4.png" alt="" loading="lazy">
            </figure>
            <figure class="case-media-block process-card process-card-d">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/Frame%202131329473.png" alt="" loading="lazy">
            </figure>
          </div>
        </section>

        <section class="case-section">
          <h2 class="case-section-title">Preview</h2>
          <div class="case-preview-block">
            <video class="case-hero-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/showreel_grinvich.mp4" poster="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/441%201.png" controls playsinline preload="metadata"></video>
          </div>
        </section>

        <section class="case-section">
          <h2 class="case-section-title">Collaboration</h2>
          <div class="grinvich-collab-grid">
            <figure class="case-media-block collab-card collab-card-a">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/DreamDuo2%201.png" alt="" loading="lazy">
            </figure>
            <figure class="case-media-block collab-card collab-card-b">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/Frame%202131329470.png" alt="" loading="lazy">
            </figure>
            <figure class="case-media-block collab-card collab-card-c">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/Frame%202131329471.png" alt="" loading="lazy">
            </figure>
          </div>
        </section>

        <section class="case-section">
          <h2 class="case-section-title">Site</h2>
          <div class="case-site-shot">
            <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/Group%202131329393.png" alt="" loading="lazy">
          </div>
        </section>

        <section class="case-section">
          <h2 class="case-section-title">Stillshots</h2>
          <div class="grinvich-stills-grid">
            <figure class="case-media-block still-card still-card-a">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/Greenvich_Base.mp4%20Comp%201%20(0-00-15-07)%201.png" alt="" loading="lazy">
            </figure>
            <figure class="case-media-block still-card still-card-b">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/grinvich_20_final_FullHD%20(1-00-03-12)%202.png" alt="" loading="lazy">
            </figure>
            <figure class="case-media-block still-card still-card-c">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/2.png" alt="" loading="lazy">
            </figure>
            <figure class="case-media-block still-card still-card-d">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/3.png" alt="" loading="lazy">
            </figure>
            <figure class="case-media-block still-card still-card-e">
              <img class="case-media-asset" src="public/cases/%D0%93%D1%80%D0%B8%D0%BD%D0%B2%D0%B8%D1%87/Greenvich_Base.mp4%20Comp%201%20(0-00-02-17)%201.png" alt="" loading="lazy">
            </figure>
          </div>
        </section>
      </div>
    `;
  }

  function renderDefaultCase(item) {
    const descriptionBlock = item.description && item.description.length
      ? `
        <section class="case-intro">
          <h1>${item.title}</h1>
          <div class="case-description">
            ${item.description.map(function (paragraph) {
              return `<p>${paragraph}</p>`;
            }).join("")}
          </div>
        </section>
      `
      : `
        <section class="case-intro case-intro-compact">
          <h1>${item.title}</h1>
        </section>
      `;

    return `
      <div class="case-page-shell">
        ${caseNavMarkup()}
        ${descriptionBlock}
        <section class="case-hero">
          ${mediaMarkup(item.hero, "case-hero-asset", { autoplay: false })}
        </section>
        <section class="case-stream">
          ${item.gallery.map(function (media) {
            const sizeClass = media.orientation === "portrait"
              ? "case-media-block case-media-block-portrait"
              : "case-media-block";

            return `
              <figure class="${sizeClass}">
                ${mediaMarkup(media, "case-media-asset", { autoplay: false })}
              </figure>
            `;
          }).join("")}
        </section>
      </div>
    `;
  }

  function renderCasePage() {
    const root = document.querySelector("[data-case-page]");
    if (!root || !data || !data.cases) {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug") || data.cases[0].slug;
    const item = data.cases.find(function (entry) {
      return entry.slug === slug;
    }) || data.cases[0];

    document.title = `${item.title} — Волынкин Константин`;
    root.innerHTML = slug === "grinvich"
      ? renderGrinvichCase()
      : renderDefaultCase(item);
  }

  renderFeaturedReel();
  renderCasesGrid();
  renderRD();
  renderCasePage();
})();

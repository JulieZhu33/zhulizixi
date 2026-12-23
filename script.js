/* ═══════════════════════════════════════════════════════════════════════
   🖼  IMAGE PLACEHOLDERS — paste your image links here
   -----------------------------------------------------------------------
   Each key below maps to an <img data-image="..."> in the HTML.
   Paste a link between the quotation marks, e.g. "https://example.com/hero.png".
   Leave unused slots as "" — the frame simply stays white/empty.
   You may also paste a link straight into the img src="" in the HTML;
   this config is just a single, easy-to-find place for all of them.
   ═══════════════════════════════════════════════════════════════════════ */
const IMAGE_PLACEHOLDERS = {
  // packback.html — paste the direct image URLs between the quotes.
  "packback-logo": "", // BARROWS logo, 277 × 25
  "packback-hero": "", // Cosmetics and recycling arrow, 600 × 600
  "packback-stakeholders": "", // Stakeholders Motivation Analysis, 600 × 600

  // PackBack Solution — paste direct image URLs in page order.
  "packback-pre-1": "", // 297 × 601
  "packback-pre-2": "", // 297 × 601
  "packback-pre-3": "", // 297 × 601
  "packback-pre-4": "", // 297 × 601
  "packback-pre-5": "", // 297 × 601
  "packback-reminder": "", // 311 × 110
  "packback-station": "", // 239 × 601
  "packback-return": "", // 1041 × 601
  "packback-wallet": "", // 297 × 601
  "packback-impact": "", // 297 × 601
  "packback-dashboard": "", // 817 × 591
  "packback-solution-overview": "", // 1920 × 1123

  // PackBack Process — Market Research, 755 × 625.
  "packback-market-research-1": "",
  "packback-market-research-2": "",
  "packback-fieldwork": "", // 1085 × 417
  "packback-thematic-analysis": "", // 653 × 417
  "packback-testing-1": "", // 1749 × 410
  "packback-testing-2": "", // 1749 × 337

  // mycheckout.html — case-study hero (the white frame at the top)
  hero: "",
  // mycheckout.html — brief section
  "brand-wide": "",
  brand: "",
  solution: "",
  // Second Solution image (844 × 428). Paste a direct image URL below. Hidden when empty.
  "solution-detail": "https://github.com/JulieZhu33/zhulizixi/blob/main/MyCheckout_Solution_User%20flow.png?raw=true",
  // mycheckout.html — touchpoints section
  "loyalty-app": "",
  "activation-1": "",
  "activation-2": "",
  "selfcheckout-1": "",
  "selfcheckout-2": "",
  // mycheckout.html — retailer specialist feedback section
  "feedback-1": "",
  "feedback-2": "",
  "feedback-3": "",
  // mycheckout.html — process section
  "research-2": "",
  ideation: "",
  "testing-1": "",
  "testing-2": "",
  // headpadel.html — REPLAY case-study images
  "head-brand": "",
  "head-hero": "",
  "head-solution": "",
  "head-touchpoints": "",
  "head-touchpoint-1": "",
  "head-touchpoint-2": "",
  "head-touchpoint-3": "",
  "head-touchpoint-4": "",
  "head-audience": "",
};

Object.entries(IMAGE_PLACEHOLDERS).forEach(([key, url]) => {
  if (!url) return;
  document.querySelectorAll(`img[data-image="${key}"]`).forEach((img) => {
    img.src = url;
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Gentle, one-time section reveals. The page remains fully visible when
// JavaScript is unavailable or when a visitor prefers reduced motion.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const checkout = document.querySelector('.mycheckout');
  const replay = document.querySelector('.replay-page .head-padel');
  const revealTargets = checkout
    ? document.querySelectorAll(`
        .case-hero, .case-brief-refined > :not(.co-benefit-grid), .co-benefit-card,
        .case-touchpoints > .case-label, .touchpoint,
        .case-feedback > *, .case-process > .case-label,
        .process-step > :not(.research-grid, .insight-cards, .testing-grid, .testing-results),
        .research-grid > *, .insight-card, .testing-grid > *,
        .testing-results > h2, .result-card, .site-footer
      `)
    : replay
    ? document.querySelectorAll(`
        .head-padel .case-label, .head-hero__copy > *, .head-padel .case-image,
        .head-intro, .head-market > div > :not(.head-strengths), .head-strengths > article,
        .head-solution > .head-body, .head-east-intro, .head-east-card,
        .head-persona-card, .head-market-research-copy, .head-market-stat-card,
        .research-audience-cards > article, .research-methods-grid > article, .research-objectives-grid > article,
        .head-finding-card, .head-insights > h3, .head-insight-card, .site-footer
      `)
    : document.querySelectorAll('main > section:not(.case-process, .packback-solution, .packback-process), .packback-solution > *, .packback-process > :not(.packback-user-research), .packback-user-research > *, .site-footer');

  const showTarget = (target) => {
    target.classList.add('is-revealed');
  };

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            showTarget(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: (checkout || replay) ? 0 : 0.12, rootMargin: '0px 0px -5% 0px' }
    );

    revealTargets.forEach((target) => {
      const fade = replay || (checkout && !target.matches('.case-feedback > .image-row'));
      target.setAttribute(fade ? 'data-fade' : 'data-reveal', '');
      revealObserver.observe(target);
    });
  } else {
    revealTargets.forEach(showTarget);
  }
}
//（注：内容由AI生成）

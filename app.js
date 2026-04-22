/* ============================================================
   AGEJI Life Skills Academy — app.js
   All interactivity, routing, and dynamic rendering
   ============================================================ */

"use strict";

// ── DATA ─────────────────────────────────────────────────────

const SKILLS = [
  { icon: "💬", title: "Communication & Expression",      desc: "Articulate ideas with clarity and confidence in any setting." },
  { icon: "⭐", title: "Confidence & Self-Esteem",        desc: "Build an unshakeable belief in your own abilities." },
  { icon: "❤️", title: "Emotional Intelligence",          desc: "Understand, manage, and express emotions effectively." },
  { icon: "🏆", title: "Leadership & Teamwork",           desc: "Inspire others and collaborate toward shared goals." },
  { icon: "🧠", title: "Critical Thinking",               desc: "Analyse problems and make sound, reasoned decisions." },
  { icon: "💡", title: "Creativity & Innovation",         desc: "Think outside the box and develop entrepreneurial instincts." },
  { icon: "💻", title: "Digital Citizenship",             desc: "Navigate the digital world safely and responsibly." },
  { icon: "🌱", title: "Growth Mindset",                  desc: "Embrace challenges as opportunities for growth." },
  { icon: "💰", title: "Financial Awareness",             desc: "Age-appropriate money management and financial literacy." },
  { icon: "🌍", title: "Cultural Intelligence",           desc: "Respect and celebrate diversity in a global world." },
];

const AGE_GROUPS = [
  { range: "6–9",   label: "Explorers", desc: "Play-based learning, storytelling, and emotional foundations through fun activities." },
  { range: "10–13", label: "Builders",  desc: "Leadership labs, group challenges, and real-world problem-solving exercises." },
  { range: "14–17", label: "Leaders",   desc: "Advanced critical thinking, entrepreneurship projects, and digital portfolio building." },
];

const CURRICULUM = [
  { week: "Week 1–2",   topic: "Self-Discovery & Identity",    skills: ["Emotional Intelligence", "Confidence"] },
  { week: "Week 3–4",   topic: "Communication Mastery",        skills: ["Expression", "Digital Etiquette"] },
  { week: "Week 5–6",   topic: "Leadership in Action",         skills: ["Teamwork", "Negotiation"] },
  { week: "Week 7–8",   topic: "Problem Solving Lab",          skills: ["Critical Thinking", "Creativity"] },
  { week: "Week 9–10",  topic: "Digital World & Finance",      skills: ["Digital Citizenship", "Financial Literacy"] },
  { week: "Week 11–12", topic: "Portfolio Showcase",           skills: ["Presentation", "Growth Mindset"] },
];

const PATHWAYS = [
  { icon: "🎤", title: "Public Speaking", color: "#1a6b72",  bg: "#1a6b72",
    desc: "From overcoming stage fright to commanding any room — online or offline." },
  { icon: "🐍", title: "Coding (Python)", color: "#2d6a4f",  bg: "#2d6a4f",
    desc: "Hands-on Python programming for young builders who want to create with technology." },
  { icon: "☕", title: "Coding (Java)",   color: "#7b3f00",  bg: "#7b3f00",
    desc: "Object-oriented Java fundamentals for teens ready to level up their coding skills." },
  { icon: "🎨", title: "UI/UX Design",    color: "#5e35b1",  bg: "#5e35b1",
    desc: "Learn to design user-friendly digital products and build a real portfolio project." },
  { icon: "✍️", title: "Creative Writing",color: "#b5451b",  bg: "#b5451b",
    desc: "Develop a unique voice through storytelling, essays, and creative expression." },
  { icon: "🎬", title: "Script Writing",  color: "#1565c0",  bg: "#1565c0",
    desc: "Write for film, podcasts, and digital media — bring ideas to life through words." },
];

const PRICING = [
  {
    name: "Individual", price: "₦30,000", period: "per term", featured: false,
    features: ["12-week curriculum", "Live virtual classes", "Digital portfolio", "Parent progress reports", "Certificate of completion"],
  },
  {
    name: "Family", price: "₦50,000", period: "per term", featured: true,
    features: ["Up to 2 children", "12-week curriculum", "Live virtual classes", "Digital portfolio", "Parent workshops included", "Priority support"],
  },
  {
    name: "School Partner", price: "Custom", period: "per agreement", featured: false,
    features: ["Bulk enrollment", "Dedicated curriculum lead", "Staff training sessions", "Impact reports", "Co-branded certificates", "Annual conference access"],
  },
];

const REVENUE_STREAMS = [
  { icon: "📅", label: "Monthly / Termly Subscriptions" },
  { icon: "🏫", label: "School Partnerships" },
  { icon: "🎓", label: "Masterclasses" },
  { icon: "👨‍👩‍👧", label: "Parent Workshops" },
  { icon: "🎤", label: "Annual Youth Conferences" },
];

// ── STATE ─────────────────────────────────────────────────────

const state = {
  activePage: "home",
  modalOpen: false,
};

// ── HELPERS ───────────────────────────────────────────────────

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function html(strings, ...values) {
  return strings.reduce((out, str, i) => out + str + (values[i] ?? ""), "");
}

// ── NAVIGATION ────────────────────────────────────────────────

function navigateTo(page) {
  state.activePage = page;

  // Update nav active states
  $$(".nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });

  // Show correct page
  $$(".page-section").forEach(sec => {
    sec.classList.toggle("active", sec.id === `page-${page}`);
  });

  // Render dynamic content
  const renderers = {
    home:       renderHomePage,
    about:      renderAboutPage,
    curriculum: renderCurriculumPage,
    pathways:   renderPathwaysPage,
    pricing:    renderPricingPage,
  };
  if (renderers[page]) renderers[page]();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ── PAGE RENDERERS ────────────────────────────────────────────

function renderHomePage() {
  const container = $("#page-home");
  container.innerHTML = `
    <!-- HERO -->
    <section id="hero">
      <div class="hero-inner">
        <div class="hero-content">
          <div class="hero-badge fade-in">Virtual Life Skills Education</div>
          <h1 class="hero-title fade-in delay-1">
            Raising the Next<br>
            <span>Generation</span><br>
            of Leaders
          </h1>
          <p class="hero-desc fade-in delay-2">
            A structured 12-week virtual curriculum that equips children ages 6–17 
            with the soft skills schools don't teach — but life demands.
          </p>
          <div class="hero-btns fade-in delay-3">
            <button class="btn-primary open-modal">Enroll Today →</button>
            <button class="btn-secondary nav-trigger" data-page="curriculum">View Curriculum</button>
          </div>
          <div class="hero-stats fade-in delay-4">
            ${[["6–17","Age Range"],["12 Weeks","Per Term"],["10 Skills","Taught"],["100%","Virtual"]].map(([v,l]) => `
              <div><div class="hero-stat-val">${v}</div><div class="hero-stat-lbl">${l}</div></div>
            `).join("")}
          </div>
        </div>
        <div class="hero-cards fade-in delay-2">
          ${["💬 Communication","🧠 Critical Thinking","❤️ Emotional IQ","🏆 Leadership"].map(s => `
            <div class="hero-card-item">${s}</div>
          `).join("")}
        </div>
      </div>
    </section>

    <!-- STATS BAR -->
    <section id="stats-bar">
      <div class="stats-inner">
        ${[
          ["80%","of future jobs require strong soft skills"],
          ["107M+","internet users in Nigeria alone"],
          ["10,000+","learners targeted in 3 years"],
          ["200+","school partnerships planned"],
        ].map(([n,d]) => `
          <div class="stat-item">
            <div class="stat-num">${n}</div>
            <div class="stat-desc">${d}</div>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- AGE GROUPS -->
    <section class="section">
      <div class="container">
        <div class="section-heading">
          <span class="label-tag">Age-Tailored Learning</span>
          <h2>Programs Built for Every Stage</h2>
        </div>
        <div class="grid-3">
          ${AGE_GROUPS.map(g => `
            <div class="card age-card">
              <div class="age-range">Ages ${g.range}</div>
              <div class="age-label">${g.label}</div>
              <div class="age-desc">${g.desc}</div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <!-- SKILLS PILLARS -->
    <section id="skills-section">
      <div class="skills-header">
        <span class="label-tag" style="text-align:center;display:block;">What We Teach</span>
        <h2>The 10 Pillars of Success</h2>
      </div>
      <div class="skills-grid container">
        ${SKILLS.map(s => `
          <div class="skill-card">
            <div class="skill-icon">${s.icon}</div>
            <div class="skill-title">${s.title}</div>
            <div class="skill-desc">${s.desc}</div>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- CTA -->
    <section id="cta-section">
      <div class="container">
        <h2>Ready to Invest in Your Child's Future?</h2>
        <p>Give your child the skills that school doesn't teach — communication, emotional intelligence, leadership, and more.</p>
        <button class="btn-primary open-modal" style="font-size:18px;padding:16px 48px;">
          Enroll Your Child Today →
        </button>
      </div>
    </section>
  `;

  // bind inline nav triggers
  $$(".nav-trigger", container).forEach(btn => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.page));
  });
  $$(".open-modal", container).forEach(btn => {
    btn.addEventListener("click", openModal);
  });
}

function renderAboutPage() {
  const container = $("#page-about");
  container.innerHTML = `
    <div class="container">
      <div class="about-hero">
        <div class="grid-2">
          <div>
            <span class="label-tag">About ALSA</span>
            <h1 class="about-hero h1" style="font-family:'Playfair Display',serif;font-size:48px;color:var(--teal);margin-bottom:28px;line-height:1.15;">
              Building Soft-Skills<br>Foundations at Scale
            </h1>
            <p>Ageji Life Skills Academy is a scalable virtual education platform that equips children ages 6–17 with the top globally demanded soft skills often missing from traditional schooling.</p>
            <p>Our asset-light, subscription and partnership-driven model enables rapid growth across markets while delivering strong social impact — preparing the next generation for academic success, employability, and leadership.</p>
          </div>
          <div>
            <div class="vision-card">
              <div class="icon">🔭</div>
              <h3>Our Vision</h3>
              <p>To unlock the full potential in every young person, fostering the unshakeable confidence, deep emotional wisdom, and relational fluency required to become impactful leaders and master the art of a fulfilling life.</p>
            </div>
            <div class="vision-card">
              <div class="icon">🎯</div>
              <h3>Our Mission</h3>
              <p>To deliver high-quality, engaging virtual soft-skills education that empowers children ages 6–17 with the character, habits, and mindset needed for lifelong success.</p>
            </div>
          </div>
        </div>

        <!-- Problems -->
        <div style="margin-top:72px;">
          <div class="section-heading">
            <h2>Problems We're Solving</h2>
          </div>
          <div class="grid-3">
            ${[
              { num:"01", title:"Academic Focus, Real-World Deficiency",
                text:"Schools focus primarily on academic grades, leaving a critical gap in durable skills. Soft skills make up over 80% of employability success, yet are rarely taught intentionally." },
              { num:"02", title:"Lack of Emotional & Social Fluency",
                text:"Even high-achieving children often struggle with communication, emotional regulation, and confidence — leading to reduced social capability and anti-social behaviour." },
              { num:"03", title:"Need for Localized Modern Training",
                text:"Parents in Africa and the diaspora demand high-quality, culturally relevant training addressing region-specific skills deficiencies including problem-solving and adaptability." },
            ].map(p => `
              <div class="card problem-card">
                <div class="problem-num">${p.num}</div>
                <div class="problem-title">${p.title}</div>
                <div class="problem-text">${p.text}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Viability -->
        <div style="margin-top:72px;">
          <div class="section-heading">
            <h2>Why We're Viable in Nigeria & Africa</h2>
          </div>
          <div class="grid-auto" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
            ${[
              { icon:"📈", text:"Large and growing addressable market — parents, schools, and diaspora" },
              { icon:"🌐", text:"Nigeria alone had ~107 million internet users at the start of 2025" },
              { icon:"🎓", text:"Clear skills gap that employers and communities keep reporting" },
              { icon:"💻", text:"E-learning adoption accelerated by COVID and continues growing" },
              { icon:"🏫", text:"School partnerships multiply reach across communities" },
            ].map(v => `
              <div class="viability-card">
                <div class="viability-icon">${v.icon}</div>
                <div class="viability-text">${v.text}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCurriculumPage() {
  const container = $("#page-curriculum");
  container.innerHTML = `
    <div class="container section">
      <div class="section-heading">
        <span class="label-tag">12-Week Program</span>
        <h2>The Curriculum</h2>
        <p>A structured, age-based journey through the top 10 global soft skills — delivered virtually, assessed through digital portfolios.</p>
      </div>

      <div class="curriculum-table">
        <div class="curriculum-table-header">
          <span>Timeline</span>
          <span>Module Topic</span>
          <span>Skills Developed</span>
        </div>
        ${CURRICULUM.map(row => `
          <div class="curriculum-row">
            <div class="curriculum-week">${row.week}</div>
            <div class="curriculum-topic">${row.topic}</div>
            <div class="curriculum-tags">
              ${row.skills.map(s => `<span class="tag">${s}</span>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>

      <div class="grid-auto" style="margin-top:60px;">
        ${[
          { icon:"🎮", title:"Play-Based Learning",    desc:"Especially for ages 6–9, learning through structured play, games, and storytelling." },
          { icon:"🔬", title:"Leadership Labs",         desc:"Practical group exercises and real-world simulations for ages 10–13." },
          { icon:"📁", title:"Digital Portfolio",       desc:"Every learner builds a portfolio of video presentations and project submissions as evidence of growth." },
          { icon:"🏅", title:"Certificate of Completion", desc:"Earn a recognised credential upon completing the 12-week program." },
        ].map(m => `
          <div class="method-card">
            <div class="method-icon">${m.icon}</div>
            <div class="method-title">${m.title}</div>
            <div class="method-desc">${m.desc}</div>
          </div>
        `).join("")}
      </div>

      <div class="bandwidth-banner">
        <h3>Low-Bandwidth Friendly</h3>
        <p>Content available as MP3 audio lessons and downloadable PDFs — no high-speed internet required. Built for Africa.</p>
      </div>
    </div>
  `;
}

function renderPathwaysPage() {
  const container = $("#page-pathways");
  container.innerHTML = `
    <div class="container section">
      <div class="section-heading">
        <span class="label-tag">Specialized Tracks</span>
        <h2>Special Pathways</h2>
        <p>Beyond the core curriculum, students can pursue specialized skill pathways to deepen specific talents.</p>
      </div>

      <div class="grid-auto">
        ${PATHWAYS.map(p => `
          <div class="pathway-card">
            <div class="pathway-bg-orb" style="background:${p.bg};"></div>
            <div class="pathway-icon">${p.icon}</div>
            <div class="pathway-title" style="font-family:'Playfair Display',serif;color:${p.color};">${p.title}</div>
            <div class="pathway-divider"></div>
            <div class="pathway-desc">${p.desc}</div>
            <span class="pathway-badge" style="background:${p.color}22;color:${p.color};">Specialized Track</span>
          </div>
        `).join("")}
      </div>

      <div class="pathway-note">
        <div>
          <h3>Not sure which pathway?</h3>
          <p>Start with the General Curriculum — pathways can be added any term.</p>
        </div>
        <div class="pathway-note-badge">All pathways include the core 10-pillar curriculum</div>
      </div>
    </div>
  `;
}

function renderPricingPage() {
  const container = $("#page-pricing");
  container.innerHTML = `
    <div class="container section">
      <div class="section-heading">
        <span class="label-tag">Flexible &amp; Accessible</span>
        <h2>Pricing Plans</h2>
        <p>Simple, transparent pricing. Invest in skills that will compound for a lifetime.</p>
      </div>

      <div class="pricing-grid">
        ${PRICING.map(plan => `
          <div class="pricing-card ${plan.featured ? "featured" : "standard"}">
            ${plan.featured ? `<div class="pricing-popular">Most Popular</div>` : ""}
            <div class="pricing-plan-name">${plan.name}</div>
            <div class="pricing-price">${plan.price}</div>
            <div class="pricing-period">${plan.period}</div>
            <hr class="pricing-divider">
            <div class="pricing-features">
              ${plan.features.map(f => `
                <div class="pricing-feature">
                  <span class="check">✓</span>
                  <span>${f}</span>
                </div>
              `).join("")}
            </div>
            <button class="btn-primary open-modal" style="width:100%;background:${plan.featured ? "var(--amber)" : "var(--teal)"};color:${plan.featured ? "var(--dark)" : "var(--white)"};">
              ${plan.name === "School Partner" ? "Contact Us →" : "Enroll Now →"}
            </button>
          </div>
        `).join("")}
      </div>

      <!-- Revenue Streams -->
      <h2 style="font-family:'Playfair Display',serif;font-size:32px;color:var(--teal);text-align:center;margin-top:72px;margin-bottom:32px;">
        Revenue Streams
      </h2>
      <div class="revenue-grid">
        ${REVENUE_STREAMS.map(r => `
          <div class="revenue-card">
            <div class="revenue-icon">${r.icon}</div>
            <div class="revenue-label">${r.label}</div>
          </div>
        `).join("")}
      </div>

      <!-- Investor Box -->
      <div class="investor-box">
        <h3>Investment Opportunity</h3>
        <p>ALSA is seeking investment for website/landing page development, platform licenses (Google Edu, LMS), and marketing &amp; outreach.</p>
        <p><strong style="color:var(--teal);">Pilot target:</strong> 50 paying families × ₦30,000 per term = <strong>₦1,500,000</strong> for proof of concept and testimonials.</p>
        <div class="investor-note">Investors may participate as equity holders, interest loans, grants, or angel investors.</div>
      </div>
    </div>
  `;

  $$(".open-modal", container).forEach(btn => {
    btn.addEventListener("click", openModal);
  });
}

// ── MODAL ─────────────────────────────────────────────────────

function openModal() {
  renderModalForm();
  const overlay = $("#modal-overlay");
  overlay.classList.add("open");
  state.modalOpen = true;
}

function closeModal() {
  const overlay = $("#modal-overlay");
  overlay.classList.remove("open");
  state.modalOpen = false;
}

function renderModalForm() {
  $("#modal-content").innerHTML = `
    <button class="modal-close" id="modal-close-btn">×</button>
    <div class="modal-title">Enroll Your Child</div>
    <div class="modal-sub">Join hundreds of young leaders in the making.</div>
    <form id="enroll-form" novalidate>
      <div class="form-group">
        <label>Parent / Guardian Name</label>
        <input type="text" name="parent" placeholder="Full name" required>
      </div>
      <div class="form-group">
        <label>Email Address</label>
        <input type="email" name="email" placeholder="your@email.com" required>
      </div>
      <div class="form-group">
        <label>Child's Name</label>
        <input type="text" name="child" placeholder="Child's full name" required>
      </div>
      <div class="form-group">
        <label>Child's Age Group</label>
        <select name="age" required>
          <option value="">Select age group</option>
          <option value="6-9">6–9 (Explorers)</option>
          <option value="10-13">10–13 (Builders)</option>
          <option value="14-17">14–17 (Leaders)</option>
        </select>
      </div>
      <div class="form-group">
        <label>Interested Pathway (Optional)</label>
        <select name="pathway">
          <option value="">General Curriculum</option>
          ${PATHWAYS.map(p => `<option value="${p.title}">${p.title}</option>`).join("")}
        </select>
      </div>
      <button type="submit" class="btn-primary form-submit">Submit Enrollment →</button>
    </form>
  `;

  $("#modal-close-btn").addEventListener("click", closeModal);

  $("#enroll-form").addEventListener("submit", (e) => {
    e.preventDefault();
    showSuccessMessage();
  });
}

function showSuccessMessage() {
  $("#modal-content").innerHTML = `
    <button class="modal-close" id="modal-close-btn">×</button>
    <div class="modal-success">
      <div class="success-emoji">🎉</div>
      <h3>You're Enrolled!</h3>
      <p>We'll be in touch shortly with your next steps.</p>
    </div>
  `;
  $("#modal-close-btn").addEventListener("click", closeModal);
  setTimeout(closeModal, 3000);
}

// ── FOOTER ────────────────────────────────────────────────────

function renderFooter() {
  $("#footer").innerHTML = `
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="brand-name">AGEJI Life Skills Academy</div>
        <p>Building the soft-skills foundation for the next generation of African leaders.</p>
      </div>
      <div class="footer-col">
        <h4>Quick Links</h4>
        ${["about","curriculum","pathways","pricing"].map(p => `
          <div class="footer-link nav-trigger" data-page="${p}">${p.charAt(0).toUpperCase() + p.slice(1)}</div>
        `).join("")}
      </div>
      <div class="footer-col footer-contact">
        <h4>Contact</h4>
        <div>📧 hello@ageji.academy</div>
        <div>📞 +234 000 0000</div>
        <div>🌍 Nigeria &amp; Diaspora</div>
      </div>
    </div>
    <div class="footer-bottom">
      © 2025 Ageji Life Skills Academy. Presented by Alex Idoko. All rights reserved.
    </div>
  `;

  $$(".nav-trigger", $("#footer")).forEach(el => {
    el.addEventListener("click", () => navigateTo(el.dataset.page));
  });
}

// ── NAV EVENTS ────────────────────────────────────────────────

function bindNav() {
  // Logo → home
  $(".nav-logo").addEventListener("click", () => navigateTo("home"));

  // Nav links
  $$(".nav-link").forEach(btn => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.page));
  });

  // Enroll button in nav
  $("#nav-enroll-btn").addEventListener("click", openModal);

  // Modal overlay click-outside
  $("#modal-overlay").addEventListener("click", (e) => {
    if (e.target === $("#modal-overlay")) closeModal();
  });

  // Keyboard close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.modalOpen) closeModal();
  });
}

// ── INIT ──────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  renderFooter();
  bindNav();
  navigateTo("home");
});


const t = {
  en: {
    nav_home: "Home",
    nav_services: "Services",
    nav_work: "Portfolio",
    nav_about: "About",
    nav_contact: "Contact",
    hero_title: "Websites that win clients.",
    hero_sub: "Modern design, SEO and security. Built fast, clean and mobile‑first for B2B & service businesses.",
    hero_cta: "Get a Free Quote",
    services_title: "Services",
    s1_title: "Website Design",
    s1_desc: "Fast, mobile‑friendly sites with a clean, modern look.",
    s2_title: "SEO & Security",
    s2_desc: "On‑page SEO, speed tuning and best‑practice hardening.",
    s3_title: "Social Management",
    s3_desc: "Content scheduling and brand assets for your channels.",
    work_title: "Recent Work",
    about_title: "About",
    about_p: "We build conversion‑focused websites for small businesses. Clear copy, fast load times and simple editing.",
    contact_title: "Contact",
    contact_p: "Text‑only communication via WhatsApp or Email.",
    whatsapp: "WhatsApp",
    email: "Email",
    copyright: "All rights reserved.",
    sample1: "E‑commerce Template",
    sample2: "Business Landing",
    sample3: "Booking App"
  },
  de: {
    nav_home: "Start",
    nav_services: "Leistungen",
    nav_work: "Referenzen",
    nav_about: "Über uns",
    nav_contact: "Kontakt",
    hero_title: "Websites, die Kund:innen gewinnen.",
    hero_sub: "Modernes Design, SEO und Sicherheit – schnell, sauber und mobil zuerst. Ideal für B2B & Dienstleister.",
    hero_cta: "Kostenloses Angebot",
    services_title: "Leistungen",
    s1_title: "Webdesign",
    s1_desc: "Schnelle, mobiloptimierte Seiten mit modernem Look.",
    s2_title: "SEO & Sicherheit",
    s2_desc: "On‑Page‑SEO, Speed‑Tuning und Härtung nach Best Practices.",
    s3_title: "Social Media",
    s3_desc: "Planung von Inhalten und Brand‑Assets für Ihre Kanäle.",
    work_title: "Aktuelle Projekte",
    about_title: "Über uns",
    about_p: "Wir erstellen conversion‑starke Websites für kleine Unternehmen. Klare Texte, schnelle Ladezeiten und einfache Pflege.",
    contact_title: "Kontakt",
    contact_p: "Nur schriftliche Kommunikation per WhatsApp oder E‑Mail.",
    whatsapp: "WhatsApp",
    email: "E‑Mail",
    copyright: "Alle Rechte vorbehalten.",
    sample1: "E‑Commerce‑Vorlage",
    sample2: "Business‑Landingpage",
    sample3: "Buchungs‑App"
  }
};

const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => Array.from(el.querySelectorAll(sel));

function setLang(lang){
  localStorage.setItem('lang', lang);
  const dict = t[lang] || t.en;
  $$('[data-i18n]').forEach(node => {
    const key = node.getAttribute('data-i18n');
    if (dict[key]) node.innerText = dict[key];
  });
  $$('#langButtons button').forEach(b=>b.classList.toggle('active', b.dataset.lang===lang));
}

function initLang(){
  const urlLang = new URLSearchParams(location.search).get('lang');
  const stored = localStorage.getItem('lang');
  const lang = (urlLang || stored || navigator.language?.slice(0,2) || 'en').startsWith('de')?'de':'en';
  setLang(lang);
}

document.addEventListener('DOMContentLoaded', () => {
  initLang();

  $$('.open-modal').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const id = btn.dataset.target;
      $('#'+id).classList.add('open');
    });
  });
  $$('.modal .icon-btn').forEach(btn=>{
    btn.addEventListener('click', e=>{
      btn.closest('.modal').classList.remove('open');
    });
  });

  document.addEventListener('keydown', e=>{
    if(e.key==='Escape') $$('.modal.open').forEach(m=>m.classList.remove('open'));
  });
});

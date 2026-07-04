/* ============================================================
   MediBook - Main JavaScript
   Handles: Theme, Nav, Search, Filters, AI Chat, Booking,
            Auth, Dashboard, Counters, Toast, and more
   ============================================================ */

'use strict';

/* ── Dummy Data ── */
const DOCTORS_DATA = [
  {
    id: 1, name: "Dr. Priya Sharma", photo: "👩‍⚕️",
    qualification: "MBBS, MD (Cardiology)", specialization: "Cardiologist",
    experience: 14, rating: 4.9, reviews: 312,
    fee: 800, hospital: "Apollo Hospital", address: "Bandra West, Mumbai",
    clinicAddress: "Linking Road, Bandra, Mumbai",
    availableToday: true, online: true, offline: true,
    tickets: { available: 8, total: 30 },
    bio: "Dr. Priya Sharma is a renowned cardiologist with 14+ years of experience in treating complex heart conditions. She specializes in interventional cardiology and has performed over 2000 successful cardiac procedures.",
    languages: ["English", "Hindi", "Marathi"],
    availableDays: [0, 2, 4, 5], // Mon, Wed, Fri, Sat
    timeSlots: ["09:00 AM", "09:30 AM", "10:00 AM", "11:00 AM", "11:30 AM", "12:00 PM", "02:00 PM", "02:30 PM", "03:00 PM"],
    tags: ["heart", "cardio", "cardiac", "chest pain", "blood pressure", "hypertension"],
    badge: "🔥 High Demand",
    department: "Cardiology", floor: "3rd Floor", room: "301",
    emergency: "+91 22 4567 8901", reception: "+91 22 4567 8900",
    gender: "female"
  },
  {
    id: 2, name: "Dr. Rahul Mehta", photo: "👨‍⚕️",
    qualification: "MBBS, MS (Orthopedics)", specialization: "Orthopedic Surgeon",
    experience: 10, rating: 4.7, reviews: 248,
    fee: 600, hospital: "Fortis Hospital", address: "Koramangala, Bangalore",
    clinicAddress: "MG Road, Bangalore",
    availableToday: true, online: false, offline: true,
    tickets: { available: 15, total: 30 },
    bio: "Dr. Rahul Mehta specializes in minimally invasive orthopedic surgery, sports medicine, and joint replacement procedures with a patient-first approach.",
    languages: ["English", "Hindi", "Kannada"],
    availableDays: [0, 1, 3, 5],
    timeSlots: ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "03:00 PM", "03:30 PM", "04:00 PM"],
    tags: ["bone", "joint", "knee", "spine", "fracture", "sports injury", "orthopedic"],
    badge: "⭐ Most Popular",
    department: "Orthopedics", floor: "2nd Floor", room: "204",
    emergency: "+91 80 2345 6789", reception: "+91 80 2345 6780",
    gender: "male"
  },
  {
    id: 3, name: "Dr. Ananya Krishnan", photo: "👩‍⚕️",
    qualification: "MBBS, MD (Dermatology)", specialization: "Dermatologist",
    experience: 8, rating: 4.8, reviews: 196,
    fee: 500, hospital: "Columbia Asia", address: "Whitefield, Bangalore",
    clinicAddress: "Indiranagar, Bangalore",
    availableToday: false, online: true, offline: true,
    tickets: { available: 20, total: 30 },
    bio: "Dr. Ananya Krishnan is a certified dermatologist specializing in cosmetic dermatology, laser treatments, and management of chronic skin conditions.",
    languages: ["English", "Tamil", "Kannada"],
    availableDays: [1, 2, 4, 6],
    timeSlots: ["09:00 AM", "09:30 AM", "10:00 AM", "11:00 AM", "04:00 PM", "04:30 PM", "05:00 PM"],
    tags: ["skin", "acne", "allergy", "rash", "hair loss", "derma", "face"],
    badge: "✅ Top Rated",
    department: "Dermatology", floor: "1st Floor", room: "108",
    emergency: "+91 80 3456 7890", reception: "+91 80 3456 7891",
    gender: "female"
  },
  {
    id: 4, name: "Dr. Vikram Nair", photo: "👨‍⚕️",
    qualification: "MBBS, MD, DM (Neurology)", specialization: "Neurologist",
    experience: 18, rating: 4.9, reviews: 421,
    fee: 1200, hospital: "Narayana Health", address: "Electronic City, Bangalore",
    clinicAddress: "HSR Layout, Bangalore",
    availableToday: true, online: true, offline: true,
    tickets: { available: 5, total: 20 },
    bio: "Dr. Vikram Nair is one of Bangalore's leading neurologists with 18 years of expertise in treating epilepsy, stroke, Parkinson's disease, and migraine disorders.",
    languages: ["English", "Hindi", "Malayalam"],
    availableDays: [0, 2, 4],
    timeSlots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"],
    tags: ["brain", "headache", "migraine", "nerve", "epilepsy", "stroke", "memory"],
    badge: "🏆 Expert",
    department: "Neurology", floor: "4th Floor", room: "412",
    emergency: "+91 80 4567 8901", reception: "+91 80 4567 8900",
    gender: "male"
  },
  {
    id: 5, name: "Dr. Shalini Gupta", photo: "👩‍⚕️",
    qualification: "MBBS, MD (Pediatrics)", specialization: "Pediatrician",
    experience: 12, rating: 4.8, reviews: 356,
    fee: 450, hospital: "Rainbow Children's Hospital", address: "Marathahalli, Bangalore",
    clinicAddress: "Bellandur, Bangalore",
    availableToday: true, online: true, offline: true,
    tickets: { available: 12, total: 30 },
    bio: "Dr. Shalini Gupta is a compassionate pediatrician dedicated to children's health from newborns to adolescents, with special interest in developmental pediatrics.",
    languages: ["English", "Hindi"],
    availableDays: [0, 1, 2, 3, 4],
    timeSlots: ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "04:00 PM", "04:30 PM", "05:00 PM"],
    tags: ["child", "baby", "fever", "vaccination", "growth", "kids", "pediatric"],
    badge: "💙 Most Trusted",
    department: "Pediatrics", floor: "Ground Floor", room: "G04",
    emergency: "+91 80 5678 9012", reception: "+91 80 5678 9013",
    gender: "female"
  },
  {
    id: 6, name: "Dr. Arun Patel", photo: "👨‍⚕️",
    qualification: "MBBS, MS (Ophthalmology)", specialization: "Eye Specialist",
    experience: 9, rating: 4.6, reviews: 178,
    fee: 400, hospital: "Dr. Agarwal's Eye Hospital", address: "Jayanagar, Bangalore",
    clinicAddress: "BTM Layout, Bangalore",
    availableToday: false, online: true, offline: true,
    tickets: { available: 18, total: 30 },
    bio: "Dr. Arun Patel specializes in cataract surgery, LASIK, and management of retinal disorders. He has performed over 5000 successful eye surgeries.",
    languages: ["English", "Gujarati", "Hindi"],
    availableDays: [1, 3, 5, 6],
    timeSlots: ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "05:00 PM", "05:30 PM"],
    tags: ["eye", "vision", "cataract", "glasses", "retina", "lasik", "ophthalmology"],
    badge: "🎖️ Specialist",
    department: "Ophthalmology", floor: "1st Floor", room: "102",
    emergency: "+91 80 6789 0123", reception: "+91 80 6789 0124",
    gender: "male"
  },
  {
    id: 7, name: "Dr. Meera Iyer", photo: "👩‍⚕️",
    qualification: "BDS, MDS (Orthodontics)", specialization: "Dentist",
    experience: 7, rating: 4.7, reviews: 203,
    fee: 350, hospital: "Clove Dental", address: "Koramangala, Bangalore",
    clinicAddress: "Sarjapur Road, Bangalore",
    availableToday: true, online: false, offline: true,
    tickets: { available: 10, total: 25 },
    bio: "Dr. Meera Iyer is an orthodontist with expertise in braces, Invisalign, dental implants, and cosmetic dentistry procedures.",
    languages: ["English", "Tamil", "Kannada"],
    availableDays: [0, 1, 2, 4, 5],
    timeSlots: ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"],
    tags: ["teeth", "dental", "tooth", "braces", "gum", "dentist", "cavity"],
    badge: "😊 Best Smile",
    department: "Dentistry", floor: "Ground Floor", room: "G12",
    emergency: "+91 80 7890 1234", reception: "+91 80 7890 1235",
    gender: "female"
  },
  {
    id: 8, name: "Dr. Sanjay Kumar", photo: "👨‍⚕️",
    qualification: "MBBS, MD (Psychiatry)", specialization: "Psychiatrist",
    experience: 15, rating: 4.9, reviews: 289,
    fee: 900, hospital: "NIMHANS", address: "Hosur Road, Bangalore",
    clinicAddress: "Jayanagar, Bangalore",
    availableToday: false, online: true, offline: true,
    tickets: { available: 6, total: 15 },
    bio: "Dr. Sanjay Kumar is a senior psychiatrist specializing in anxiety, depression, addiction medicine, and cognitive behavioral therapy with over 15 years of clinical experience.",
    languages: ["English", "Hindi", "Telugu"],
    availableDays: [0, 2, 3, 5],
    timeSlots: ["10:00 AM", "11:00 AM", "12:00 PM", "04:00 PM", "05:00 PM"],
    tags: ["mental health", "anxiety", "depression", "stress", "psychology", "therapy", "mind"],
    badge: "🧠 Expert",
    department: "Psychiatry", floor: "5th Floor", room: "501",
    emergency: "+91 80 8901 2345", reception: "+91 80 8901 2346",
    gender: "male"
  }
];

const HOSPITALS_DATA = [
  { id: 1, name: "Apollo Hospital", location: "Bandra West, Mumbai", doctors: 120, beds: 450, rating: 4.8, icon: "🏥", specialties: 32 },
  { id: 2, name: "Fortis Hospital", location: "Koramangala, Bangalore", doctors: 95, beds: 380, rating: 4.7, icon: "🏨", specialties: 28 },
  { id: 3, name: "Narayana Health", location: "Electronic City, Bangalore", doctors: 200, beds: 800, rating: 4.9, icon: "💊", specialties: 40 },
  { id: 4, name: "Rainbow Children's", location: "Marathahalli, Bangalore", doctors: 75, beds: 250, rating: 4.8, icon: "👶", specialties: 15 }
];

const SPECIALISTS = [
  { name: "Cardiologist", icon: "❤️", count: 48, tag: "heart" },
  { name: "Dermatologist", icon: "🌿", count: 36, tag: "skin" },
  { name: "Neurologist", icon: "🧠", count: 29, tag: "brain" },
  { name: "Pediatrician", icon: "👶", count: 52, tag: "child" },
  { name: "Orthopedic", icon: "🦴", count: 41, tag: "bone" },
  { name: "Eye Specialist", icon: "👁️", count: 33, tag: "eye" },
  { name: "Dentist", icon: "🦷", count: 67, tag: "teeth" },
  { name: "Psychiatrist", icon: "🧩", count: 22, tag: "mental health" },
  { name: "Gynecologist", icon: "🌸", count: 38, tag: "gynecology" },
  { name: "ENT Specialist", icon: "👂", count: 26, tag: "ear" }
];

const TESTIMONIALS = [
  { name: "Anjali Sharma", role: "Patient", rating: 5, text: "MediBook made finding the right doctor incredibly easy. Booked my cardiologist appointment in minutes and the consultation was excellent!", avatar: "👩" },
  { name: "Rohan Verma", role: "Patient", rating: 5, text: "The AI assistant helped me understand my symptoms before the appointment. Highly recommend MediBook for anyone looking for quality healthcare.", avatar: "👨" },
  { name: "Kavya Reddy", role: "Patient", rating: 5, text: "Love how I can see real-time ticket availability. No more waiting in long queues. The online consultation feature is a game changer!", avatar: "👩" },
  { name: "Suresh Menon", role: "Patient", rating: 4, text: "Excellent platform! The doctor profiles are detailed and the booking process is seamless. The payment integration works perfectly.", avatar: "👴" }
];

const HEALTH_TIPS = [
  { icon: "💧", color: "blue", title: "Stay Hydrated", text: "Drink 8-10 glasses of water daily to maintain optimal body function and flush out toxins." },
  { icon: "🚶", color: "green", title: "Walk 10,000 Steps", text: "Regular walking reduces cardiovascular risk by 30%. Start with 30 minutes daily." },
  { icon: "😴", color: "purple", title: "Quality Sleep", text: "7-8 hours of sleep is crucial for immune function, memory, and emotional health." },
  { icon: "🥗", color: "yellow", title: "Eat Mindfully", text: "A balanced diet rich in fruits, vegetables, and whole grains supports long-term health." },
  { icon: "🧘", color: "red", title: "Manage Stress", text: "Practice 10 minutes of meditation or deep breathing daily to reduce cortisol levels." },
  { icon: "🩺", color: "blue", title: "Regular Checkups", text: "Annual health checkups can detect problems early when they're most treatable." }
];

// AI chatbot responses based on symptoms
const AI_RESPONSES = {
  fever: { reply: "Fever can indicate an infection. If temperature exceeds 103°F (39.4°C) or persists more than 3 days, seek immediate care.", doctors: [1, 5], urgent: false },
  chest: { reply: "Chest pain can be serious. If you experience severe chest pain, shortness of breath, or pain radiating to the arm, call emergency services immediately! 🚨", doctors: [1], urgent: true },
  headache: { reply: "Headaches can be caused by stress, dehydration, or neurological conditions. Persistent or severe headaches should be evaluated by a neurologist.", doctors: [4], urgent: false },
  skin: { reply: "Skin issues like rashes, acne, or allergies are best evaluated by a dermatologist. Avoid scratching and use mild soap. I can recommend a specialist!", doctors: [3], urgent: false },
  eye: { reply: "Eye redness can be due to conjunctivitis, allergies, or dryness. Avoid rubbing your eyes. If vision changes occur, see an ophthalmologist promptly.", doctors: [6], urgent: false },
  tooth: { reply: "Tooth pain or dental issues need prompt attention. I recommend booking a dental appointment soon. Rinsing with warm salt water may provide temporary relief.", doctors: [7], urgent: false },
  anxiety: { reply: "Feeling anxious is more common than you think. A psychiatrist or psychologist can help with evidence-based treatments. You're not alone! 💙", doctors: [8], urgent: false },
  knee: { reply: "Knee pain can be due to injury, arthritis, or overuse. Rest, ice, and elevation can help. An orthopedic specialist can properly diagnose the issue.", doctors: [2], urgent: false },
  child: { reply: "For children's health concerns, a pediatrician is your best resource. I can help you find one near you!", doctors: [5], urgent: false },
  depression: { reply: "Please know that help is available and you deserve support. A psychiatrist can guide you through effective treatment options. 💙", doctors: [8], urgent: false },
  default: { reply: "I understand your concern. Based on your symptoms, I recommend consulting with a specialist. Can you tell me more about your symptoms for a better recommendation?", doctors: [1, 2, 3], urgent: false }
};

/* ── App State ── */
const state = {
  theme: localStorage.getItem('medibook-theme') || 'light',
  currentUser: JSON.parse(localStorage.getItem('medibook-user') || 'null'),
  bookmarks: JSON.parse(localStorage.getItem('medibook-bookmarks') || '[]'),
  appointments: JSON.parse(localStorage.getItem('medibook-appointments') || '[]'),
  recentSearches: JSON.parse(localStorage.getItem('medibook-searches') || '[]'),
  filteredDoctors: [...DOCTORS_DATA],
  currentFilters: { sort: 'popular', specialization: '', gender: '', minFee: 0, maxFee: 9999, experience: 0 },
  searchQuery: '',
  aiChatOpen: false,
  aiMessages: [],
  mobileNavOpen: false,
  notifCount: 3,
};

/* ── Utility Functions ── */
function $(sel, ctx = document) { return ctx.querySelector(sel); }
function $$(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }
function el(tag, cls = '', html = '') {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

function formatCurrency(n) { return '₹' + n.toLocaleString('en-IN'); }
function formatDate(d) { return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
function generateId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }

/* ── Toast Notifications ── */
function toast(msg, type = 'info', duration = 4000) {
  let container = $('#toast-container');
  if (!container) {
    container = el('div', 'toast-container');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const t = el('div', `toast ${type}`);
  t.innerHTML = `
    <span class="toast-icon">${icons[type]}</span>
    <span class="toast-text">${msg}</span>
    <span class="toast-close" onclick="this.parentElement.remove()">✕</span>
  `;
  container.appendChild(t);
  setTimeout(() => t.remove(), duration);
}

/* ── Theme Toggle ── */
function initTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcon();
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('medibook-theme', state.theme);
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcon();
}

function updateThemeIcon() {
  $$('.theme-toggle').forEach(btn => { btn.textContent = state.theme === 'light' ? '🌙' : '☀️'; });
}

/* ── Navbar ── */
function initNavbar() {
  // Scroll shadow
  window.addEventListener('scroll', () => {
    const nav = $('.navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
    // Back to top
    const btt = $('.back-to-top');
    if (btt) btt.classList.toggle('visible', window.scrollY > 400);
  });

  // Mobile nav toggle
  const ham = $('.hamburger');
  const mobileNav = $('.mobile-nav');
  if (ham && mobileNav) {
    ham.addEventListener('click', () => {
      state.mobileNavOpen = !state.mobileNavOpen;
      mobileNav.classList.toggle('open', state.mobileNavOpen);
      const spans = $$('span', ham);
      if (state.mobileNavOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
  }

  // Active nav link
  $$('.nav-link, .mobile-nav .nav-link').forEach(link => {
    if (link.href === window.location.href) link.classList.add('active');
  });

  // Update auth buttons based on login state
  updateNavAuth();
}

function updateNavAuth() {
  const authBtn = $('#nav-auth-btn');
  if (!authBtn) return;
  if (state.currentUser) {
    authBtn.textContent = 'Dashboard';
    authBtn.href = state.currentUser.type === 'doctor' ? 'doctor-dashboard.html' : 'patient-dashboard.html';
  }
}

/* ── Animated Counters ── */
function animateCounter(el, target, duration = 2000, suffix = '') {
  const start = 0;
  const startTime = performance.now();
  function update(time) {
    const elapsed = time - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString('en-IN') + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function initCounters() {
  const counterEls = $$('[data-counter]');
  if (!counterEls.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.counter);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, 2000, suffix);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counterEls.forEach(el => observer.observe(el));
}

/* ── Search Functionality ── */
function initSearch() {
  const searchInput = $('#main-search');
  const suggestions = $('#search-suggestions');
  const searchForm = $('#search-form');

  if (!searchInput) return;

  const allSuggestions = [
    ...DOCTORS_DATA.map(d => ({ type: 'doctor', name: d.name, sub: d.specialization, icon: '👨‍⚕️', id: d.id })),
    ...SPECIALISTS.map(s => ({ type: 'specialty', name: s.name, sub: `${s.count} doctors`, icon: s.icon })),
    { type: 'symptom', name: 'Fever', sub: 'Symptom', icon: '🌡️' },
    { type: 'symptom', name: 'Chest Pain', sub: 'Symptom', icon: '❤️' },
    { type: 'symptom', name: 'Headache', sub: 'Symptom', icon: '🧠' },
    { type: 'symptom', name: 'Skin Rash', sub: 'Symptom', icon: '🌿' },
    { type: 'symptom', name: 'Eye Redness', sub: 'Symptom', icon: '👁️' },
    { type: 'symptom', name: 'Joint Pain', sub: 'Symptom', icon: '🦴' },
    { type: 'hospital', name: 'Apollo Hospital', sub: 'Mumbai', icon: '🏥' },
    { type: 'hospital', name: 'Fortis Hospital', sub: 'Bangalore', icon: '🏨' },
  ];

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase().trim();
    state.searchQuery = q;
    if (!q || !suggestions) return suggestions && (suggestions.style.display = 'none');
    const matches = allSuggestions.filter(s => s.name.toLowerCase().includes(q)).slice(0, 6);
    if (!matches.length) { suggestions.style.display = 'none'; return; }
    suggestions.innerHTML = matches.map(m => `
      <div class="suggestion-item" onclick="selectSuggestion('${m.name}')">
        <div class="suggestion-icon">${m.icon}</div>
        <div>
          <div class="suggestion-name">${m.name}</div>
          <div class="suggestion-sub">${m.sub}</div>
        </div>
      </div>
    `).join('');
    suggestions.style.display = 'block';
  });

  document.addEventListener('click', e => {
    if (suggestions && !e.target.closest('.search-bar-wrapper')) {
      suggestions.style.display = 'none';
    }
  });

  if (searchForm) {
    searchForm.addEventListener('submit', e => {
      e.preventDefault();
      performSearch(searchInput.value);
    });
  }

  // Quick search tags
  $$('.search-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      if (searchInput) searchInput.value = tag.textContent;
      performSearch(tag.textContent);
      saveRecentSearch(tag.textContent);
    });
  });
}

window.selectSuggestion = function(name) {
  const inp = $('#main-search');
  if (inp) inp.value = name;
  const sug = $('#search-suggestions');
  if (sug) sug.style.display = 'none';
  performSearch(name);
  saveRecentSearch(name);
};

function performSearch(query) {
  const q = query.toLowerCase().trim();
  if (!q) { state.filteredDoctors = [...DOCTORS_DATA]; }
  else {
    state.filteredDoctors = DOCTORS_DATA.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.specialization.toLowerCase().includes(q) ||
      d.hospital.toLowerCase().includes(q) ||
      d.tags.some(t => t.includes(q)) ||
      d.qualification.toLowerCase().includes(q)
    );
  }
  renderDoctorGrid();
  const section = $('#doctors-section');
  if (section) section.scrollIntoView({ behavior: 'smooth' });
  toast(`Found ${state.filteredDoctors.length} doctor${state.filteredDoctors.length !== 1 ? 's' : ''} for "${query}"`, 'info');
}

function saveRecentSearch(q) {
  if (!state.recentSearches.includes(q)) {
    state.recentSearches.unshift(q);
    state.recentSearches = state.recentSearches.slice(0, 8);
    localStorage.setItem('medibook-searches', JSON.stringify(state.recentSearches));
  }
}

/* ── Filters & Sorting ── */
function initFilters() {
  const sortSel = $('#sort-filter');
  const specSel = $('#spec-filter');
  const genderSel = $('#gender-filter');
  const expSel = $('#exp-filter');
  const feeSel = $('#fee-filter');

  [sortSel, specSel, genderSel, expSel, feeSel].forEach(sel => {
    if (sel) sel.addEventListener('change', applyFilters);
  });
}

function applyFilters() {
  const sort = $('#sort-filter')?.value || 'popular';
  const spec = $('#spec-filter')?.value || '';
  const gender = $('#gender-filter')?.value || '';
  const exp = parseInt($('#exp-filter')?.value || '0');
  const maxFee = parseInt($('#fee-filter')?.value || '9999');

  let docs = state.searchQuery ? DOCTORS_DATA.filter(d =>
    d.name.toLowerCase().includes(state.searchQuery) ||
    d.specialization.toLowerCase().includes(state.searchQuery) ||
    d.tags.some(t => t.includes(state.searchQuery))
  ) : [...DOCTORS_DATA];

  if (spec) docs = docs.filter(d => d.specialization.toLowerCase().includes(spec.toLowerCase()));
  if (gender) docs = docs.filter(d => d.gender === gender);
  if (exp) docs = docs.filter(d => d.experience >= exp);
  if (maxFee < 9999) docs = docs.filter(d => d.fee <= maxFee);

  docs.sort((a, b) => {
    switch(sort) {
      case 'rating': return b.rating - a.rating;
      case 'fee-low': return a.fee - b.fee;
      case 'fee-high': return b.fee - a.fee;
      case 'experience': return b.experience - a.experience;
      case 'available': return (b.availableToday ? 1 : 0) - (a.availableToday ? 1 : 0);
      default: return b.reviews - a.reviews;
    }
  });

  state.filteredDoctors = docs;
  renderDoctorGrid();
  const countEl = $('#doctor-count');
  if (countEl) countEl.textContent = `${docs.length} doctors found`;
}

/* ── Doctor Card Rendering ── */
function renderDoctorGrid(containerId = 'doctor-grid') {
  const grid = $(`#${containerId}`);
  if (!grid) return;
  if (!state.filteredDoctors.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <div class="empty-icon">🔍</div>
      <div class="empty-title">No doctors found</div>
      <div class="empty-text">Try adjusting your search or filters</div>
      <button class="btn btn-primary" onclick="resetSearch()">Clear filters</button>
    </div>`;
    return;
  }
  grid.innerHTML = state.filteredDoctors.map(d => doctorCardHTML(d)).join('');
}

window.resetSearch = function() {
  const inp = $('#main-search');
  if (inp) inp.value = '';
  state.searchQuery = '';
  state.filteredDoctors = [...DOCTORS_DATA];
  renderDoctorGrid();
};

function doctorCardHTML(d) {
  const isBookmarked = state.bookmarks.includes(d.id);
  const ticketPct = Math.round((d.tickets.available / d.tickets.total) * 100);
  const ticketColor = d.tickets.available <= 5 ? 'warning' : d.tickets.available <= 10 ? '' : 'success';
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  return `
    <div class="doctor-card card-hover" data-id="${d.id}">
      ${d.availableToday ? '<div class="doctor-card-badge"><span class="badge badge-green">🟢 Available Today</span></div>' : ''}
      <div class="doctor-card-inner">
        <div class="doctor-card-header">
          <div class="doctor-photo">${d.photo}</div>
          <div class="doctor-info">
            <div class="doctor-name">${d.name}</div>
            <div class="doctor-qual">${d.qualification}</div>
            <div class="doctor-spec">${d.specialization}</div>
            <div class="doctor-rating">
              ${starsHTML(d.rating)}
              <span class="rating-num">${d.rating}</span>
              <span class="rating-reviews">(${d.reviews} reviews)</span>
            </div>
          </div>
          <button class="btn btn-icon" style="padding:6px;background:transparent;border:none;font-size:20px;color:${isBookmarked ? '#EF4444' : 'var(--text-muted)'};" onclick="toggleBookmark(${d.id}, event)" title="${isBookmarked ? 'Remove bookmark' : 'Bookmark doctor'}">
            ${isBookmarked ? '❤️' : '🤍'}
          </button>
        </div>
        <div class="doctor-card-meta">
          <div class="doctor-meta-item">
            <span class="meta-label">Experience</span>
            <span class="meta-value">${d.experience} yrs</span>
          </div>
          <div class="doctor-meta-item">
            <span class="meta-label">Consult Fee</span>
            <span class="meta-value blue">${formatCurrency(d.fee)}</span>
          </div>
        </div>
        <div class="doctor-hospital">
          🏥 <strong>${d.hospital}</strong> &nbsp;·&nbsp; 📍 ${d.address}
        </div>
        <div class="ticket-bar">
          <div class="ticket-label">
            <span class="ticket-text">🎫 Available Tickets</span>
            <span class="ticket-count">${d.tickets.available} / ${d.tickets.total}</span>
          </div>
          <div class="progress">
            <div class="progress-bar ${ticketColor}" style="width:${ticketPct}%"></div>
          </div>
        </div>
        <div class="consultation-modes">
          ${d.online ? '<span class="mode-badge online">📹 Online</span>' : ''}
          ${d.offline ? '<span class="mode-badge offline">🏥 In-Person</span>' : ''}
        </div>
        <div class="doctor-card-actions">
          <a href="doctor-profile.html?id=${d.id}" class="btn btn-secondary btn-sm">View Profile</a>
          <a href="booking.html?id=${d.id}" class="btn btn-primary btn-sm">Book Now</a>
        </div>
      </div>
    </div>
  `;
}

function starsHTML(rating) {
  let html = '<div class="stars">';
  for (let i = 1; i <= 5; i++) {
    html += `<span class="star${i > rating ? ' empty' : ''}">★</span>`;
  }
  return html + '</div>';
}

window.toggleBookmark = function(id, event) {
  event.stopPropagation();
  const idx = state.bookmarks.indexOf(id);
  if (idx === -1) {
    state.bookmarks.push(id);
    toast('Doctor saved to favourites ❤️', 'success');
  } else {
    state.bookmarks.splice(idx, 1);
    toast('Removed from favourites', 'info');
  }
  localStorage.setItem('medibook-bookmarks', JSON.stringify(state.bookmarks));
  // Re-render card
  const card = $(`[data-id="${id}"]`);
  if (card) card.outerHTML = doctorCardHTML(DOCTORS_DATA.find(d => d.id === id));
};

/* ── Specialists Section ── */
function initSpecialists() {
  const grid = $('#specialists-grid');
  if (!grid) return;
  grid.innerHTML = SPECIALISTS.map(s => `
    <div class="specialist-card" onclick="filterBySpecialty('${s.tag}', this)">
      <span class="specialist-icon">${s.icon}</span>
      <div class="specialist-name">${s.name}</div>
      <div class="specialist-count">${s.count} doctors</div>
    </div>
  `).join('');
}

window.filterBySpecialty = function(tag, el) {
  $$('.specialist-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  state.filteredDoctors = DOCTORS_DATA.filter(d => d.tags.includes(tag));
  renderDoctorGrid();
  const section = $('#doctors-section');
  if (section) section.scrollIntoView({ behavior: 'smooth' });
};

/* ── Hospitals Section ── */
function initHospitals() {
  const grid = $('#hospitals-grid');
  if (!grid) return;
  grid.innerHTML = HOSPITALS_DATA.map(h => `
    <div class="hospital-card card-hover">
      <div class="hospital-img">${h.icon}</div>
      <div class="hospital-body">
        <div class="hospital-name">${h.name}</div>
        <div class="hospital-loc">📍 ${h.location}</div>
        <div class="hospital-stats">
          <div class="hospital-stat">👨‍⚕️ ${h.doctors} Doctors</div>
          <div class="hospital-stat">🛏️ ${h.beds} Beds</div>
          <div class="hospital-stat">⭐ ${h.rating}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── Testimonials ── */
function initTestimonials() {
  const grid = $('#testimonials-grid');
  if (!grid) return;
  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-quote">"</div>
      <p class="testimonial-text">${t.text}</p>
      <div style="margin-bottom:12px">${starsHTML(t.rating)}</div>
      <div class="testimonial-author">
        <div class="avatar-placeholder avatar-md" style="font-size:22px">${t.avatar}</div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── Health Tips ── */
function initHealthTips() {
  const grid = $('#health-tips-grid');
  if (!grid) return;
  const colors = { blue: '#EFF6FF', green: '#D1FAE5', purple: '#EDE9FE', yellow: '#FEF3C7', red: '#FEE2E2' };
  grid.innerHTML = HEALTH_TIPS.map(t => `
    <div class="tip-card">
      <div class="tip-icon" style="background:${colors[t.color] || '#EFF6FF'}">${t.icon}</div>
      <div>
        <div class="tip-title">${t.title}</div>
        <div class="tip-text">${t.text}</div>
      </div>
    </div>
  `).join('');
}

/* ── AI Floating Chatbot ── */
function initAIChatbot() {
  const fab = $('#ai-fab-btn');
  const chatWin = $('#ai-chat-window');
  const sendBtn = $('#ai-win-send');
  const inputEl = $('#ai-win-input');
  const msgContainer = $('#ai-win-messages');

  if (!fab || !chatWin) return;

  // Greeting message
  state.aiMessages = [
    { role: 'bot', text: 'Hello! 👋 I\'m MediBot, your AI health assistant. Tell me your symptoms or ask me anything about doctors and healthcare!' }
  ];

  fab.addEventListener('click', () => {
    state.aiChatOpen = !state.aiChatOpen;
    chatWin.classList.toggle('open', state.aiChatOpen);
    if (state.aiChatOpen) {
      renderAIMessages();
      setTimeout(() => inputEl && inputEl.focus(), 300);
    }
  });

  function send() {
    if (!inputEl || !inputEl.value.trim()) return;
    const userMsg = inputEl.value.trim();
    inputEl.value = '';
    state.aiMessages.push({ role: 'user', text: userMsg });
    renderAIMessages();
    setTimeout(() => {
      const resp = getAIResponse(userMsg);
      state.aiMessages.push({ role: 'bot', text: resp });
      renderAIMessages();
    }, 800);
  }

  if (sendBtn) sendBtn.addEventListener('click', send);
  if (inputEl) {
    inputEl.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
  }

  // Quick replies
  $$('.quick-reply').forEach(btn => {
    btn.addEventListener('click', () => {
      if (inputEl) inputEl.value = btn.textContent;
      send();
    });
  });
}

function getAIResponse(msg) {
  const lower = msg.toLowerCase();
  for (const [key, val] of Object.entries(AI_RESPONSES)) {
    if (lower.includes(key)) {
      const docs = val.doctors.map(id => DOCTORS_DATA.find(d => d.id === id)).filter(Boolean);
      let resp = val.reply;
      if (val.urgent) {
        resp = '🚨 URGENT: ' + resp;
      }
      if (docs.length) {
        resp += `\n\n💊 Recommended doctors:\n` + docs.map(d => `• ${d.name} (${d.specialization}) — ${formatCurrency(d.fee)}`).join('\n');
        resp += `\n\n<a href="index.html#doctors-section" style="color:var(--primary);font-weight:700">View all doctors →</a>`;
      }
      return resp;
    }
  }
  if (lower.includes('book') || lower.includes('appointment')) {
    return 'I can help you book an appointment! 📅 You can browse doctors on our home page, view their profiles, and book directly. Would you like me to suggest a specialist?';
  }
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return 'Hello there! 😊 I\'m MediBot. How can I assist you today? You can tell me your symptoms, ask about doctors, or get health tips!';
  }
  if (lower.includes('emergency')) {
    return '🚨 If this is a medical emergency, please call 112 (India Emergency) immediately. Do not delay! For urgent care, Apollo Hospital Emergency: +91 22 4567 8901';
  }
  return AI_RESPONSES.default.reply;
}

function renderAIMessages() {
  const container = $('#ai-win-messages');
  if (!container) return;
  container.innerHTML = state.aiMessages.map(m => `
    <div class="ai-msg ${m.role === 'user' ? 'user' : 'bot'}">${m.text.replace(/\n/g, '<br>')}</div>
  `).join('');
  container.scrollTop = container.scrollHeight;
}

/* ── Specialist/AI Chat page ── */
function initChatPage() {
  const sendBtn = $('#chat-send');
  const msgInput = $('#chat-input');
  const messages = $('#chat-messages');
  if (!sendBtn || !msgInput || !messages) return;

  function sendMessage() {
    const text = msgInput.value.trim();
    if (!text) return;
    appendMessage('sent', text, messages);
    msgInput.value = '';
    // Simulate reply
    setTimeout(() => {
      appendMessage('received', 'Thank you for your message. I\'ll get back to you shortly regarding your appointment.', messages);
    }, 1200);
  }

  sendBtn.addEventListener('click', sendMessage);
  msgInput.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } });

  $$('.chat-item').forEach(item => {
    item.addEventListener('click', () => {
      $$('.chat-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });
}

function appendMessage(type, text, container) {
  const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  const msgEl = el('div', `message ${type}`);
  msgEl.innerHTML = `
    ${type === 'received' ? '<div class="avatar-placeholder avatar-sm" style="font-size:16px">👨‍⚕️</div>' : ''}
    <div>
      <div class="message-bubble">${text}</div>
      <div class="message-time">${now}</div>
    </div>
  `;
  container.appendChild(msgEl);
  container.scrollTop = container.scrollHeight;
}

/* ── Booking Page ── */
function initBookingPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const doctorId = parseInt(urlParams.get('id')) || 1;
  const doctor = DOCTORS_DATA.find(d => d.id === doctorId) || DOCTORS_DATA[0];

  // Populate doctor info
  const docName = $('#booking-doc-name');
  const docSpec = $('#booking-doc-spec');
  const docFee = $('#booking-doc-fee');
  const docHosp = $('#booking-doc-hospital');
  if (docName) docName.textContent = doctor.name;
  if (docSpec) docSpec.textContent = doctor.specialization;
  if (docFee) docFee.textContent = formatCurrency(doctor.fee);
  if (docHosp) docHosp.textContent = doctor.hospital;

  // Date selection
  initDateGrid(doctor);
  // Time slots
  initTimeGrid(doctor);
  // Payment
  initPaymentOptions();
  // Summary
  updateBookingSummary(doctor);
}

function initDateGrid(doctor) {
  const grid = $('#date-grid');
  if (!grid) return;
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const today = new Date();
  grid.innerHTML = '';
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const dayIdx = d.getDay();
    const isAvail = doctor.availableDays.includes((dayIdx + 6) % 7); // convert Sun=0 to Mon=0
    const btn = el('div', `date-btn${!isAvail ? ' disabled' : ''}`);
    btn.innerHTML = `<div class="date-day">${days[dayIdx]}</div><div class="date-num">${d.getDate()}</div>`;
    if (isAvail) {
      btn.addEventListener('click', () => {
        $$('.date-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        updateSummaryDate(d);
        toast(`Date selected: ${formatDate(d)}`, 'success');
      });
    }
    if (i === 0 && isAvail) { btn.classList.add('selected'); updateSummaryDate(d); }
    grid.appendChild(btn);
  }
}

function updateSummaryDate(d) {
  const el = $('#summary-date');
  if (el) el.textContent = formatDate(d);
}

function initTimeGrid(doctor) {
  const grid = $('#time-grid');
  if (!grid) return;
  const bookedSlots = ['10:30 AM', '02:30 PM'];
  grid.innerHTML = doctor.timeSlots.map(slot => `
    <div class="time-btn${bookedSlots.includes(slot) ? ' booked' : ''}" 
         onclick="${bookedSlots.includes(slot) ? '' : `selectTime('${slot}', this)`}">
      ${slot}
    </div>
  `).join('');
}

window.selectTime = function(time, el) {
  $$('.time-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  const summaryTime = $('#summary-time');
  if (summaryTime) summaryTime.textContent = time;
};

function initPaymentOptions() {
  $$('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      $$('.payment-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      const radio = $('input[type="radio"]', opt);
      if (radio) radio.checked = true;
      const methodEl = $('#summary-payment');
      if (methodEl) methodEl.textContent = $('.payment-name', opt)?.textContent || '';
    });
  });
}

function updateBookingSummary(doctor) {
  const feeEl = $('#summary-fee');
  const gstEl = $('#summary-gst');
  const totalEl = $('#summary-total');
  if (feeEl) feeEl.textContent = formatCurrency(doctor.fee);
  const gst = Math.round(doctor.fee * 0.18);
  if (gstEl) gstEl.textContent = formatCurrency(gst);
  if (totalEl) totalEl.textContent = formatCurrency(doctor.fee + gst);
}

window.confirmBooking = function() {
  const dateEl = $('#summary-date');
  const timeEl = $('#summary-time');
  const selectedTime = $('.time-btn.selected');
  if (!selectedTime) { toast('Please select a time slot', 'warning'); return; }

  const date = dateEl?.textContent || 'Not selected';
  const time = selectedTime?.textContent?.trim() || timeEl?.textContent || 'Not selected';

  // Get doctor from URL
  const urlParams = new URLSearchParams(window.location.search);
  const doctorId = parseInt(urlParams.get('id')) || 1;
  const doctor = DOCTORS_DATA.find(d => d.id === doctorId) || DOCTORS_DATA[0];

  const appointment = {
    id: generateId(),
    doctorId: doctor.id,
    doctorName: doctor.name,
    specialization: doctor.specialization,
    hospital: doctor.hospital,
    date, time,
    fee: doctor.fee,
    status: 'confirmed',
    bookedAt: new Date().toISOString()
  };

  state.appointments.push(appointment);
  localStorage.setItem('medibook-appointments', JSON.stringify(state.appointments));

  // Show success modal
  const modal = $('#success-modal');
  if (modal) {
    $('#confirm-appt-id').textContent = appointment.id.toUpperCase();
    $('#confirm-doctor').textContent = doctor.name;
    $('#confirm-date').textContent = `${date} at ${time}`;
    modal.classList.add('open');
  }
};

window.closeModal = function() {
  const modal = $('#success-modal');
  if (modal) modal.classList.remove('open');
};

/* ── Doctor Profile Page ── */
function initProfilePage() {
  const urlParams = new URLSearchParams(window.location.search);
  const doctorId = parseInt(urlParams.get('id')) || 1;
  const doctor = DOCTORS_DATA.find(d => d.id === doctorId) || DOCTORS_DATA[0];
  if (!doctor) return;

  // Populate all profile fields
  const fields = {
    'profile-name': doctor.name,
    'profile-qual': doctor.qualification,
    'profile-spec': doctor.specialization,
    'profile-exp': `${doctor.experience} years experience`,
    'profile-hospital': doctor.hospital,
    'profile-address': doctor.address,
    'profile-clinic': doctor.clinicAddress,
    'profile-bio': doctor.bio,
    'profile-languages': doctor.languages.join(', '),
    'profile-fee': formatCurrency(doctor.fee),
    'profile-badge': doctor.badge,
    'profile-department': doctor.department,
    'profile-floor': doctor.floor,
    'profile-room': doctor.room,
    'profile-emergency': doctor.emergency,
    'profile-reception': doctor.reception,
    'profile-rating': doctor.rating,
    'profile-reviews': `${doctor.reviews} reviews`,
    'profile-available': `${doctor.tickets.available} / ${doctor.tickets.total}`,
    'profile-photo': doctor.photo,
    'book-btn': null
  };

  Object.entries(fields).forEach(([id, val]) => {
    const el = $(`#${id}`);
    if (el && val !== null) el.textContent = val;
  });

  // Availability grid
  const avGrid = $('#availability-grid');
  if (avGrid) {
    const dayNames = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    avGrid.innerHTML = dayNames.map((day, i) => {
      const available = doctor.availableDays.includes(i);
      return `<div class="avail-day ${available ? 'available' : 'unavailable'}">
        <div class="avail-day-name">${day}</div>
        <div class="avail-icon">${available ? '✅' : '❌'}</div>
      </div>`;
    }).join('');
  }

  // Ticket progress bar
  const progBar = $('#ticket-progress');
  if (progBar) {
    const pct = (doctor.tickets.available / doctor.tickets.total) * 100;
    setTimeout(() => progBar.style.width = pct + '%', 300);
  }

  // Rating breakdown
  const ratingBreak = $('#rating-breakdown');
  if (ratingBreak) {
    const breakdown = [
      { stars: 5, pct: 72 }, { stars: 4, pct: 18 },
      { stars: 3, pct: 6 }, { stars: 2, pct: 2 }, { stars: 1, pct: 2 }
    ];
    ratingBreak.innerHTML = breakdown.map(r => `
      <div class="rating-row">
        <span class="rating-label">${r.stars}</span>
        <div class="rating-bar-wrap"><div class="rating-fill" style="width:${r.pct}%"></div></div>
        <span class="rating-count">${r.pct}%</span>
      </div>
    `).join('');
  }

  // Star rating display
  const starsEl = $('#profile-stars');
  if (starsEl) starsEl.innerHTML = starsHTML(doctor.rating);

  // Book button link
  const bookBtn = $('#book-btn');
  if (bookBtn) bookBtn.href = `booking.html?id=${doctor.id}`;

  // Share button
  const shareBtn = $('#share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (navigator.share) {
        navigator.share({ title: doctor.name, text: `Book appointment with ${doctor.name}`, url: window.location.href });
      } else {
        navigator.clipboard.writeText(window.location.href);
        toast('Profile link copied to clipboard!', 'success');
      }
    });
  }
}

/* ── Auth Page ── */
function initAuthPage() {
  // Login/Register toggle
  $$('.auth-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.auth-toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.dataset.mode;
      $('#login-form') && ($('#login-form').style.display = mode === 'login' ? 'block' : 'none');
      $('#register-form') && ($('#register-form').style.display = mode === 'register' ? 'block' : 'none');
    });
  });

  // User type selection
  $$('.user-type-option').forEach(opt => {
    opt.addEventListener('click', () => {
      $$('.user-type-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      const type = opt.dataset.type;
      const doctorFields = $('#doctor-extra-fields');
      if (doctorFields) doctorFields.style.display = type === 'doctor' ? 'block' : 'none';
    });
  });

  // Password visibility toggle
  $$('.password-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling;
      if (input) {
        const isPass = input.type === 'password';
        input.type = isPass ? 'text' : 'password';
        btn.textContent = isPass ? '🙈' : '👁️';
      }
    });
  });

  // Login form
  const loginForm = $('#login-submit');
  if (loginForm) {
    loginForm.addEventListener('click', handleLogin);
  }

  // Register form
  const registerForm = $('#register-submit');
  if (registerForm) {
    registerForm.addEventListener('click', handleRegister);
  }

  // File upload
  const uploadArea = $('#photo-upload-area');
  const photoInput = $('#photo-input');
  if (uploadArea && photoInput) {
    uploadArea.addEventListener('click', () => photoInput.click());
    uploadArea.addEventListener('dragover', e => { e.preventDefault(); uploadArea.classList.add('dragging'); });
    uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('dragging'));
    uploadArea.addEventListener('drop', e => {
      e.preventDefault();
      uploadArea.classList.remove('dragging');
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        uploadArea.innerHTML = `<div class="upload-icon">✅</div><div class="upload-text">${file.name} selected</div>`;
        toast('Photo selected!', 'success');
      }
    });
    photoInput.addEventListener('change', e => {
      const file = e.target.files[0];
      if (file) uploadArea.innerHTML = `<div class="upload-icon">✅</div><div class="upload-text">${file.name} selected</div>`;
    });
  }
}

function validateEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function validatePhone(phone) { return /^[6-9]\d{9}$/.test(phone.replace(/\s/g, '')); }

function handleLogin() {
  const email = $('#login-email')?.value?.trim();
  const password = $('#login-password')?.value;
  const type = $('.user-type-option.selected')?.dataset.type || 'patient';

  if (!email || !validateEmail(email)) { toast('Please enter a valid email', 'error'); return; }
  if (!password || password.length < 6) { toast('Password must be at least 6 characters', 'error'); return; }

  // Simulate login
  const user = { email, type, name: email.split('@')[0], id: generateId() };
  state.currentUser = user;
  localStorage.setItem('medibook-user', JSON.stringify(user));
  toast(`Welcome back! Redirecting to your dashboard...`, 'success');
  setTimeout(() => {
    window.location.href = type === 'doctor' ? 'doctor-dashboard.html' : 'patient-dashboard.html';
  }, 1500);
}

function handleRegister() {
  const name = $('#reg-name')?.value?.trim();
  const email = $('#reg-email')?.value?.trim();
  const password = $('#reg-password')?.value;
  const phone = $('#reg-phone')?.value?.trim();
  const type = $('.user-type-option.selected')?.dataset.type || 'patient';

  if (!name) { toast('Please enter your full name', 'error'); return; }
  if (!email || !validateEmail(email)) { toast('Please enter a valid email', 'error'); return; }
  if (!password || password.length < 8) { toast('Password must be at least 8 characters', 'error'); return; }
  if (!phone || !validatePhone(phone)) { toast('Please enter a valid 10-digit mobile number', 'error'); return; }

  const user = { name, email, type, phone, id: generateId() };
  state.currentUser = user;
  localStorage.setItem('medibook-user', JSON.stringify(user));
  toast(`Account created! Welcome to MediBook, ${name}! 🎉`, 'success');
  setTimeout(() => {
    window.location.href = type === 'doctor' ? 'doctor-dashboard.html' : 'patient-dashboard.html';
  }, 1500);
}

/* ── Dashboard ── */
function initDoctorDashboard() {
  const user = state.currentUser;
  if (user) {
    const nameEl = $('#dash-user-name');
    if (nameEl) nameEl.textContent = 'Dr. ' + (user.name || 'Demo Doctor');
  }

  // Sidebar navigation
  initSidebarNav();
  // Tab switching
  initTabs();
  // Appointment actions
  initApptActions();
}

function initPatientDashboard() {
  const user = state.currentUser;
  if (user) {
    const nameEl = $('#dash-user-name');
    if (nameEl) nameEl.textContent = user.name || 'Patient Demo';
  }

  // Render booked appointments
  renderPatientAppointments();
  initSidebarNav();
  initTabs();
}

function renderPatientAppointments() {
  const container = $('#patient-appts');
  if (!container) return;
  const appts = state.appointments;
  if (!appts.length) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">📅</div><div class="empty-title">No appointments yet</div><div class="empty-text">Book your first appointment with a top doctor</div><a href="index.html" class="btn btn-primary">Find Doctors</a></div>`;
    return;
  }
  container.innerHTML = appts.map(a => `
    <div class="card mb-2">
      <div class="card-body flex-between" style="padding:16px 20px">
        <div class="flex gap-2 align-items-center">
          <div class="avatar-placeholder avatar-md" style="font-size:22px">👨‍⚕️</div>
          <div>
            <div style="font-weight:700">${a.doctorName}</div>
            <div style="font-size:0.875rem;color:var(--text-muted)">${a.specialization} · ${a.hospital}</div>
            <div style="font-size:0.8125rem;color:var(--primary);font-weight:600">📅 ${a.date} at ${a.time}</div>
          </div>
        </div>
        <div class="flex gap-1 align-items-center">
          <span class="apt-status confirmed">✅ Confirmed</span>
          <button class="btn btn-sm btn-secondary" onclick="cancelAppt('${a.id}')">Cancel</button>
        </div>
      </div>
    </div>
  `).join('');
}

window.cancelAppt = function(id) {
  state.appointments = state.appointments.filter(a => a.id !== id);
  localStorage.setItem('medibook-appointments', JSON.stringify(state.appointments));
  renderPatientAppointments();
  toast('Appointment cancelled', 'info');
};

function initSidebarNav() {
  $$('.sidebar-link').forEach(link => {
    link.addEventListener('click', function() {
      $$('.sidebar-link').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
      const target = this.dataset.target;
      if (target) {
        $$('.dash-section').forEach(s => s.style.display = 'none');
        const sec = $(`#${target}`);
        if (sec) sec.style.display = 'block';
      }
    });
  });
}

function initTabs() {
  $$('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const parent = this.closest('.tabs').parentElement;
      $$('.tab-btn', this.closest('.tabs')).forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      $$('.tab-content', parent).forEach(c => c.classList.remove('active'));
      const target = $(`#${this.dataset.tab}`, parent);
      if (target) target.classList.add('active');
    });
  });
}

function initApptActions() {
  $$('.appt-accept').forEach(btn => {
    btn.addEventListener('click', function() {
      const row = this.closest('tr');
      const statusCell = $('.apt-status', row);
      if (statusCell) { statusCell.className = 'apt-status confirmed'; statusCell.textContent = '✅ Confirmed'; }
      toast('Appointment accepted!', 'success');
    });
  });
  $$('.appt-reject').forEach(btn => {
    btn.addEventListener('click', function() {
      const row = this.closest('tr');
      const statusCell = $('.apt-status', row);
      if (statusCell) { statusCell.className = 'apt-status cancelled'; statusCell.textContent = '❌ Rejected'; }
      toast('Appointment rejected', 'error');
    });
  });
  $$('.appt-complete').forEach(btn => {
    btn.addEventListener('click', function() {
      const row = this.closest('tr');
      const statusCell = $('.apt-status', row);
      if (statusCell) { statusCell.className = 'apt-status completed'; statusCell.textContent = '🏁 Completed'; }
      toast('Marked as completed', 'success');
    });
  });
}

/* ── Back to Top ── */
function initBackToTop() {
  const btn = $('.back-to-top');
  if (!btn) return;
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Logout ── */
window.logout = function() {
  state.currentUser = null;
  localStorage.removeItem('medibook-user');
  toast('Logged out successfully', 'info');
  setTimeout(() => window.location.href = 'login.html', 1000);
};

/* ── Skeleton Loader ── */
function showSkeletons(containerId, count = 6) {
  const container = $(`#${containerId}`);
  if (!container) return;
  container.innerHTML = Array(count).fill(`
    <div class="card" style="padding:20px">
      <div style="display:flex;gap:14px;margin-bottom:14px">
        <div class="skeleton skeleton-circle" style="width:72px;height:72px;flex-shrink:0"></div>
        <div style="flex:1">
          <div class="skeleton skeleton-line" style="width:60%;height:16px"></div>
          <div class="skeleton skeleton-line" style="width:40%;height:12px;margin-top:8px"></div>
          <div class="skeleton skeleton-line" style="width:70%;height:12px"></div>
        </div>
      </div>
      <div class="skeleton skeleton-line" style="height:8px;margin-bottom:12px"></div>
      <div style="display:flex;gap:8px">
        <div class="skeleton" style="height:36px;flex:1;border-radius:20px"></div>
        <div class="skeleton" style="height:36px;flex:1;border-radius:20px"></div>
      </div>
    </div>
  `).join('');
}

/* ── Notification Bell ── */
function initNotifications() {
  const bell = $('#notification-bell');
  const dropdown = $('#notif-dropdown');
  if (!bell || !dropdown) return;
  bell.addEventListener('click', e => {
    e.stopPropagation();
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
    // Clear badge
    const dot = $('.notif-dot', bell);
    if (dot) dot.style.display = 'none';
  });
  document.addEventListener('click', () => { if (dropdown) dropdown.style.display = 'none'; });
}

/* ── Page Router & Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initBackToTop();
  initAIChatbot();
  initCounters();
  initNotifications();

  // Theme toggle buttons
  $$('.theme-toggle').forEach(btn => btn.addEventListener('click', toggleTheme));

  // Page-specific init
  const page = window.location.pathname.split('/').pop() || 'index.html';

  if (page === 'index.html' || page === '' || page === '/') {
    initSearch();
    initFilters();
    initSpecialists();
    initHospitals();
    initTestimonials();
    initHealthTips();

    // Render initial doctors with skeleton then real content
    showSkeletons('doctor-grid', 6);
    setTimeout(() => {
      state.filteredDoctors = [...DOCTORS_DATA];
      renderDoctorGrid();
    }, 800);

    // Render featured doctors (top 3)
    const featuredGrid = $('#featured-doctors-grid');
    if (featuredGrid) {
      const featured = DOCTORS_DATA.filter(d => d.rating >= 4.8).slice(0, 3);
      state.filteredDoctors = featured;
      renderDoctorGrid('featured-doctors-grid');
    }
  }

  if (page === 'login.html') initAuthPage();
  if (page === 'doctor-profile.html') initProfilePage();
  if (page === 'booking.html') initBookingPage();
  if (page === 'doctor-dashboard.html') initDoctorDashboard();
  if (page === 'patient-dashboard.html') initPatientDashboard();
  if (page === 'chat.html') initChatPage();

  // AI Chat page (chat.html standalone)
  if (page === 'chat.html') {
    // Additional page logic handled in initChatPage
  }

  // Close mobile nav on link click
  $$('.mobile-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const mNav = $('.mobile-nav');
      if (mNav) mNav.classList.remove('open');
      state.mobileNavOpen = false;
    });
  });

  // Emergency button
  const emergBtn = $('#emergency-btn');
  if (emergBtn) {
    emergBtn.addEventListener('click', () => {
      if (confirm('Call Emergency Services (112)?')) window.open('tel:112');
    });
  }
});

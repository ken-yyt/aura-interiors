// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn?.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  menuBtn.querySelector('i')?.classList.toggle('fa-times');
  menuBtn.querySelector('i')?.classList.toggle('fa-bars');
});

// Close mobile menu when link clicked
document.querySelectorAll('#mobileMenu a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// Project modal functionality
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalTags = document.getElementById('modalTags');
const modalClose = document.getElementById('modalClose');

function openModal(imgSrc, title, tags) {
  modalImg.src = imgSrc;
  modalTitle.textContent = title;
  modalTags.textContent = tags;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
  modalImg.src = '';
}

modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    const img = card.dataset.img || card.querySelector('img')?.src;
    const title = card.dataset.title || card.querySelector('h3')?.textContent;
    const tags = card.dataset.tags || '';
    openModal(img, title, tags);
  });
});

// Contact form validation & success message (no backend)
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name');
  const phone = document.getElementById('phone');
  const message = document.getElementById('message');

  // simple validation
  let valid = true;
  [name, phone, message].forEach(el => {
    el.classList.remove('border-red-500');
    if (!el.value || el.value.trim() === '') {
      el.classList.add('border-red-500');
      valid = false;
    }
  });

  // phone basic digits check
  const phoneClean = phone.value.replace(/\D/g, '');
  if (phoneClean.length < 7) {
    phone.classList.add('border-red-500');
    valid = false;
  }

  if (!valid) {
    return;
  }

  // show success UI
  formSuccess.classList.remove('hidden');
  contactForm.reset();

  // auto-hide success after a short time
  setTimeout(() => formSuccess.classList.add('hidden'), 4000);
});

// Lightweight reveal animation for sections
document.querySelectorAll('section').forEach((sec, i) => {
  sec.style.opacity = 0;
  sec.style.transform = 'translateY(10px)';
  setTimeout(() => {
    sec.style.transition = 'opacity .6s ease-out, transform .6s ease-out';
    sec.style.opacity = 1;
    sec.style.transform = 'translateY(0)';
  }, 120 * i + 200);
});

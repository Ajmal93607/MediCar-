/* ============================================
   MediCare+ — Contact Page JavaScript
   Form validation, Map interaction
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // Add real-time validation
  const inputs = form.querySelectorAll('.form-input, .form-textarea, .form-select');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.parentElement.classList.contains('error')) {
        validateField(input);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    const name = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const phone = document.getElementById('contactPhone');
    const subject = document.getElementById('contactSubject');
    const message = document.getElementById('contactMessage');

    [name, email, phone, subject, message].forEach(field => {
      if (!validateField(field)) isValid = false;
    });

    if (isValid) {
      // Simulate submission
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '⏳ Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        showToast('Message sent successfully! We\'ll get back to you within 24 hours. 📧', 'success');
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 1500);
    }
  });
}

function validateField(field) {
  const group = field.parentElement;
  const value = field.value.trim();
  let valid = true;

  if (!value) {
    valid = false;
  } else if (field.type === 'email' && !value.includes('@')) {
    valid = false;
  }

  group.classList.toggle('error', !valid);
  return valid;
}

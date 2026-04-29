/* ============================================
   MediCare+ — Appointment Page JavaScript
   Multi-step form with validation
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initAppointmentForm();
});

function initAppointmentForm() {
  const steps = document.querySelectorAll('.form-step');
  const progressSteps = document.querySelectorAll('.progress-step');
  const progressLines = document.querySelectorAll('.progress-line .line-fill');
  let currentStep = 0;

  // State
  const formData = {
    department: '',
    doctor: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    notes: ''
  };

  // Department selection
  document.querySelectorAll('.dept-select-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.dept-select-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      formData.department = card.dataset.dept;
    });
  });

  // Time slot selection
  document.querySelectorAll('.time-slot:not(.unavailable)').forEach(slot => {
    slot.addEventListener('click', () => {
      document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
      formData.time = slot.textContent.trim();
    });
  });

  // Navigation
  document.querySelectorAll('[data-next]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        goToStep(currentStep + 1);
      }
    });
  });

  document.querySelectorAll('[data-prev]').forEach(btn => {
    btn.addEventListener('click', () => {
      goToStep(currentStep - 1);
    });
  });

  // Submit
  const submitBtn = document.getElementById('submitAppointment');
  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (validateStep(currentStep)) {
        collectFormData();
        showSuccessScreen();
      }
    });
  }

  function goToStep(index) {
    if (index < 0 || index >= steps.length) return;

    steps[currentStep].classList.remove('active');
    steps[index].classList.add('active');

    progressSteps.forEach((ps, i) => {
      ps.classList.remove('active', 'completed');
      if (i < index) ps.classList.add('completed');
      if (i === index) ps.classList.add('active');
    });

    // Update progress lines
    progressLines.forEach((line, i) => {
      line.style.width = i < index ? '100%' : '0%';
    });

    currentStep = index;
    window.scrollTo({ top: 200, behavior: 'smooth' });
  }

  function validateStep(step) {
    if (step === 0) {
      if (!formData.department) {
        showToast('Please select a department', 'error');
        return false;
      }
    }
    if (step === 1) {
      const dateInput = document.getElementById('appointDate');
      const doctorSelect = document.getElementById('doctorSelect');
      
      if (doctorSelect && !doctorSelect.value) {
        showToast('Please select a doctor', 'error');
        return false;
      }
      if (dateInput && !dateInput.value) {
        showToast('Please select a date', 'error');
        return false;
      }
      if (!formData.time) {
        showToast('Please select a time slot', 'error');
        return false;
      }
      formData.doctor = doctorSelect ? doctorSelect.options[doctorSelect.selectedIndex].text : '';
      formData.date = dateInput ? dateInput.value : '';
    }
    if (step === 2) {
      const name = document.getElementById('patientName');
      const email = document.getElementById('patientEmail');
      const phone = document.getElementById('patientPhone');

      let valid = true;

      if (!name.value.trim()) {
        name.parentElement.classList.add('error');
        valid = false;
      } else {
        name.parentElement.classList.remove('error');
      }

      if (!email.value.trim() || !email.value.includes('@')) {
        email.parentElement.classList.add('error');
        valid = false;
      } else {
        email.parentElement.classList.remove('error');
      }

      if (!phone.value.trim()) {
        phone.parentElement.classList.add('error');
        valid = false;
      } else {
        phone.parentElement.classList.remove('error');
      }

      if (!valid) {
        showToast('Please fill in all required fields', 'error');
        return false;
      }
    }
    return true;
  }

  function collectFormData() {
    const name = document.getElementById('patientName');
    const email = document.getElementById('patientEmail');
    const phone = document.getElementById('patientPhone');
    const notes = document.getElementById('patientNotes');

    formData.name = name ? name.value : '';
    formData.email = email ? email.value : '';
    formData.phone = phone ? phone.value : '';
    formData.notes = notes ? notes.value : '';
  }

  function showSuccessScreen() {
    const container = document.querySelector('.appointment-container');
    container.innerHTML = `
      <div class="success-screen">
        <div class="success-icon">✓</div>
        <h2>Appointment Booked!</h2>
        <p>Your appointment has been successfully scheduled. We've sent a confirmation to your email.</p>
        <div class="success-details glass-card">
          <div class="success-detail-row">
            <span class="label">Patient</span>
            <span class="value">${formData.name}</span>
          </div>
          <div class="success-detail-row">
            <span class="label">Department</span>
            <span class="value">${formData.department}</span>
          </div>
          <div class="success-detail-row">
            <span class="label">Doctor</span>
            <span class="value">${formData.doctor}</span>
          </div>
          <div class="success-detail-row">
            <span class="label">Date</span>
            <span class="value">${formData.date}</span>
          </div>
          <div class="success-detail-row">
            <span class="label">Time</span>
            <span class="value">${formData.time}</span>
          </div>
          <div class="success-detail-row">
            <span class="label">Email</span>
            <span class="value">${formData.email}</span>
          </div>
        </div>
        <a href="${window.location.pathname.includes('/pages/') ? '../' : ''}index.html" class="btn btn-primary btn-lg">Back to Home</a>
      </div>
    `;

    showToast('Appointment booked successfully! 🎉', 'success');
  }

  // Set min date to today
  const dateInput = document.getElementById('appointDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
}

/* ============================================
   MediCare+ — Doctors Page JavaScript
   Search, Filter, Doctor Profile Modal
   ============================================ */

const doctorsData = [
  { id: 1, name: 'Dr. Sarah Mitchell', specialty: 'Cardiologist', dept: 'cardiology', rating: 4.9, exp: 15, patients: 2400, status: 'available', avatar: '👩‍⚕️',
    bio: 'Dr. Mitchell is a leading cardiologist with over 15 years of experience in interventional cardiology and heart failure management.',
    schedule: { 'Mon': '9AM - 1PM', 'Tue': '10AM - 3PM', 'Wed': '9AM - 1PM', 'Thu': '2PM - 6PM', 'Fri': '9AM - 12PM', 'Sat': '10AM - 1PM' }},
  { id: 2, name: 'Dr. James Wilson', specialty: 'Neurologist', dept: 'neurology', rating: 4.8, exp: 12, patients: 1800, status: 'available', avatar: '👨‍⚕️',
    bio: 'Dr. Wilson specializes in neurodegenerative diseases and has published over 50 peer-reviewed papers on brain health.',
    schedule: { 'Mon': '10AM - 2PM', 'Tue': '9AM - 1PM', 'Wed': '2PM - 6PM', 'Thu': '9AM - 1PM', 'Fri': '10AM - 3PM', 'Sat': 'Off' }},
  { id: 3, name: 'Dr. Emily Chen', specialty: 'Pediatrician', dept: 'pediatrics', rating: 4.9, exp: 10, patients: 3200, status: 'available', avatar: '👩‍⚕️',
    bio: 'Dr. Chen is passionate about child health and specializes in neonatal care and childhood developmental disorders.',
    schedule: { 'Mon': '8AM - 12PM', 'Tue': '9AM - 2PM', 'Wed': '8AM - 12PM', 'Thu': '1PM - 5PM', 'Fri': '9AM - 1PM', 'Sat': '9AM - 12PM' }},
  { id: 4, name: 'Dr. Michael Torres', specialty: 'Orthopedic Surgeon', dept: 'orthopedics', rating: 4.7, exp: 18, patients: 1500, status: 'busy', avatar: '👨‍⚕️',
    bio: 'Dr. Torres is an expert in joint replacement surgery and sports medicine, trusted by professional athletes worldwide.',
    schedule: { 'Mon': '9AM - 3PM', 'Tue': 'Surgery Day', 'Wed': '9AM - 1PM', 'Thu': 'Surgery Day', 'Fri': '10AM - 2PM', 'Sat': 'Off' }},
  { id: 5, name: 'Dr. Priya Sharma', specialty: 'Dermatologist', dept: 'dermatology', rating: 4.8, exp: 8, patients: 2100, status: 'available', avatar: '👩‍⚕️',
    bio: 'Dr. Sharma specializes in cosmetic dermatology and skin cancer treatment using the latest laser technologies.',
    schedule: { 'Mon': '10AM - 2PM', 'Tue': '10AM - 3PM', 'Wed': '10AM - 2PM', 'Thu': '10AM - 3PM', 'Fri': '10AM - 1PM', 'Sat': '10AM - 12PM' }},
  { id: 6, name: 'Dr. Robert Kim', specialty: 'General Physician', dept: 'general', rating: 4.6, exp: 20, patients: 5000, status: 'available', avatar: '👨‍⚕️',
    bio: 'Dr. Kim is a seasoned general physician with two decades of experience in family medicine and preventive healthcare.',
    schedule: { 'Mon': '8AM - 4PM', 'Tue': '8AM - 4PM', 'Wed': '8AM - 4PM', 'Thu': '8AM - 4PM', 'Fri': '8AM - 2PM', 'Sat': '9AM - 12PM' }},
  { id: 7, name: 'Dr. Lisa Anderson', specialty: 'Ophthalmologist', dept: 'ophthalmology', rating: 4.9, exp: 14, patients: 1900, status: 'available', avatar: '👩‍⚕️',
    bio: 'Dr. Anderson is a pioneer in laser eye surgery with expertise in treating complex retinal conditions.',
    schedule: { 'Mon': '9AM - 1PM', 'Tue': '9AM - 2PM', 'Wed': 'Surgery Day', 'Thu': '9AM - 1PM', 'Fri': '10AM - 2PM', 'Sat': 'Off' }},
  { id: 8, name: 'Dr. David Patel', specialty: 'Dentist', dept: 'dental', rating: 4.7, exp: 11, patients: 2800, status: 'busy', avatar: '👨‍⚕️',
    bio: 'Dr. Patel excels in cosmetic dentistry and dental implants, providing patients with beautiful smiles for over a decade.',
    schedule: { 'Mon': '9AM - 5PM', 'Tue': '9AM - 5PM', 'Wed': '9AM - 5PM', 'Thu': '9AM - 5PM', 'Fri': '9AM - 3PM', 'Sat': '10AM - 1PM' }},
  { id: 9, name: 'Dr. Maria Gonzalez', specialty: 'Psychiatrist', dept: 'psychiatry', rating: 4.8, exp: 13, patients: 1600, status: 'available', avatar: '👩‍⚕️',
    bio: 'Dr. Gonzalez is a compassionate psychiatrist specializing in anxiety, depression, and PTSD treatment.',
    schedule: { 'Mon': '10AM - 4PM', 'Tue': '10AM - 4PM', 'Wed': '10AM - 2PM', 'Thu': '10AM - 4PM', 'Fri': '10AM - 2PM', 'Sat': 'Off' }},
];

document.addEventListener('DOMContentLoaded', () => {
  initDoctorsPage();
});

function initDoctorsPage() {
  const grid = document.getElementById('doctorsGrid');
  const searchInput = document.getElementById('doctorSearch');
  const deptTabs = document.querySelectorAll('.dept-tab');

  let activeFilter = 'all';

  function renderDoctors(doctors) {
    if (doctors.length === 0) {
      grid.innerHTML = `<div class="no-results"><span class="big-icon">🔍</span><p>No doctors found matching your criteria.</p></div>`;
      return;
    }

    grid.innerHTML = doctors.map(d => `
      <div class="doctor-card glass-card" data-id="${d.id}">
        <div class="doctor-card-img">
          <span class="doctor-avatar">${d.avatar}</span>
          <span class="doctor-status ${d.status}">${d.status === 'available' ? '● Available' : '● Busy'}</span>
        </div>
        <div class="doctor-card-body">
          <h3>${d.name}</h3>
          <div class="doctor-specialty">${d.specialty}</div>
          <div class="doctor-meta">
            <span class="doctor-meta-item"><span class="star">★</span> ${d.rating}</span>
            <span class="doctor-meta-item">📋 ${d.exp} yrs exp</span>
            <span class="doctor-meta-item">👥 ${d.patients.toLocaleString()}+</span>
          </div>
        </div>
        <div class="doctor-card-footer">
          <button class="btn btn-secondary btn-sm view-profile-btn" data-id="${d.id}">View Profile</button>
          <a href="${window.location.pathname.includes('/pages/') ? '' : 'pages/'}appointment.html" class="btn btn-primary btn-sm">Book Now</a>
        </div>
      </div>
    `).join('');

    // Attach profile modal handlers
    document.querySelectorAll('.view-profile-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const doctor = doctorsData.find(d => d.id === parseInt(btn.dataset.id));
        if (doctor) showDoctorProfile(doctor);
      });
    });
  }

  function filterDoctors() {
    const query = searchInput ? searchInput.value.toLowerCase() : '';
    let filtered = doctorsData;

    if (activeFilter !== 'all') {
      filtered = filtered.filter(d => d.dept === activeFilter);
    }
    if (query) {
      filtered = filtered.filter(d => 
        d.name.toLowerCase().includes(query) || 
        d.specialty.toLowerCase().includes(query)
      );
    }

    renderDoctors(filtered);
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterDoctors);
  }

  deptTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      deptTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.dataset.dept;
      filterDoctors();
    });
  });

  // Initial render
  renderDoctors(doctorsData);
}

function showDoctorProfile(doctor) {
  // Create modal
  let backdrop = document.getElementById('doctorModalBackdrop');
  let modal = document.getElementById('doctorModal');

  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.id = 'doctorModalBackdrop';
    document.body.appendChild(backdrop);
  }

  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'doctorModal';
    document.body.appendChild(modal);
  }

  const scheduleHTML = Object.entries(doctor.schedule).map(([day, time]) => 
    `<div class="dp-schedule-item"><span class="day">${day}</span><span class="time">${time}</span></div>`
  ).join('');

  modal.innerHTML = `
    <div class="modal-header">
      <h3>Doctor Profile</h3>
      <button class="modal-close" id="closeDoctorModal">✕</button>
    </div>
    <div class="modal-body">
      <div class="doctor-profile">
        <div class="doctor-profile-avatar">${doctor.avatar}</div>
        <h3>${doctor.name}</h3>
        <p class="dp-specialty">${doctor.specialty}</p>
        <div class="dp-stats">
          <div class="dp-stat"><strong>★ ${doctor.rating}</strong><span>Rating</span></div>
          <div class="dp-stat"><strong>${doctor.exp}+</strong><span>Years Exp</span></div>
          <div class="dp-stat"><strong>${doctor.patients.toLocaleString()}+</strong><span>Patients</span></div>
        </div>
        <p class="dp-bio">${doctor.bio}</p>
        <div class="dp-schedule">
          <h4>📅 Schedule</h4>
          <div class="dp-schedule-grid">${scheduleHTML}</div>
        </div>
        <a href="${window.location.pathname.includes('/pages/') ? '' : 'pages/'}appointment.html" class="btn btn-primary btn-lg" style="width:100%;">Book Appointment</a>
      </div>
    </div>
  `;

  requestAnimationFrame(() => {
    backdrop.classList.add('active');
    modal.classList.add('active');
  });

  function closeModal() {
    backdrop.classList.remove('active');
    modal.classList.remove('active');
  }

  document.getElementById('closeDoctorModal').addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
}

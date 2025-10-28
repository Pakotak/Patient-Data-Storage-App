const form = document.getElementById('patientForm');
const list = document.getElementById('patientList');

let patients = JSON.parse(localStorage.getItem('patients')) || [];

function savePatients() {
  localStorage.setItem('patients', JSON.stringify(patients));
}

function renderList() {
  list.innerHTML = '';
  patients.forEach((p, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div>
        <strong>${p.name}</strong> (${p.dob})<br>
        ${p.address}<br>
        <em>Dr. ${p.doctor}</em> — ${p.doctorAddress}<br>
        Insurance: ${p.insurance}
      </div>
      <button data-index="${index}">❌</button>
    `;
    list.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const newPatient = {
    name: form.name.value,
    dob: form.dob.value,
    address: form.address.value,
    doctor: form.doctor.value,
    doctorAddress: form.doctorAddress.value,
    insurance: form.insurance.value
  };
  patients.push(newPatient);
  savePatients();
  renderList();
  form.reset();
});



list.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    const i = e.target.dataset.index;
    patients.splice(i, 1);
    savePatients();
    renderList();
  }
});

renderList();
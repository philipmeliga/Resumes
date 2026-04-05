// Functions to add dynamic entries
function addEducation() {
  let container = document.getElementById('educationContainer');
  let div = document.createElement('div');
  div.classList.add('eduEntry');
  div.innerHTML = `<input type="text" placeholder="School/University">
                   <input type="text" placeholder="Degree / Course">
                   <input type="text" placeholder="Graduation Year">`;
  container.appendChild(div);
}

function addExperience() {
  let container = document.getElementById('experienceContainer');
  let div = document.createElement('div');
  div.classList.add('expEntry');
  div.innerHTML = `<input type="text" placeholder="Job Title">
                   <input type="text" placeholder="Company / Organization">
                   <input type="text" placeholder="Duration">
                   <textarea placeholder="Responsibilities / Achievements"></textarea>`;
  container.appendChild(div);
}

function addProject() {
  let container = document.getElementById('projectContainer');
  let div = document.createElement('div');
  div.classList.add('projEntry');
  div.innerHTML = `<input type="text" placeholder="Project Name">
                   <textarea placeholder="Description"></textarea>
                   <input type="text" placeholder="Technologies Used">`;
  container.appendChild(div);
}

function addCert() {
  let container = document.getElementById('certContainer');
  let div = document.createElement('div');
  div.classList.add('certEntry');
  div.innerHTML = `<input type="text" placeholder="Certificate Name">
                   <input type="text" placeholder="Issuing Organization">
                   <input type="text" placeholder="Year">`;
  container.appendChild(div);
}

// Function to generate resume preview
function generateResume() {
  let preview = document.getElementById('resumePreview');
  let name = document.getElementById('name').value;
  let email = document.getElementById('email').value;
  let phone = document.getElementById('phone').value;
  let address = document.getElementById('address').value;
  let about = document.getElementById('about').value;
  let skills = document.getElementById('skills').value;

  let educationEntries = document.querySelectorAll('.eduEntry');
  let experienceEntries = document.querySelectorAll('.expEntry');
  let projectEntries = document.querySelectorAll('.projEntry');
  let certEntries = document.querySelectorAll('.certEntry');

  let eduHTML = '';
  educationEntries.forEach(e => {
    let inputs = e.querySelectorAll('input');
    eduHTML += `<p><b>${inputs[0].value}</b>, ${inputs[1].value}, ${inputs[2].value}</p>`;
  });

  let expHTML = '';
  experienceEntries.forEach(e => {
    let inputs = e.querySelectorAll('input');
    let textarea = e.querySelector('textarea');
    expHTML += `<p><b>${inputs[0].value}</b> at ${inputs[1].value} (${inputs[2].value})<br>${textarea.value}</p>`;
  });

  let projHTML = '';
  projectEntries.forEach(e => {
    let inputs = e.querySelectorAll('input');
    let textarea = e.querySelector('textarea');
    projHTML += `<p><b>${inputs[0].value}</b>: ${textarea.value} (Technologies: ${inputs[1].value})</p>`;
  });

  let certHTML = '';
  certEntries.forEach(e => {
    let inputs = e.querySelectorAll('input');
    certHTML += `<p>${inputs[0].value} - ${inputs[1].value} (${inputs[2].value})</p>`;
  });
  
  function downloadPDF() {
  let element = document.getElementById('resumePreview'); // The resume section
  let opt = {
    margin:       0.5,
    filename:     'My_Resume.pdf',
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2 },
    jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
  };
  html2pdf().set(opt).from(element).save();
}

function previewProfilePic(event) {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = function() {
    const img = document.getElementById('profilePreview');
    img.src = reader.result;
    img.style.display = 'block'; // show the image
  };
  if(file) reader.readAsDataURL(file);
}

  preview.innerHTML = `
    <h2>${name}</h2>
    <p>Email: ${email} | Phone: ${phone} | Address: ${address}</p>
    <h3>About Me</h3><p>${about}</p>
    <h3>Education</h3>${eduHTML}
    <h3>Work Experience</h3>${expHTML}
    <h3>Projects</h3>${projHTML}
    <h3>Skills</h3><p>${skills}</p>
    <h3>Certifications</h3>${certHTML}
  `;
}
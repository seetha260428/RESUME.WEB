// Theme toggle functionality
document.getElementById("theme-btn").addEventListener("click", function() {
  document.body.classList.toggle("dark-theme");
  const isDark = document.body.classList.contains("dark-theme");
  this.innerHTML = isDark ? '<i class="fas fa-sun"></i> Light Mode' : '<i class="fas fa-moon"></i> Dark Mode';
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark" || !savedTheme) {
  document.body.classList.add("dark-theme");
  document.getElementById("theme-btn").innerHTML = '<i class="fas fa-sun"></i> Light Mode';
  localStorage.setItem("theme", "dark");
}

document.getElementById("resume-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const template = document.getElementById("template-select").value;
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const summary = document.getElementById("summary").value;
  const skills = document.getElementById("skills").value.split(",");
  const experience = document.getElementById("experience").value;
  const education = document.getElementById("education").value;
  const projects = document.getElementById("projects").value;

  let output = '';

  if (template === 'modern') {
    output = `
      <div class="resume-container modern-template">
        <div class="resume-left">
          <div class="resume-header">
            <h2>${name}</h2>
            <div class="contact-info">
              <p><i class="fas fa-envelope"></i> ${email}</p>
              ${phone ? `<p><i class="fas fa-phone"></i> ${phone}</p>` : ''}
            </div>
          </div>
          <div class="resume-section">
            <h3><i class="fas fa-tools"></i> Skills</h3>
            <div class="skills-list">
              ${skills.map(skill => `<span class="skill-tag">${skill.trim()}</span>`).join("")}
            </div>
          </div>
          <div class="resume-section">
            <h3><i class="fas fa-graduation-cap"></i> Education</h3>
            <p>${education || 'Not provided'}</p>
          </div>
        </div>
        <div class="resume-right">
          <div class="resume-section">
            <h3><i class="fas fa-align-left"></i> Professional Summary</h3>
            <p>${summary || 'Not provided'}</p>
          </div>
          <div class="resume-section">
            <h3><i class="fas fa-briefcase"></i> Work Experience</h3>
            <p>${experience || 'Not provided'}</p>
          </div>
          <div class="resume-section">
            <h3><i class="fas fa-project-diagram"></i> Projects</h3>
            <p>${projects || 'Not provided'}</p>
          </div>
        </div>
      </div>
    `;
  } else if (template === 'classic') {
    output = `
      <div class="classic-template">
        <div class="resume-header">
          <h2>${name}</h2>
          <div class="contact-info">
            <p><i class="fas fa-envelope"></i> ${email}</p>
            ${phone ? `<p><i class="fas fa-phone"></i> ${phone}</p>` : ''}
          </div>
        </div>
        <div class="resume-section">
          <h3><i class="fas fa-align-left"></i> Professional Summary</h3>
          <p>${summary || 'Not provided'}</p>
        </div>
        <div class="resume-section">
          <h3><i class="fas fa-briefcase"></i> Work Experience</h3>
          <p>${experience || 'Not provided'}</p>
        </div>
        <div class="resume-section">
          <h3><i class="fas fa-tools"></i> Skills</h3>
          <div class="skills-list">
            ${skills.map(skill => `<span class="skill-tag">${skill.trim()}</span>`).join("")}
          </div>
        </div>
        <div class="resume-section">
          <h3><i class="fas fa-graduation-cap"></i> Education</h3>
          <p>${education || 'Not provided'}</p>
        </div>
        <div class="resume-section">
          <h3><i class="fas fa-project-diagram"></i> Projects</h3>
          <p>${projects || 'Not provided'}</p>
        </div>
      </div>
    `;
  } else if (template === 'minimal') {
    output = `
      <div class="minimal-template">
        <div class="resume-header">
          <h2>${name}</h2>
          <div class="contact-info">
            <p><i class="fas fa-envelope"></i> ${email}</p>
            ${phone ? `<p><i class="fas fa-phone"></i> ${phone}</p>` : ''}
          </div>
        </div>
        <div class="resume-section">
          <h3><i class="fas fa-align-left"></i> Summary</h3>
          <p>${summary || 'Not provided'}</p>
        </div>
        <div class="resume-section">
          <h3><i class="fas fa-briefcase"></i> Experience</h3>
          <p>${experience || 'Not provided'}</p>
        </div>
        <div class="resume-section">
          <h3><i class="fas fa-tools"></i> Skills</h3>
          <p>${skills.join(', ') || 'Not provided'}</p>
        </div>
        <div class="resume-section">
          <h3><i class="fas fa-graduation-cap"></i> Education</h3>
          <p>${education || 'Not provided'}</p>
        </div>
        <div class="resume-section">
          <h3><i class="fas fa-project-diagram"></i> Projects</h3>
          <p>${projects || 'Not provided'}</p>
        </div>
      </div>
    `;
  }

  output += `<button id="print-btn" class="print-btn"><i class="fas fa-print"></i> Print Resume</button>`;

  document.getElementById("resume-output").innerHTML = output;

  // Add print functionality
  document.getElementById("print-btn").addEventListener("click", function() {
    window.print();
  });
});

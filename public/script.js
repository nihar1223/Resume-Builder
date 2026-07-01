function openResume() {
  const name = document.getElementById("name").value;
  const title = document.getElementById("title").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const summary = document.getElementById("summary").value;
  const skills = document.getElementById("skills").value.split(",");
  const projects = document.getElementById("projects").value.split("\n");
  const experience = document.getElementById("experience").value.split("\n");
  const education = document.getElementById("education").value.split("\n");
  const templateChoice = document.getElementById("templateChoice").value;

  // Handle photo upload
  const profilePicInput = document.getElementById("profilePic");
  let profilePicURL = "https://via.placeholder.com/120"; // default placeholder
  if (profilePicInput.files && profilePicInput.files[0]) {
    profilePicURL = URL.createObjectURL(profilePicInput.files[0]);
  }

  const newWin = window.open("", "_blank");

  // Common header
  let headerHTML = `
    <header class="info-details">
      <h1 class="title-name">${name}</h1>
      <h3>${title}</h3>
      <p>${email} | ${phone}</p>
    </header>
  `;

  // Template-specific layouts
  let contentHTML = "";
  if (templateChoice === "template1") {
    contentHTML = `
      <div class="template1">
        <img src="${profilePicURL}" alt="Profile Picture" style="width:120px;height:120px;border-radius:50%;">
        <h2>Summary</h2><hr><p>${summary}</p>
        <h2>Skills</h2><hr><ul>${skills.map(s => `<li>${s.trim()}</li>`).join("")}</ul>
        <h2>Projects</h2><hr>${projects.map(p => `<p>${p}</p>`).join("")}
        <h2>Experience</h2><hr>${experience.map(e => `<p>${e}</p>`).join("")}
        <h2>Education</h2><hr>${education.map(ed => `<p>${ed}</p>`).join("")}
      </div>
    `;
  } else if (templateChoice === "template2") {
    contentHTML = `
      <div class="template2">
        <div class="left">
          <img src="${profilePicURL}" alt="Profile Picture" style="width:120px;height:120px;border-radius:50%;object-fit:cover;">
          <h2>${name}</h2>
          <h4>${title}</h4>
          <p>${email}</p>
          <p>${phone}</p>
          <h3>Skills</h3><ul>${skills.map(s => `<li>${s.trim()}</li>`).join("")}</ul>
        </div>
        <div class="right">
          <h3>Summary</h3><hr><p>${summary}</p>
          <h3>Projects</h3><hr>${projects.map(p => `<p>${p}</p>`).join("")}
          <h3>Experience</h3><hr>${experience.map(e => `<p>${e}</p>`).join("")}
          <h3>Education</h3><hr>${education.map(ed => `<p>${ed}</p>`).join("")}
        </div>
      </div>
    `;
  } else if (templateChoice === "template3") {
    contentHTML = `
      <div class="template3">
        <header>
          <img src="${profilePicURL}" alt="Profile Picture" style="width:120px;height:120px;border-radius:50%;object-fit:cover;">
          <h1>${name}</h1>
          <h3>${title}</h3>
          <p>${email} | ${phone}</p>
        </header>
        <section><h2>Summary</h2><hr><p>${summary}</p></section>
        <section><h2>Skills</h2><hr><ul>${skills.map(s => `<li>${s.trim()}</li>`).join("")}</ul></section>
        <section><h2>Projects</h2><hr>${projects.map(p => `<p>${p}</p>`).join("")}</section>
        <section><h2>Experience</h2><hr>${experience.map(e => `<p>${e}</p>`).join("")}</section>
        <section><h2>Education</h2><hr>${education.map(ed => `<p>${ed}</p>`).join("")}</section>
      </div>
    `;
  }

  newWin.document.write(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <title>${name} Resume</title>
      <link rel="stylesheet" href="style.css">
    </head>
    <body>
      ${headerHTML}
      ${contentHTML}
    </body>
    </html>
  `);
  newWin.document.close();
}

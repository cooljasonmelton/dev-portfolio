// Example project data
const projects = [
  {
    title: "Project One",
    description: "A cool project that does something interesting.",
    link: "#",
  },
  {
    title: "Project Two",
    description: "Another project showing off my skills.",
    link: "#",
  },
  {
    title: "Project Three",
    description: "This one is really impressive, check it out!",
    link: "#",
  },
];

const projectList = document.getElementById("project-list");

projects.forEach((project) => {
  const card = document.createElement("div");
  card.classList.add("project-card");

  card.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <a href="${project.link}" target="_blank">View Project</a>
  `;

  projectList.appendChild(card);
});

// Simple form handler
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thanks for reaching out!");
  contactForm.reset();
});

// ===== SPA Pages Content =====
const pages = {
  home: `
    <div class="text-center">
      <h1 class="mb-3">Welcome to My Portfolio SPA</h1>
      <p class="lead mb-4">A dynamic, responsive, and professional single-page portfolio application.</p>
      <img src="./assets/me.png" class="img-fluid rounded-circle mb-4" alt="Hifza Sethi" style="max-width: 150px;">

      <div class="row justify-content-center g-4">
        <div class="col-md-3">
          <div class="card p-3 h-100 shadow-sm">
            <h5>Encrypted Message App</h5>
            <p>Encrypt messages into symbols and numbers.<br>
            Decrypt them back to the original text.<br>
            Clean and user-friendly interface.</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card p-3 h-100 shadow-sm">
            <h5>Mind Haven</h5>
            <p>AI-powered mental health detection and guidance application.</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card p-3 h-100 shadow-sm">
            <h5>Games Collection</h5>
            <p>Browser-based games showcasing core JavaScript concepts.</p>
          </div>
        </div>
      </div>
    </div>
  `,

  about: `
    <div class="row align-items-center">
      <div class="col-md-4 text-center mb-4 mb-md-0">
        <img src="./assets/me.png" class="img-fluid rounded-circle" alt="Hifza Sethi">
      </div>
      <div class="col-md-8">
        <h2>About Me</h2>
        <p>Hello! I am <strong>Hifza Sethi</strong>, a passionate Frontend Developer and Graphic Designer dedicated to creating clean, modern, and user-friendly interfaces.</p>
        <p>I currently volunteer as a <strong>Graphic Designer at The Youth Foundation</strong>, designing posters and digital campaigns for social impact projects.</p>
        <p>Alongside frontend development, I am actively learning backend development with <strong>Node.js</strong> to grow into a full-stack developer.</p>
      </div>
    </div>
  `,

  projects: `
    <div>
      <h2 class="mb-4 text-center">My Projects</h2>
      <div class="row g-4">

        <!-- Mind Haven -->
        <div class="col-md-4">
          <div class="card p-3 shadow-sm">
            <img src="./assets/Mh.png" class="card-img-top mb-3" alt="Mind Haven App">
            <h5>Mind Haven</h5>
            <p>AI-powered mental health checker with personalized guidance and support resources.</p>
          </div>
        </div>

        <!-- Online Novel Shop -->
        <div class="col-md-4">
          <div class="card p-3 0 shadow-sm">
            <img src="./assets/Novel.png" class="card-img-top mb-3" alt="Online Novel Shop">
            <h5>Online Novel Shop</h5>
            <p>Responsive e-commerce frontend for purchasing novels with search, filter, and interactive UI features.</p>
          </div>
        </div>

        <!-- Games Collection -->
        <div class="col-md-4">
          <div class="card p-3 h-100 shadow-sm">
            <h5 class="mb-3">Games Collection</h5>
            <div class="row g-2">
              <div class="col-6 col-md-12 mb-2">
                <img src="./assets/sps.png" class="img-fluid rounded w-100" alt="Stone Paper Scissor Game">
              </div>
              <div class="col-6 col-md-12 mb-2">
                <img src="./assets/Game.png" class="img-fluid rounded w-100" alt="Tik-Tack-Toe Game">
              </div>
              <div class="col-6 col-md-12 mb-2">
                <img src="./assets/ludo.png" class="img-fluid rounded w-100" alt="Ludo Game">
              </div>
              <div class="col-6 col-md-12 mb-2">
                <img src="./assets/dice.png" class="img-fluid rounded w-100" alt="Dice Game">
              </div>
            </div>
            <p class="mt-2">Browser-based games demonstrating core JavaScript concepts with interactive gameplay.</p>
          </div>
        </div>

      </div>
    </div>
  `,

  contact: `
    <div class="text-center">
      <h2>Contact Me</h2>
      <p class="mb-1">Email: <strong>hifzasethi@gmail.com</strong></p>
      <p class="mb-3">Location: Pakistan</p>
      <p>
        <a href="https://github.com/HifzaSethi" target="_blank" class="me-3 text-dark fs-4"><i class="fab fa-github"></i></a>
        <a href="https://www.linkedin.com/in/hifza-sethi-5aaa48357/" target="_blank" class="text-dark fs-4"><i class="fab fa-linkedin"></i></a>
      </p>
    </div>
  `,
};

// ===== Default Page Load =====
const contentDiv = document.getElementById("content");
contentDiv.innerHTML = pages.home;

// ===== Navigation Handling =====
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    // Remove 'active' class from all links
    navLinks.forEach((l) => l.classList.remove("active"));

    // Add 'active' to clicked link
    this.classList.add("active");

    // Load page content dynamically
    const page = this.getAttribute("data-page");
    contentDiv.innerHTML = pages[page];
  });
});

const headerContainer = document.getElementById("header-container");

const header = document.createElement("header");
header.innerHTML = `
  <nav>
    <h1 class="logo">
        <video src="/assets/ebcsr.mp4" autoplay muted loop playsinline></video>
    </h1>
    <ul class="nav-links">
      <li><a href="../index.html">Home</a></li>
      <li><a href="#profile-div">Profile</a></li>
      <li><a href="#projects-div">Projects</a></li>
      <li><a href="#participation-div">Participation</a></li>
      <li><a href="#contacts-div">Connect</a></li>
    </ul>
  </nav>
`;

headerContainer.appendChild(header);

// Enable smooth scroll for all anchor links
// document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//   anchor.addEventListener("click", function (e) {
//     e.preventDefault();
//     document.querySelector(this.getAttribute("href")).scrollIntoView({
//       behavior: "smooth"
//     });
//   });
// });

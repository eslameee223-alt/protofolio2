document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".projects-container");
  
    if (!container) {
      console.error("❌ .projects-container not found in HTML!");
      return;
    }
  
    
    container.innerHTML = "<p class='loading'>Loading your GitHub projects...</p>";
  

    fetch("https://api.github.com/users/eslameee223-alt/repos")
      .then(response => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then(repos => {
        container.innerHTML = "";
  
        if (repos.length === 0) {
          container.innerHTML = "<p>No public repositories found.</p>";
          return;
        }
  
        
        repos.slice(0, 12).forEach(repo => {
          const card = document.createElement("div");
          card.classList.add("project-card");
  

          card.innerHTML = `
            <h3>${repo.name}</h3>
            <p>${repo.description || "No description available."}</p>
            <div class="buttons">
              <a href="${repo.html_url}" target="_blank">View on GitHub</a>
              ${repo.homepage ? ' <a href="${repo.homepage}" target="_blank">Live Demo</a>' : ""}
            </div>
          `;
  
          container.appendChild(card);
        });
      })
      .catch(err => {
        console.error("❌ Error fetching repos:", err);
        container.innerHTML = "<p class='error'>⚠ Couldn't load projects.</p>";
      });
  });
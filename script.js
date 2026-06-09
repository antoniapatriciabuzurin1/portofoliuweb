const username = "antoniapatriciabuzurin1";

const projectsContainer = document.getElementById("projects");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const searchInput = document.getElementById("searchInput");
const loadMoreBtn = document.getElementById("loadMoreBtn");

let allProjects = [];
let visibleProjects = 6;

const fallbackProjects = [
    {
        name: "Proiect HTML",
        description: "Site realizat cu HTML și CSS",
        language: "HTML",
        stargazers_count: 0,
        forks_count: 0,
        html_url: "#"
    },
    {
        name: "Calculator JS",
        description: "Calculator simplu",
        language: "JavaScript",
        stargazers_count: 0,
        forks_count: 0,
        html_url: "#"
    }
];

async function loadRepos() {
    loading.style.display = "block";

    try {
        const response = await fetch(
            `https://api.github.com/users/${username}/repos`
        );

        if (!response.ok) {
            throw new Error("Eroare API");
        }

        let repos = await response.json();

        repos = repos.filter(repo => repo.fork === false);

        repos.sort(
            (a, b) =>
                new Date(b.updated_at) -
                new Date(a.updated_at)
        );

        if (repos.length < 5) {
            repos = [...repos, ...fallbackProjects];
        }

        allProjects = repos;

        displayProjects(allProjects);

        if (allProjects.length > 6) {
            loadMoreBtn.style.display = "block";
        }

    } catch (err) {
        error.textContent =
            "Ups! Nu am putut încărca proiectele momentan.";
    } finally {
        loading.style.display = "none";
    }
}

function displayProjects(projects) {

    projectsContainer.innerHTML = "";

    projects.slice(0, visibleProjects).forEach(project => {

        const card = document.createElement("div");
        card.classList.add("project-card");

        card.innerHTML = `
            <h3>${project.name}</h3>

            <p>
                ${project.description ||
                "Fără descriere disponibilă"}
            </p>

            <p>
                <strong>Limbaj:</strong>
                ${project.language || "Necunoscut"}
            </p>

            <p>
                 ${project.stargazers_count}
            </p>

            <p>
                 ${project.forks_count}
            </p>

            <a
                href="${project.html_url}"
                target="_blank"
            >
                Vezi Codul
            </a>
        `;

        projectsContainer.appendChild(card);
    });
}

searchInput.addEventListener("input", () => {

    const text = searchInput.value.toLowerCase();

    const filtered = allProjects.filter(project =>
        project.name.toLowerCase().includes(text)
    );

    displayProjects(filtered);
});

loadMoreBtn.addEventListener("click", () => {

    visibleProjects += 3;

    displayProjects(allProjects);

    if (visibleProjects >= allProjects.length) {
        loadMoreBtn.style.display = "none";
    }
});

loadRepos();
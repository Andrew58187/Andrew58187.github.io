//listens whenever user changes the filter id
const filter = document.getElementById("filter");
filter.addEventListener("change", filterProjects);

/**
 * method filters the project cards based on what
 * the user selects in dropdown menu
 */
function filterProjects() {
    //grab all project cards
    const selected = document.getElementById("filter").value;
    const projects = document.querySelectorAll(".projectLink");

    projects.forEach(project => {
        const filter = project.dataset.filter;

        if (selected === "all" || filter.includes(selected)) {
            project.style.display = "";
        } else {
            project.style.display = "none";
        }
    })
}
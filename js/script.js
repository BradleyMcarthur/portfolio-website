// Any new games i make can be added to the json file and this class will loop through thw data and generate cards for it on website page.
fetch("data/projects.json")
.then(response => response.json())
.then(data => {

const container = document.getElementById("projects-container");

//java equivalent of a for each loop
data.forEach(project => {

const card = document.createElement("div");
card.classList.add("project-card");

//This is the actual HTML creation for the cards
card.innerHTML = `
    <img src="${project.image}" alt="${project.title}">
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <p><strong>Tech:</strong> ${project.tech}</p>

    <a href="${project.itch}" target="_blank" class="button project-button">
        🎮 Play on Itch.io
    </a>
`; //added the links later for a more interactive page as it would hover on mouse but felt like it should be clickable

container.appendChild(card);

});

})
.catch(error => console.error("Error loading projects:", error)); //Error check
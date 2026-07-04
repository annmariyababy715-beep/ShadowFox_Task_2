const players = [
    {
        name: "Virat Kohli",
        role: "Batsman",
        country: "India",
        jersey: 18,
        image: "images/kohli.jpg"
    },
    {
        name: "Rajat Patidar",
        role: "Batsman",
        country: "India",
        jersey: 97,
        image: "images/patidar.jpg"
    },
    {
        name: "Phil Salt",
        role: "Wicket Keeper",
        country: "England",
        jersey: 61,
        image: "images/salt.jpg"
    },
    {
        name: "Josh Hazlewood",
        role: "Bowler",
        country: "Australia",
        jersey: 38,
        image: "images/hazlewood.jpg"
    },
    {
        name: "Krunal Pandya",
        role: "All-Rounder",
        country: "India",
        jersey: 24,
        image: "images/krunal.jpg"
    }
];

const container = document.getElementById("playerContainer");
const search = document.getElementById("search");
const filter = document.getElementById("filter");

function displayPlayers(playerList) {

    if (!container) return;

    container.innerHTML = "";

    playerList.forEach(player => {

        container.innerHTML += `
            <div class="card">

                <img src="${player.image}" alt="${player.name}">

                <h3>${player.name}</h3>

                <p>${player.role}</p>

                <p>${player.country}</p>

                <p>Jersey #${player.jersey}</p>

            </div>
        `;

    });

}

if(container){

displayPlayers(players);

search.addEventListener("keyup", function(){

const text = search.value.toLowerCase();

const filtered = players.filter(player =>
player.name.toLowerCase().includes(text)
);

displayPlayers(filtered);

});

filter.addEventListener("change", function(){

if(filter.value=="all"){

displayPlayers(players);

}
else{

const filtered = players.filter(player =>
player.role===filter.value
);

displayPlayers(filtered);

}

});

}
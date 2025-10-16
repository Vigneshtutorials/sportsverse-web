const games = [
  {
    name: "Football",
    description: "Learn about Football history, rules, and legends.",
    link: "activities/football.html",
    image: "assets/football.png",
  },
  {
    name: "Basketball",
    description: "Learn about Basketball history, rules, and legends.",
    link: "activities/basketball.html",
    image: "assets/basketball.png",
  },
  {
    name: "Cricket",
    description: "Learn about Cricket history, rules, and legends.",
    link: "activities/cricket.html",
    image: "assets/cricket.png",
  },
  {
    name: "Badminton",
    description: "Learn about Badminton history, rules, and legends.",
    link: "activities/badminton.html",
    image: "assets/badmin.png",
  },
  {
    name: "Golf",
    description: "Learn about Golf history, rules, and Legends.",
    link: "activities/golf.html",
    image: "assets/golf2.png",
  },
  {
    name: "Hockey",
    description: "Learn about Hockey history, rules, and Legends.",
    link: "activities/hockey.html",
    image: "assets/hock.png",
  },
  {
    name: "Kabbadi",
    description: "Learn about Kabbadi history, rules, and legends",
    link: "activities/kabbadi.html",
    image: "assets/kabaddi1.jpg",
  },
  {
    name: "Tennis",
    description: "Learn about Tennis history, rules and legends",
    link: "activities/tennis.html",
    image: "assets/tennis.png",
  },
  {
    name:"Volleyball",
    description:"Learn about Volleyball history, rules and legends",
    link:"activities/volleyball.html",
    images:"assets/voll2.png",
  },
  {
    name:"Swimming",
    description: "Learn about Volleyball history, rules and legends",
    link:"activities/swimming.html",
    image:"assets/swim.png",

  },
];

const container = document.getElementById("game-cards-container");

games.forEach((game) => {
  const card = document.createElement("div");
  card.classList.add("game-card");

  card.innerHTML = `
    <img src="${game.image}" alt="${game.name}" style="width:100%; border-radius:10px; margin-bottom:10px;">
    <h2>${game.name}</h2>
    <p>${game.description}</p>
    <a href="${game.link}" class="btn">Explore ${game.name}</a>
  `;

  container.appendChild(card);
});

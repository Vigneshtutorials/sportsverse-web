const quizzes = [
  {
    name: "Football Quiz",
    description: "Test your knowledge of football history, rules, and legends.",
    link: "quizfiles/footballquiz.html",
    image: "assets/football.png",
  },
  {
    name: "Basketball Quiz",
    description:
      "Discover how much you know about basketball legends and games.",
    link: "quizfiles/basketballquiz.html",
    image: "assets/basketball.png",
  },
  {
    name: "Cricket Quiz",
    description:
      "Challenge yourself with cricket records and player knowledge.",
    link: "quizfiles/cricketquiz.html",
    image: "assets/cricket.png",
  },
  {
    name: "Badminton Quiz",
    description:
      "Discover how much you know about Badminton legends and games.",
    link: "quizfiles/badquiz.html",
    image: "assets/badmin.png",
  },
  {
    name: "Golf Quiz",
    description: "Challenge yourself with Golf records and player knowledge.",

    link: "quizfiles/golfquiz.html",
    image: "assets/golf2.png",
  },
  {
    name: "Hockey Quiz",
    description: "Test your knowledge of Hockey history, rules, and legends.",
    link: "quizfiles/hockeyquiz.html",
    image: "assets/hock.png",
  },
  {
    name: "Kabbadi Quiz",
    description:
      "Challenge yourself with Kabaddi records and player knowledge.",

    link: "quizfiles/kabbadiquiz.html",
    image: "assets/kabaddi1.jpg",
  },
  {
    name: "Tennis Quiz",
    description: "Test your knowledge of Tennis history, rules, and legends.",
    link: "quizfiles/tennisquiz.html",
    image: "assets/tennis.png",
  },
  {
    name: "Volleyball Quiz",
    description:
      "Challenge yourself with cricket records and player knowledge.",

    link: "quizfiles/volleyballquiz.html",
    image: "assets/voll2.png",
  },
  {
    name:"Swimming Quiz",
    description: "Test your knowledge of Swimming history, rules, and legends.",
    link:"quizfiles/swimquiz.html",
    image:"assets/swim.png"

  }
];

const container = document.getElementById("quiz-cards-container");

quizzes.forEach((quiz) => {
  const card = document.createElement("div");
  card.classList.add("quiz-card");

  card.innerHTML = `
    <img src="${quiz.image}" alt="${quiz.name}" style="width:100%; border-radius:10px; margin-bottom:10px;">
    <h2>${quiz.name}</h2>
    <p>${quiz.description}</p>
    <a href="${quiz.link}" class="btn">Start ${quiz.name}</a>
  `;

  container.appendChild(card);
});

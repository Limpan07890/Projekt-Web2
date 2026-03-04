// Vänta tills sidan laddat klart
document.addEventListener("DOMContentLoaded", () => {


   const fishList = [
  {
    displayName: "Gädda",
    name: "gadda",
    image: "/img/fiskar/gadda.png",
    category: "rovfisk",
    maxWeight: "35 kg",
    maxLength: "150 cm",
    diet: "Fisk, grodor, små däggdjur och ibland fåglar",
    description: "Gäddan är en stor och aggressiv rovfisk som finns i både sjöar och brackvatten. Den är känd för sin blixtsnabba attack och sina vassa tänder."
  },
  {
    displayName: "Abborre",
    name: "abborre",
    image: "/img/fiskar/abborre.png",
    category: "rovfisk",
    maxWeight: "4 kg",
    maxLength: "60 cm",
    diet: "Insekter, kräftdjur och småfisk",
    description: "Abborren är en av Sveriges vanligaste fiskar. Den känns igen på sina mörka tvärband och röda fenor. En populär sportfisk."
  },
  {
    displayName: "Mört",
    name: "mort",
    image: "/img/fiskar/mort.png",
    category: "vitfisk",
    maxWeight: "2 kg",
    maxLength: "45 cm",
    diet: "Växtdelar, alger, smådjur och plankton",
    description: "Mörten är en stimfisk som ofta finns i sjöar och lugna vattendrag. Den är viktig som bytesfisk för rovfiskar."
  },
  {
    displayName: "Sutare",
    name: "sutare",
    image: "/img/fiskar/sutare.png",
    category: "vitfisk",
    maxWeight: "7 kg",
    maxLength: "70 cm",
    diet: "Bottenlevande smådjur, snäckor och maskar",
    description: "Sutaren är en kraftig och seg fisk som trivs i varma, vegetationsrika vatten. Den är känd för sin slemmiga hud och olivgröna färg."
  }
];

  const container = document.getElementById("fishContainer");

  function renderFish(list) {
    container.innerHTML = "";

    list.forEach(fish => {

      const link = document.createElement("a");
      link.href = `/partials/${fish.name}.html`;
      link.className = "group card card-primary fish-card block text-center overflow-hidden";

      const img = document.createElement("img");
      img.src = fish.image;
      img.alt = fish.name;
      img.className = "mx-auto h-24 object-contain mb-3 transition-transform duration-300 ease-out group-hover:scale-125 group-hover:-translate-y-1";

      const title = document.createElement("p");
      title.textContent = fish.displayName;
      title.className = "text-lg font-bold";

      link.appendChild(img);
      link.appendChild(title);
      container.appendChild(link);
    });
  }

  renderFish(fishList);

});
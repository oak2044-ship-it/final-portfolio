let noteButton = document.getElementById("note-button");
let pageNote = document.getElementById("page-note");

function showPageNote() {
  if (document.title === "Omar Khan | Finance and Data Science") {
    pageNote.innerHTML = "This homepage introduces my background in finance, data science, and strategy, which particularly interests me because I love numbers.";
  }  
  else if (document.title === "Career Interests | Omar Khan") {
    pageNote.innerHTML = "This page explores my interests in finance, statistics, consulting, and how I can tie my religion into business practices.";
  }
  else if (document.title === "Data Portfolio | Omar Khan") {
    pageNote.innerHTML = "This portfolio highlights projects involving regression, forecasting, and statistical analysis.";
  }
  else if (document.title === "Résumé | Omar Khan") {
    pageNote.innerHTML = "This résumé page expands on my education, leadership, and professional experience.";
  }

  pageNote.style.borderLeft = "4px solid #d4af37";
  pageNote.style.padding = "1em";
  pageNote.style.backgroundColor = "#0a0a0a";
}

if (noteButton) {
  noteButton.addEventListener("click", showPageNote);
}

let islamicButton = document.getElementById("islamic");
let statsButton = document.getElementById("stats");
let consultingButton = document.getElementById("consulting");
let sportsButton = document.getElementById("sports");
let careerOutput = document.getElementById("career-output");

function showIslamicEconomics() {
  careerOutput.innerHTML = "Islamic economics interests me because it asks how finance can create value without becoming exploitative and it also ties my faith to my professional career";
  careerOutput.style.borderLeft = "4px solid #d4af37";
  careerOutput.style.padding = "1em";
  careerOutput.style.backgroundColor = "#0a0a0a";
}

function showStatistics() {
  careerOutput.innerHTML = "Statistics interests me because it gives structure to uncertainty and allows you to answer questions that are of actual interest.";
  careerOutput.style.borderLeft = "4px solid #d4af37";
  careerOutput.style.padding = "1em";
  careerOutput.style.backgroundColor = "#0a0a0a";
}

function showConsulting() {
  careerOutput.innerHTML = "Consulting interests me because it combines business strategy, data, communication, and problem solving.";
  careerOutput.style.borderLeft = "4px solid #d4af37";
  careerOutput.style.padding = "1em";
  careerOutput.style.backgroundColor = "#0a0a0a";
}

function showSports() {
  careerOutput.innerHTML = "Sports analytics interests me because it connects statistics with talent evaluation, risk, and business value. As well as the fact that it involves a lot of numbers.";
  careerOutput.style.borderLeft = "4px solid #d4af37";
  careerOutput.style.padding = "1em";
  careerOutput.style.backgroundColor = "#0a0a0a";
}

if (islamicButton) {
  islamicButton.addEventListener("click", showIslamicEconomics);
  statsButton.addEventListener("click", showStatistics);
  consultingButton.addEventListener("click", showConsulting);
  sportsButton.addEventListener("click", showSports);
}
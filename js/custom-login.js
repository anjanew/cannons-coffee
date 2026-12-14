const form = document.querySelector("#form");
const container = document.querySelector(".container");

function onFormSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObject = Object.fromEntries(data.entries());

  form.reset();

  let name = dataObject.name;
  let email = dataObject.email;
  let password = dataObject.password;

  let sentence = `Welcome ${name}! You are logged in!`;

  let thankYou = document.createElement("p");
  thankYou.classList.add("thank-you-message");
  thankYou.textContent = sentence;
  container.appendChild(thankYou);

  form.style.display = "none";
}

form.addEventListener("submit", onFormSubmit);

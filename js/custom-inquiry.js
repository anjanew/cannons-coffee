const form = document.querySelector("#form");
const container = document.querySelector(".container");

function onFormSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObject = Object.fromEntries(data.entries());

  form.reset();

  let name = dataObject.name;
  let email = dataObject.email;
  let phone = dataObject.phone;
  let comments = dataObject.comments;
  let flavors = dataObject.flavors;
  let interest = dataObject.interest;

  let sentence = `Thank you ${name}! We appreciate your interest in ${interest}. Your favorite coffee flavor is ${flavors} and your comments are ${comments}. We will soon contact you at ${email} or ${phone}.`;

  let thankYou = document.createElement("p");
  thankYou.classList.add("thank-you-message");
  thankYou.textContent = sentence;
  container.appendChild(thankYou);

  form.style.display = "none";
}

form.addEventListener("submit", onFormSubmit);

function showDelayedResult(button, output, pendingMessage, getResult) {
  button.disabled = true;
  output.textContent = pendingMessage;

  setTimeout(() => {
    output.textContent = getResult();
    button.disabled = false;
  }, 2000);
}

// Coin flip button code
const flip_button = document.getElementById("flip-button");
const flip_result = document.getElementById("flip-result");

flip_button.addEventListener("click", () => {
  showDelayedResult(flip_button, flip_result, "Flipping...", () =>
    Math.random() < 0.5 ? "Heads" : "Tails"
  );
});

// Dice roll button code
const dice_button = document.getElementById("dice-button");
const dice_result = document.getElementById("dice-result");

dice_button.addEventListener("click", () => {
  showDelayedResult(dice_button, dice_result, "Rolling...", () =>
    String(Math.floor(Math.random() * 6) + 1)
  );
});

// List input code
const form = document.getElementById("item-form");
const input = document.getElementById("item-input");
const list = document.getElementById("item-list");
const pickActivityButton = document.getElementById("pick-activity-button");
const activityResult = document.getElementById("activity-result");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const item = input.value.trim();
  if (item === "") return;

  const listItem = document.createElement("li");
  listItem.textContent = item;
  list.appendChild(listItem);

  input.value = "";
});

pickActivityButton.addEventListener("click", function () {
  const activities = Array.from(list.children).map((activity) => activity.textContent || "");

  showDelayedResult(pickActivityButton, activityResult, "Picking...", () => {
    if (activities.length === 0) {
      return "Add an activity first.";
    }

    const randomIndex = Math.floor(Math.random() * activities.length);
    return `Result: ${activities[randomIndex]}`;
  });
});

// 8 Ball Response Code
const eightBallResponses = [
  "Yes",
  "No",
  "I really don't care.",
  "Only if you pay me $314 up front.",
  "Honestly, nah.",
  "Definitely",
  "Never",
  "Not today.",
  "Today and today only.",
  "Heck no."
];

const eightBallButton = document.getElementById("eight-ball-button");
const eightBallResult = document.getElementById("eight-ball-result");

eightBallButton.addEventListener("click", function () {
  showDelayedResult(eightBallButton, eightBallResult, "Thinking...", () => {
    if (eightBallResponses.length === 0) {
      return "Add some responses in the script first.";
    }

    const randomIndex = Math.floor(Math.random() * eightBallResponses.length);
    return eightBallResponses[randomIndex];
  });
});
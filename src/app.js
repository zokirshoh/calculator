let dispaly = document.querySelector(".display");

let buttons = Array.from(document.querySelectorAll(".button"));

buttons.map((button) => {
  button.addEventListener("click", (e) => {
    switch (e.target.innerText) {
      case "AC":
        dispaly.innerText = "0";
        break;
      case "=":
        try {
          dispaly.innerText = eval(dispaly.innerText);
        } catch (e) {
          dispaly.innerText = "Error!";
        }
        break;
      case "+/-":
        dispaly.innerText = "-";
        break;
      case "%":
        let passedText = dispaly.innerText + "/100";
        dispaly.innerText = eval(passedText);
        break;
      default:
        if (dispaly.innerText === "0" && e.target.innerText !== ".") {
          dispaly.innerText = e.target.innerText;
        } else {
          dispaly.innerText += e.target.innerText;
        }
    }
  });
});

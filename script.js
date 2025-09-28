const qs = (selector) => document.querySelector(selector);
const question = qs(".question");
const gif = qs(".gif");
const [yesBtn, noBtn] = [".yes-btn", ".no-btn"].map(qs);

const handleYesClick = () => {
  question.innerHTML = "Vamos marcar pelo Whats, que tal?";
  gif.src = "https://i.gifer.com/4Jnt.gif";

  noBtn.removeEventListener("mouseover", handleNoMouseOver);
  noBtn.remove();

  const letsGoBtn = document.createElement("button");
  letsGoBtn.textContent = "Sim!";
  letsGoBtn.classList.add("letsgo-btn");
  letsGoBtn.style.position = "absolute";
  letsGoBtn.style.left = "70%";
  letsGoBtn.style.transform = "translate(-50%, -50%)";

  if (window.innerWidth <= 280) {
    letsGoBtn.style.width = "200px";
  } else if (window.innerWidth <= 600) {
    letsGoBtn.style.width = "250px";
  } else {
    letsGoBtn.style.width = "300px";
  }

  letsGoBtn.addEventListener("click", () => {
    alert(`Nos vemos em breve :)`);
  });

  yesBtn.replaceWith(letsGoBtn);
};

const handleNoMouseOver = () => {
  const { width, height } = noBtn.getBoundingClientRect();
  const maxX = window.innerWidth - width;
  const maxY = window.innerHeight - height;

  noBtn.style.left = `${Math.floor(Math.random() * maxX)}px`;
  noBtn.style.top = `${Math.floor(Math.random() * maxY)}px`;
};

yesBtn.addEventListener("click", handleYesClick);
noBtn.addEventListener("mouseover", handleNoMouseOver);

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("nav a").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    });
  });

  const startLearningBtn = document.getElementById("startLearning");
  if (startLearningBtn) {
    startLearningBtn.addEventListener("click", () => {
      document.querySelector("#water").scrollIntoView({
        behavior: "smooth",
      });
    });
  }

  const quizButtons = document.querySelectorAll(".quiz-btn");
  quizButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const parentQuizBox = e.target.closest(".quiz-box");
      const feedbackElement = parentQuizBox.querySelector(".feedback");
      const correctAnswer = e.target.dataset.answer === "correct";

      parentQuizBox.querySelectorAll(".quiz-btn").forEach((btn) => {
        btn.classList.remove("correct-answer", "wrong-answer");
        btn.disabled = false;
      });

      if (correctAnswer) {
        e.target.classList.add("correct-answer");
        feedbackElement.style.color = "#4CAF50";
        feedbackElement.textContent = "أحسنت! إجابة صحيحة 🌱";
      } else {
        e.target.classList.add("wrong-answer");
        feedbackElement.style.color = "#F44336";
        feedbackElement.textContent =
          "للأسف، هذه ليست الإجابة الصحيحة. حاول مرة أخرى!";
        setTimeout(() => {
          parentQuizBox
            .querySelector('.quiz-btn[data-answer="correct"]')
            .classList.add("correct-answer");
        }, 500);
      }

      parentQuizBox
        .querySelectorAll(".quiz-btn")
        .forEach((btn) => (btn.disabled = true));
    });
  });

  const waterDrop = document.getElementById("water-drop");
  const fertilizerBag = document.getElementById("fertilizer-bag");
  const thirstyPlant = document.getElementById("thirsty-plant");
  const weakPlant = document.getElementById("weak-plant");
  const gameMessage = document.getElementById("game-message");

  let draggedItem = null;

  function handleDragStart(e) {
    draggedItem = e.target;
    e.dataTransfer.setData("text/plain", e.target.id);
    setTimeout(() => {
      e.target.classList.add("dragging");
    }, 0);
  }

  function handleDragEnd(e) {
    e.target.classList.remove("dragging");
    draggedItem = null;
  }

  function handleDragOver(e) {
    e.preventDefault();
    if (e.target.closest(".plant-target")) {
      e.target.closest(".plant-target").classList.add("hovered");
    }
  }

  function handleDragLeave(e) {
    if (e.target.closest(".plant-target")) {
      e.target.closest(".plant-target").classList.remove("hovered");
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    const target = e.target.closest(".plant-target");
    if (!target) return;

    target.classList.remove("hovered");

    const data = e.dataTransfer.getData("text/plain");
    const droppedElement = document.getElementById(data);

    let correctDrop = false;

    if (droppedElement.id === "water-drop" && target.id === "thirsty-plant") {
      gameMessage.textContent = "أحسنت! لقد سقيت النبتة العطشانة! 🌱";
      gameMessage.style.color = "#4CAF50";
      target.querySelector("img").src = "/assets/photos/نبتة متفتحة.png";
      target.classList.add("correct-drop");
      droppedElement.style.display = "none";
      correctDrop = true;
    } else if (
      droppedElement.id === "fertilizer-bag" &&
      target.id === "weak-plant"
    ) {
      gameMessage.textContent = "ممتاز! لقد غذيت النبتة الضعيفة! ✨";
      gameMessage.style.color = "#4CAF50";
      target.querySelector("img").src = "./assets/photos/نبتة قوية.png";
      target.classList.add("correct-drop");
      droppedElement.style.display = "none";
      correctDrop = true;
    } else {
      gameMessage.textContent = "أوه! هذا ليس المكان الصحيح. حاول مرة أخرى! 🙁";
      gameMessage.style.color = "#F44336";
    }

    if (correctDrop) {
      const allDropped = !waterDrop.offsetParent && !fertilizerBag.offsetParent;
      if (allDropped) {
        setTimeout(() => {
          gameMessage.textContent = "لقد ساعدت كل النباتات! أنت مزارع رائع! 🏆";
          gameMessage.style.color = "#00BFFF";
        }, 1000);
      }
    }
  }

  if (waterDrop && fertilizerBag && thirstyPlant && weakPlant) {
    waterDrop.addEventListener("dragstart", handleDragStart);
    fertilizerBag.addEventListener("dragstart", handleDragStart);

    waterDrop.addEventListener("dragend", handleDragEnd);
    fertilizerBag.addEventListener("dragend", handleDragEnd);

    thirstyPlant.addEventListener("dragover", handleDragOver);
    weakPlant.addEventListener("dragover", handleDragOver);

    thirstyPlant.addEventListener("dragleave", handleDragLeave);
    weakPlant.addEventListener("dragleave", handleDragLeave);

    thirstyPlant.addEventListener("drop", handleDrop);
    weakPlant.addEventListener("drop", handleDrop);
  }
});

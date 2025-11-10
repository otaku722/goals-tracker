let goalList = document.querySelector("#goal-list");
let addGoal = document.querySelector("#add-goal");
let sideMenu = document.querySelector("#side-menu");

let tracker = 0;

addGoal.addEventListener("click", () => {
    tracker++;
    let newGoalDiv = document.createElement("div");
    newGoalDiv.id = "new-goal-div";

    let newGoalInput = document.createElement("input");
    newGoalInput.id = "new-goal-input";
    newGoalInput.type = "text";

    let add = document.createElement("button");
    add.innerHTML = "Add";
    add.type = "button";
    add.id = "add";

    if (tracker > 1) {
        sideMenu.removeChild(newGoalDiv);
    }

    newGoalDiv.appendChild(newGoalInput);
    newGoalDiv.appendChild(add);
    sideMenu.appendChild(newGoalDiv);

    add.addEventListener("click", () => {
        let newGoal = document.createElement("li");
        newGoal.innerHTML = newGoalInput.value;
        goalList.appendChild(newGoal);
        
        newGoalInput.value = "";
        sideMenu.removeChild(newGoalDiv);
        tracker = 0;
    });
});
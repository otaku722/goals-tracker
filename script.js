// USED CHAT GPT TO HELP FIGURE OUT LOGIC FOR APPLICATION

let goalListElement = document.querySelector("#goal-list");
let addGoalButton = document.querySelector("#add-goal");
let sidebarElement = document.querySelector("#side-menu");
let mainContentElement = document.querySelector("#main-content");

let goals = JSON.parse(localStorage.getItem("goals")) || {};

function saveGoals() {
    localStorage.setItem("goals", JSON.stringify(goals));
}

function renderGoals() {
    goalListElement.innerHTML = "";

    for (let goalTitle in goals) {
        let goalListItem = document.createElement("li");
        goalListItem.innerHTML = goalTitle;

        if (goals[goalTitle].completed) {
            goalListItem.style.color = "#00FF88";
        }

        let deleteButton = document.createElement("button");
        deleteButton.innerHTML = "X";
        deleteButton.classList.add("delete-button");

        deleteButton.addEventListener("click", (event) => {
            event.stopPropagation();
            delete goals[goalTitle];
            saveGoals();
            renderGoals();
            mainContentElement.innerHTML = "";
        });

        goalListItem.appendChild(deleteButton);

        goalListItem.addEventListener("click", () => {
            mainContentElement.innerHTML = "";

            let goalHeader = document.createElement("h2");
            goalHeader.innerHTML = goalTitle;
            mainContentElement.appendChild(goalHeader);

            let completeGoalButton = document.createElement("button");
            completeGoalButton.id = "complete-goal";

            if (goals[goalTitle].completed) {
                completeGoalButton.innerHTML = "Mark Incomplete";
            } else {
                completeGoalButton.innerHTML = "Goal Complete";
            }

            mainContentElement.appendChild(completeGoalButton);

            let addNoteButton = document.createElement("button");
            addNoteButton.id = "add-note";
            addNoteButton.innerHTML = "+ Add Note";
            mainContentElement.appendChild(addNoteButton);

            let notesContainer = document.createElement("div");
            notesContainer.id = "notes-container";
            mainContentElement.appendChild(notesContainer);

            for (let note of goals[goalTitle].notes) {
                let noteElement = document.createElement("div");
                noteElement.classList.add("note");
                noteElement.innerHTML = note;
                notesContainer.appendChild(noteElement);
            }

            addNoteButton.addEventListener("click", () => {
                let newNote = prompt("Enter your note:");
                if (!newNote) {
                    return;
                }

                goals[goalTitle].notes.push(newNote);
                saveGoals();
                goalListItem.click();
            });

            completeGoalButton.addEventListener("click", () => {
                goals[goalTitle].completed = !goals[goalTitle].completed;
                saveGoals();
                renderGoals();
                goalListItem.click();
            });
        });

        goalListElement.appendChild(goalListItem);
    }
}

addGoalButton.addEventListener("click", () => {
    let newGoalTitle = prompt("Enter your new goal:");

    if (!newGoalTitle) {
        return;
    }

    newGoalTitle = newGoalTitle.trim();

    if (!newGoalTitle) {
        return;
    }

    if (goals[newGoalTitle]) {
        return alert("Goal already exists!");
    }

    goals[newGoalTitle] = { notes: [], completed: false };
    saveGoals();
    renderGoals();
});

renderGoals();
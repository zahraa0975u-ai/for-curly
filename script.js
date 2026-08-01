const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const progressFill = document.querySelector(".progress-fill");
const progressText = document.getElementById("progressText");

const finishScreen = document.getElementById("finishScreen");
const restartBtn = document.getElementById("restartBtn");

const MAX_TASKS = 20;

// ==========================
// Add Task
// ==========================

addTask.addEventListener("click", addNewTask);

taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        addNewTask();

    }

});

function addNewTask(){

    const text = taskInput.value.trim();

    if(text === "") return;

    if(taskList.children.length >= MAX_TASKS){

        alert("You can only add 20 tasks.");

        return;

    }

    createTask(text,false);

    taskInput.value = "";

    updateProgress();

    saveTasks();

}

// ==========================
// Create Task
// ==========================

function createTask(text,completed){

    const li = document.createElement("li");

    li.className = "task";

    li.innerHTML = `
        <div class="left">

            <input
            type="checkbox"
            class="check">

            <span>${text}</span>

        </div>

        <div class="delete">🗑️</div>
    `;

    const checkbox = li.querySelector(".check");

    const span = li.querySelector("span");

    const del = li.querySelector(".delete");

    checkbox.checked = completed;

    if(completed){

        span.classList.add("completed");

    }

    checkbox.addEventListener("change",function(){

        span.classList.toggle("completed");

        updateProgress();

        saveTasks();

        if(checkbox.checked){

            celebrate();

        }

    });

    del.addEventListener("click",function(){

        li.remove();

        updateProgress();

        saveTasks();

    });

    taskList.appendChild(li);

}

// ==========================
// Progress
// ==========================

function updateProgress(){

    const completed =
    document.querySelectorAll(".check:checked").length;

    const percent =
    (completed / MAX_TASKS) * 100;

    progressFill.style.width = percent + "%";

    let message = "";

    if(completed == 0){

        message = "🌸 Let's Start!";

    }

    else if(completed < 7){

        message = "💗 Great Job!";

    }

    else if(completed < 15){

        message = "🌷 Keep Going!";

    }

    else if(completed < 20){

        message = "💕 You're Almost There!";

    }

    else{

        message = "🎉 You Did It Curly!";

        showCongratulations();

    }

    progressText.innerHTML =
    completed + " / " + MAX_TASKS +
    " Tasks Completed<br>" +
    message;

}

// ==========================
// Save
// ==========================

function saveTasks(){

    const tasks = [];

    document.querySelectorAll(".task").forEach(task=>{

        tasks.push({

            text:task.querySelector("span").innerText,

            completed:task.querySelector(".check").checked

        });

    });

    localStorage.setItem(
        "curlyTasks",
        JSON.stringify(tasks)
    );

}

// ==========================
// Load
// ==========================

function loadTasks(){

    const tasks =
    JSON.parse(
        localStorage.getItem("curlyTasks")
    ) || [];

    tasks.forEach(task=>{

        createTask(
            task.text,
            task.completed
        );

    });

    updateProgress();

}

// ==========================
// Confetti
// ==========================

function celebrate(){

    confetti({

        particleCount:100,

        spread:70,

        origin:{y:0.6}

    });

}

// ==========================
// Finish
// ==========================

function showCongratulations(){

    celebrate();

    finishScreen.style.display = "flex";

}
// ==========================

// Restart

// ==========================

restartBtn.addEventListener("click",function(){

    document.querySelectorAll(".check").forEach(check=>{

        check.checked = false;

    });

    document.querySelectorAll(".task span").forEach(span=>{

        span.classList.remove("completed");

    });

    finishScreen.style.display = "none";

    updateProgress();

    saveTasks();

});

// ==========================

// Start

// ==========================
loadTasks();
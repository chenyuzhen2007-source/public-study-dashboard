function add_new_mission(text) { // this function can be used to add new missions
    missions.push({
        id : missions.length === 0 ? 0 : missions[missions.length - 1].id + 1,
        content : text,
        done : false,
        create_time : Date()
    });
    save();
    render();
}
function complete_mission(selected_id) {  // make a mission completed
    for (let i = 0; i < missions.length; i = i + 1) {
        if (missions[i].id === selected_id) {
            missions[i].done = ! missions[i].done;
            break;
        }
    }
    save();
    render();
}
function delete_mission(selected_id) {
    const new_missions = [];
    for (let i = 0; i < missions.length; i = i + 1) {
        if (missions[i].id !== selected_id) {
            new_missions[new_missions.length] = missions[i];
        }
    }
    missions = new_missions;
    save();
    render();
}
// ***********************************MISSION CHANGE PART^^****************************************


function render() {                         // keep changing the page to new status
    let TotalMission = missions.length;
    let CompletedMission = 0;
    let percentage = 0;
    ToDoList.innerHTML = "";
    for (let i = 0; i < missions.length; i = i + 1) {
        const li = document.createElement("li");
        const check_box = document.createElement("input");
        const text = document.createElement("span");
        const delete_button = document.createElement("button");
        check_box.type = "checkbox";
        check_box.checked = missions[i].done;
        delete_button.textContent = "delete";
        delete_button.classList.add = "delete-button";
        if (missions[i].done) {
            li.classList.add("completed");
            check_box.classList.add("checked");
            CompletedMission = CompletedMission + 1;
        }
        text.textContent = missions[i].content;
        const theID = missions[i].id;
        // console.log(missions[i].content);
        li.appendChild(check_box);
        li.appendChild(text);
        li.appendChild(delete_button);
        check_box.addEventListener("change", () => {
            complete_mission(theID);
        })
        delete_button.addEventListener("click", () => {
            delete_mission(theID);
        })
        ToDoList.appendChild(li);
    }
    if (TotalMission === 0) {
        percentage = 0;
    } else {
        percentage = 100 * CompletedMission / TotalMission;
        percentage = percentage - percentage % 1;
    }
    console.log(percentage);
    
    progress.textContent = CompletedMission.toString() + " / " + TotalMission.toString();
    if (percentage === 100) {
        percentage_display.classList.add("well-done");
        const percentage_text = document.createElement("span");
        const breaking_line = document.createElement("br");
        const congra_text = document.createElement("span");
        percentage_display.textContent = "";
        percentage_text.textContent = "100 %"
        congra_text.textContent = "You've Finished All Your Tasks ! Well Done !"
        percentage_display.appendChild(percentage_text);
        percentage_display.appendChild(breaking_line);
        percentage_display.appendChild(congra_text);
    } else {
        percentage_display.classList.remove("well-done");
        percentage_display.textContent = percentage.toString() + " %";
    }
}
function save() {
    localStorage.setItem(StorageKey, JSON.stringify(missions));
}
function load() {
    missions = JSON.parse(localStorage.getItem(StorageKey));
    if (missions === null) {
        missions = [];
    }
}
function clear_all() {
    localStorage.setItem(StorageKey, JSON.stringify([]));
    load();
    render();
}
//*****************************************WEBPAGE CHANGE PART**************************************


const progress = document.getElementById("progress");
const ToDoList = document.getElementById("to-do-list");
const input = document.getElementById("add-input");
const button = document.getElementById("add-button");
const clear_button = document.getElementById("clear-all");
const percentage_display = document.getElementById("percentage");
// console.log(progress);
// console.log(ToDoList);
// console.log(input);
// console.log(button);
let missions = [];
// add_new_mission("eat hamburger");
// add_new_mission("eat fries");
console.log(missions);
const StorageKey = "MissionStorageHere";
button.addEventListener("click", () => {
    if (input.value.trim() === "") {
        return;
        // console.log("here");
    }
    add_new_mission(input.value.trim());
    input.value = "";
})
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        button.click();
    }
})
clear_button.addEventListener("click", () => {
    clear_all();
})
load();
render();
// ********************************************main body ^^***********************************
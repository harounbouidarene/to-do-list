//let tsk = document.getElementById("tasks");
//const inp = document.getElementById("inputee");
//const addbtn = document.getElementById("add");


//addbtn.addEventListener("click", () => {
 // let li = document.createElement("li");    
 // li.textContent = inp.value;               
 // tsk.appendChild(li);   
  
 // li.addEventListener("click", () => {
   // if (li.style.textDecoration === "line-through") {
     //   li.style.textDecoration = "";    
    //} else {
       // li.style.textDecoration = "line-through";
  //  }
//});


    // inp.value = "";//
     // inp.focus();   //   
//});
let tsk = document.getElementById("tasks");
const inp = document.getElementById("inputee");
const addbtn = document.getElementById("add");

// عند تحميل الصفحة، نسترجع المهام من localStorage
window.onload = () => {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(text => addTask(text));
};

addbtn.addEventListener("click", () => {
    if(inp.value.trim() !== "") {
        addTask(inp.value);
        inp.value = "";
        inp.focus();
    }
});

// دالة لإضافة مهمة جديدة
function addTask(text) {
    let li = document.createElement("li");    
    li.textContent = text;               

    li.addEventListener("click", () => {
        if (li.style.textDecoration === "line-through") {
            li.style.textDecoration = "";    
        } else {
            li.style.textDecoration = "line-through";
        }
        saveTasks(); // نحفظ كل تغيير
    });

    let delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.style.marginLeft = "10px";
    delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
        saveTasks();
    });

    li.appendChild(delBtn);
    tsk.appendChild(li);

    saveTasks(); // نحفظ المهمة الجديدة
}

// دالة لحفظ كل المهام في localStorage
function saveTasks() {
    let tasksArray = [];
    document.querySelectorAll("#tasks li").forEach(li => tasksArray.push(li.firstChild.textContent));
    localStorage.setItem("tasks", JSON.stringify(tasksArray));
}

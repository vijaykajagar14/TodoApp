const addBtn=document.getElementById("addBtn");
const taskInput=document.getElementById("taskInput");
const taskList=document.getElementById("taskList");

addBtn.addEventListener("click",addTask);

taskInput.addEventListener("keypress",function(e){

if(e.key==="Enter"){
addTask();
}

});

function addTask(){

const taskText=taskInput.value.trim();

if(taskText===""){
alert("Enter a task");
return;
}

const li=document.createElement("li");

const task=document.createElement("span");

task.innerText=taskText;

task.addEventListener("click",()=>{

task.classList.toggle("completed");

});

const deleteBtn=document.createElement("button");

deleteBtn.innerText="Delete";

deleteBtn.classList.add("deleteBtn");

deleteBtn.addEventListener("click",()=>{

li.remove();

});

li.appendChild(task);
li.appendChild(deleteBtn);

taskList.appendChild(li);

taskInput.value="";

}
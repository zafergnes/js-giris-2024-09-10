let tasks = [];

function addTask(){
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    
    if(taskText)
    {
    tasks.push({text : taskText, done :false})
    taskInput.value = "";
    displayTask();
    }

}

function displayTask(){

    const taskList = document.getElementById('taskList');
    taskList.innerHTML = "";

    tasks.forEach((task,index) => {
        const li = document.createElement('li');
        
        li.textContent = task.text;

        li.style.textDecoration= task.done ? "line-through": "none"

        li.addEventListener("click",function(){
            toggleTask(index);
        })

        const deleteButton = document.createElement('button');
        deleteButton.textContent= "Sil";
        deleteButton.addEventListener("click",function(){
            deleteTask(index);
        })

        li.appendChild(deleteButton);
        taskList.appendChild(li);
    })
}

function toggleTask(index){
    tasks[index].done = !tasks[index].done
    displayTask();
}

function deleteTask(index){
    tasks.splice(index,1);
    displayTask();
}

displayTask();
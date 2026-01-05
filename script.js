const input = document.querySelector('#giveTask');
const btn = document.querySelector('.push');
let ul = document.getElementById("taskList");

// function to addtask
function Task(){
    const userTask = input.value;
    if(userTask.trim() !== ''){
        const li = document.createElement("li");
        li.className = 'list';
        li.innerHTML = `<h2>${userTask}</h2>`;
        ul.appendChild(li);
        const Button = document.createElement("button");
        Button.textContent = "DELETE";
        li.appendChild(Button);
        Button.className="deletebtn";
        if(Button.className === `deletebtn`){
            Button.addEventListener('click',(e)=>{
                    // console.log(Button.parentNode);
                    const deleteTask = Button.parentElement;
                    deleteTask.remove();
            },false)
        }
        const editBtn = document.createElement('button');
        editBtn.textContent = 'EDIT';
        li.appendChild(editBtn);
        editBtn.classList.add('editBtn');
        editBtn.addEventListener('click',(e)=>{
           const li =editBtn.parentElement;
           const heading =document.querySelector('h2');
        //    heading.textContent.
           const editTask = prompt('Edit task',heading.textContent);
           if(editTask !== '' && editTask !== null){
            heading.textContent = editTask;
           }
        },false)
    }
}


// events for adding task
btn.addEventListener('click',Task,false);
input.addEventListener('keydown',(e)=>{
     if(e.code === `Enter`){
        Task();
     }
},false);



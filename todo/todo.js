let input= document.getElementById('todo-input');
const ul = document.getElementById('todo-list');

document.getElementById('add-btn').onclick=()=>{
    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    let li=document.createElement('li');

    li.innerText=input.value;

    const delBtn=document.createElement('button');
    delBtn.innerText="Delete";

    delBtn.onclick=()=>{
        li.remove();
    }

    const compBtn= document.createElement('button');
    compBtn.innerText="Complete";

    compBtn.onclick=()=>{
        li.style.color = "green";
        li.style.textDecoration = "line-through";
    }

    li.appendChild(delBtn);
    li.appendChild(compBtn);
    ul.appendChild(li);
    document.getElementById('todo-input').value = "";


}
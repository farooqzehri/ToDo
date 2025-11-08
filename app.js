const input = document.querySelector("#input");
const ol = document.querySelector("#ol")

const allTodo = [];
function getTodo(){
    ol.innerHTML ="";
    for(let i = 0; i < allTodo.length; i++){
        ol.innerHTML += `<li>${allTodo[i]}
        <button onclick="EditTodo(${i})">Edit</button>
        <button onclick="deletTodo(${i})">Delete</button></li>`;
    }
}
function addtodo(){
    allTodo.push(input.value);
 getTodo();
 input.value = ""
}

function deletTodo(index){
    console.log("todo deleted " , index);
    
    allTodo.splice(index, 1);
    getTodo();
    
}

function EditTodo(index){
    console.log("todo edited" , index);
const promtVal = prompt("Enter New Value!", allTodo[index]);
allTodo[index] = promtVal
getTodo();
}
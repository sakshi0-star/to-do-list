const inputbox = document.getElementById("input-box");
const list_container = document.getElementById("list-container");

function addTask(){
    if(inputbox.value.trim() === ""){
        alert("You must write something");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputbox.value + '<span>×</span>';
        list_container.appendChild(li);  // ✅ Correct name
        inputbox.value = "";  // ✅ Clear input
        
        // ✅ Click event for checkbox & delete
        li.addEventListener("click", function(e){
            if(e.target.tagName === "SPAN"){
                li.remove();  // ✅ Delete
            }
            else{
                li.classList.toggle("checked");  // ✅ Strikethrough
            }
        });
    }
}

// ✅ Enter key support
inputbox.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});
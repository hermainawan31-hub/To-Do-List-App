let arr = [];

document.getElementById("Push").addEventListener("click", () => {
    let value = document.getElementById("myInput").value;

    if (value === "") return;

    arr.push(value);

    let li = document.createElement("li");
    li.innerText = value;

    document.getElementById("list").appendChild(li);

    document.getElementById("myInput").value = ""; 
    console.log(arr);
});



document.getElementById("Remove").addEventListener("click", () => {

    let value = document.getElementById("myInput").value;
    let list = document.getElementById("list");

    
    if (value === "") {
        if (arr.length > 0) {
            arr.pop();
            list.removeChild(list.lastElementChild);
        }
    }

    
    else {
        let index = arr.indexOf(value);

        if (index !== -1) {
            arr.splice(index, 1);
            list.removeChild(list.children[index]);
        }
    }

    console.log(arr);
});
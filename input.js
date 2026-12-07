let list = [];
let input = [document.getElementById("input1"),
    document.getElementById("input2"),
    document.getElementById("input3"),
    document.getElementById("input4"),
    document.getElementById("input5")]

input.forEach((field) => {
    field.maxLength = 10;
    field.addEventListener("input", () => {
        field.value = field.value.replace(/[^a-z]/gi, "").toUpperCase();
    });
});

// save input to list and save to local storage
/*
for(let i = 0; i < 5; i++){
    input[i].addEventListener("keydown", function(event){
        if(event.key == "Enter"){
            list[i] = input[i].value.trim();
            localStorage.setItem("myList", JSON.stringify(list).toUpperCase());
        }
    })
}
*/
function submit(){
    for(let i = 0; i < input.length; i++){
        list[i] = input[i].value.trim().toUpperCase();
    }
    localStorage.setItem("myList", JSON.stringify(list));
}





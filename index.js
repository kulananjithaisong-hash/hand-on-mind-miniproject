//
// Variables
//
const list          = document.getElementById("list");
const showGPAResult = document.getElementById("show-gpa-result");
const showHistory   = document.getElementById("show-history");
const buttonAdd     = document.getElementById("buttonAdd");
const buttonReset   = document.getElementById("buttonReset");
const buttonCal     = document.getElementById("buttonCal");

console.log(list)


//
// Methods
//
function reset() {
    console.log("reset")
}


//
// Inits & Event Listeners
//

buttonAdd.addEventListener("click",handleAdd)
buttonReset.addEventListener("click",reset)
buttonCal.addEventListener("click",handleAdd)
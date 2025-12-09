//Question:
//Create a function greetMorning(callback) that should:

//Pass the string "Good Morning" to the callback function.

//The callback function must receive this message and print it.

//Write the full JavaScript code to complete this task.
function greetMorning(callback){
    let s="Good Morning"
    callback(s);
    
}
function display(m){
    console.log(m);
}
greetMorning(display);
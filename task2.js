/*Store and Retrieve an Object Using localStorage
Question:
Create a JavaScript program where you:
Create an object:

{ id: 1, name: "John" }

Save this object into localStorage in a way that it can be stored properly.
Retrieve the same object from localStorage.
Convert it back into a normal JavaScript object and print it in the console.*/
let student={ id: 1, name: "John" }
let s=localStorage.setItem("userdata",student);
let jsonstring=JSON.stringify(s);
console.log(jsonstring);

let normal=localStorage.getItem(jsonstring);
let js=JSON.parse(normal);
console.log(js);
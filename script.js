function checkUsername(){

let username = document.getElementById("username").value.toLowerCase();

let takenUsernames = ["admin","mounika","user123","student","test"];

let result = document.getElementById("result");

if(username == ""){
result.innerHTML = "Please enter a username";
}

else if(takenUsernames.includes(username)){
result.innerHTML = "❌ Username already taken";
result.style.color = "red";
}

else{
result.innerHTML = "✅ Username available";
result.style.color = "green";
}

}
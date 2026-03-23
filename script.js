let budget = 0;
let spent = 0;

function setBudget(){

budget = parseInt(document.getElementById("budgetInput").value);

document.getElementById("budget").innerText = budget;

updateRemaining();

}

function addExpense(){

let name = document.getElementById("expenseName").value;
let amount = parseInt(document.getElementById("expenseAmount").value);

spent += amount;

document.getElementById("spent").innerText = spent;

let li = document.createElement("li");
li.innerText = name + " - ₹" + amount;

document.getElementById("expenseList").appendChild(li);

updateRemaining();

}

function updateRemaining(){

let remaining = budget - spent;

document.getElementById("remaining").innerText = remaining;

if(remaining <= budget * 0.2 && remaining > 0){
alert("Warning! Only ₹" + remaining + " left from your budget");
}

if(remaining < 0){
alert("You have exceeded your budget!");
}

}
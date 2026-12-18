const expense1 = {
    id : 1,
    title : "Tea" ,
    amount : 20 ,
    category : "Food" ,
    date : "2026-12-19"
}

const expense2 = {
    id : 2,
    title : "Auto Fare" ,
    amount : 30 ,
    category : "Travel" ,
    date : "2026-12-18"
}

const expense3 = {
    id : 3,
    title : "Books" ,
    amount : 500 ,
    category : "Stationery" ,
    date : "2026-12-17"
}

console.log(expense1.category);

expense2.amount = 40;

console.log(expense2.amount);

function printExpense(expense){
    console.log(`${expense.title} - ₹${expense.amount} (${expense.category}) on ${expense.date}`);
    
}

printExpense(expense1);
printExpense(expense2);
printExpense(expense3);

function addAmount(a, b){
    return a.amount + b.amount;
} 

let total = addAmount(expense1, expense2);

console.log(total);



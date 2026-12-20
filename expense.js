const expenses = [{
    id : 1,
    title : "Tea" ,
    amount : 20 ,
    category : "Food" ,
    date : "2026-12-19"
    },

    {
    id : 2,
    title : "Auto Fare" ,
    amount : 30 ,
    category : "Travel" ,
    date : "2026-12-18"
    },

    {
    id : 3,
    title : "Books" ,
    amount : 500 ,
    category : "Stationery" ,
    date : "2026-12-17"
}]

//console.log(expenses.length);

const addExpense = function(expense){
    expenses.push(expense);
}

const exp = {
    id : 4,
    title : "Lunch" ,
    amount : 70 ,
    category : "Food" ,
    date : "2026-12-16"
}

addExpense(exp);

//console.log(expenses);

//console.log(expenses.length);



const findExpenseById = function(id){
    const ById = expenses.find(exp => exp.id === id);
    return ById  
}

console.log(findExpenseById(3));
 
//console.log(findExpenseById(99));

const tasks = [
    { id: 1, name: "DSA", completed: true },
    { id: 2, name: "JavaScript", completed: false },
    { id: 3, name: "Backend", completed: true }
];

console.log(tasks);






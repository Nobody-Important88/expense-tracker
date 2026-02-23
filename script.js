let expenses = [];
display();


function addexpenselist() {
    const name = document.getElementById("Whatisit").value;
    const amount = document.getElementById("Amount").value;
    const category = document.getElementById("Categoryss").value;

    expenses.push({ name, amount, category });
    document.getElementById("Whatisit").value = "";
    document.getElementById("Amount").value = "";
    document.getElementById("Categoryss").value = "";

    
    display();
}

function display() {
    const table = document.getElementById("tabletesting");

    let html = `
        <tr>
            <th>Name</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Action</th>
        </tr>
    `;
    for (let i=0; i<expenses.length;i++) {
        html += `
        <tr>
            <td>${expenses[i].name}</td>
            <td>$${expenses[i].amount}</td>
            <td>${expenses[i].category}</td>
            <td>
                <button onclick="deleteExpense(${i})">Delete</button>
                <button onclick="editExpense(${i})">Edit</button>
            </td>
        </tr>
        `;
    }
    table.innerHTML = html;
}
function deleteExpense(index) {
    expenses.splice(index, 1);
    display();
}
function editExpense(index){
 let  newName = prompt("Change expense name", expenses[index].name);
   let newAmount = prompt("New amount", expenses[index].amount);
   let newCategory = prompt("Change category", expenses[index].category);

   expenses[index].name = newName;
   expenses[index].amount= Number(newAmount);
    expenses[index].category= newCategory;

   display();
}
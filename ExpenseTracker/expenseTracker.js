let expenseName = document.getElementById("expname");
let amount = document.getElementById("am");
let ul=document.getElementById('expenseList');
let expenseList=[];

document.getElementById("add").onclick=(e)=>{
    e.preventDefault();
    
    let item={
    id :Date.now(),
    name : expenseName.value,
    amount : amount.value
    }

    expenseList.push(item);

    displayItems();

    expenseName.value = "";
    amount.value = "";


    localStorage.setItem('expenses', JSON.stringify(expenseList));

}



function displayItems(){
    ul.innerHTML=expenseList.map(({id,name,amount})=>{
        return `<li expense-id=${id}>
        <h3>${name} - ₹${amount}</h3>
        <button class="delete"> Delete </button>
        </li>`
    })
    .join("");

    const deleteButtons=document.querySelectorAll(".delete");

    deleteButtons.forEach((btn)=>{
        btn.onclick=(e)=>{
            const li = e.target.closest('li');
            const deleteId=Number(li.getAttribute("expense-id"))
            expenseList=expenseList.filter((item)=>{  
               return item.id != deleteId;
            })
            displayItems();

            localStorage.setItem("expenses", JSON.stringify(expenseList));

        }
    })

    const totalExp= expenseList.reduce((acc,curr)=>{
        return acc+Number(curr.amount);
    },0)

    document.getElementById("total").innerText=`Total: ₹ ${totalExp}`;

}


window.onload = () => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses"));
    if (savedExpenses) {
        expenseList = savedExpenses;
        displayItems();
    }
};
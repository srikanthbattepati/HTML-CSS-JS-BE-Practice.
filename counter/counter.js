let value=document.getElementById('value')
let data=Number(value.textContent);

document.getElementById('increase').onclick =()=>{
    value.textContent=data + 1;
    data= data+1;
}

document.getElementById('decrease').onclick =()=>{
    value.textContent=data - 1;
    data=data-1
}

document.getElementById('reset').onclick =()=>{
    data=1;
    value.textContent=data; 
}
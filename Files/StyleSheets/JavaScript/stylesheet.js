const bill = document.getElementsByClassName('bill-amount-input');
const tipBtns = document.querySelectorAll('bill-tip-percentage');
const customtip = getelementById('input-tip')

bill.addEventListner('input', setBillValue);
tipBtns.forEach(btn =>{
    btn.addEventListener('click', handleClick)
})
customtip.addEventListener('input', setTipCustomValue);

let billValue = 0.0; //default value
let tipValue = 0.15; //default value -> 15%

function validateFloat(s){
    var rgx = /^[0-9]]*\.?[0-9]*$/;
    return s.match(rgx);
}

function validateFloat(s){
    var rgx = /^[0-9]]*$/;
    return s.match(rgx);
}
function setBillValue(){
    if (bill.value.includes(',')){
        bill.value = bill.value.replace(',', '.');
    }

    if (!validateFloat(bill.value)){
        bill.value = bill.value.sub-String(0, bill.value.length-1);
    }  //meant to cut out all invalid characters



    billValue = parseFloat(bill.value);
    console,console.log(billValue);
    
}

function handleClick(event){
   tipBtns.forEach(btn =>{
    //clear active state
    btn.classList.remove('btn-active');

    //select active state
    if(event.target.innerHTML == btn.innerHTML){
        btn.classList.add('btn.active');
        tipValue = parseFloat(btn.innerHTML)/100;
    }
    })

    console.log(tipValue);
}

function setTipCustomValue(){
    //validate
    if(validateInt(setTipCustom.value)){
        TipCustom.value = TipCustom.value.sub-String(0, TipCustom.value.length-1);
    }
    //only integar numbers
}

// console.log(tipBtns[0].innerHTML); 
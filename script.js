const btns = document.querySelectorAll('.btn');
const clearDisplay = document.getElementById('clearDisplay')
const equally = document.getElementById('equally');
const display = document.getElementById('display');
const symArr = ['+', "-", "*", "/", "=", "C"];



let symbol = null;
let firstValue = null;

btns.forEach(btn => btn.addEventListener('click', appendToDisplay));

function appendToDisplay(event) {

    let btn = event.currentTarget;
    let btnText = btn.textContent;

    if(['+', "-", "*", "/"].includes(btnText)) {
        firstValue = parseFloat(display.value);
        symbol = btnText;
        display.value = '';
        return
    }

    if(!symArr.includes(btnText)){
        display.value += btnText;
    }
}

clearDisplay.addEventListener('click', () => {
    display.value = "";
    symbol = null;
    firstValue = null;
})

equally.addEventListener('click', () => {
    if(firstValue !== null && symbol !== null) {

        const secondValue = parseFloat(display.value);
        let result;

        switch(symbol) {
            case "+":
                result = firstValue + secondValue;
                break;
            case "-":
                result = firstValue - secondValue;
                break;
            case "*":
                result = firstValue * secondValue;
                break;
            case '/':
                if(secondValue !== 0) {
                    result = firstValue / secondValue;
                } else {
                    result = "Делить на ноль нельзя";
                    symbol = null;
                    firstValue = null;
                }
                break;
        }
        
        display.value = result;
        
    }
})


const btns = document.querySelectorAll('.btn');
const clearDisplay = document.getElementById('clearDisplay')
const equally = document.getElementById('equally');
const display = document.getElementById('display');
const symArr = ['+', "-", "*", "/", "=", "C"];



let symbol = null;

let firstValue = null;
let secondValue = null;
let isResult = false;

btns.forEach(btn => btn.addEventListener('click', appendToDisplay));

function appendToDisplay(event) {
    let btn = event.currentTarget;
    let btnText = btn.textContent;

    if(['+', "-", "*", "/"].includes(btnText)) {

        if(!firstValue) {
            firstValue = parseFloat(display.value);
        }else if(!isResult) {
            secondValue = parseFloat(display.value);
            isResult = false;
        }

        if(firstValue, secondValue) {
            firstValue = arithmeticOperation(firstValue, symbol, secondValue)
        }
     
        symbol = btnText;
      
        display.value = ""

        return
    }

    if(!symArr.includes(btnText)) {
        display.value += btnText
    }
}

clearDisplay.addEventListener('click', () => {
    display.value = "";
    symbol = null;
    firstValue = 0;
    secondValue = 0;
    isResult = false;
})


equally.addEventListener('click', () => {
    isResult = true;
    secondValue = parseFloat(display.value)
    console.log('secondValue: ', secondValue);
    
    firstValue = arithmeticOperation(firstValue, symbol, secondValue);
    
    display.value = firstValue
    secondValue = null;
})

function arithmeticOperation(firstValue, symbol, secondValue) {
    
     switch(symbol) {
            case "+":
                return firstValue + secondValue;
                break;
            case "-":
                return firstValue - secondValue;
                break;
            case "*":
                return firstValue * secondValue;
                break;
            case "/":
                if(secondValue !== 0 ) {
                    return firstValue / secondValue;
                } else {
                    return "Ошибка";
                } break;
        }

        symbol = null
        
}






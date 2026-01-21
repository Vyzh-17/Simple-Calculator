const display = document.getElementById('display');
function appendToDisplay(input) {
    if (display.value === "0" || display.value === "Error") {
        display.value = input;
    } else {
        display.value += input;
    }
}
function clearDisplay() {
    display.value = "";
}
function deleteLast() {
    display.value = display.value.toString().slice(0, -1);
}
function calculate() {
    try {
        
        let result = eval(display.value);
    
        if (result % 1 !== 0) {
            result = result.toFixed(4);
        }
        
        display.value = result;
    } catch (error) {
        display.value = "Error";
    }
}
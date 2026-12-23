// JavaScript Code
const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
};

function clearDisplay(){
    display.value = "";
};

function calculate(){
    try{
        const result = eval(display.value);
        if (!Number.isFinite(result)){
            display.value = "Error"
        } else {
            display.value = result;
        }
    }
    catch(error){
        display.value = "Error"
    }
};

function toggleSign(){
    display.value = -display.value;
};

function percentage(){
    if (display.value != ""){
        display.value = eval(display.value) / 100
    } 
};

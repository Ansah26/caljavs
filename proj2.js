const buttonElements=document.querySelectorAll("button");//assigning a const to get button element
const int= document.getElementById('result');//assigning a value to get input field

for(let i =0; i<buttonElements.length; i++){
    buttonElements[i].addEventListener('click', function(){
     const butValue=buttonElements[i].textContent;//declares getting button contents
     if(butValue=="C"){//creates a function to clear results when c is pressed
        clearResult()
     }else if(butValue=== "="){//creates a function to calculate results when = is pressed
        calResult();
     }else{
        appendVal(butValue);////creates a function to enter values results when number buttons are pressed
     }
    })
}

function clearResult(){
    int.value ="";//assigning empty strings to input when function is called
}

function calResult(){
 int.value=eval(int.value);//assigns and evaluates the operation when number buttons are clicked
}

function appendVal(butValue){
    if(int.value += butValue);//assigns numbers to input field or empty field when number buttons are pressed
}
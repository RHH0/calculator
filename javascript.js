const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
let expression = [];
let userDisplay = "";
let value = "";
let isLastEvaluationSucess = true;
function GetPostFixExpression(infixExpression){
    let operatorStack = [];
    let result = [];
    let priority = {
        "+":0,
        "-":0,
        "*":2,
        "/":2,
    }
    infixExpression.forEach(element => {
        if(IsNum(element)){
            result.push(element);
        }
        else if(element == "open-bracket"){
            operatorStack.push(element);
        }
        else if(element == "close-bracket"){
            let operator = operatorStack.pop();
            while(operator != "open-bracket"){
                result.push(operator);
                operator = operatorStack.pop();
            }
        }
        else{
            if(!element in priority){
                return -1;
            }
            if(operatorStack.length != 0 && operatorStack.at(-1) != "open-bracket" && priority[operatorStack.at(-1)] >= priority[element]){
                while(operatorStack.length != 0){
                    result.push(operatorStack.pop());
                }
            }
            operatorStack.push(element);
        }
    });
    while(operatorStack.length != 0){
        result.push(operatorStack.pop());
    }
    return result;
}

function Operate(postFixExpression){
    if(postFixExpression == -1){
        return [NaN];
    }
    while(postFixExpression.length > 1){
        let index = 0;
        let operator = undefined;
        while(index < postFixExpression.length){
            if(!IsNum(postFixExpression[index])){
                operator = postFixExpression[index]; 
                break;               
            }
            index++;
        }
        if(operator == "(" || operator == ")" || index < 2){
            return [NaN];
        }
        let value1 = Number(postFixExpression[index-2])
        let value2 = Number(postFixExpression[index-1])
        postFixExpression.splice(index-2, 3)
        switch(operator){
            case "+":
                postFixExpression.splice(index-2, 0, new Decimal(value1).plus(value2));
                break;
            case "-":
                postFixExpression.splice(index-2, 0, new Decimal(value1).minus(value2));
                break;
            case "*":
                postFixExpression.splice(index-2, 0, new Decimal(value1).times(value2));
                break;
            case "/":
                postFixExpression.splice(index-2, 0, new Decimal(value1).div(value2));
                break;                
        }
    }
    return postFixExpression; 
}

function IsNum(value){
    return !isNaN(Number(value));
}

function ProcessInput(e){
    if(!isLastEvaluationSucess){
        if(e.target.id == "AC" || e.target.id == "delete"){
            value = "";
            expression = [];
            userDisplay = "";
            display.textContent = userDisplay;
            isLastEvaluationSucess = true;
        }
        return;
    }
    if(e.target.classList.contains("number")){
        value += e.target.id;
        userDisplay += e.target.textContent;
    }
    else if(e.target.classList.contains("operator")){
        if(value != ""){
            expression.push(value);
        }
        
        expression.push(e.target.id);
        value = "";
        userDisplay += e.target.textContent;
    }
    else{
        switch(e.target.id){
            case "AC":
                value = "";
                expression = [];
                userDisplay = "";
                break;
            case "delete":
                if(value == ""){
                    expression.pop();
                }
                else{
                    value = value.substring(0, value.length-1);
                }
                userDisplay = userDisplay.substring(0, userDisplay.length-1);
                break;
            case "equal":
                if(value != ""){
                    expression.push(value);
                }
                value = "";
                if(expression.length == 0){
                    userDisplay = 0;
                }
                else{
                    expression = Operate(GetPostFixExpression(expression));
                    userDisplay = expression[0];
                    if(isNaN(userDisplay)){
                        isLastEvaluationSucess = false;
                    }
                }
                break;
        }    
    }
    display.textContent = userDisplay; 
}

buttons.forEach(button => {
    button.addEventListener("click", ProcessInput);
});


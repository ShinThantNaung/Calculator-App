import {useState} from 'react';
import "./App.css"

function Calculator(){
    const [evalString,setEvalString] = useState("0")

    const updateEvalString = (content) =>{
        if(evalString !== "Syntax Error!"){
            setEvalString(evalString + content)
        }
        //else if(evalString === "0"){
        //    setEvalString(evalString.slice(1))
        //}
        else{
            setEvalString("" + content)
        }
    }

    const evaluate = () => {
        try{
            let sanitized = evalString.replace(/\b0+(\d+)/g, "$1");
            if (sanitized === "0") {
            setEvalString("0");
            return;
            }
            const resultString = eval(sanitized);
            setEvalString(resultString.toString());
        }
        catch(e){
            if(e instanceof SyntaxError){
                setEvalString("Syntax Error!")
            }
        }
    }

    const clear = () =>{
        setEvalString("0")
    }

    return(
        <div className = "container-fluid">
            <p id = "evalString">{evalString}</p>
            <button 
            className = "btn1"
            onClick = {()=> {updateEvalString("1")}}>1</button>
            <button 
            className = "btn2"
            onClick = {()=> {updateEvalString("2")}}>2</button>
            <button 
            className = "btn3"
            onClick = {()=> {updateEvalString("3")}}>3</button>
            <button 
            className = "btn4"
            onClick = {()=> {updateEvalString("4")}}>4</button>
            <button 
            className = "btn5"
            onClick = {()=> {updateEvalString("5")}}>5</button>
            <button 
            className = "btn6"
            onClick = {()=> {updateEvalString("6")}}>6</button>
            <button 
            className = "btn7"
            onClick = {()=> {updateEvalString("7")}}>7</button>
            <button 
            className = "btn8"
            onClick = {()=> {updateEvalString("8")}}>8</button>
            <button 
            className = "btn9"
            onClick = {()=> {updateEvalString("9")}}>9</button>
            <button 
            className = "btn0"
            onClick = {()=> {updateEvalString("0")}}>0</button>
            <button 
            className = "plus"
            onClick = {()=> {updateEvalString("+")}}>+</button>
            <button 
            className = "subtract"
            onClick = {()=> {updateEvalString("-")}}>-</button>
            <button 
            className = "multiply"
            onClick = {()=> {updateEvalString("*")}}>*</button>
            <button 
            className = "divide"
            onClick = {()=> {updateEvalString("/")}}>/</button>
            <button
            className = "equal"
            onClick = {evaluate}>=</button>
            <button
            className = "clear"
            onClick = {clear}>Clear</button>
        </div>
    )
}

export default Calculator
import "./calculator.css";
import {useState} from "react";
import {evaluate} from 'mathjs'

export default function Calculator() {
    const [input, setInput] = useState("");
    const [result, setResult] = useState('');

    const handleClick =(e)=>{
        const value = e.target.value;

        if(value === "C"){
            setInput("");
            setResult("");
        } else if( value === "="){
            try{
                setResult(evaluate(input).toString());
            }catch{
                setResult("Error")
            }
        } else{
            setInput((prev)=>prev+value);
        }
    };

  return (
    <div>
      <h1>React Calculator</h1>
      
      {/* to show the button input */}
      
      <input type="text" className="input-box" value={input} readOnly />
      
      {/* to show the result */}
      
      <p className="result">{result}</p>

      {/* buttons */}

        <div className="container">
          <button className="box" value={7} onClick={handleClick} >7</button>
          <button className="box" value={8} onClick={handleClick} >8</button>
          <button className="box" value={9} onClick={handleClick} >9</button>
          <button className="box" value={'+'} onClick={handleClick} >+</button>
        </div>
        <div className="container">
          <button className="box" value={4} onClick={handleClick} >4</button>
          <button className="box" value={5} onClick={handleClick} >5</button>
          <button className="box" value={6} onClick={handleClick} >6</button>
          <button className="box" value={'-'} onClick={handleClick} >-</button>
        </div>
        <div className="container">
          <button className="box" value={1} onClick={handleClick} >1</button>
          <button className="box" value={2} onClick={handleClick} >2</button>
          <button className="box" value={3} onClick={handleClick} >3</button>
          <button className="box" value={'*'} onClick={handleClick} >*</button>
        </div>
        <div className="container">
          <button className="box" value={'C'} onClick={handleClick} >C</button>
          <button className="box" value={0} onClick={handleClick} >0</button>
          <button className="box" value={'='} onClick={handleClick} >=</button>
          <button className="box" value={'/'} onClick={handleClick} >/</button>
        </div>
    </div>
  );
}

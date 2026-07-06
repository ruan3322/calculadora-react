import { useState } from "react"
import {evaluate} from 'mathjs'
import './App.css'


function App() {
  const[input, setInput] =useState("")
  const[result,setResult] = useState("")

  const handleClick = (value) => {
    setInput(input + value)
  }
  const handleClear = () =>{
    setInput("")
    setResult("")
  }
  const handleCalculate = () => {
    try{
      if(!input) return;
      setResult(evaluate(input).toString())

    } catch( error ){
      setResult(error)
      console.error(error)
    }
  }
  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1))

  }

  return (
    <div className="container">
      <div>
        <span>{input}</span>
        <div>
          <span>=</span>
          <span className="result">{result}</span>
        </div>
        <div>
          <button onClick={handleClear} className='btn'>AC</button>
          <button onClick={() => handleClick("*")} className='btn'>x</button>
          <button onClick={() => handleClick("/")} className='btn'>/</button>
          <button onClick={handleDelete} className='btn'>DEL</button>
        </div>
        <div>
          <button onClick={() => handleClick("7")} className="btn">7</button>
          <button onClick={() => handleClick("8")} className="btn">8</button>
          <button onClick={() => handleClick("9")} className="btn">9</button>
          <button onClick={() => handleClick("+")} className="btn">+</button>
        </div>
        <div>
          <button onClick={() => handleClick("4")} className="btn">4</button>
          <button onClick={() => handleClick("5")} className="btn">5</button>
          <button onClick={() => handleClick("6")} className="btn">6</button>
          <button onClick={() => handleClick("-")} className="btn">-</button>
        </div>
        <div>
          <button onClick={() => handleClick("1")} className="btn">1</button>
          <button onClick={() => handleClick("2")} className="btn">2</button>
          <button onClick={() => handleClick("3")} className="btn">3</button>
        </div>
        <div>
          <button onClick={() => handleClick("0")} className="btn-zero">0</button>
        </div>
        <div>
          <button onClick={handleCalculate} className="btn-igualdade">=</button>
        </div>
      </div>
    </div>
    
  )
}

export default App

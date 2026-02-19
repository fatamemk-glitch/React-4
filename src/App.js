import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Axios from 'axios';

function App() {
  const [name , setName] = useState("")
  const [predictedResult , setPridictedResult] = useState(0)


  const fetchAge=()=>{
    Axios.get(`https://api.agify.io/?name=${name}`).then((res)=>{
      console.log(res.data)
      setPridictedResult(res.data[0].excuse87)
    })
  }

  return (
   <div className='App'>
    <input placeholder='ex. samane...'onChange={(event)=> setName(event.target.value)}></input>
    <button onClick={fetchAge}>predict age</button>
    <h1>age is: {predictedResult.age}</h1>
    <h1>name is : {predictedResult.name}</h1>
   </div>
  );
}

export default App;

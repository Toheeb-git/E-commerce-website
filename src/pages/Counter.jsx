import {useEffect, useState} from "react";
const Counter = () => {
 const nameOfStore = "Olamide`s store"
const [count, setCount] = useState (0);
const increase = () => {
    setCount(count + 1);
}
const decrement = () =>{
    if (count > 0) {
         setCount(count - 1);
    }
}
useEffect(() => {
  // document.title = `the count is ${count}`
  console.log("this component is rendered")
},[])  //Dependency Array

    return (
        <div>
      <h1 className= "text-3xl text-center">{nameOfStore}</h1>
      <div className="space-x-3 text-center mt-24">
        <button onClick={increase} className="bg-green-400 size-8 rounded-[5px] text-xl text-white">+</button>
        <span className="text-xl">{count}</span>
        <button onClick={decrement} className="bg-red-400 size-8 rounded-[5px] text-xl text-white">-</button>
        <button className="bg-gray-400 text-white size-8 rounded-[5px]"></button>
      </div>
        </div>
    );
};

export default Counter;

//Usestate is a react Hook that lets you add state to a functional components
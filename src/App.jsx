import { useState } from "react"; 
export default function App() { 
  
// TODO 1: Create a state variable `count` starting at 0. 
  const [count,setCount] = useState(0)

// TODO 2: Write increment() to add 1 to count. 
function increment(){
  setCount(count+1);
};

// TODO 3: Write decrement() to subtract 1, but not below 0. 
function decrement(){
  if(count>0){
    setCount(count-1);
  };
};


// TODO 4: Write reset() to set count back to 0. 
function reset(){
  setCount(0)
}
return ( 
<div style={styles.card}> 
<h2 style={styles.title}>Counter</h2> 
<p style={styles.num}>{count}</p> 
<div style={styles.row}> 
<button style={styles.btn} onClick={decrement}>−</button> 
<button style={styles.btn} onClick={reset}>Reset</button> 
<button style={styles.btn} onClick={increment}>+</button> 
</div> 
</div> 
); 
} 
const styles = { 
card: { fontFamily: "system-ui", maxWidth: 300, margin: "40px auto", padding: 24, 
borderRadius: 16, textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,.08)" }, 
title: { fontSize: 18, color: "#333" }, 
num: { fontSize: 48, fontWeight: 700, color: "#5352ed", margin: "8px 0" }, 
row: { display: "flex", gap: 8, justifyContent: "center" }, 
btn: { fontSize: 16, padding: "8px 16px", border: "none", borderRadius: 8, 
background: "#5352ed", color: "white", cursor: "pointer" }, 
}; 
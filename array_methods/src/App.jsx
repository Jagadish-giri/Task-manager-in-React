// //map()......................................
// import React from "react";
// const App=()=>{
//   let users=["Rakesh","Kamal","Pavan","Prakash"]
//   // iteration by for loop on console
//   for(let i of users){
//     console.log(i);
//   }
//   // iteration by map() on console
//   users.map((x)=>{
//     console.log(x);
//   })
//   return(
//     <>
//     {/*itteration on user interface*/}
//     {
//       users.map((x)=>{
//         return<h2>{x}</h2>
//       })
//     }
//     </>
//   )
// }
// export default App


// //filter()....................................
// import React from "react";
// const App=()=>{
//   let numbers=[10,20,30,40,50,60]
//   let filteredData=numbers.filter((x)=>{
//     return x>30
//   })
//   return(
//     <>
//       <center><h1>Filtered Data</h1></center>
//       {filteredData.map((x)=>{
//         return<h2>{x}</h2>
//       })}
//     </>
//   )
// }
// export default App


// //Reduce()..................................
// import React from "react";
// const App=()=>{
//   let numbers=[10,20,30,40,50]
//   let total=numbers.reduce((acc,value)=>{
//     return acc+value
//   },0)
//   return(
//     <>
//     <center><h1>Reduce</h1></center>
//     <h4>{total}</h4>
//     </>
//   )
// }
// export default App

//Cartoon.map() callback
import React from "react";
const App
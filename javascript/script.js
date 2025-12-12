// console.log("welcome to DOM");

// const element = document.getElementById("demo");

// //element.innerHTML = '<h1>Welcome to Guvi</h1>'

// element.innerText = "<h1>Welcome to Guvi</h1>";

// function constructUl() {
//   let node = document.createElement("div");

//   let unOrderedList = document.createElement("ul");
//   unOrderedList.setAttribute("class", "list");

//   let listItems = []


//   let ListOne = document.createElement("li");
//   ListOne.innerText = "Apple";
//   listItems.push(ListOne);

//   let ListTwo = document.createElement("li");
//   ListTwo.innerText = "Orange";
//   listItems.push(ListTwo);

//   let ListThree = document.createElement("li");
//   ListThree.innerText = "Mango";
//   listItems.push(ListThree);

//   unOrderedList.append(...listItems);

//   node.appendChild(unOrderedList);

//   document.body.appendChild(node);
// }

// let button = document.createElement("button");
// button.setAttribute("type", "button");
// button.setAttribute("id", "btn");
// button.innerText = "Click Me"
// button.addEventListener("click", constructUl);
// document.body.appendChild(button);

// let button1 = document.createElement("button");
// button1.setAttribute("type", "button");
// button1.innerText = "Query Selector";
// button1.addEventListener("click",()=>{
//     let elements = document.querySelector(".list");
//     console.log('elements:', elements)
//     elements.setAttribute("style","list-style-type: circle;")
// })
// document.body.appendChild(button1);


// let button2 = document.createElement("button");
// button2.setAttribute("type", "button");
// button2.innerText = "Query Selector All";
// button2.addEventListener("click",()=>{
//     let elements = document.querySelectorAll(".list")
//     console.log('elementsAll:', elements)
//     elements.forEach((e)=>{
//         e.setAttribute("style","list-style-type: circle;")
//     })
// })
// document.body.appendChild(button2);
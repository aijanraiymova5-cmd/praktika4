// let user = [
//     {
//         name: "Akylai",
//         age: 16,
//         city: "Aksy",
//         id:1
//     },
//        {
//         name: "Berdian",
//         age: 22,
//         city: "Bishkek",
//         id:2
//     },
//       {
//         name: "Aijan",
//         age: 16,
//         city: "Toktogul",
//         id:3
//     },
// ] 

// let result = document.querySelector(".result") 
// result.innerHTML = user.map((card) => {
//     return`<div>
//     <p>${card.name}</p>
//     <h1>${card.age}</h1>
//     <h2>${card.city}</h2>
//       <h3>${card.id}</h3>
//     </div>`
// }).join("")

// console.log(user);


// let box = document.querySelector(".box")


// function getTodos () {
//     fetch("https://jsonplaceholder.typicode.com/todos/").then((response) =>{
//         return response.json()
//     }).then((todo) => {
//         console.log(todo);
//         box.innerHTML = todo.map((item) => {
//             return `<div>
//             <h5>${item.title}</h5>
//             </div>`
//         }).join("")
//     })             
// } 

// getTodos()

// let box1 = document.querySelector(".box1")


// function getTodos () {
//     fetch("https://jsonplaceholder.typicode.com/posts").then((response) =>{
//         return response.json()
//     }).then((todo) => {
//         console.log(todo);
//         box.innerHTML = todo.map((item) => {
//             return `<div>
//             <h5>${item.title}</h5>
//             </div>`
//         }).join("")
//     })             
// } 

// getTodos()


let item = document.querySelector(".item")

function getTodos() {
    fetch("https://jsonplaceholder.typicode.com/users").then((response) => {
        return response.json()
    }).then((todo) => {
        console.log(todo);
        item.innerHTML = todo.map((box) => {
            return `<div class="alma">
            <h1>${box.name}</h1>
            <h2>${box.email}</h2>
            <h4>${box.address.city}</h4>
            </div>`
        }).join("")
        
    })
}

getTodos()
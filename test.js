// const myDiv = document.querySelectorAll('div');

// function randomColor(){
//     const letters = '0123456789ABCDEF';
//     let color = '#';
//     for (let i = 0 ; i < 6 ; i ++ ){
//         color = color + letters[Math.floor(Math.random() * 16)]
//     }
//     return color
// }
// // setInterval(()=>{
// // myDiv.forEach((element) => {
// //     element.style.backgroundColor = randomColor();
// // });
// setTimeout(()=>{
// myDiv.forEach((element) => {
//     element.style.backgroundColor = randomColor();
// });
// },5000);



// document.querySelector(".container").addEventListener("click",(e)=> {
//     (e).stopPropagation()
//     console.log("clicked on container")
//     document.querySelector(".child").style.background="red"

// })
// document.querySelector(".box").addEventListener("click",(e)=> {
//     (e).stopPropagation()
//     console.log("clicked on box") 
//     document.querySelector(".child").remove()})


// document.querySelector(".btn").addEventListener("click",()=>{
//     console.log("color changed!")
//     setInterval(()=>{
//         document.querySelector("div").style.backgroundColor=randomColor()
//     },1000)


// })


// setTimeout(()=>{
//     console.log("12345")
// },0)

//  const newDiv = document.createElement("div")
//  newDiv.innerHTML="<b>hello umar</b>"

// setTimeout(()=>{
//     document.body.appendChild(newDiv)
// },1000)

// setTimeout(()=>{
//     console.log("hi")
// },2000)



// const fn = () => {
//     console.log("FUCK")

// }

// const callback = (arg,fn) => { 
//     console.log(arg)
//     fn()

// }

// const loadScript = (src , callBack) => {
//     let sc = document.createElement("script")
//     sc.src = src
//     sc.onload = () => callback("Umar",fn)
//     document.head.append(sc)
// }

// loadScript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js",callback)

// console.log('this is a promise');

// let prom1 = new Promise((resolve,reject)=>{
//     let a  =Math.ceil(Math.random()*3)
//     if (a < 3){
//         reject("no random numeber was supporting you")
//     }
//     setTimeout(()=>{
//         console.log('hello my name is umar');
//         resolve('hiiiiiii');

//         console.log(a)
//     },1000)

// })
// let prom2 = new Promise((resolve,reject)=>{
//     let a  =Math.ceil(Math.random()*3)
//     if (a < 3){
//         reject("no random numeber was supporting you")
//     }
//     setTimeout(()=>{
//         console.log('hello my name is umar');
//         resolve('hiiiiiii');

//         console.log(a)
//     },1000)

// })
// let prom3 = new Promise((resolve,reject)=>{
//     let a  =Math.ceil(Math.random()*3)
//     if (a < 3){
//         reject("no random numeber was supporting you")
//     }
//     setTimeout(()=>{
//         console.log('hello my name is umar');
//         resolve('hiiiiiii');

//         console.log(a)
//     },1000)

// })

// let p = Promise.resolve([prom1,prom2,prom3])
// p.then((a)=>{
//     console.log(a)
// }).catch((err)=>{
//     console.log(err)
// })


// function getData() {
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(45)
//         },10000)
//     })
// }

// console.log('loading data...');
// console.log('please wait...');


// console.log('load data');

// let data = getData()
// console.log(data);

// data.then((value)=>{
//     console.log('data received',value)
// })

// console.log('process data');

// async function getData(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(1000)
//         },4000)
//     }  )
// }

// console.log('loading data...');
// console.log('please wait...');


// let data = getData()

// console.log(data);

// console.log('process data');

// async function getData(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve("Iam resolved")
//         },2000);
//     })
// }

// console.log('loading data...');
// console.log('please wait...');

// async function main(){
//     let data =await getData()
//     console.log(data)
//     console.log('process data')
// }

// main()

//  function getData(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(319)
//             console.log('hello')

//         },2000)
//     })
// }
// console.log('loadingdata');
// console.log('please wait');


// async function main(){
//     let data = await getData()
//     console.log(data);
//     console.log('process data');

// }

// main()


// async function getData(){
// let x=await fetch('https://jsonplaceholder.typicode.com/todos/1')
//     let data = await x.json()
//     return data

// }


// async function main(){
//     console.log("loading data")
//     console.log('please wait');

//     let data = await getData()
//     console.log(data);


// }

// main()

// setlle means resolve or reject
// resolve means promise has settleed successfully
// reject means promise has not settled  

// function createcard(title, cName,cPrf_img,views,monthsOld,duration,thumbNail,link ,vidQuality,cLink){

//   let viewStr

//   if (views < 1000000){
//     viewStr = views/ 1000 + "K"
//   }
//   else if(views > 1000000){
//     viewStr = views / 1000000 + "M"
//   }
//   else{
//     viewStr = views/1000 + "K"
//   }

// let html=  `  <div class="card">
//           <div class="img">
//             <img src="${thumbNail}" alt="">
//             <div class="capsule">
//             <span>${duration}</span>
//             </div>
//           </div>
//           <div class="text">
//           <h1>
//            ${title}
//           </h1>
//           <p>${viewStr} . ${monthsOld} month ago</p>
//              <p class="cName">
//           <img src="${cPrf_img}" alt="">
//           <span> ${cName}</span>


//           </p>
//           <a href="${cLink}">${cLink}</a>
//       <h4>${vidQuality}</h4>
//         </div>
//         </div>`

//     document.querySelector(".container").innerHTML =document.querySelector(".container").innerHTML + html    
// }

// Helper function to format views

// const additem= async (item) => {
//     await randomDelay();
//     let div = document.createElement("div");
//     div.innerText = item;
//     document.body.append(div);
//    }

// const randomDelay= async (item) =>{
//     return new Promise((resolve,reject)=>{
//         timeout = 1+6* Math.random()
//         setTimeout(()=>{
//             resolve()
//         },timeout * 1000)
//     })
//     let txt = ["Initializing Hacking...",
//         "reading your files...",
//         "Password files Dtected...",
//         "Sending all passwords and personal files to server...",
//         "Cleaning up..."]

//         for (const item of txt) {

//             await addItem(item)

//         }
//         await randomDelay()
//         clearInterval

// }


// let a = prompt("Enter a number")
// let b = prompt("Enter another number")
// if (isNaN(a) || isNaN(b)){ 
//     alert("chutya")
//     throw SyntaxError("Invalid input! Please enter numeric values only.") 

// }
// let x=5

// try{
//    console.log(parseInt(a) + parseInt(b) + x)
// }catch(err){
//     console.log("Error occured")
//     console.log(err.message)
//     console.log(err.name)
// }
// finally{
//     console.log("files are being closed")
// }



//Q1

// let str = `{"name":Umar,"age":22,"city":"karachi"}`

// try {
//     let a = JSON.parse(str)
//     console.log(a)
// }catch(err){
//     console.log("Error occured")
// }
// finally{
//     console.log("Parsing complete")
// }

//Q2

// let num1 =  prompt("Enter a number")
// let num2 = prompt("Enter another number")
// if (num2 == '0')


// try{
//     if (num2 == '0'){
//     throw new Error("Division by zero is not allowed.")
// }
//     let result  = parseInt(num1) / parseInt(num2)
// }catch(err){
//     console.log("Error occured" + err.message)
// }
// finally{
//     console.log("Operation complete")
// }

// let obj= {
//     name:"umar",
//     age:22,
//     city:"karachi"
// }

// console.log(obj);


// let animal = {
//     eats : true
// };
// let rabbit = {
//     jumps : true
// };

// rabbit.__proto__ = animal;

// class Animal {
//     constructor(name){
//         this.name = name
//         console.log("object created")
//     }
//     eats(){
//         console.log("eating")
//     }
//     jumps(){
//         console.log("jumping")
//     }
// }

// class wolf extends Animal {
//     constructor(name){
//         super(name)

//     }
//     eats(){
//         super.eats()
//         console.log("wolf is eating")
//     }

// }
// let a = new Animal("bunny")
// console.log(a)
// let w = new wolf("direwolf")
// console.log(w)

// class user {
//     constructor(name){
//       this.name = name
//       console.log("user created")  

//     }
//     get name(){
//         return this._name
//     }
//     set name(value){
//         if (value.length < 4){
//         alert("name is too short")
//         return 
//         }
//         else{
//             console.log("name is invalid")
//         }
//         this._name = value
//     }
// }

// let u = new user("uma");
// console.log(u.name);


//Beginner 
//Q1

// class car{
//     constructor(brand,model){
//         this.brand = brand
//         this.model = model
//     }
//     info(){
//         console.log(`car brand is ${this.brand} and model is ${this.model}`)
//     }
// }

// let c = new car("Toyota","Corolla")
// console.log(c)

//q2

// class person{
//     constructor(name,age){
//         this.name = name
//         this.age = age
//     }
//     inroduce(){
//         console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`)
//     }
// }

// let p = new person("umar",22)
// console.log(p)

//q3

// class calculator{
//     add(a,b){
//         return a + b
//     }
//     sub(a,b){
//         return a - b
//     }
//     mul(a,b){
//         return a * b
//     }
//     div(a,b){
//         if (b==0){
//             return "Error: Division by zero is not allowed."
//         }
//         else{
//             return a / b
//         }
//     }
// }

// let calc = new calculator()
// console.log(calc.add(5,3))
// console.log(calc.sub(5,3))
// console.log(calc.mul(5,3))
// console.log(calc.div(5,0))
// console.log(calc.div(5,2))

//Intermediate
//Q1

// class Animal{
//     sound(){
//         console.log("animal sound")
//     }
// }
// let s = new Animal()
// console.log(s.sound())

// class Dog extends Animal{
//     sound(){
//         console.log("Woof!!")
//     }
// }
// let d = new Dog()
// console.log(d.sound())

// class Cat extends Animal{
//     sound(){
//         console.log("Meow!!")
//     }
// }
// let c = new Cat()
// console.log(c.sound())

//Q2

// class Student{
//     constructor(name,grades){
//         this.name = name  // property
//         this.grade = grades  //property
//     }
//     average(){  //method

//         let avg = this.grade.reduce((a,b) => a+b, 0)/this.grade.length

//         console.log(avg)

//     }
// }
// let s = new Student("ali" ,[20,1,4,20,91])
// console.log(s.average())


//Q3

// class BankAccount{
//   balance = 24000;
//   deposit(amount){
//     return this.balance += amount;
//   }
//   withdraw(amount){
//     if (this.balance >= amount){
//         this.balance-=amount
//         console.log(`${this.balance} amount withdrawal`)
//     }
//     else{
//         console.log("INSUFFICIENT BALANCE")
//     }
//     }
//   checkBalance(){
//     console.log(`Balance: ${this.balance}`)
//   }
// }

// let acc = new BankAccount()
// console.log(acc.deposit(4000))
// console.log(acc.withdraw(20000))
// console.log(acc.deposit(100000))
// console.log(acc.checkBalance())

//Advance

//Q1

// class shape{
//     area(){
//         console.log("area not defined")

//     }

// }

// class Rectangle extends shape{
//     area(w,h){
//         return w*h
//     }

// }

// class Circle extends shape{
//     area(r){
//        return 3.142 * r * r
//     }

// } 

// let r = new Rectangle()
// console.log(r.area(5,1))

// let c = new Circle()
// console.log(c.area(1))

//q2

// class Employee {
//     constructor(name,salary){
//         this.name = name
//         this.salary = salary
//     }
// }

// class Manager extends Employee{
//     constructor(name,salary,depart){
//         super(name,salary)
//         this.depart = depart
//     }
//     info(){

//     }
// }

// let e = new Employee("ahmed",50000)
// console.log(e)

// let m = new Manager("ahmed",50000,"cs")
// console.log(m)

// async function sleep(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve("wadda")

//         }, 2000);
//     })

// }
// (async function main(){
//     // let a = await sleep()
//     // console.log(a)

//     let [x,y,...rest]  = [1,4,1,2,3,4]
//     console.log(x,y,...rest)
// })()

// function num(...numbers){
//    console.log(...numbers)
// }

// num(1)


// let obj = {
//     a:1,
//     b:2,
//     c:3
// }


// let {a,b} = obj
// console.log(a,b)

// function sum(a,b,c){
//    return a+b+c
// }
//  let arr = ["umar","baig","123",]
//     console.log(sum(...arr))

// name(56);
// function name(){
//     var a;
//     console.log(a)

// }
// async function sleep(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve("wadda")

//         }, 2000);
//     })

// }
// (async function main(){
//     // let a = await sleep()
//     // console.log(a)

// harry notes ques
//q1
// async function delay(ms){
//     return new Promise(resolve => setTimeout(resolve,ms))
// }

// async function print(){
//     console.log("hello")
//     await delay(2000)
//     console.log("world")
// }
// print()

//q2



// let input = prompt("enter numbers:")
// let arr = input.split(" ").map(Number)

// let sum = [...arr].reduce((a,b)=>a+b,0)/arr.length

// console.log(sum)

//q3

// async function delay(ms){
//     return new Promise ((resolve)=>{
//         setTimeout(()=>{
//             resolve("hogya")
//         },ms)

//     })
// }
// (async function (){
// let input = prompt("Enter how many sec")
// let sec = input * 1000

// let result = await delay(sec)
// console.log(result)

// })()


//interview ques
//q1 The Magical Sorting Hat:

//gryffindor < 6
//Hufflepuff < 8
//Ravenclaw < 12
//slytherin >= 12

// let students = document.querySelector("input")

// function sortingHat(arr){
//     let output =""
//     arr.forEach(name => {
//     let len = name.replace(/\s+/g, "").length;

//     if (len < 6) {
//   output+= `"${name}"is from Gryffindor <br>`;
// } 
// else if (len < 8) {
//   output+= `"${name}"is from Hufflepuff <br>`;
// } 
// else if (len < 12) {
//   output+= `"${name}"is from Ravenclaw <br>`;
// } 
// else if (len >= 12) {
//   output+= `"${name}"is from Ravenclaw <br>`;
// }
// });

// document.getElementById("result").innerHTML = output;
// }
// document.getElementById("myForm").addEventListener("submit", function(event) {
//     event.preventDefault();

//     let input = document.getElementById("name").value.trim();
//     if (input === ""){
//         document.getElementById("result").innerHTML = "Please enter name";
//         return
//     }
//     if (/[^a-zA-Z\s,]/.test(input)){
//       document.getElementById("result").innerHTML = 
//   "<span style='color:#8B0000; font-weight:bold;'>❌ Invalid input! Please enter alphabetic characters only.</span>";

//         return
//     }
      
//     let arr = input.split(",").map(name => name.trim());
// sortingHat(arr)
// })

//q2 The Double Trouble:


// let arr = [1, 2, 4, 4, 5, 5, 2, 1, 3, 6,6]

// for (let i = 0; i < arr.length; i++) {
//     if(arr[i]===arr[i-1]){
//        console.log(arr[i] ,"consecutive")
//        }
//        else{

//         console.log(arr[i]+arr[i])
//        }
// }

//q3 Mirror Mirror:


// let str = "Mirza umar baig"



// function mirrorString(rev_str){
//     rev = str.split("").reverse().join("")
//     return str+rev
// }

// console.log(mirrorString(str))

// q4 Password Validator:

 function Validation(password) {
      if (password.length < 8) {
        return "Password must be at least 8 characters long";
      } else if (!/[A-Z]/.test(password)) {
        return "Password should contain an uppercase letter";
      } else if (!/[a-z]/.test(password)) {
        return "Password should contain a lowercase letter";
      } else if (!/[0-9]/.test(password)) {
        return "Password should contain at least one digit";
      }
      return "Password is correct";
    }

    document.getElementById("passwordForm").addEventListener("submit", function(e) {
      e.preventDefault(); // stop page reload
      let input = document.getElementById("password").value;
      let result = Validation(input);
      let resultBox = document.getElementById("result");
      
      if (result === "Password is correct") {
        resultBox.textContent = result;
        resultBox.className = "success";
      } else {
        resultBox.textContent = result;
        resultBox.className = "error";
      }
    });

//q5 The Sum Selector:

// function sumSelector(arr){
//     let sum = 0
//    for (const element of arr) {
//     if (element < 0){
//         return `negative number spotted summed till ${element} sum is ${sum}`
//     }
//     sum+=element
//    }
//    return sum
// }

//condition ? expressionIfTrue : expressionIfFalse

// console.log(sumSelector([1, 2, 4, 4, -5, 5, 2, 1, 3, 6,6]))

//q6 The Vowel Counter:

// function vowelCounter(str){
//    let vowels = str.match(/[aeiouAEIOU]/g)
//         return `the number of vowels present in the string is: ${vowels?vowels.length:0}`
//     }
// console.log(vowelCounter("umar"))
// console.log(vowelCounter("rjjsmn"))

//q7 The Local Storage Manager: 

// function saveNoteToLocalStorage(note){
//     let save={note}
// localStorage.setItem("save", JSON.stringify(save)) || []

// return JSON.parse(localStorage.getItem("save"))

// }

// console.log(saveNoteToLocalStorage("my name is umar"))
// console.log(saveNoteToLocalStorage("my name is umar"))
// console.log(saveNoteToLocalStorage("my name is r"))
// console.log(saveNoteToLocalStorage("my name is umar"))

//q8 Async Array Mapping


// async function intoTwo(array){
//     let arr = [array]
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve(arr.map(value=>value*2))
//         },500)
//     })
// }
// async function main() {
//     let print = await intoTwo()
//     console.log(print)
// }
// main([1, 2, 4, 4, 5, 5, 2, 1, 3, 6,6])

//q9 The Coffee Machine

// async function brewCoffee(coffeeType) {
//     return new Promise((resolve)=>{
//         let num = Math.ceil(Math.random()*5)
//         setTimeout(()=>{
//             resolve(`the coffe is ready: ${coffeeType}`)
//         },num * 1000)

//     })
// }

// async function main(){
//     let coffee = await brewCoffee("latte")
//     console.log(coffee)
// }
// main()

//q10  Asynchronous Shopper:

// async function placeOrder(item){
//     return new Promise((resolve)=>{
//          let num = Math.ceil(Math.random()*5)
//          setTimeout(()=>{
//                 resolve(`order placed for ${item}`) 
//          },num * 1000)
//         })
// }

// async function main(){
//     let order = await placeOrder("laptop")
//     console.log(order)
// }

// main()

//q11 Array Filterer

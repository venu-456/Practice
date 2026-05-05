// const student = {
//   name: "Alice",
//   gender: "Female",
//   address: {
//     street: "Park Avenue",
//     doorNo: "45B",
//     city: "Hyderabad",
//     state: "Telangana",
//     location: {
//       latitude: 17.385,
//       longitude: 78.4867
//     }
//   },
//   college: {
//     name: "Osmania University",
//     course: {
//       department: "Computer Science",
//       specialization: "AI & ML"
//     }
//   }
// };

// // Destructuring
// const {
//   college: { name: collegeName },
//   address: { state }
// } = student;

// console.log(collegeName); // National Institute of Technology
// console.log(state);       // Karnataka

// // 3rd level destructuring
// const {
//   college: { course: { specialization: spec } },//can do like this or below
//   address: { location: { latitude } }
// } = student;

// console.log(spec); // AI & ML
// console.log(latitude);       // 17.385

// // deep copy shallow copy learn
// // A shallow copy copies the top-level properties only. If a property is a reference (like an object or array), it still points to the same memory.
// // const original = { a: 1, b: { c: 2 } };
// // const shallow = { ...original }; // or Object.assign({}, original)
// // shallow.b.c = 42;

// // console.log(original.b.c); 
// // A deep copy copies everything recursively, including nested objects and arrays. So, changes in the copied object won’t affect the original.
// // const original = { a: 1, b: { c: 2 } };
// // const deep = JSON.parse(JSON.stringify(original));

// // deep.b.c = 99;
// // console.log(original.b.c); 


// // let a= [1,20,3].sort((a,b)=>a-b);
// // console.log(a);
// // const b = [1,20,3];
// // b.sort();
// // console.log(b);

// let objs = [
//   { id: 1, name: 'venu', age: '26' },
//   { id: 2, name: 'ramya', age: '22' }
// ];

// // Update object
// const obj = objs.find(a => a.id === 2);
// obj.age = '25';

// localStorage.setItem('peopleData', JSON.stringify(objs));

// const storedData = localStorage.getItem('peopleData');
// const parsedData = storedData ? JSON.parse(storedData) : [];

// console.log(parsedData);

// // function curryFunction(a){
//     // return b =>{
//         // const mult = a*b;
//         // return c => { return mult*c }
//         // }
// // }
// // 
// // console.log(curryFunction(2)(3)(4));
// // 
// // const str1 = 'Hello 1234'
// // const str2 = 'World 123'
// // const str3 = 'HWeolrllod'
// // function mergeTwoStringsAlt(a, b){
//     // let res = '';
//     // const maxLength = a.length > b.length ? a.length : b.length;
//     // const minLength = a.length < b.length ? a.length : b.length;
//     // for(let i = 0; i< maxLength; i++){
//         // if(i < minLength){
//             // res+=(a[i]+b[i]);
//         // } else if (a.length > b.length){
//             // res+=(a[i]);
//         // } else {
//             // res+=(b[i]);
//         // }
//     // }
//     // return res;
// // }
// // console.log(mergeTwoStringsAlt(str1, str2));
// //  
// // 
// // const sum =(a,b)=>a+b;
// // 
// // console.log(sum((2),(4)));
// // 
// // const arr = [[1,2],[3,4,[5,6]]]
// // console.log(arr.flat(Infinity)); // Using flat method to flatten the array
// // 
// // function falttenArray(a){
//     // let res=[];
//     // a.forEach(i =>{
//     //   if(Array.isArray(i)){
//             // res = res.concat(falttenArray(i));
//         // } else res.push(i); 
//     // })
//     // return res;
// // }
// // 
// // console.log(falttenArray(arr));

// console.log(flattenObject(o));
// // {
// //   "user.name": "John",
// //   "user.location.city": "Hyd",
// //   "user.location.pin": 500072
// // }

// // 
// // In JavaScript, a closure is a function that remembers the variables from its lexical scope, even when the function is executed outside that scope.
// // 
// // function outer() {
// //   let count = 0; // `count` is in the lexical scope of `inner`
// // 
// //   function inner() {
//     // count++;
//     // console.log(count);
// //   }
// // 
// //   return inner; // return the inner function, not calling it
// // }
// // 
// // const counter = outer(); // `outer()` returns `inner`, with `count` remembered
// // 
// // counter(); // 1
// // counter(); // 2
// // counter(); // 3
// // counter();


// // function compressString(str) {
// //   let result = '';
// //   let count = 1;

// //   for (let i = 1; i <= str.length; i++) {
// //     if (str[i] === str[i - 1]) {
// //       count++;
// //     } else {
// //       if (count > 1) {
// //         result += str[i - 1] + count;
// //       } else {
// //         result += str[i - 1];
// //       }
// //       count = 1;
// //     }
// //   }
// //   return result;
// // }

// // let a = 'aaavdvccvda';
// // let b = 'abcd';

// // console.log(compressString(a)); // ➝ a3v1d1v1c2v1d1a1
// // console.log(compressString(b)); // ➝ a1b1c1d1

// // function compressByCharFrequency(str) {
// //   const freq = {};
// //   const result = [];

// //   for (let char of str) {
// //     if (freq[char]) {
// //       freq[char]++;
// //     } else {
// //       freq[char] = 1;
// //       result.push(char); // preserve order of first appearance
// //     }
// //   }
// //   return result.map(char => {
// //     return freq[char] > 1 ? char + freq[char] : char;
// //   }).join('');
// // }

// // let a = 'aaavdvccvda'; // → a4v3d2
// // let b = 'abcd';        // → abcd

// // console.log(compressByCharFrequency(a)); // a4v3d2
// // console.log(compressByCharFrequency(b)); // abcd



// // | Feature       | `for...in`                  | `for...of`                        |
// // | ------------- | --------------------------- | --------------------------------- |
// // | Iterates over | Keys (property names)       | Values                            |
// // | Works on      | Objects, Arrays             | Iterables (Arrays, Strings, etc.) |
// // | Output        | Index/key                   | Element/value                     |
// // | Use case      | Object property enumeration | Array or iterable value loop      |
// // | Risk with     | Inherited keys in arrays    | None (safe for arrays)            |

// // const arr = ['a', 'b', 'c'];
// // arr.extra = 'I am extra';

// // console.log('--- for...in ---');
// // for (let key in arr) {
// //   console.log('Index/Key:', key, 'Value:', arr[key]);
// // }

// // console.log('--- for...of ---');
// // for (let value of arr) {
// //   console.log('Value:', value);
// // }

// //in
// // const person = { name: 'Venu', age: 25 };

// // for (let key in person) {
// //   console.log(key, person[key]);
// // }
// // Output:
// // name Venu
// // age 25

// // const arr = ['a', 'b', 'c'];

// // for (let index in arr) {
// //   console.log(index, arr[index]);
// // }
// // Output:
// // 0 a
// // 1 b
// // 2 c

// //of
// // const arr = ['a', 'b', 'c'];

// // for (let value of arr) {
// //   console.log(value);
// // }
// // Output:
// // a
// // b
// // c

// // for (let char of "Hi") {
// //   console.log(char);
// // }
// // Output:
// // H
// // i


// // console.log('before timeout');
// // for(var i=0; i<5 ;i++){
// //     console.log('in', i);
// //     setTimeout(()=>{
// //         console.log(i);
// //     },1000);
// // }
// // // console.log('out:', i)
// // console.log('after timeout');


// // const myPromise = new Promise((resolve, reject) => {
// //     setTimeout(()=>{
// //         const randomNum = Math.floor(Math.random()*10);
// //         randomNum<3? resolve(`Success: ${randomNum}`): reject(`rejected: ${randomNum}`); 
// //     },1000)
// // });
// // myPromise.then(result=> console.log(result))
// //          .catch(error=> console.log(error));

// // Binary search to find the correct index to insert an element in a sorted array
// // function getInsertIndex(arr, target) {
// //   for (let i = 0; i < arr.length; i++) {
// //     if (target <= arr[i]) return i;
// //   }
// //   return arr.length; // insert at end
// // }

// // function getInsertIndex(arr, target) {
// //   let left = 0, right = arr.length;

// //   while (left < right) {
// //     let mid = Math.floor((left + right) / 2);
// //     if (arr[mid] < target) {
// //       left = mid + 1;
// //     } else {
// //       right = mid;
// //     }
// //   }
// //   return left;
// // }
// // let array = [1, 3, 10, 99];
// // let values = [2, 100];

// // values.forEach(v=> array.splice(getInsertIndex(array, v),0,v))
// // console.log(array);


// // Online Javascript Editor for free
// // Write, Edit and Run your Javascript code using JS Online Compiler

// // function outer(){
// //     let count = 0;
// //     return function inner (){
// //         console.log('Current Value:', count++);
// //     }
// // }

// // const func = outer();
// // func();
// // func();
// // func();
// // func();

// // const a= [ {id:2,type:"text"},{id:2,type:"number"},{id:2,type:"radio"},{id:2,normal:"textArea"}]

// // console.log(b);

// function renameKey(obj, oldKey, newKey) {
//   if (obj.hasOwnProperty(oldKey)) {
//     obj[newKey] = obj[oldKey];
//     delete obj[oldKey];
//   }
//   return obj;
// }

// a.forEach(obj => renameKey(obj, "normal", "sub"));

// console.log(a);


// function getBread(callback) { setTimeout(() => { console.log("Got the bread 🍞"); callback(); }, 1000); }

// function addButter(callback) { setTimeout(() => { console.log("Added butter 🧈"); callback(); }, 1000); }

// function addVeggies(callback) { setTimeout(() => { console.log("Added veggies 🥬🍅"); callback(); }, 1000); }

// function toastSandwich(callback) { setTimeout(() => { console.log("Toasted the sandwich 🔥"); callback(); }, 1000); }


// getBread(
//     ()=>{
//         addButter(
//             ()=>{
//                 addVeggies(
//                 ()=>{
//                     toastSandwich(() => {
//                     console.log('Sandwich is ready to eat! 🥪')
//                         })
//                     })
//                 })
//         });

// // Got the bread 🍞
// // Added butter 🧈
// // Added veggies 🥬🍅
// // Toasted the sandwich 🔥
// // Sandwich is ready to eat! 🥪



// function retry(fn, retries){
//   return new Promise((resolve, reject)=>{
//     function attempt(){
//       fn()
//         .then(resolve)
//         .catch(err=>{
//           if(retries === 0) reject(err);
//           else {
//             retries--;
//             attempt();
//           }
//         });
//     }
//     attempt();
//   });
// }

// let counter = 0;

// function unstableOperation() {
//   return new Promise((resolve, reject) => {
//     counter++;
//     console.log("Attempt:", counter);

//     (counter < 3) ? reject("Failed")   // fail first 2 times
//      : resolve("Success!");           // succeed on 3rd try
//   });
// }

// retry(unstableOperation, 5)
//   .then(result => console.log("Result:", result))
//   .catch(err => console.error("Final error:", err));


// function debounce(fn, delay){
//   let timer;
//   return function(...args){
//     clearTimeout(timer);
//     timer = setTimeout(()=> fn.apply(this, args), delay);
//   };
// }

// function throttle(fn, delay){
//   let last = 0;
//   return function(...args){
//     const now = Date.now();
//     if(now - last >= delay){
//       last = now;
//       fn.apply(this, args);
//     }
//   }
// }

// const debouncedFn = debounce((msg) => {
//   console.log("Debounced:", msg, "at", new Date().toLocaleString());
// }, 1000);

// // Simulate rapid calls
// debouncedFn("call 1");
// debouncedFn("call 2");
// debouncedFn("call 3");

// const throttledFn = throttle((msg) => {
//   console.log("Throttled:", msg, "at", Date.now());
// }, 1000);

// // Simulate rapid calls
// let i = 0;
// const interval = setInterval(() => {
//   throttledFn("call " + (++i));
//   if(i === 10) clearInterval(interval);
// }, 200);

function falttenArray(a){
 return a.reduce((acc,cur)=>
   Array.isArray(cur) ? acc.concat(falttenArray(cur)) : acc.concat(cur)
 ,[])
}

console.log(falttenArray([1,2,[3,[4,[5],6],7],8]));
// const flatCustom = a => a.reduce((acc, cur)=> 
// Array.isArray(cur)? acc.concat(flatCustom(cur))
//             : acc.concat(cur), []);
// console.log(flatCustom([1,2,[3,[4,[5],6],7],8]));

// function insertPos(arr, x){
//   let i = 0;
//   while(i < arr.length && arr[i] < x) i++;
//   return i;
// }

// console.log(insertPos([1,3,10,99], 1));  // 1
// console.log(insertPos([1,3,10,99], 100));

//  const object = {
//   name: "Venu",
//   id: 0,
//   address: {
//     addr1: {
//       res: "konda",
//       city: "Hyder",
//     },
//     addr2: {
//       res: "kondapur",
//       city: "Hyderabad",
//     },
//   },
// };

// const {
//     name,
//     id,
//     address:{
//         addr1: {res: res1, city: city1},
//         addr2: {res: res2, city: city2}
//     }
// } = object;

// console.log(name, id, res1, city1, res2, city2);

// function printObjectValues(obj){
//     for(let i in obj){
//         typeof obj[i] === 'object'?
//             printObjectValues(obj[i])
//             : console.log(obj[i]);
//     }
// }

// function flattenObject(obj, parent = "", res = {}) {
//   for (let key in obj) {
//     const newKey = parent ? `${parent}.${key}` : key;
    
//     if (typeof obj[key] === "object" && obj[key] !== null && !Array.isArray(obj[key])) {
//       flattenObject(obj[key], newKey, res); 
//     } else {
//       res[newKey] = obj[key];
//     }
//   }
//   return res;
// }

// Input:
// {
//   "user": {
//     "name": "John Doe",
//     "address": {
//       "city": "Boston",
//       "zip": "02108"
//     },
//     "tags": ["javascript", "typescript"],
//     "settings": {},
//     "active": true
//   }
// }
 
 
// Output:
 
// {
//   "user.name": "John Doe",
//   "user.address.city": "Boston",
//   "user.address.zip": "02108",
//   "user.tags[0]": "javascript",
//   "user.tags[1]": "typescript",
//   "user.settings": {},
//   "active": true
// }

function flattenObject(obj, parent = "", res = {}) {
  // Handle empty object case
  if (parent && Object.keys(obj).length === 0) {
    res[parent] = {};
    return res;
  }

  for (let key in obj) {
    const value = obj[key];
    const newKey = parent ? `${parent}.${key}` : key;

    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (typeof item === "object" && item !== null) {
          flattenObject(item, `${newKey}[${index}]`, res);
        } else {
          res[`${newKey}[${index}]`] = item;
        }
      });
    } 
    else if (typeof value === "object" && value !== null) {
      flattenObject(value, newKey, res);
    } 
    else {
      res[newKey] = value;
    }
  }

  return res;
}

// function flatObj(obj){
//     let resObj= {};
//     for(let i in obj){
//         if(obj[i] !== null && typeof obj[i] === 'object' && !Array.isArray(obj[i])){
//             resObj = {...resObj, ...flatObj(obj[i])};
//         } else {
//             resObj = {...resObj, [i]: obj[i]};
//         }
//     }
//     return resObj;
// }
// printObjectValues(object)
// console.log(flatObj(object));








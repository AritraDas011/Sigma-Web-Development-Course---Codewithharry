// arr = [1,2,3,4,5,6]
// arr[0] = 577;
// console.log(arr);
// console.log(arr.length);
// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);
// console.log(arr[4]);
// console.log(arr[5]);
// console.log(arr.toString());
// console.log(arr.join(" and "))

// let a = [1,5,3,6,7]
// a.pop();
// console.log(a);
// a.push(150);
// console.log(a);
// a.push("Harry")
// console.log(a)
// a.shift()
// console.log(a)
// a.unshift("Jack")
// console.log(a)
// console.log(delete a[6])
// console.log(a)
// console.log(a.length)
 

// let numbers = [1, 2, 6, 12, 45, 95]
// console.log(numbers.splice(1,2))
// numbers.splice(222,333,444)
// a = [222, 333, 444, 555]


// for (let index = 0; index < a.length; index++) {
//     const element = a[index];
//     console.log(element)
// }


// a.forEach((value, index, arr)=> {
//     console.log(value, index, arr)
// });

// let obj = {
//     a:1,
//     b:3,
//     c:8
// }
// for (const element of a) {
//     console.log(element)
// }



let arr = [1, 8, 6, 11,]
// let newArr = []
// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     newArr.push(element**2);
// }

let newArr = arr.map(e=>{
    return e**2
})


const greaterthanseven = (e)=>{
    if (e>7){
        return true
    }
    return false
}

console.log(newArr.filter(greaterthanseven))


let arr2 = [1, 2, 3, 4, 5]
const red = (a, b)=>{
    return a+b
}
console.log(arr2.reduce(red))

console.log(Array.from("Harry"))
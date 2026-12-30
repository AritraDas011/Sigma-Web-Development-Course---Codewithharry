let arr = [10,9,8,7,6,5,4,3,2,1]
total = 1
for (let index = 0; index < arr.length; index++) {
    const element = arr[index];
   total = total*element
}
console.log(total)
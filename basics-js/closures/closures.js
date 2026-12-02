const obj = { a: 5, b: 7, c: 9 };
Object.entries(obj).forEach(([Key,value])=>{
    console.log({Key},{value})
})
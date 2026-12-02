const data = {
    1: 'rohit',
    2: 'rajib',
    3: 'rahul',
    4: 'ram',

}

// { rohit: '1' }
// .map(([key, value])=> [value, key])
const swapped = (realObj) => { 
    const entries = Object.entries(realObj).filter(([key, value]) => {
        if (!value.includes('ra')) return [key, value]
    }).map(([key, val]) => [val, key])
    const swappedObj = Object.fromEntries(entries)
    return swappedObj;
}

console.log(swapped(data) === data)
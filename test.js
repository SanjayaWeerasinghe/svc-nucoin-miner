let createTime = new Date().toLocaleDateString()

// var n = "2020111790900";
// console.log(n.replace(/(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})/, "$1-$2-$3-$4-$5"));

//     var parts = date.split('-', 3);

//     console.log(parts)

//     let date = parts[0]

let parts = createTime.split('-', 3);

let partOneAddition = parts[0] + "" + parts[1] + "" + parts[2]
let uniqueCode = partOneAddition + '-' + 12 + '-' + 23
console.log('1-----', uniqueCode)
console.log('2-----', partOneAddition)
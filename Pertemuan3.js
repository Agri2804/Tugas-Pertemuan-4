//let starArray = ['','','','']

//or (let i = 0; i < starArray.length; i++) {
//console.log(starArray[i])
//}

for (let i = 1; i <= 5; i++) {
  let hasil = "";
  for (let j = 1; j <= i; j++) {
    hasil += "*";
  }
  console.log(hasil);
}
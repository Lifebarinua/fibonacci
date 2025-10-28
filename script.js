// Iterative version (fibs)

function fibs(n) {
  
  if (n === 0) return [];
  if (n === 1) return [0];

  
  let num = [0, 1];


  for (let i = 2; i < n; i++) {
    num.push(num[i - 1] + num[i - 2]);
  }

  return num;
}


console.log(fibs(8)); // [0, 1, 1, 2, 3, 5, 8, 13]




// Recursive version (fibsRec)

function fibsRec(n) {
  
  console.log("This was printed recursively");

  if (n === 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  
  const numb = fibsRec(n - 1);
  return [...numb, numb[numb.length - 1] + numb[numb.length - 2]];
}


console.log(fibsRec(8)); // [0, 1, 1, 2, 3, 5, 8, 13]

// The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, 
// such that each number is the sum of the two preceding ones, starting from 0 and 1. That is,
// F(0) = 0, F(1) = 1
// F(n) = F(n - 1) + F(n - 2), for n > 1.
// Given n, calculate F(n).
function Fibonacci(n){
    if (n === 0) return 0;
    if (n === 1) return 1;
    let fib1=0
    let fib2=1
    let new_fib=0
    for (let i=2; i<=n; i++) {
        new_fib=fib2+fib1
        fib1=fib2
        fib2=new_fib
    }
    return new_fib;
}
console.log(Fibonacci(n = 2))
console.log(Fibonacci(n = 3))
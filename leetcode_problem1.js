// You are climbing a staircase. It takes n steps to reach the top.
// Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?
function climbStairs(n){
    if (n<=2) return n; 
    let oneStepBefore=2
    let twoStepsBefore=1
    let allWays=0
    for (let i=3; i<=n; i++) {
        allWays = oneStepBefore+twoStepsBefore
        twoStepsBefore=oneStepBefore
        oneStepBefore=allWays
    }
    return allWays;
}

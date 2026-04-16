
//function sayHello(){
//console.log("Hello, from Node Jsn")
//}
//sayHello();
//const amount = 9
//if(amount < 10){
  //  console.log('small number')
//}
//else{
  //  console.log('large number')
//}
//console.log(`hey it's my first node app !!`)


{/*const amount = 9
if(amount < 10){
    console.log('small number')
}
else{
    console.log('large number')
}
console.log(`hey it's my first node app !!`)*/}
//console.log(__dirname)
//setInterval(()=>{
  //  console.log('hello world')
//},1000)
//Modules
//commonJs,everyfiled is module (bydefault)
// Modules - Encapsulated Code (only share minimum)
//const secret = 'SUPER SECRET'
//const john  =  'john'
//const peter = 'petter'
//const sayHi = (name)=>{
  //  console.log(`hello there ${name}`)
//}
{/*const names = require('./4-names');
const sayHi = require('./5-utils');
const data = require('./6-alternative-flavors');
require('./7-mind-grenade')
console.log(data);
//console.log(names)
//console.log(sayHi)
sayHi('susan')
//sayHi(john)it is not working
//sayHi(peter)
sayHi(names.john)
sayHi(names.peter)*/}
const os = require('os')
// info about current user
const user = os.userInfo()
console.log(user)
//method returns the system uptime in seconds
console.log(`The System Uptime is ${os.uptime()} seconds`);
const currentOS = {
  name:os.type(),
  release:os.release(),
  totalMem:os.totalmem(),
  freeMem:os.freemem(),
}
console.log(currentOS)
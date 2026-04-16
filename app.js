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
{/*const os = require('os')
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
console.log(currentOS)*/}
{/*const path = require('path')
console.log(path.sep)
const filePath = path.join('/content/','subfolder','test.txt')
console.log(filePath)
const base = path.basename(filePath)
console.log(base)
const absolute = path.resolve(__dirname,'content','subfolder','test.txt');
console.log(absolute)*/}
{/*const path = require('path')
console.log(path.sep)
const filePath = path.join('/content','subfolder','test.txt')
console.log(filePath)
const base = path.basename(filePath)
console.log(base)
const absolute = path.resolve(__dirname,'content','subfolder','test.txt')
console.log(absolute)*/}
{/*const {readFile, writeFile } = require('fs')
console.log('start')
readFile('./content/subfolder/first.txt','utf8',(err,result)=>{
  if(err){
    console.log(err)
    return
  }
  const first = result;
  readFile('./content/subfolder.txt','utf8',(err,result)=>{
    if(err){
      console.log(err)
      return
    }
  })
  const second = result
  writeFile('/content/subfolder/result-async.txt',
    `Here is the result : ${first},${second}`
    ,(err,result)=>{
      if(err){
        console.log(err)
        return
      }
      //console.log(result)
      console.log('done with this task')
    }
  )
}
)
}*/}
//npm - global command, comes with node
//npm --version
//local dependency - use it in any project
// npm i <packageName>
// global dependency - use it in any project
//npm install -g <packageName>
//sudo npm install -g <packageName> (mac)
//package.json - manifest file (stores important info about project/package)'
//manual approach(create package.json in the root, create properties etc)
//npm init(step by step,press enter to skip)
//npm init -y (everything default)
const _ = require('lodash')
const items = [1,[2,[3,[4]]]]
const newItems = _.flattenDeep(items);
console.log(newItems)
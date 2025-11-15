
const froyoFlavor = prompt("enter a froyo flavor separated by commas");


const flavors = froyoFlavor.split(",");

const flavorCount = (flavorsArr) =>{
  let myFlavor = {}
  for (i = 0 ; i < flavorsArr.length;i++){
    if (myFlavor[flavors[i]]){
  myFlavor[flavors[i]] += 1;
}else{
  myFlavor[flavors[i]] = 1;
}
  }
  return myFlavor

}
console.log(flavorCount(flavors))
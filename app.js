


let a =(prompt( "enter your age" ));
if ( a<= 13 ){
    console.log( "chlid");
} else if ( a >= 13 && a<= 19 ){
    console.log("teen ager");

}else{
      console.log( "adult");
    
}



let b =(prompt("enter a number" ));
if ( b % 2===0 && b % 3===0){
    console.log("Divisible by both");
    
}else{
    console.log("Not divisible by both");
    
}

let d = prompt("enter a number")
console.log(b % 2===0  && b % 3===0 ? "Divisible by both" : "Not divisible by both"  );

let password = prompt( "enter a password ");

if( password === "saylani123"){
    console.log("access granted");
    
}else{
    console.log("access denied");
    
}

let first = prompt("enter first number ")
let second = prompt("enter second number")

if ( first> second  ){
      console.log(first,"is greater")
       
}else{
console.log(second,"is greater ");

}

let fruit=[ "apple", "mango","banana"];{
fruit.push( "peach")
console.log(fruit)
}

let cities = [ "karachi","islamabad","lahore","pindi"];
cities.shift()
console.log( cities)

let num =[10,20,30,40,50];
num.splice(2,1)
console.log(num);

let numbers = [ 100,200,300,400,500];
console.log(numbers.slice(1,4));

let marks1 = +prompt("enter you english marks");
let marks2 = +prompt("enter you maths marks");
let marks3 = +prompt("enter you computer marks");
let all = [marks1+marks2+marks3];
let avg = all/3;
alert("total:" + all+ "average:"+ avg);

let seasons = prompt( "enter any month number");
if(seasons == 12 || seasons == 11 || seasons ==1 || seasons == 2){
    alert("winter");
}else if( seasons == 3 || seasons == 5 || seasons==4 ){
    alert("spring");
}else if ( seasons == 6 || seasons == 8 || seasons== 7){
    alert( "summer")
}else if ( seasons == 9 || seasons == 10){
    alert("autumn")
}else{
    alert( "not found")
}

for ( let i =  2 ; i<=20; ){
    console.log(i*2);
}

let name=["ali","sara","ahmed","ayesha"];
for(let a = name; a <= name.length ; a++);{
console.log(name );
}


let table= prompt("enter a number which can be multiply with 10");
alert(table*10);


let cal = [2,4,6,8,10];

for ( let b = cal; b< b.length; a++) ;
let h= cal;
console.log(b);

let name2= prompt("enter a name");
if ( name2== "alice" || name2 == "bob"){
    console.log("wellcome");
} else {
    console.log("you are not authorized");
  
}


let c = prompt("enter a number");
if( c% 2==0 ) {
    console.log("positive even");
    
}else{
    console.log("negative number");
    
}

let fruit2=["apple", "cherry","date","elderberry" ]
fruit2.splice(2,0 ,"mango");
console.log(fruit2);


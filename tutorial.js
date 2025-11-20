// variable waa weel wax lagu geedsado

//let x = 2
//x = 4
//console.log(x)

//let firstName = 'Ahmed'
//console.log(firstName)

//let x = 5
//let b = 10
//let j = x+b
//console.log(j)


//let x = 5 + 6 + 10
//console.log(x)

//let x = 5 * (10 + 2)
//console.log(x)

//let x = 8
//x **= 5
//console.log(x)

// matual haraa %

//let x = 11 % 2
//console.log(x)

// incrupment waxa laga wadaa badi xisabta wax badan ka dhig ++
//let x = 2
//x++
//console.log(x)

// concantenate waxa laga wadaa isku dhaji 
//let firstName = "Ahmed"
//let lastName = "Ali"
//let favSubject = "computer science"
//let hobby = "videos"

//let story = "Hi, my name is " + 
//firstName + " " + lastName + " my favorite subject is " + favSubject + " i enjoy doing " + hobby

//console.log(story)

//comparison waxa waxe is bar bar dhig

11 < 12 // < less than calamadan we ka yar tahay waye
10 > 5 // > greater than calamadan we ka wen thy waye
//>= greater than equal kaweyn yahay ama la egyhy
//<= less than equal kayar tahay ama la egthy
5 == 5 //  equal labo == waxa waye we isla eg yihiin
5 != 6 // != not equal calamadan mala mid ahan waye
5 === 5 // === equal (type iyo value) calamadan woxo ka hadlaa labada tiro isku mid miyaa
// !== not equal (type iyo value)
// ?= ternary


// conditional (ternary) operator, if statement

//let age = 15
//let abdi = (age >= 15) ? "ninwayn" : "ninyar"
//console.log(abdi)


//let age = 13
//let Ahmed = (age >= 9) ? "ninyar" : "ninwayn"
//console.log(Ahmed)


//logical operator waxa lo qebiyaa 2 oo ah and ama or
// and waxaa waye labadod inee sax yihiin
// or waxaa waye mid kamid eh inoo saxan yahay ||

//if((10 == 10) && (5 ==5)){
  //  console.log("waa sax")
//}else{
    //console.log("waa qalad")
//}

//if((10 == 10) && (5==6)){
    //console.log("waa salx")
//}else{
    //console.log("waa qalad")
//}


//if((6 == 6) || (5 ==4)){
    //console.log("waa sax")
//}else{
    //console.log("waa qalad")
//}




//functions

// group of code 

//function sum(num1, num2, num3){
    //return num1 + num2 - num3
//}
//console.log(sum(2, 5, 3))


//function sum(num1, num2, num3, num4){
    //return num1 + num2 + num3 + num4
//}
//console.log(sum(46, 21, 60, 102))
//console.log(sum(40, 200, 50, 100))


// global scope and function scope

//3 types of function

// 1 function toUpper(text){
   // return text.toUpperCase()
//}

// 2 const toUpper = function(text){
   //return text.toUpperCase()
//}

// 3 const toUpper = (text) =>{
    //text.toUpperCase()
    //}


//let name = 'ahmed ali'
//function toUpper(text){
    //return text.toUpperCase();
//}
//console.log(toUpper(name))

//let name = 'ahmed ali'
//let myFriend = "mohamed abdi"
//function toUpper(text){
    //return text.toUpperCase()
//}
//console.log(toUpper(name))
//console.log(toUpper(myFriend))

// cashirka 7aad
// date types

//Number: 1, 2, 3, 4, -1 wa markii nambaro la isticmalaayo
//string: "Ahmed ali", "Gaari" waa markii xarfo la isticmaalayo
//Boolean: true or false sax iyo qalad
//null: Absent of object value waxba mahin
//undefined: let name;  markii an waxbo lasharixin

//objects

//object = keys and values = properties
// this = object aan ku jirno ayuu tilmamayaa

//Eample 1

//let hotel ={
    //name: "Hilton",
    //rooms: 50,
    //booked: 25,
    //checkAvailability: function (){
        //return this.rooms - this.booked;
    //}
//}
//hotel.name = "Ramanda";
//let availabilityRooms = hotel.checkAvailability()
//console.log(availabilityRooms)
//console.log(hotel.name)

//Exmple 2

//let hotel ={
    //name: "silver",
    //rooms: 40,
    //booked: 20,
    //checkAvailability: function(){
        //return this.rooms - this.booked;
    //}
//}
//let availabilityRooms = hotel.checkAvailability()
//console.log(availabilityRooms)

//Example 3
//let hotel ={
    //name: "africa",
    //rooms: 60,
    //booked: 30,
    //checkAvailability: function(){
        //return this.rooms - this.booked;
    //}
//}
//let availabilityRooms = hotel.checkAvailability()
//console.log(availabilityRooms)

// example function 1
//function Hotel(name, rooms, booked) {
    //this.name = name
    //this.rooms = rooms
    //this.booked = booked
    //this.checkAvailability = function() {
        //return this.rooms - this.booked
    //}
//}
//let Hilton = new Hotel ("hilton", 200, 20)
//let Ramanda = new Hotel("Ramada", 100, 50)
//console.log(Ramanda.checkAvailability())

// exmple function 2

//function Hotel(name, rooms, booked) {
    //this.name = name
    //this.rooms = rooms
    //this.booked = booked
    //this.checkAvailability = function() {
        //return this.rooms - this.booked
    //}
//}
//let Elit = new Hotel("Elit", 300, 200)
//console.log(Elit.checkAvailability())

//example 3
//function Hotel(name, rooms, booked){
    //this.name = name
    //this.rooms = rooms
    //this.booked = booked
    //this.checkAvailability = function(){
        //return this.rooms - this.booked
    //}
//}
//let Peace = new Hotel("Peace", 400, 350)
//console.log(Peace.checkAvailability())

// cashirka 8aad
//Array = xarfo ama list(object) weye ama wxyaalo isku jiro waye[]

//Arrey wxay kabilawdaan o, zero index

//let car = ["toyota", "ford", "BMW", "truck"]
//markaa rabtid inaa mabur kale kubadashid mid kamid eh
//car[2] = "jeep"
//console.log(car[0])
//console.log(car[1])
//console.log(car[2])
//console.log(car[2])
//console.log(car)


//example 2

//let mobile =["samsung", "iphone", "tecno", "itel"]
//console.log(mobile[1])
//console.log(mobile[0])
//console.log(mobile)

//example 3

// Arrey methods

//let food =["bariis", "baasto", "canjeelo"]
//console.log(food.length)

// length wxoo kahadla inta xabo oo aad hestid oo isku kadara

// example 4
//let house =["qol", "jiko", "barando","daarada"]
//console.log(house.length)
//let last = house[house.length -1]
//let newLength = house.push("macuun")
//console.log(last)
//console.log(house)
// push waxaa waye mid cusub ku dar
//pop waxaa waye mid kabixi mesha




//cashirka 15aad

//ARRAY METHOD - MAP, .FILTER, REDUCE

//Advanced Array methods waxaan baran donnaa .map(), .filter(), .reduce()
// .map(), .filter(), .reduce() waxay soceliyaa array cusub ayagon badalin tihore.
//JSON(Js object natation) ayaa hubineeso inaan array methods naqaano.
//Array waa object special ah.
//Array methods aad ubadan ayaa jiro(Array()firi)

const countries = [
    { "country": "somalia", "population": 14742523, "city": "mogadishu" },
    { "country": "south Africa", "population": 56717156, "city": "pretoria" },
    { "country": "Tanzania", "population": 57310019,"city": "Dodoma" },
    { "country": "Turker", "population": 80745020, "city": "Ankara" },
    { "country": "kenya", "population": 49699862, "city": "nairobi" },
    { "country": "Ethiopia", "population": 104957438, "city": "Addis Abeba" },
    { "country": "unated state", "population": 324459463, "city": "washington" },
    { "country": "Unated Kingdom", "population": 66181585, "city": "london" },
    { "country": "canada", "population": 36624199, "city": "ottawa" },
]

//const counrtyCity = countries.map((newArray) => {
    //return { "country": newArray.country, "city": newArray.city }
//})

//console.log(counrtyCity)


// filter

//const mostPop = countries.filter((pops) => {
    //return pops.population >= 70000000;
//})

//console.log(mostPop)


// Reduce wxee ka hadlee dadka populationko dhan isku sowada dar

const allPops = countries.reduce((total, pop) => {
    return total += pop.population;
}, 0)

console.log(allPops)
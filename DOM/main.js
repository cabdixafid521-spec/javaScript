// selecting the dom



/*

by id #ud
by classname .class
by tagname h1, p.
*/


//let element = document.querySelector("h1")
//let element2 = document.querySelector("#element2")
//let element3 = document.querySelector(".element3")

//console.log(element)
//console.log(element2)
//console.log(element3)



//cashirka 23aad

//let newElement = document.createElement("p")

// side pragrafkan qoral ugu dhax qori karnaa
//let newContent = document.createTextNode("welcome to the new element")
//newElement.append(newContent)
// sidee elementiga ugu so dhax darenaa pageka welcome to the new element

//let main = document.querySelector("#main")
//main.append(newElement)
//console.log(newElement)



// cashirka 24aad htmlka waluso qoray wxana loga shaqenaa jska

//let div = document.querySelector("div")
//div.classList.add("success")
//div.classList.add("error")
//div.classList.remove("error")

//let p = document.querySelector("P");

//p.style.fontSize = "25px";

//div.style.border = "1px solid #3333";



// cashirka 25aad

// example 1

//let button = document.querySelector("button")

//button.addEventListener("click", () => {
    //console.log("clicked")
//})



//let button = document.querySelector("button")

//button.addEventListener("mouseover", () =>{        // mouseover wxa waye marka mouseka dulkesid wo is badalaa
    //document.body.style = "background: #434344";
//})

//button.addEventListener("mouseleave", () =>{
    //document.body.style = "background: #446466";
//})


// cashirka 26aad

// excample 1

// keyupka qoralka mesha kore oo ku dhax qoraa
// keydown kana qoralka wxoo kasobaxaa consoleka hose

//let typing = document.querySelector("#typing")
//let clone = document.querySelector("#clone")

//typing.addEventListener("keyup", () =>{
    //clone.innerHTML = typing.value
//})


// example 2

//let typing = document.querySelector("#typing")
//let clone = document.querySelector("#clone")

//typing.addEventListener("keyup", (event) =>{
    //if(event.key == "b"){
        //document.body.style = "background: skyblue";
    //}
//})

//example 3

let typing = document.querySelector("#typing")
let clone = document.querySelector("#clone")

typing.addEventListener("keyup", (event) =>{
    if(event.key == "c"){
        document.body.style = "background: yellow";
    }
})
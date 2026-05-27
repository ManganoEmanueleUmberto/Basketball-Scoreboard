let homePoints = document.getElementById("home-points")
let guestPoints = document.getElementById("guest-points")
let homeContainer = document.getElementById("home-title")
let guestContainer = document.getElementById("guest-title")
console.log(homeContainer)
function add1PointHome(){
    points = parseInt(homePoints.textContent) + 1
    homePoints.textContent = points
    oppPoints= parseInt(guestPoints.textContent)
    console.log(points, guestPoints)
    if (points > oppPoints){
        homeContainer.style["background-color"] = "red"
        guestContainer.style["background-color"] = "transparent"
        
    }
         
    }
function add2PointHome(){
    points = parseInt(homePoints.textContent) + 2
    homePoints.textContent = points
    oppPoints= parseInt(guestPoints.textContent)
    if (points > oppPoints){
        homeContainer.style["background-color"] = "red"
        guestContainer.style["background-color"] = "transparent"
        
    }
    }
function add3PointHome(){
    points = parseInt(homePoints.textContent) + 3
    homePoints.textContent = points
    oppPoints= parseInt(guestPoints.textContent)
    if (points > oppPoints){
        homeContainer.style["background-color"] = "red"
        guestContainer.style["background-color"] = "transparent"
        
    }
    }    
    
 function add1PointGuest(){
    points = parseInt(guestPoints.textContent) + 1
    guestPoints.textContent = points
    oppPoints= parseInt(homePoints.textContent)
    if (points > oppPoints){
        guestContainer.style["background-color"] = "red"
        homeContainer.style["background-color"] = "transparent"
    }
    }
function add2PointGuest(){
    points = parseInt(guestPoints.textContent) + 2
    guestPoints.textContent = points
    oppPoints= parseInt(homePoints.textContent)
    if (points > oppPoints){
        guestContainer.style["background-color"] = "red"
        homeContainer.style["background-color"] = "transparent"
    }
    }
function add3PointGuest(){
    points = parseInt(guestPoints.textContent) + 3
    guestPoints.textContent = points
    oppPoints= parseInt(homePoints.textContent)
    if (points > oppPoints){
        guestContainer.style["background-color"] = "red"
        homeContainer.style["background-color"] = "transparent"
    }
    }    
function gameReset(){
    guestPoints.textContent = 0
    homePoints.textContent = 0
    homeContainer.style["background-color"] = "transparent"
    guestContainer.style["background-color"] = "transparent"
    
}
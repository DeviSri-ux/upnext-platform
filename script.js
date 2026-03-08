const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function(){

let filter = searchInput.value.toLowerCase();

let events = document.querySelectorAll(".event-card");

events.forEach(function(event){

let title = event.querySelector(".event-title").textContent.toLowerCase();

if(title.includes(filter)){
event.style.display = "block";
}
else{
event.style.display = "none";
}

});

});
function openForm(eventName){

document.getElementById("registrationForm").style.display="block"

document.getElementById("eventTitle").innerText = eventName

}

function closeForm(){

document.getElementById("registrationForm").style.display="none"

}

function submitRegistration(){

let name = document.getElementById("studentName").value

if(name === ""){
alert("Please enter your name")
return
}

alert("Registration successful!")

document.getElementById("registrationForm").style.display="none"

}
function startCountdown(){

let eventDate = new Date("May 25, 2026 10:00:00").getTime()

let timer = setInterval(function(){

let now = new Date().getTime()

let distance = eventDate - now

let days = Math.floor(distance / (1000 * 60 * 60 * 24))

let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))

document.getElementById("countdown1").innerHTML =
"Starts in " + days + "d " + hours + "h " + minutes + "m"

},1000)

}

startCountdown()
function toggleDarkMode(){

document.body.classList.toggle("dark")

}
function filterEvents(){

let category = document.getElementById("categoryFilter").value

let events = document.querySelectorAll(".event-card")

events.forEach(function(event){

if(category === "all"){
event.style.display="block"
}
else if(event.classList.contains(category)){
event.style.display="block"
}
else{
event.style.display="none"
}

})

}
function openForm(eventName){

document.getElementById("registrationForm").style.display = "block"

document.getElementById("eventName").innerText = eventName

}

function closeForm(){

document.getElementById("registrationForm").style.display = "none"

}

function submitRegistration(){

let name = document.getElementById("studentName").value
let email = document.getElementById("studentEmail").value
let event = document.getElementById("eventName").innerText

let registrations = JSON.parse(localStorage.getItem("registrations")) || []

registrations.push({name,email,event})

localStorage.setItem("registrations",JSON.stringify(registrations))

alert("Registration Saved!")

closeForm()

}
function loadRegistrations(){

let registrations = JSON.parse(localStorage.getItem("registrations")) || []

let container = document.getElementById("myEvents")

registrations.forEach(function(reg){

let div = document.createElement("div")

div.innerHTML = reg.name + " registered for " + reg.event

container.appendChild(div)

})

}

loadRegistrations()
function addEvent(){

let title = document.getElementById("eventTitle").value
let date = document.getElementById("eventDate").value

let events = JSON.parse(localStorage.getItem("events")) || []

events.push({title,date})

localStorage.setItem("events",JSON.stringify(events))

alert("Event Added!")

}
function showNotification(message){

let note = document.createElement("div")

note.innerText = message

note.style.position = "fixed"
note.style.bottom = "20px"
note.style.right = "20px"
note.style.background = "#4CAF50"
note.style.color = "white"
note.style.padding = "10px"

document.body.appendChild(note)

setTimeout(function(){

note.remove()

},3000)

}
showNotification("Registration Successful!")
function signup(){

let email = document.getElementById("newEmail").value
let password = document.getElementById("newPassword").value

let users = JSON.parse(localStorage.getItem("users")) || []

users.push({email,password})

localStorage.setItem("users",JSON.stringify(users))

alert("Signup successful!")

}

function login(){

let email = document.getElementById("email").value
let password = document.getElementById("password").value

let users = JSON.parse(localStorage.getItem("users")) || []

let found = users.find(user => user.email === email && user.password === password)

if(found){

alert("Login successful!")

window.location.href="dashboard.html"

}
else{

alert("Invalid login")

}

}
function showUser(){

let email = document.getElementById("email")?.value

document.getElementById("welcomeUser").innerText =
"Welcome to UpNext Platform"

}

showUser()
function generateCertificate(){

let name = prompt("Enter your name for certificate")

let certificate = "Certificate of Participation\n\nThis certifies that "+name+" participated in UpNext Event"

let blob = new Blob([certificate],{type:"text/plain"})

let link = document.createElement("a")

link.href = URL.createObjectURL(blob)

link.download="certificate.txt"

link.click()

}
var firebaseConfig = {

apiKey: "YOUR_API_KEY",
authDomain: "YOUR_PROJECT.firebaseapp.com",
projectId: "YOUR_PROJECT"

};

firebase.initializeApp(firebaseConfig);

var db = firebase.firestore();
db.collection("events").add({

title: title,
date: date

})
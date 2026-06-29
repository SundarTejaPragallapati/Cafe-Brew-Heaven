// Filter Menu

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".menu-card");

filters.forEach(button=>{

button.addEventListener("click",()=>{

filters.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

const value = button.getAttribute("data-filter");

cards.forEach(card=>{

if(value=="all"){

card.style.display="block";

}

else{

if(card.classList.contains(value)){

card.style.display="block";

}

else{

card.style.display="none";

}

}

});

});

});

// Search

const input=document.getElementById("searchInput");

input.addEventListener("keyup",()=>{

const search=input.value.toLowerCase();

cards.forEach(card=>{

const text=card.innerText.toLowerCase();

if(text.includes(search)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

// Menu interactions are handled in the shared site script.
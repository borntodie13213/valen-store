const { act } = require("react")

const prevButton = document.getElementById('prev')
const nextButton = document.getElementById('next')
const items = document.querySelectorAll('.item')
const dots = document.querySelectorAll('.dots')
const numberIndicator = document.querySelector('.numbers')
const list = document.querySelector('.list')

let active = 0;
const total = items.length;
let timer;



function update(direction) {

    document.querySelector('.item.active').classList.remove('active')
    document.querySelector('.dot.active').classList.remove('active')

    if(direction > 0){
        active = active + 1

        if(active === total){
            active = 0
        }
    } 
    
    
    
    else if(direction < 0){

    }


}


prevButton.addEventListener('click',() => {
    update(-1)
})


nextButton.addEventListener('click',() => {
    update(1)
})
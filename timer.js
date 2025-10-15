let startbutton =document.getElementById('start-btn');
let stopbutton = document.getElementById('pouse-btn');
let count=document.getElementById('counter')

count.innerHTML=0

let timeinterval;

startbutton.addEventListener('click',()=>{
    timeinterval= setInterval(() => {
        count.innerHTML++
        count.style.color='green'
    },1000)
})
    



stopbutton.addEventListener('click',()=>{
    setTimeout(() => {
        clearInterval(timeinterval)
        count.style.color='red'

    },1000)
})
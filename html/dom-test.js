const mydiv = document.getElementById('my-div');
console.log(mydiv.textContent);

const sample = document.getElementById('text')
const btn = document.getElementById('btn');
btn.addEventListener('dblclick' , ()=>{
    alert('Button clicked!');
})

btn.addEventListener('click' , ()=>{
   sample.innerHTML = "Hello You clicked the button";
})
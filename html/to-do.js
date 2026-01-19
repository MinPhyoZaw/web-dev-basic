const button = document.getElementById('add');
const list = document.getElementById('list');
const input = document.getElementById('task');

button.addEventListener('click' , ()=>{
    const li = document.createElement('li');

    const text = document.createElement('span');
    text.innerText = input.value;

    const doneBtn = document.createElement('button');
    doneBtn.innerText = "Done" ;

    const deletBtn = document.createElement('button');
    deletBtn.innerText = 'Delete';

    doneBtn.addEventListener('click' , ()=>{
      text.style.textDecoration = 'line-through';
    });

    deletBtn.addEventListener('click',()=>{
        li.remove();
    })
    
    li.appendChild(text);
    li.appendChild(doneBtn);
    li.appendChild(deletBtn);

    list.appendChild(li);

    input.value = '';

})
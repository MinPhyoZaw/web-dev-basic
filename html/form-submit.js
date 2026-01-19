const form = document.querySelector('#loginForm');
const message = document.querySelector('#msg');

form.addEventListener('submit' , (e)=>{
    e.preventDefault();

    const username = document.querySelector('#username').value;
    const password = document.querySelector('#password').value;

    if(username === '' || password === ''){
        message.textContent = 'All fields are required';
        message.style.color = 'red';
    }else{
        message.textContent =  `Welcome , ${username}`;
        message.style.color = 'lightgreen';
    }

   

})
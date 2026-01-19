const msgBtn = document.getElementsByClassName('msg-btn');

for(let i = 0 ; i < msgBtn.length; i ++){
    msgBtn[i].addEventListener('click' , function(){
        alert(`You clicked the ${msgBtn[i].innerText}`);
    })
}
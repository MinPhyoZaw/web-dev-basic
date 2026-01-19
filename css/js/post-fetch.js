fetch('https://jsonplaceholder.org/posts')
.then(response =>{
    if(!response.ok){
        throw new Error('Network response was not ok');
    }
    return response.json();
})
.then(post => post.filter(post_cate=>post_cate.category === 'hiphop'))
.then(data => console.log(data))
.catch(error => console.error(error));
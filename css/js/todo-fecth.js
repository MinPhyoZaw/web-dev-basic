fetch('https://jsonplaceholder.org/users')
    .then(response => response.json())
    .then(c_name => c_name.map(c_name => c_name.company.name))

    .then(data=> console.log(data))
    .catch(error => {console.error(error)}
    )

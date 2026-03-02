const user = () =>{
    const url = "https://jsonplaceholder.typicode.com/users";
    fetch(url).then(rec => rec.json())
    .then(data => disply(data))
}




const disply = (post) => {
    const divContainer = document.getElementById("div-container")
    divContainer.innerHTML = "";

    post.forEach(item => {
        const postDiv = document.createElement("div")
        postDiv.innerHTML = `
        <div class="cards">
            <h2>Name : ${item.name}</h2>
            <p>User Name : ${item.username} </p>
            <p>Email : ${item.email}</p>
            <p>Phone : ${item.phone}</p>
            <p>Website : ${item.website}</p>
        </div>`
        divContainer.appendChild(postDiv)
        
    });
}
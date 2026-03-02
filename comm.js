const comment = () => {
    const url = "https://jsonplaceholder.typicode.com/comments"
    fetch(url).then(rec => rec.json())
    .then(data => display(data))
}



const display = (post) => {
    const divSection = document.getElementById("div-section")
    divSection.innerHTML = "";

    post.forEach(item => {
        const makeDive = document.createElement("div")
        makeDive.innerHTML = `
        <div class="comments">
            <h2>Name : ${item.name}</h2>
            <p>Email : ${item.email} </p>
            <p>Body : ${item.body}</p>
        </div>`
        
        divSection.append(makeDive)
    });
}

comment()

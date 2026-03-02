
const loadData = () =>  fetch('https://jsonplaceholder.typicode.com/todos/1')
.then((res) => 
    res .json())
.then((data) => console.log(data));


const loadPost = () => {
    const url = "https://jsonplaceholder.typicode.com/posts";
    fetch (url)
    .then(rec => rec.json())
    .then(data => displayPost(data))

}

const displayPost = (post) => {
    // for (let i = 0; i < post.length; i++){
    //     console.log(post[i]);
    // }

    // for (let p of post) {
    //     console.log(p);
    // }
    
    const postContainer = document.getElementById("post-container");
    postContainer.innerHTML = "";

    post.forEach(item => {
        // console.log(item.title);
        const cardDiv = document.createElement("div");
        cardDiv.innerHTML =`
        <div id="post-div" >
            <h2>${item.title}</h2>
            <p>${item.body}</p>
        </div>`

        postContainer.appendChild(cardDiv)
        
    });


    
}

loadPost();
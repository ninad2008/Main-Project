window.addEventListener("load", initSlider);

function addPost() {

        const input = document.getElementById("postInput");
        const posts = document.getElementById("posts");

        if (input.value.trim() === "") {
                alert("Write something first!");
                return;
        }

        const newPost = document.createElement("div");
        newPost.classList.add("post");

        newPost.innerHTML = `
<h4>You</h4>
<p>${input.value}</p>
`;

        posts.prepend(newPost);

        input.value = "";
}
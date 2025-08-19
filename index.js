let likes = 0;

document.getElementById("likeBtn").addEventListener("click", function () {
  likes += 1;
  document.getElementById("likeCount").innerText = "Likes: " + likes;
});
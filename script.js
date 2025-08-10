const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const feedEl = document.getElementById("feed-el")

function getPostHtml(post) {
	return `
		<section class="post">
			<header class="post-header row">
				<img class="avatar avatar--another-user" src="${post.avatar}" alt="${post.name} avatar.">
				<div class="another-user-info">
					<h2 class="other-user-name">${post.name}</h2>
					<p class="location">${post.location}</p>
				</div>
			</header>
			<img class="post-img" src="${post.post}" alt="Post by ${post.name}">
			<footer class="post-footer">
				<div class="icons row">
					<i class="fa-regular fa-heart icon"></i>
					<i class="fa-regular fa-comment fa-flip-horizontal icon"></i>
					<i class="fa-regular fa-paper-plane icon"></i>
				</div>
				<p class="likes"><span class="bold">${post.likes.toLocaleString()} likes</span></p>
				<p class="comment"><span class="bold">${post.username}</span> ${post.comment}</p>
			</footer>
		</section>
	`
}

function renderFeed() {
	feedEl.innerHTML = posts.map(getPostHtml).join('')
}

renderFeed()

const links = document.querySelectorAll("nav a")

for (let i = 0; i < links.length; i++) {
  links[i].onclick = function() {
    const id = links[i].getAttribute("data-link")
    document.getElementById(id).scrollIntoView({ behavior: "smooth" })
  }
}
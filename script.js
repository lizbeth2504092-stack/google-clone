const search = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");
const luckyBtn = document.getElementById("luckyBtn");

function buscar() {
    const query = search.value.trim();

    if (query !== "") {
        window.location.href =
            "https://www.google.com/search?q=" +
            encodeURIComponent(query);
    }
}

searchBtn.addEventListener("click", buscar);

luckyBtn.addEventListener("click", buscar);

search.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        buscar();
    }
});
function movie() {
    var filmname = document.getElementById("searchInput").value;
    var apiKey = "dafed750";
    var url = `https://www.omdbapi.com/?t=${filmname}&apikey=${apiKey}`;
    var filmiD = Math.floor(Math.random() * 9999999);
    filmiD = "tt" + filmiD
    console.log(filmiD);
    var urlSearch = `https://www.omdbapi.com/?i=${filmiD}&apikey=${apiKey}`;

    fetch(urlSearch)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            console.log(data.Title);
            console.log(data.Poster);

            const poster = document.getElementById("poster1");
            const name = document.getElementById("name1");

            name.innerHTML = "";
            poster.src = "";

            if (data.Poster === "N/A" || !data.Poster) {
                movie();
                return;
                console.clear();
            }

            name.innerHTML = data.Title;
            poster.src = data.Poster;

            poster.onerror = function () {
                poster.onerror = null;
                movie();
                console.clear();
            }

        });

    fetch(url)
        .then(res => res.json())
        .then(data => {
            // console.log(data)

            if (data.Response === "False") {
                alert("Movie not found");
                document.getElementById("name").innerHTML = "movie not found";
                document.getElementById("release").innerHTML = "";
                document.getElementById("genre").innerHTML = "";
                document.getElementById("plot").innerHTML = "";
                document.getElementById("poster").src = "";
            } else if (filmname.toLowerCase().trim() === data.Title.toLowerCase().trim()) {
                document.getElementById("name").innerHTML = data.Title;
                document.getElementById("release").innerHTML = data.Released;
                document.getElementById("genre").innerHTML = data.Genre;
                document.getElementById("plot").innerHTML = data.Plot;
                document.getElementById("poster").src = data.Poster;
            }
        });
}


document.getElementById("searchInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        movie();
    }
})

document.getElementById("searchBtn").addEventListener("click", () => {
    movie();
});


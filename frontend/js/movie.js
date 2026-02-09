const resultsDiv = 
document.getElementById("results");

document.getElementById("searchbtn").addEventListener("click", async () => {
    const query = document.getElementById("searchInput").value;
    if (!query) {
        alert("TYpe a movie name...");
        return;
    }

    const res = await fetch(` http://www.omdbapi.com/?s=${query}&apikey=304ada04`);
    const data = await res.json();
    resultsDiv.innerHTML = "";

    if (!data.Search) {
        resultsDiv.innerHTML = "<p>NO RESULTS FOUND<P>";
        return;
    }

    data.Search.forEach(movie => {
       const div = document.createElement("div");
        div.className = "movie";
        div.innerHTML= `
        <h3>${movie.Title}</h3>
        <img src="${movie.Poster}" />
        <br/>
        <button onclick="addToWatchlist('${movie.imdbID}', '${movie.Title}', '${movie.Poster}')">Add to Watchlist</button>
        `;

        resultsDiv.appendChild(div);

    });
});

async function addToWatchlist(movieId, title, poster) {
    const userId = "PUT_REAL_USER_ID_HERE";
    const res = await fetch("https://localhost:5000/api/movies" , {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({movieId, title, poster, userId})
    });
    const data = await res.json();
    alert("ADDED SUCCESSFULLY");
}

//untill now did api thing

//here now doing rating thing

const watchlistDiv = document.getElementById("watchlist");
const USER_ID = "PUT_REAL_USER_ID_HERE"
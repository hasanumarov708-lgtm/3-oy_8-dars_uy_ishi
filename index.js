// let API_KEY = 'b971c2f0de8767f08d2bb84160ba24b7'

let API_KEY = 'dcea1fd7b3e65d34387ad6de7ef9cc5e'

let urlTop = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`
let urlPopular = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
let urlUpComing = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`
let append = document.querySelector(".append");
let btns = document.querySelectorAll(".btns");
const title = document.querySelector(".title")
let btn = document.querySelector(".btn")
let movieType = window.localStorage.getItem("movieType")
let currentPage = window.localStorage.getItem("page");

title.textContent = currentPage
btns.forEach(btn => {
    btn.addEventListener("click", () => {
        window.localStorage.setItem("movieType", btn.value)
        window.localStorage.setItem("page", 1)  
        title.textContent = 1
        renderMovies(btn.value)
    })
})



async function renderMovies(movieType, page,search, minValue, maxValue, scoreValue) {
    let url = (movieType == "popular") ? urlPopular : (movieType == "upcoming") ? urlUpComing : urlTop
    url += page ? `&page=${page}` : ''
    let movies = await fetch(url)
    movies = await movies.json()
    movies= search ? movies.results.filter((movie) => {
       return movie.title.toLowerCase().includes(search.toLowerCase())
    }) : movies.results
    movies = minValue ? movies.filter(movie => movie.release_date.split("-")[0] >= minValue) : movies
    movies = maxValue ? movies.filter(movie => movie.release_date.split("-")[0] <= maxValue) : movies
    movies = scoreValue ? movies.filter(movie => movie.vote_average >= scoreValue) : movies
    append.innerHTML = null
    append.innerHTML += movies.map((movie) => {
        return `
        <div class="movie">
                <img src="https://image.tmdb.org/t/p/w500/${movie.backdrop_path}" alt="">
   
               <div class="movie-info">
                   <h3>${movie.title}</h3>
                   <span class="orange">${movie.vote_average}</span>
                </div>
                <span class="date">${movie.release_date}</span> 
                
            </div>
        `
    })

}

function nextButton() {
    let page = Number(title.textContent) + 1
    title.textContent = page
    window.localStorage.setItem("page", page)
    renderMovies(movieType, page)
}
function prevButton() {
    let page = Number(title.textContent)
    if(page>1) page--
    title.textContent = page
    window.localStorage.setItem("page", page)
    renderMovies(movieType, page)
}
btn.addEventListener("click",()=>{
    let searchValue = search.value
    let minValue = min.value
    let maxValue = max.value
    let scoreValue = score.value
    renderMovies(movieType, currentPage ,searchValue, minValue, maxValue, scoreValue)
})

renderMovies(movieType, currentPage)
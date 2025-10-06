const container= document.getElementById('filmContainer')

const renderApiData=(data)=>{

const filmCards= data.map((film)=> {
    const card= document.createElement('div')

    card.classList.add('card')

    card.innerHTML= `
    <img src=${film.poster} class="card-image">
    <div class="card-info">
    <h5 class="card-title">${film.title}</h5>
    <p class="class-text">${film.year}</p>
    <p class="class-text">${film.duration}</p>
    <p class="class-text">${film.genre}</p>
    <p class="class-text">${film.director}</p>
    </div>
    `
    return card
})

filmCards.forEach(card => {
    container.appendChild(card)
});


}

module.exports = renderApiData
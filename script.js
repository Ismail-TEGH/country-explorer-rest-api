 const countriesContainer= document.querySelector('.countries-containers');
fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags,languages,currencies,subregion,tld,borders ')
.then((res)=>res.json())
.then((data)=>{
    data.forEach((country) => {
        console.log( country);
const countryCard= document.createElement('a');
countryCard.classList.add('country-card')
 countryCard.href=`./country.html?name=${country.name.common}`;
countryCard.innerHTML= `
 <div class="card-inner">
                    <img src= "${country.flags.svg} " alt="flag">
                    <div class="card-text">
                        <h3 class="card-title"> ${country.name.common}</h3>
                        <p><b>Population: </b>${country.population.toLocaleString()
}</p>
                        <p><b>Region: </b>${country.region}</p>
                        <p><b>Capital: </b>${country.capital}</p>
                    </div>
                </div>
`;
countriesContainer.append(countryCard);
    });
 
})
const searchInput = document.querySelector('#search');
searchInput.addEventListener('input', (e) => {
    const searchValue = e.target.value.toLowerCase();
    const countryCards = document.querySelectorAll('.country-card');
    
    countryCards.forEach((card) => {
        const countryName = card.querySelector('.card-title').textContent.toLowerCase();
        if (countryName.includes(searchValue)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });

})
const options = document.querySelector('#options');
options.addEventListener('change', (e) => {
    const selectedRegion = e.target.value;
 fetch(`https://restcountries.com/v3.1/region/${selectedRegion}`)
.then((res)=>res.json())
.then((data)=>{
    countriesContainer.innerHTML = ''; // Clear previous results
    data.forEach((country) => {
        console.log( country);
const countryCard= document.createElement('a');
countryCard.classList.add('country-card')
 countryCard.href=`./country.html?name=${country.name.common}`;
countryCard.innerHTML= `
 <div class="card-inner">
                    <img src= "${country.flags.svg} " alt="flag">
                    <div class="card-text">
                        <h3 class="card-title"> ${country.name.common}</h3>
                        <p><b>Population: </b>${country.population.toLocaleString()
}</p>
                        <p><b>Region: </b>${country.region}</p>
                        <p><b>Capital: </b>${country.capital}</p>
                    </div>
                </div>
`;
countriesContainer.append(countryCard);
    });
 
})    
})
const darkModeToggle= document.querySelector('.toggle-dark');
darkModeToggle.addEventListener('click',() => {
 document.body.classList.toggle('dark');
})


 
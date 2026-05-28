
const countryDetails = document.querySelector('.countries-container');
function getNativeName(country) {
  const native = country.name.nativeName;
  const firstKey = Object.keys(native)[0];
  return native[firstKey].common;
}
function getLanguage(country) {
  return Object.values(country.languages); 
}
function getCurrency(country) {
  const currencies = country.currencies;
  const names = Object.values(currencies).map(curr => curr.name);
  return names.join(", ") ; 
}
function renderBorders(borderCodes,borderContainer) {
  

  if (!borderCodes || borderCodes.length === 0) {
    borderContainer.innerHTML += " None";
    return;
  }

  borderCodes.forEach(code => {
    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then(res => res.json())
      .then(data => {
        const countryName = data[0].name.common;
        const link = document.createElement("a");
        link.href = `country.html?name=${encodeURIComponent(countryName)}`;
       
        link.classList.add("border-country");
        link.textContent = countryName; console.log(link);
        borderContainer.append(link);
      }); 
  });
}


 const countryName = new URLSearchParams(window.location.search).get('name');
 const encodedName = encodeURIComponent(countryName);

     fetch(`https://restcountries.com/v3.1/name/${encodedName}?fullText=true`)
     .then((res)=>res.json())
     .then((data)=>{
      data.forEach((country) => {
         console.log(country.name.common);
           const nativeName = getNativeName(country);
           const  language= getLanguage(country);
           const curr = getCurrency(country);
            //  const borderLinks = createBorderLinks(country);
      const box = document.createElement('div');
      box.classList.add('box');
       box.innerHTML = `    
        <button class="Back-btn" onclick="history.back()"> &#8592; Back</button>
        <div class="country-content">
            <div class="country-img">
                <img src="${country.flags.svg} " alt="">
            </div>
            <div>
                <h1 class="country-name"> ${country.name.common}</h1>
                <div class="country-info">
                    <div>
                        <p><b>Native Name: </b>${nativeName} </p>
                        <p><b>Population: </b>${country.population.toLocaleString()}</p>
                        <p><b>Region: </b>${country.region}</p>
                        <p><b>Sub Region: </b>${country.subregion ||"_"}</p>
                        <p><b>Capital: </b>${country.capital}</p>
                    </div>
                    <div>
                        <p><b>Top Level Domain: </b>${country.tld}</p>
                        <p><b>Currencies: </b> ${curr  }</p>
                        <p><b>Languages: </b>${language} </p>
                    </div>
                </div>
                <div class="border-countries">
                <strong>Border Countries: </strong>
               </div>
        </div>
       
</div>
  `;
 countryDetails.append(box);   
       renderBorders(country.borders, box.querySelector(".border-countries")); 
    
})
     })
     
    const darkModeToggle= document.querySelector('.toggle-dark');
    console.log(darkModeToggle);
darkModeToggle.addEventListener('click',() => {
 document.body.classList.toggle('dark');
})

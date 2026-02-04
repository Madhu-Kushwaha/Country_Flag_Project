const countriesContainer = document.querySelector('.countries-container')
const filterByRegion = document.querySelector('.filter-by-region')
const searchInput = document.querySelector('.search-container input')
const themeChanger = document.querySelector('.theme-changer') 

let allCountriesData
fetch('https://restcountries.com/v3.1/all?fields=name,flags,region,population,capital')
    .then((res) => res.json())
    .then((data) => {
        renderCountries(data)
       allCountriesData = data
    })

filterByRegion.addEventListener('change' , (e) => {
    fetch(`https://restcountries.com/v3.1/region/${filterByRegion.value}`)
    .then((res) => res.json())
    .then(renderCountries)
})
function renderCountries(data) {
      countriesContainer.innerHTML = ''
        data.forEach((country) => {
   
            console.log(Object.values(country.name.nativeName)[0]?.common)
            const countryCard = document.createElement('a')
            countryCard.classList.add('country-card')
            countryCard.href = `/country.html?name=${country.name.common}`
            countryCard.innerHTML = `
            <img src="${country.flags.svg}" alt="flag" />
            <div class="card-text">
                <h3 class="card-title">${country.name.common}</h3>
                <p><b>Population: </b>${country.population.toLocaleString('en-IN')}</p>
                <p><b>Region: </b>${country.region}</p>
                <p><b>Capital: </b>${country.capital?.[0]}</p>
                <p><b>Currencies: </b>${country.currencies}</p>
            </div>
    `
            countriesContainer.append(countryCard)
        })
}


searchInput.addEventListener('input', (e) => {
 const filteredCountries = allCountriesData.filter((country) => country.name.common.toLowerCase().includes(e.target.value.toLowerCase()))
  renderCountries(filteredCountries)
})

// // Load saved theme
// if (localStorage.getItem('theme') === 'dark') {
//   document.body.classList.add('dark');
//   themeIcon.className = 'fa-solid fa-sun';
//   themeText.textContent = 'Light Mode';
// }

// Toggle theme
// themeChanger.addEventListener('click', () => {
//     document.body.classList.toggle('dark');
//     const icon = themeChanger.querySelector('i');
//     if (document.body.classList.contains('dark')) {
//         localStorage.setItem('theme', 'dark');
//         icon.className = 'fa-solid fa-sun';
//         themeChanger.innerHTML = '<i class="fa-solid fa-sun"></i>&nbsp;&nbsp;Light Mode';
//     } else {
//         localStorage.setItem('theme', 'light');
//         themeChanger.innerHTML = '<i class="fa-regular fa-moon"></i>&nbsp;&nbsp;Dark Mode';
//     }
// });

themeChanger.addEventListener('click', () => {
  // document.body.classList.toggle('dark')
  //  const icon = themeChanger.querySelector('i');
   if(document.body.classList.toggle('dark')) {
    localStorage.setItem('theme','dark');
    themeChanger.innerHTML = '<i class="fa-solid fa-sun"></i> &nbsp; Light Mode';

   } else {
    localStorage.setItem('theme','light');
    themeChanger.innerHTML = '<i class="fa-solid fa-moon"></i> &nbsp; Dark Mode';
   }
});

    



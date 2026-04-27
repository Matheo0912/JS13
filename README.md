<div align="center">
  <h1 align="center">JS10</h1>
    <h3>
      <a href="#">Lenke til prosjektet </a>
      <!-- https://github.com/roykenvgs/test -->
      <!-- https://github.com/roykenvgs/detertest -->
    </h3>
</div>

## Innholdsfortegnelse

- [Oversikt](#oversikt)
- [Oppgavebeskrivelse](#oppgavebeskrivelse)
- [Bygget med](#bygget-med)
- [Funksjoner](#funksjoner)
- [Hvordan bruke prosjektet](#hvordan-bruke-prosjektet)
- [Prosjektstruktur](#prosjektstruktur)
- [Refleksjon](#refleksjon)
- [Ressurser](#ressurser)
- [Forventet resultat](#forventet-resultat)

## Oversikt
 
Målet er å øve på: JSON og å lage en side som gir deg filmer

API-bruk: Anbefalinger blir generert med å finne en id med math.random, så sjekker den api'en(fetch), så leser den informasjonenen og tar det inn i nettsiden.
For søkeresulatet bør du bruke t for api'en suiden du bare trenger et bilde, og bruk i for flere bilder for anbefalte filmer.
api brukt: `https://www.omdbapi.com/? t/i =${filmname}&apikey=${apiKey}`

UU-tiltak: Enter knapp som virker på searchbaren med å lese functsjonen når du tastter inn enter.
media query: font size 1.6 rem på 500 px og 1.7 på 800 px. bruk text align-center på 500px og align column på 800px.

feilhåndtering: på anbefalinger håndterer den feiler med at hvis det ikke er et bilde eller hvis bilde linken ikke virker regjør den funksjonen til du får et virkende bilde.
på selve søkte filmen så gir den deg rett å slett beskjed at det ikke er film.

utfordringer: å få anbefalinger til å virke med id, prøve å få flere bilder (klarte det ikke: limit reached for free attempts), få feilhåndtering til å virke på anbefalinger.

## Oppgavebeskrivelse

Lag en simpel nettside hvor når du skriver et film navn kommer det opp informasjon filmen.
Du må lese dokumentasjon for å få informasjonen du trenger om api'en (http://www.omdbapi.com/?apikey=[yourkey]&)

## Bygget med

- [HTML](https://www.w3schools.com/html/)
- [CSS](https://www.w3schools.com/css/default.asp)
- [JS](https://www.w3schools.com/js/default.asp)
  - InnerHTML
  - if
  - Fetch

## Hvordan bruke prosjektet

Dette prosjektet er lisensiert under MIT-lisensen. 
(MIT-lisensen tillater fri bruk, kopiering, modifisering og distribusjon av programvare av alle.)

1. **Last ned** prosjektet eller klon repoet:
<!-- Bruk backtick i kodebiter. Dette er backtick, ikke apostrof og gåseøyne -->
   ```
   bash
   git clone https://github.com/Matheo0912
   ```
2. Åpne mappen.
3. Dobbeltklikk på index.html for å åpne siden i nettleseren.
4. Fyll inn skjemaet for å teste layout og funksjon.

## Prosjektstruktur / Mappestruktur

```
.
├── index.html
├── style.css
├── bgimg
├── index.js
├── README.md
```

## Forventet resultat

[Forventet resultat](https://matheo0912.github.io/JS12/) <br>
![bgphoto](https://www.hcr-llc.com/hubfs/bigstock--132452657.jpg')
![api] (https://api.openweathermap.org/data/2.5/weather?q={city name},{country code}&appid={API key}&units=metric)

### Kontakt meg:

[![GitHub Follow Badge](https://img.shields.io/github/followers/roykenvgs?label=follow&style=social)](https://github.com/roykenvgs)

<p align="left">
<a href="#" target="blank"><img align="center" src="https://cdn.jsdelivr.net/npm/simple-icons@3.0.1/icons/linkedin.svg" alt="vikenfylkeskommune" height="30" width="40" /></a>
<a href="mailto:roykenvgs@afk.no" target="blank"><img align="center" src="https://cdn.jsdelivr.net/npm/simple-icons@3.0.1/icons/gmail.svg" alt="mail" height="30" width="40" /></a>
<a href="#" target="blank"><img align="center" src="https://cdn.jsdelivr.net/npm/simple-icons@3.0.1/icons/facebook.svg" alt="Roykenvgs" height="30" width="40" /></a>
<a href="#" target="blank"><img align="center" src="https://cdn.jsdelivr.net/npm/simple-icons@3.0.1/icons/instagram.svg" alt="instagram" height="30" width="40" /></a>
</p>


<p>
Programmer jeg har brukt i prosjektet: <br>
<a href="https://www.w3schools.com/html/" target="_blank">
  <img src="https://iconape.com/wp-content/files/er/371108/svg/371108.svg" alt="html5" width="30" height="30"/>
</a> 
<a href="https://www.w3schools.com/css/" target="_blank">
  <img src="https://iconape.com/wp-content/files/dj/370768/png/370768.png" alt="css3" width="30" height="30"/>
</a> 
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
  <img src="https://iconape.com/wp-content/files/ez/353342/png/javascript-logo.png" alt="javascript" width="30" height="30"/>
</a> 
</p>

### Happy Coding! 😊

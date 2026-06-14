
const form = document.getElementById("finderForm");
const results = document.getElementById("results");
const openAllButton = document.getElementById("openAll");
let currentLinks = [];

const encode = (value) => encodeURIComponent(value.trim());

function buildLinks({ drugName, strength, quantity, zip }) {
  const searchPhrase = `${drugName} ${strength} quantity ${quantity} zip ${zip}`;

  return [
    {name:"GoodRx",url:`https://www.goodrx.com/search?q=${encode(searchPhrase)}`},
    {name:"SingleCare",url:`https://www.google.com/search?q=${encode(`site:singlecare.com ${searchPhrase}`)}`},
    {name:"WellRx",url:`https://www.google.com/search?q=${encode(`site:wellrx.com ${searchPhrase}`)}`},
    {name:"RxSaver",url:`https://www.google.com/search?q=${encode(`site:rxsaver.com ${searchPhrase}`)}`},
    {name:"BuzzRx",url:`https://www.google.com/search?q=${encode(`site:buzzrx.com ${searchPhrase}`)}`},
    {name:"Cost Plus Drugs",url:`https://www.google.com/search?q=${encode(`site:costplusdrugs.com ${searchPhrase}`)}`},
    {name:"ScriptCycle",url:"https://scriptcycle.com"}
  ];
}

function renderLinks(links){
  results.innerHTML = "";
  links.forEach(link=>{
    const card=document.createElement("div");
    card.className="result-card";
    card.innerHTML=`<strong>${link.name}</strong><br><a class="link-button" target="_blank" href="${link.url}">Open</a>`;
    results.appendChild(card);
  });
}

form.addEventListener("submit",(e)=>{
  e.preventDefault();
  const values=Object.fromEntries(new FormData(form).entries());
  currentLinks=buildLinks(values);
  renderLinks(currentLinks);
  openAllButton.disabled=false;
});

openAllButton.addEventListener("click",()=>{
  currentLinks.forEach(link=>window.open(link.url,"_blank"));
});

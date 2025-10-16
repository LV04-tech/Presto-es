fetch('./annunci.json').then( (response)=>response.json()).then( (data)=>{
  data.sort ( (a,b)=> a.price-b.price);
  
  let radioWrapper = document.querySelector('#radioWrapper');
  let cardWrapper= document.querySelector('#card-wrapper')
  function radioCreate(){
    let categories = data.map( (annuncio)=> annuncio.category);
    console.log(categories);
    
    // let uniqueCategories = [];
    // categories.forEach ( (category)=>{
      //   if ( !uniqueCategories.includes (category)) {
    //     uniqueCategories.push (category)
    //   }
    // });
    
    let uniqueCategories = Array.from( new Set(categories));
    
    uniqueCategories.forEach( (category)=>{
      
      let div = document.createElement('div');
      div.classList.add('form-check');
      div.innerHTML= `
       <input class="form-check-input" type="radio" name="categories" id="${category}">
       <label class="form-check-label" for="${category}">
       ${category}
       </label>
    `;
      
      radioWrapper.appendChild(div);
      
    });
    
  }
  radioCreate();
  
  function truncateWord(string){
    if(string.length > 15){
      return string.split(' ')[0] + '...';
    }else{
      return string;
    }
  }
  
  function showCards(array){
    cardWrapper.innerHTML = '';
    array.forEach( (annuncio, i)=>{
      let div = document.createElement('div');
      div.classList.add('card-custom');
      div.innerHTML = `
          <img src= "https://picsum.photos/${300+i}" alt= "immagini casuali" class= "img-fluid img-card"
          <p class="h2" title="${annuncio.name}">${truncateWord(annuncio.name)}</p>
          <p class="h4">${annuncio.category}</p>
          <p class="lead">${annuncio.price} €</p>
     `;
      cardWrapper.appendChild(div);
    });
  }
  showCards(data);
  
  let radioButtons = document.querySelectorAll('.form-check-input');
  function filterByCategory(array){
  //  da tutti i bottoni prendimi la singola categoria  // 
  // la categoria la volgio trovare partendo da tutti i bottoni  e voglio usare il metodo .find() array su questa lista .la condizione che voglio utilizzare e' il bottone che posssiede l'attributo checked. essendo che io l'unico metodo sulla nodelist che posso utilizzare e foreach, ma come abbiamo gia visto e possibile trasformare la nodelist in un array,tramite Array.from. adesso radioButtons e stato trasformato in un array,quindi adesso posso utilizzare il .find()

  let categoria = Array.from(radioButtons).find((button)=>button.checked).id;
 
  

    if(categoria != 'All'){
      let filtered = array.filter( (annuncio)=> annuncio.category == categoria);

      console.log(filtered);
      return filtered;
      
    }else{
     return array;
    }
  }
  
  
  radioButtons.forEach( (button)=>{
    button.addEventListener('click',()=>{
     setPriceInput()
     globalFilter();
    })
  });
  
  let priceInput = document.querySelector('#priceInput');
  let priceValue= document.querySelector('#priceValue');
  
  function setPriceInput(){
    
    
    // dopo aver catturato l'input voglio settare come prorietà max dello stesso il valore più alto tra i price di ogni prodotto.Per farlo avro bisogno di un array che contenga solo i prezzi, a quel punto lo ordino in modo crescente/dcrescente e rendermi il valore che contenga l'elemento con il valore più alto.
    
    let prices = filterByCategory(data).map( (annuncio)=> +annuncio.price );
    prices.sort( (a,b)=> a-b );
    let maxPrice = Math.ceil(prices.pop());
    priceInput.max = maxPrice;
    priceInput.value = maxPrice;
    priceValue.innerHTML = maxPrice;
  }
  setPriceInput();
  
  function filterByPrice(array){
    let filtered = array.filter ( (annuncio) => +annuncio.price <= priceInput.value);
    return filtered;
  }
  
  priceInput.addEventListener( 'input', ()=>{
    priceValue.innerHTML= priceInput.value;
    globalFilter();
  });
  
  let wordInput = document.querySelector('#wordInput');
  function filterByWord (array){
    let filtered = array.filter( (annuncio)=> annuncio.name.toLowerCase().includes(wordInput.value.toLowerCase()) );
    return filtered;
  }
  
  wordInput.addEventListener('input', ()=>{
    globalFilter();
    
  })
  
  // quello di cui abbiamo bisogno e che ad ogni evento scattino tutte e tre le funzioni di filtro ma che non siano applicati tt e tre sull'array data, bensi' siano concatenati ed ognuna filtri il risultato della funzione di filtro precedente.

  function globalFilter(){
    let filteredByCategory= filterByCategory(data);   
    let filteredByPrice= filterByPrice(filteredByCategory);
    let filteredByWord= filterByWord(filteredByPrice);

    showCards(filteredByWord);
  }
});
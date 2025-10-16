let opener = document.querySelector('.opener');
let cube = document.querySelector('.cube');



// 1.Opener register 

let persons = [
  {name: 'Davide', description: 'Videomaker, suono,backstage', url:'./media/attore1.png'},
  {name: 'Igor', description: 'Regista dei film horror', url:'./media/attore2.png'} ,
  {name: 'Matteo', description: 'Organizzatore eventi, pubblicità', url:'./media/attore3.png'},
  {name: 'Emma', description:'Regista delle serie TV', url: './media/attrice4.png'},

];

  persons.forEach((personaggi)=>{
  let div = document.createElement('div');
  div.classList.add('moved');
  div.style.backgroundImage=`url(${personaggi.url})`;
  cube.appendChild(div);
});


let movedDivs = document.querySelectorAll('.moved');

//  variabile d'appoggio 
let check= false;

let flipCard = document.querySelector('.flip-card');

opener.addEventListener('click',()=>{
  if(check == false){
    
    opener.style.transform = 'rotate(90deg)';
    movedDivs.forEach((moved,i)=>{
      let angle = (360*i) / movedDivs.length;
      moved.style.transform =`rotate(${angle}deg)translate(150px) rotate(-${angle}deg)`
    });
    check = true;
  }else{
    check = false;
    opener.style.transform = 'rotate(0deg)';
    movedDivs.forEach((moved,i)=>{
      let angle = (360*i) / movedDivs.length;
      moved.style.transform =`rotate(0deg)translate(0px)`
    });
    flipCard.classList.add('d-none')
  }
  
});

let innerFace = document.querySelector('.inner-face');
let cardName = document.querySelector('#cardName');
let cardDescription = document.querySelector('#cardDescription');



movedDivs.forEach((moved,i)=>{
  moved.addEventListener('click',()=>{
     flipCard.classList.remove('d-none');
    let personaggi = persons[i];
    innerFace.style.backgroundImage =`url(${personaggi.url})`;
    cardName.innerHTML = personaggi.name;
    cardDescription.innerHTML = personaggi.description;
  })
})


let navbar = document.querySelector('#navbar');
let links = document.querySelectorAll('.nav-link');
let logoNavbar = document.querySelector('#logoNavbar');
let ciak = document.querySelector('#ciak');
let check = false;
let collapse = document.querySelector('#collapse');


window.addEventListener('scroll', ()=>{
  let scrolled = window.scrollY;
  if(scrolled > 0){
    navbar.classList.remove('bg-grey')
    navbar.classList.add('bg-sky');
    collapse.classList.remove('bg-grey')
    collapse.classList.add('bg-sky');
    navbar.style.height = '70px';
    links.forEach((link)=>{
      link.style.color ='var(--white)';
    });
    logoNavbar.src = 'http://127.0.0.1:5501/media/movie-w.png';
    ciak.src = 'http://127.0.0.1:5501/media/ciak-sky.png';
    
  }else{
    navbar.classList.add('bg-grey')
    navbar.classList.remove('bg-sky');
    collapse.classList.add('bg-grey')
    collapse.classList.remove('bg-sky');
    navbar.style.height = '140px';
    links.forEach((link)=>{
      link.style.color ='var(--white)';
    });
    logoNavbar.src = 'http://127.0.0.1:5501/media/movie-w.png';
    ciak.src = 'http://127.0.0.1:5501/media/ciak-w.png';
    
  }
});

ciak.addEventListener('click',()=>{
  if(check == false){
    ciak.style.transform = 'rotate(-90deg)';
    check = true;
  }else{
    ciak.style.transform = 'rotate(0deg)';
    check = false;
  }
});

// numeri 

let firstNumber =document.querySelector('#firstNumber');
let secondNumber = document.querySelector('#secondNumber');
let thirdNumber = document.querySelector('#thirdNumber');

let confirm = true;

function createInterval(n, element, time){
  let counter = 0;
  
  let interval = setInterval( ()=>{
    if (counter < n){
      counter++
      element.innerHTML = counter;
    }else{
      console.log('adesso mi fermo');
      clearInterval(interval)
      
    }
    
  },time);
  
  setTimeout(() => {
    confirm = true;
  }, 8000);
}

createInterval(100, firstNumber, 100);
createInterval(200, secondNumber, 50);
createInterval(300, thirdNumber, 20);

let observer = new IntersectionObserver( (entries)=>{
  // entries =[]
  entries.forEach( (entry)=>{
    
    if(entry.isIntersecting && confirm){
      createInterval(100, firstNumber, 100);
      createInterval(300, thirdNumber, 20);
      createInterval(200, secondNumber, 50);
      confirm = false;
    }
    
  });
});

observer.observe(firstNumber);

for(let i=0;i<50;1++){
    // creating a div Element using js
    const confetti=document.createElement('div');
   // adding class to div using js
    confetti.classList.add('confetti');
    confetti.style.left=Math.random()* 100+"vw";
    confetti.style.backgroundColor=`hsl(${Math.random()*360},100%,70%)`
    confetti.style.animationDuration=(Math.random()*2+2)+'s';
    // addding elementtohtml
    document.body.appendChild(confetti);
}
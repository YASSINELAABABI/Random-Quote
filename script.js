const quotes = [
  "Small consistent actions beat occasional big efforts.",
  "Done is often better than perfect.",
  "Curiosity opens more doors than confidence.",
  "Discipline creates freedom.",
  "Learn fast, apply faster.",
  "The first version is allowed to be bad.",
  "Your future is built in ordinary days.",
  "Focus on progress, not speed.",
  "Ask better questions to get better answers.",
  "Confidence grows after action, not before.",
  "Every expert started by not knowing.",
  "Clarity comes from doing.",
  "Keep building even when nobody is watching.",
  "Energy follows purpose.",
  "Simple scales better than complicated.",
  "Consistency compounds quietly.",
  "A good plan today beats a perfect plan tomorrow.",
  "The uncomfortable path often teaches the most.",
  "Success usually looks boring while it's happening.",
  "Stay teachable and keep moving."
];

const usedIndexes = new Set();

const parragraphElement = document.getElementById("quote") ;
const table = document.getElementById("table") ;

function quoteGenerator(){
    if (usedIndexes.size >= quotes.length){
        usedIndexes.clear()
    }
       
    while(true ){
        const randomIndex = Math.floor(Math.random() * quotes.length)

        if(usedIndexes.has(randomIndex)) continue
        
        const quote = quotes[randomIndex]
        parragraphElement.innerHTML =quote
        usedIndexes.add(randomIndex)

        break
    }
        
    
    

}


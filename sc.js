const toggleButton = document.getElementById("toggle-button");
let sectionInput = document.getElementById("section-input");
let setCharacter = document.getElementById("set-character");
let number = document.getElementById("number");
let totalCharacters = document.getElementById("total-character");
let wordCount = document.getElementById("word-count");
let sentenceCount = document.getElementById("sentence-count");
let limitNumber = document.getElementById("limit-number");
let errorMsg = document.querySelector(".error-msg");
let errorInput = document.querySelector(".error-input");
let readingTimeElement = document.getElementById("reading-time");
let excludeSpacesElement = document.getElementById("spaces");

let charLimit = 0;
const wordPerMint = 25;

toggleButton.addEventListener("click",()=>{
    document.documentElement.classList.toggle("dark");
});

setCharacter.addEventListener("input", (event) => {
    if(event.target.checked){
        number.style.display = "inline-block";
    }
    else{
        number.style.display = "none";
        sectionInput.removeAttribute("maxLength");
    }
});

number.addEventListener("input",(event) => {
    charLimit = event.target.value;
    sectionInput.maxLength = charLimit;

    if(sectionInput.value.length > charLimit){
        errorMsg.style.display = "flex";
        // errorInput.style.display = "flex";
        sectionInput.classList.add ("error-input");
        limitNumber.textContent = charLimit;

    }
    else {
        errorMsg.style.display = "none";
        sectionInput.classList.remove ("error-input");
    }
});

sectionInput.addEventListener("input", function(e){
    const value = e.target.value;
    totalCharacters.textContent =  value.length;

    const wordsCount = value.split(" ");
    wordCount.textContent =  wordsCount.length;
    
    const sentenceCounts = value.split(".");
    sentenceCount.textContent =  sentenceCounts.length;

    const readingTime = wordsCount.length/wordPerMint; 
    // console.log(Math.ceil(readingTime));

    readingTimeElement.textContent =  Math.ceil(readingTime);

});

excludeSpacesElement.addEventListener("input", (event)=>{

    const excludeSpaces = sectionInput.value.split("");

    if(event.target.checked){
        const filteredExcludeSpaces = excludeSpaces.filter(function(elem){
            return elem!=" ";
        })
        totalCharacters.textContent =  filteredExcludeSpaces.length;
        
    }
else{
    const filteredExcludeSpaces = excludeSpaces.filter(function(elem){
            return elem!=" ";})
    totalCharacters.textContent =  excludeSpaces.length;
}   
});







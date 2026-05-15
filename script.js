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
const progressBarContainer = document.querySelector(".progress__bars");

let charLimit = 0;
const wordPerMint = 25;
let isExcludeSpaceEnabled = false ;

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

    if(isExcludeSpaceEnabled){
        const excludeSpaces = value.split("");
        const filteredExcludeSpaces = excludeSpaces.filter(function(elem){
        return elem!=" ";
    })
        totalCharacters.textContent =  formatNumber(filteredExcludeSpaces.length);

    }
    else{
        totalCharacters.textContent =  formatNumber(value.length);
    }
    
   
    const wordsCount = value.split(" ");
    const filteredWords = wordsCount.filter(function(word){
        return word!= "";
    });
    wordCount.textContent =  formatNumber(filteredWords.length);
    

    const sentenceCounts = value.split(".");
    const filteredSentence = sentenceCounts.filter(function(sentence){
        return sentence.trim() !== "";
    });
    
    // console.log("filteredSentence",filteredSentence);
    sentenceCount.textContent =  formatNumber(filteredSentence.length);


    const readingTime = wordsCount.length/wordPerMint; 
    readingTimeElement.textContent =  Math.ceil(readingTime);

    checkLetterDensity(value);

});

excludeSpacesElement.addEventListener("input", (event)=>{

    isExcludeSpaceEnabled = event.target.checked;

    const excludeSpaces = sectionInput.value.split("");

    if(event.target.checked){
        const filteredExcludeSpaces = excludeSpaces.filter(function(elem){
            return elem!=" ";
        })
        totalCharacters.textContent =  formatNumber(filteredExcludeSpaces.length);
    }
    else{
        const notfilteredExcludeSpaces = excludeSpaces.filter(function(elem){
            return elem =" ";
        })
        totalCharacters.textContent =  formatNumber(notfilteredExcludeSpaces.length);
}   
});

function formatNumber(value) {

    if (value < 10) {
        return "0" + value;
    }                                                                     

    return value;
}


function checkLetterDensity(enteredValue){
    const letterDensity = {};
    const splittedValue = enteredValue.split("");
    
    splittedValue.forEach((value) => {
        const upperCaseValue = value.toUpperCase();
        if(letterDensity[upperCaseValue]){
            letterDensity[upperCaseValue].count++;
        }else {
            letterDensity[upperCaseValue] = {
                count: 1,
                letter: upperCaseValue
            };
        }
    });
    
    const LetterDensityValues = Object.values(letterDensity);
    const totalCount = LetterDensityValues?.reduce((acc, curr) => {
        return acc+=curr.count;
    },0);

    console.log("totalCount", totalCount);


    const markup = LetterDensityValues?.map((density) => {
        const percentIncrease = (density.count / totalCount) * 100;
        return `
            <div class="progressbar-content">
                ${density.letter}
                <div class="progress-bar">
                <div class="bar"></div>
                </div>${density.count}(${percentIncrease.toFixed(2)}%)
            </div>
        `;
    }).join("");
    console.log("markup", markup);

    progressBarContainer.innerHTML =markup; 
}






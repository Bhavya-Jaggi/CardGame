const cardsContainer = document.getElementById("cards")
const newDeckBtn = document.getElementById("new-deck")
const drawCardBtn = document.getElementById("draw-cards")
const header = document.getElementById("header")
const remainingText = document.getElementById("remaining")
const computerScoreEl = document.getElementById("computer-score")
const myScoreEl = document.getElementById("my-score")
let deckId
let computerScore = 0
let myScore = 0

function handleClick() 
{
    fetch("https://www.deckofcardsapi.com/api/deck/new/shuffle/")
        .then(res => res.json())
        .then(data => 
        {
            remainingText.textContent = `Remaining cards: ${data.remaining}`
            deckId = data.deck_id
            console.log(deckId)
            drawCardBtn.disabled = false
            myScore = 0
            computerScore = 0
            cardsContainer.children[0].innerHTML = ''
            cardsContainer.children[1].innerHTML = ''
            computerScoreEl.textContent = 'Computer Score: 0'
            myScoreEl.textContent = 'My Score: 0'
            header.textContent = 'Game of War'
        })
}

newDeckBtn.addEventListener("click", handleClick) //If u put () after func name it will call it not use it if needed in future

drawCardBtn.addEventListener("click", () => {
    fetch(`https://www.deckofcardsapi.com/api/deck/${deckId}/draw/?count=2`)
        .then(res => res.json())
        .then(data => {
            remainingText.textContent = `Remaining cards: ${data.remaining}`
            
            cardsContainer.children[0].innerHTML = `
                <img src=${data.cards[0].image} class="card" />
            `
            
            
            cardsContainer.children[1].innerHTML = `
                <img src=${data.cards[1].image} class="card" />
            `
            const winnerText = determineCardWinner(data.cards[0], data.cards[1])
            header.textContent = winnerText
            
            if (data.remaining === 0) 
            {
                drawCardBtn.disabled = true
                if (computerScore > myScore) 
                {
                    header.textContent = "The computer won the game!"
                } 
                else if (myScore > computerScore) 
                {
                    header.textContent = "You won the game!"
                } 
                else 
                {
                    header.textContent = "It's a tie game!"
                }
            }
        })
})


function calVal(val)
{
    switch(val)
    {
        case 'JACK': return 11
        case 'QUEEN': return 12
        case 'KING': return 13
        case 'ACE': return 14
        default : return val
    }
}




function determineCardWinner(card1, card2) 
{

    let v1 = card1.value
    let v2 = card2.value
    
    v1 = calVal(v1)
    v2 = calVal(v2)
    
    if (v1 > v2) 
    {
        computerScore++
        computerScoreEl.textContent = `Computer Score: ${computerScore}`
        return "Computer wins!"
    } 
    else if (v1 < v2) 
    {
        myScore++
        myScoreEl.textContent = `My Score: ${myScore}`
        return "You win!"
    } 
    else 
    {
        return "It's a tie!"
    }
}


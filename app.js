const quoteId = document.querySelector('.quoteId')
const advice = document.querySelector('.Advice')
const diceBtn = document.querySelector('.dice')




const getAdvice = async function () {
    try{
    const fetchAdvice = await fetch('https://api.adviceslip.com/advice')
    if(!fetchAdvice.ok) 
        throw new Error( `Quote not found ${fetchAdvice.status}`)
    const response = await fetchAdvice.json()
    const realQuoteId = await response.slip.id
    const realAdvice = await response.slip.advice
    quoteId.textContent = realQuoteId
    advice.textContent = realAdvice
 console.log(response)
    
       }  catch(err){
       advice.textContent = `Error: ${err.message}`
       
    }
}

diceBtn.addEventListener('click',getAdvice)


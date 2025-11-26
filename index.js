const URL = "https://api.adviceslip.com/advice";

async function displayAdvice() {
    const advice = document.getElementById("advice-container");
    advice.textContent = "Instaling advise...";
    try{
    const response = await fetch(URL, {
    method: 'GET',
    headers: {
      "Accept": "application/json"
    }
  });
  if(!response.ok){
    throw new Error("Error"+ response.status);
  }
  const data = await response.json();
  const adviceText = data.slip.advice;
  advice.textContent = adviceText;
}catch(err){
    console.log(err);
    advice.textContent = "Error happens!";
}
}
const btn = document.getElementById("btn");
btn.addEventListener("click", ()=>{
    displayAdvice();
});

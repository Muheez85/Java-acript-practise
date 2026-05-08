const input = document.getElementById("input");
const meaning = document.getElementById("meaning")
function search(){
   const word = input.value.toLowerCase();
     fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
     .then(response => response.json())
     .then(data =>{
        // console.log(data);
        const meanings =data[0].meanings[0].definitions[0].definition;
        meaning.innerHTML = `<p>${word}: ${meanings}</p>`
     })
}
const textEl = document.getElementById('text')
const speedEl = document.getElementById('speed')
const textAnim = 'We Love Programming!';

let index = 1
let speed = 300 // speedEl.value

writeText()

function writeText() {
    textEl.innerText = textAnim.slice(0, index);
    index++;
    // console.log(index);
    // console.log(textAnim.length);
  
    if(index > textAnim.length) {
    console.log(index);
        index = 1
    };
    setTimeout(writeText, speed);
}

speedEl.addEventListener('input', (e)=>{
   speed = 300 / e.target.value;
})
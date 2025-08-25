console.log('external file');

// option 2 to of handel event 
function makeYellow() {
  document.body.style.backgroundColor = 'yellow';
}
function makeRed() {
  document.body.style.backgroundColor = 'red';
}

//option 3: element by id and then set onclick
const btnBlue = document.getElementById('btn');
btnBlue.onclick = function buttonBlue() {
  document.body.style.backgroundColor = 'blue';
}

// 4: different version
const makePurple = document.getElementById('btn-purple');
// console.log(makePurple)
makePurple.onclick = btnMake;
function btnMake() {
  document.body.style.backgroundColor = 'purple';
}
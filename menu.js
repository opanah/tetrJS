var maindiv;
var optiondiv;
var gamediv;
window.addEventListener('DOMContentLoaded', () => {
  maindiv=document.getElementById("mainmenudiv");
  optiondiv=document.getElementById("optionsdiv");
  gamediv=document.getElementById("gamediv");
});
function showOptions(){
  maindiv.hidden=true;
  optiondiv.hidden=false;
  gamediv.hidden=true;
}
function showGame(){
  maindiv.hidden=true;
  optiondiv.hidden=true;
  gamediv.hidden=false;
}
function showMain(){
  maindiv.hidden=false;
  optiondiv.hidden=true;
  gamediv.hidden=true;
}
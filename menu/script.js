var myVar = localStorage['theme'];
if(myVar == 'white'){
  white();
}
if(myVar == 'gray'){
  gray();
}
if(myVar == 'black'){
  black();
}
function openDiv(){
  document.getElementById("list").style.display = "block";
  document.getElementById("open").style.display = "none";
  document.getElementById("close").style.display = "block";
};
function closeDiv(){
  document.getElementById("list").style.display = "none";
  document.getElementById("open").style.display = "block";
  document.getElementById("close").style.display = "none";
};
function black(){
  document.body.style.backgroundColor = "black";
  document.querySelectorAll('p').forEach(e => e.style.color = "white");
  document.querySelectorAll('h3').forEach(e => e.style.color = "white");
  document.getElementById("h1").style.color = "white";
  document.querySelectorAll('a').forEach(e => e.style.color = "white");
  document.querySelectorAll('div').forEach(e => e.style.color = "white");
  localStorage['theme'] = 'black';
}
function gray(){
  document.body.style.backgroundColor = "#9E9E9E";
  document.querySelectorAll('p').forEach(e => e.style.color = "black");
  document.querySelectorAll('h3').forEach(e => e.style.color = "black");
  document.getElementById("h1").style.color = "black";
  document.querySelectorAll('a').forEach(e => e.style.color = "black");
  document.querySelectorAll('div').forEach(e => e.style.color = "black");
  localStorage['theme'] = 'gray';
}
function white(){
  document.body.style.backgroundColor = "white";
  document.querySelectorAll('p').forEach(e => e.style.color = "black");
  document.querySelectorAll('h3').forEach(e => e.style.color = "black");
  document.querySelectorAll('a').forEach(e => e.style.color = "black");
  document.querySelectorAll('div').forEach(e => e.style.color = "black");
  document.getElementById("h1").style.color = "black";
  localStorage['theme'] = 'white';
}
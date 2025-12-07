
function Student(name, roll, status) {
  this.name = name;
  this.roll = roll;
  this.status = status;
}


let st1 = new Student("Aftab", 5326, "present");
let st2 = new Student("mehtab", 1111, "absent");
let st3 = new Student("ahmed", 2222, "present");
let st4 = new Student("adil", 3333, "present");
let st5 = new Student("mehmood", 4444, "absent");
let st6 = new Student("khalid", 5555, "absent");
let st7 = new Student("rehan", 6666, "absent");
let st8 = new Student("sohail", 7777, "present");
let st9 = new Student("waqar", 8888, "present");
let st10 = new Student("hamad", 1000, "present");

let data = JSON.parse(localStorage.getItem("students")) || [st1, st2, st3, st4, st5, st6, st7, st8, st9, st10];
localStorage.setItem("students", JSON.stringify(data));

let total = 0;
let prsnt = 0;
let absnt = 0;


function updateTable() {
  let tbl = document.getElementById("tbl_body");


  tbl.innerHTML = ""; 

 let  total = 0;
  let  prsnt = 0; 
  let absnt = 0;

  data.forEach(function(student) {

    total++;
    if(student.status === "present"){
         prsnt++;}

    else absnt++;

    let color = student.status === "present" ? "text-success fw-bold" : "text-danger fw-bold";
    let row = `
      <tr class="rows">
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td class="${color}">${student.status}</td>
      </tr>
    `;
    tbl.innerHTML += row;
  });

  document.getElementById("total").innerHTML = total;
  document.getElementById("prsent").innerHTML = prsnt;
  document.getElementById("absent").innerHTML = absnt;
}


updateTable();


function add(status){
  let name = document.getElementById("name").value.trim();
  let roll = document.getElementById("roll").value.trim();

  if(!name || !roll){
    alert("Please enter name & roll");
    return;
  }

  let newStd = new Student(name, roll, status);
  data.push(newStd);
  localStorage.setItem("students", JSON.stringify(data));

  document.getElementById("name").value = "";
  document.getElementById("roll").value = "";

  updateTable(); 
}

let search = document.getElementById("search");
search.addEventListener("keyup", ()=>{
  let value = search.value.toLowerCase().trim();
  let tbl_row = document.querySelectorAll(".rows");

  tbl_row.forEach(function(row){
    let rowText = row.innerText.toLowerCase();
    if(rowText.indexOf(value) !== -1){
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});


let Attend = document.getElementById("Attendance_sec");
function Attendance_sec() {
  Attend.style.display = "flex";
}

let close = document.querySelector("#close");
close.addEventListener("click", () => {
  Attend.style.display = "none";
});

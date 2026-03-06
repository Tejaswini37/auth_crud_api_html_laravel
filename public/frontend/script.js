const API = "http://127.0.0.1:8000/api";

const token = localStorage.getItem("token");

/* ---------------- LOGIN ---------------- */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
loginForm.addEventListener("submit", async function (e) {

e.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

const res = await fetch(API + "/login", {
method: "POST",
headers: {
"Content-Type": "application/json",
"Accept": "application/json"
},
body: JSON.stringify({ email, password })
});

const data = await res.json();

localStorage.setItem("token", data.token);

window.location.href = "dashboard.html";

});
}

/* ---------------- REGISTER ---------------- */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

registerForm.addEventListener("submit", async function (e) {

e.preventDefault();

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

await fetch(API + "/register", {
method: "POST",
headers: {
"Content-Type": "application/json",
"Accept": "application/json"
},
body: JSON.stringify({ name, email, password })
});

alert("Registered successfully");

window.location.href = "login.html";

});
}

/* ---------------- GET STUDENTS ---------------- */

async function loadStudents() {

const table = document.getElementById("studentTable");

if (!table) return;

const res = await fetch(API + "/students", {
headers: {
"Authorization": "Bearer " + token,
"Accept": "application/json"
}
});

const students = await res.json();

table.innerHTML = "";

students.forEach(student => {

table.innerHTML += `
<tr id="student-${student.id}">
<td>${student.id}</td>
<td class="name">${student.name}</td>
<td class="email">${student.email}</td>
<td class="course">${student.course}</td>
<td>
<button onclick="editStudent(${student.id})">Edit</button>
<button onclick="deleteStudent(${student.id})">Delete</button>
</td>
</tr>

`;

});

}

/* run only on dashboard */

const table = document.getElementById("studentTable");

if (table) {
loadStudents();
}

/* ---------------- ADD STUDENT ---------------- */

const studentForm = document.getElementById("studentForm");

if (studentForm) {

studentForm.addEventListener("submit", async function (e) {

e.preventDefault();

const name = document.getElementById("student_name").value;
const email = document.getElementById("student_email").value;
const course = document.getElementById("student_course").value;

let url=API + "/students";
let method="POST";  


await fetch(url, {
method: method,
headers: {
"Content-Type": "application/json",
"Authorization": "Bearer " + token,
"Accept": "application/json"
},
body: JSON.stringify({ name, email, course })
});
loadStudents();

});
}

/* ---------------- DELETE STUDENT ---------------- */

async function deleteStudent(id) {

await fetch(API + "/students/" + id, {
method: "DELETE",
headers: {
"Authorization": "Bearer " + token,
"Accept": "application/json"
}
});

loadStudents();

}
/* ---------------- EDIT STUDENT ---------------- */

async function editStudent(id) {

const row=document.getElementById("student-" + id);

const name=row.querySelector(".name").innerText;
const email=row.querySelector(".email").innerText;
const course=row.querySelector(".course").innerText;    

row.querySelector(".name").innerHTML=`<input type="text" id="name-${id}" value="${name}">`;
row.querySelector(".email").innerHTML=`<input type="text" id="email-${id}" value="${email}">`;
row.querySelector(".course").innerHTML=`<input type="text" id="course-${id}" value="${course}">`;

row.cells[4].innerHTML=`
<button onclick="saveRow(${id})">Update</button>
<button onclick="loadStudents()">Cancel</button>`;

}

async function saveRow(id){

const name=document.getElementById("name-" + id).value;
const email=document.getElementById("email-" + id).value;
const course=document.getElementById("course-" + id).value;

await fetch(API + "/students/" + id, {
method: "PUT",
headers: {
"Content-Type": "application/json",
"Authorization": "Bearer " + token,
"Accept": "application/json"
},
body: JSON.stringify({ name, email, course })
});
loadStudents();
}


/* ---------------- LOGOUT ---------------- */

async function logout() {

await fetch(API + "/logout", {
method: "POST",
headers: {
"Authorization": "Bearer " + token,
"Accept": "application/json"
}
});

localStorage.removeItem("token");

window.location.href = "login.html";

}
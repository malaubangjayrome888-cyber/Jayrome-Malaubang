// Data Structure: Array (stores all student records)
// Algorithms: Linear Search and Bubble Sort

let students = [];
let editIndex = -1; // -1 means we are adding, not editing

// Load saved records (so they stay after refreshing the page)
try {
  const saved = localStorage.getItem("students");
  if (saved) {
    students = JSON.parse(saved);
  }
} catch (e) {
  students = [];
}

function saveToStorage() {
  try {
    localStorage.setItem("students", JSON.stringify(students));
  } catch (e) {
    // storage not available, program still works
  }
}

function showMessage(text) {
  document.getElementById("message").textContent = text;
}

// ---------- ADD / UPDATE ----------
function saveStudent() {
  const id = document.getElementById("studentId").value.trim();
  const name = document.getElementById("fullName").value.trim();
  const course = document.getElementById("course").value.trim();
  const year = document.getElementById("yearLevel").value.trim();

  if (id === "" || name === "" || course === "" || year === "") {
    alert("Please fill in all fields.");
    return;
  }

  if (editIndex === -1) {
    // ADD: block duplicate IDs using linear search
    if (linearSearchById(id) !== -1) {
      alert("That Student ID already exists.");
      return;
    }
    students.push({ id: id, name: name, course: course, year: year });
    showMessage("Student added successfully.");
  } else {
    // UPDATE: overwrite the record at the saved position
    students[editIndex] = { id: id, name: name, course: course, year: year };
    showMessage("Student updated successfully.");
    cancelEdit();
  }

  clearForm();
  saveToStorage();
  displayStudents();
}

function clearForm() {
  document.getElementById("studentId").value = "";
  document.getElementById("fullName").value = "";
  document.getElementById("course").value = "";
  document.getElementById("yearLevel").value = "";
}

// ---------- DISPLAY ----------
function displayStudents(foundIndex) {
  const body = document.getElementById("tableBody");
  body.innerHTML = "";

  if (students.length === 0) {
    body.innerHTML = '<tr><td colspan="5">No student records yet.</td></tr>';
    return;
  }

  for (let i = 0; i < students.length; i++) {
    const s = students[i];
    const row = document.createElement("tr");
    if (i === foundIndex) {
      row.className = "found";
    }
    row.innerHTML =
      "<td>" + s.id + "</td>" +
      "<td>" + s.name + "</td>" +
      "<td>" + s.course + "</td>" +
      "<td>" + s.year + "</td>" +
      '<td><button class="orange" onclick="editStudent(' + i + ')">Edit</button>' +
      '<button class="red" onclick="deleteStudent(' + i + ')">Delete</button></td>';
    body.appendChild(row);
  }
}

// ---------- LINEAR SEARCH ----------
// Checks each element one by one from the start to the end.
function linearSearchById(id) {
  for (let i = 0; i < students.length; i++) {
    if (students[i].id === id) {
      return i; // found: return the position
    }
  }
  return -1; // not found
}

function linearSearchByName(name) {
  for (let i = 0; i < students.length; i++) {
    if (students[i].name.toLowerCase() === name.toLowerCase()) {
      return i;
    }
  }
  return -1;
}

function searchStudent() {
  const text = document.getElementById("searchInput").value.trim();
  if (text === "") {
    showMessage("Please enter an ID or name to search.");
    return;
  }

  // try ID first, then name
  let index = linearSearchById(text);
  if (index === -1) {
    index = linearSearchByName(text);
  }

  if (index === -1) {
    showMessage("Student not found.");
  } else {
    showMessage("Student found (highlighted in the table).");
    displayStudents(index);
  }
}

// ---------- EDIT / UPDATE ----------
function editStudent(index) {
  const s = students[index];
  document.getElementById("studentId").value = s.id;
  document.getElementById("fullName").value = s.name;
  document.getElementById("course").value = s.course;
  document.getElementById("yearLevel").value = s.year;

  editIndex = index;
  document.getElementById("formTitle").textContent = "Update Student";
  document.getElementById("saveBtn").textContent = "Update Student";
  document.getElementById("cancelBtn").classList.remove("hidden");
  window.scrollTo(0, 0);
}

function cancelEdit() {
  editIndex = -1;
  clearForm();
  document.getElementById("formTitle").textContent = "Add Student";
  document.getElementById("saveBtn").textContent = "Add Student";
  document.getElementById("cancelBtn").classList.add("hidden");
}

// ---------- DELETE ----------
function deleteStudent(index) {
  if (confirm("Delete this student record?")) {
    students.splice(index, 1); // remove 1 element at that position
    saveToStorage();
    showMessage("Student deleted successfully.");
    displayStudents();
  }
}

// ---------- BUBBLE SORT ----------
// Compares neighbors and swaps them if they are in the wrong order.
function sortStudents(key) {
  const n = students.length;
  if (n < 2) {
    showMessage("Not enough records to sort.");
    return;
  }

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      const a = students[j][key].toLowerCase();
      const b = students[j + 1][key].toLowerCase();
      if (a > b) {
        const temp = students[j];
        students[j] = students[j + 1];
        students[j + 1] = temp;
      }
    }
  }

  saveToStorage();
  showMessage(key === "name" ? "Sorted alphabetically by name." : "Sorted by student ID.");
  displayStudents();
}

// Show records when the page first loads
displayStudents();

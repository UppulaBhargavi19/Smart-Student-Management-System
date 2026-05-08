alert("Welcome to Student Management System");

const addButton = document.getElementById("addBtn");

addButton.addEventListener("click", function () {
  const name = document.getElementById("name").value;

  const roll = document.getElementById("roll").value;

  const marks = Number(document.getElementById("marks").value);

  if (name === "" || roll === "" || marks === "") {
    alert("Please Fill All Fields");

    return;
  }

  let grade = "";

  if (marks >= 90) {
    grade = "A";
  } else if (marks >= 75) {
    grade = "B";
  } else {
    grade = "C";
  }

  const table = document.getElementById("studentList");

  const row = `
        <tr>

            <td>${name}</td>

            <td>${roll}</td>

            <td>${marks}</td>

            <td>${grade}</td>

            <td>Present</td>

            <td>

                <button onclick="updateStudent(this)">
                    Update
                </button>

                <button onclick="deleteStudent(this)">
                    Delete
                </button>

                <button onclick="toggleAttendance(this)">
                    Attendance
                </button>

            </td>

        </tr>
    `;

  table.innerHTML += row;

  saveData();

  document.getElementById("name").value = "";

  document.getElementById("roll").value = "";

  document.getElementById("marks").value = "";
});

function searchStudent() {
  const searchValue = document.getElementById("searchRoll").value;

  const rows = document.querySelectorAll("#studentList tr");

  let found = false;

  rows.forEach(function (row) {
    const rollNumber = row.children[1].textContent;

    if (rollNumber.trim() == searchValue.trim()) {
      row.style.backgroundColor = "yellow";

      found = true;
    } else {
      row.style.backgroundColor = "white";
    }
  });

  if (!found) {
    alert("Student Not Found");
  }
}

function updateStudent(button) {
  const row = button.parentElement.parentElement;

  const newMarks = Number(prompt("Enter New Marks"));

  row.children[2].textContent = newMarks;

  let grade = "";

  if (newMarks >= 90) {
    grade = "A";
  } else if (newMarks >= 75) {
    grade = "B";
  } else {
    grade = "C";
  }

  row.children[3].textContent = grade;

  saveData();
}

function toggleAttendance(button) {
  const row = button.parentElement.parentElement;

  const attendanceCell = row.children[4];

  if (attendanceCell.textContent == "Present") {
    attendanceCell.textContent = "Absent";
  } else {
    attendanceCell.textContent = "Present";
  }

  saveData();
}

function deleteStudent(button) {
  button.parentElement.parentElement.remove();

  saveData();
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

function saveData() {
  localStorage.setItem(
    "studentData",
    document.getElementById("studentList").innerHTML,
  );
}

window.onload = function () {
  const savedData = localStorage.getItem("studentData");

  if (savedData) {
    document.getElementById("studentList").innerHTML = savedData;
  }
};

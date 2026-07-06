let subjects = JSON.parse(localStorage.getItem("subjects")) || [];
let semesterGPAs = JSON.parse(localStorage.getItem("semesterGPAs")) || [];


const subjectInput = document.getElementById("subject");
const creditInput = document.getElementById("credits");
const gradeInput = document.getElementById("grade");
const subjectList = document.getElementById("subjectList");

const gpaResult = document.getElementById("gpaResult");
const cgpaResult = document.getElementById("cgpaResult");


renderSubjects();
updateCGPA();
subjectInput.focus();


document.getElementById("addSubject").addEventListener("click", addSubject);

function addSubject() {

    const subject = subjectInput.value.trim();
    const credit = Number(creditInput.value);
    const grade = Number(gradeInput.value);

    if (subject === "") {
        alert("Enter subject name.");
        return;
    }

    if (credit <= 0) {
        alert("Enter valid credits.");
        return;
    }

    if (gradeInput.value === "") {
        alert("Select a grade.");
        return;
    }

    subjects.push({
        subject,
        credit,
        grade
    });

    saveSubjects();

    renderSubjects();

    clearInputs();

}


function renderSubjects() {

    subjectList.innerHTML = "";

    if (subjects.length === 0) {

        subjectList.innerHTML = `
        <tr>
            <td colspan="4">No subjects added.</td>
        </tr>
        `;

        return;
    }

    subjects.forEach((item, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.subject}</td>
            <td>${item.credit}</td>
            <td>${item.grade}</td>
            <td>
                <button onclick="deleteSubject(${index})">
                    Delete
                </button>
            </td>
        `;

        subjectList.appendChild(row);

    });

}



function deleteSubject(index) {

    subjects.splice(index, 1);

    saveSubjects();

    renderSubjects();

}


function saveSubjects() {

    localStorage.setItem(
        "subjects",
        JSON.stringify(subjects)
    );

}


function clearInputs() {

    subjectInput.value = "";
    creditInput.value = "";
    gradeInput.value = "";

    subjectInput.focus();

}


function updateCGPA() {

    if (semesterGPAs.length === 0) {

        cgpaResult.textContent = "0.00";

        return;

    }

    const total = semesterGPAs.reduce(
        (sum, value) => sum + value,
        0
    );

    const cgpa = total / semesterGPAs.length;

    cgpaResult.textContent = cgpa.toFixed(2);
    updateProgressBar();

}

document.getElementById("calculateGPA").addEventListener("click", calculateGPA);

function calculateGPA() {

    if (subjects.length === 0) {
        alert("Please add at least one subject.");
        return;
    }

    let totalCredits = 0;
    let totalGradePoints = 0;

    subjects.forEach(subject => {

        totalCredits += subject.credit;
        totalGradePoints += subject.credit * subject.grade;

    });

    const gpa = totalGradePoints / totalCredits;

    gpaResult.textContent = gpa.toFixed(2);

}

document.getElementById("addSemester").addEventListener("click", addSemester);

function addSemester() {

    const currentGPA = Number(gpaResult.textContent);

    if (currentGPA === 0) {
        alert("Please calculate GPA first.");
        return;
    }

    semesterGPAs.push(currentGPA);

    localStorage.setItem(
        "semesterGPAs",
        JSON.stringify(semesterGPAs)
    );

    updateCGPA();

    showToast("Semester GPA added successfully!");

}

document.getElementById("predictCGPA").addEventListener("click", predictCGPA);

function predictCGPA() {

    const remainingSemesters = Number(
        document.getElementById("futureSem").value
    );

    const expectedGPA = Number(
        document.getElementById("futureGPA").value
    );

    if (
        remainingSemesters <= 0 ||
        expectedGPA <= 0 ||
        expectedGPA > 10
    ) {

        alert("Enter valid values.");
        return;

    }

    const currentTotal = semesterGPAs.reduce(
        (sum, value) => sum + value,
        0
    );

    const predictedCGPA =
        (currentTotal + (remainingSemesters * expectedGPA))
        /
        (semesterGPAs.length + remainingSemesters);

    document.getElementById("predictedResult").textContent =
        predictedCGPA.toFixed(2);

        if(semesterGPAs.length===0){

alert("Add at least one semester GPA first.");

return;

}

}


document.getElementById("resetAll").addEventListener("click", resetAll);

function resetAll() {

    const confirmReset = confirm(
        "Are you sure you want to delete all data?"
    );

    if (!confirmReset) return;

    subjects = [];
    semesterGPAs = [];
    updateProgressBar();

    localStorage.removeItem("subjects");
    localStorage.removeItem("semesterGPAs");

    renderSubjects();

    gpaResult.textContent = "0.00";
    cgpaResult.textContent = "0.00";

    document.getElementById("predictedResult").textContent = "0.00";

    clearInputs();

    document.getElementById("futureSem").value = "";
    document.getElementById("futureGPA").value = "";

    showToast("All data cleared!");

}

function showToast(message) {

    const toast = document.createElement("div");

    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.padding = "12px 20px";
    toast.style.background = "#16a34a";
    toast.style.color = "#ffffff";
    toast.style.borderRadius = "8px";
    toast.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
    toast.style.zIndex = "999";

    document.body.appendChild(toast);

    toast.style.opacity = "0";
toast.style.transition = "0.4s";

setTimeout(() => {

    toast.style.opacity = "1";

}, 100);
setTimeout(() => {

        toast.remove();

    }, 2500);

}
// Dark Mode

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        themeBtn.textContent = "☀️ Light Mode";
    }

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");
            themeBtn.textContent = "☀️ Light Mode";

        } else {

            localStorage.setItem("theme", "light");
            themeBtn.textContent = "🌙 Dark Mode";

        }

    });

}
// Progress Bar

function updateProgressBar() {

    const progressFill = document.getElementById("progressFill");

    if (!progressFill) return;

    const cgpa = Number(cgpaResult.textContent);

    const percentage = (cgpa / 10) * 100;

    progressFill.style.width = percentage + "%";

    progressFill.textContent = cgpa.toFixed(2);

}
window.addEventListener("load", () => {

    showToast("Welcome to CGPA Calculator 🎓");

});
document.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        addSubject();

    }

});
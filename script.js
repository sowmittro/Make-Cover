const fields = {

    type: "pType",
    reportNo: "pType",

    courseTitle: "pCourseTitle",
    courseCode: "pCourseCode",

    facultyName: "pFacultyName",
    designation: "pDesignation",
    facultyDept: "pFacultyDept",
    facultyUniversity: "pFacultyUniversity",

    studentName: "pStudentName",
    studentId: "pStudentId",
    batch: "pBatch",
    studentDept: "pStudentDept",
    studentUniversity: "pStudentUniversity",

    date: "pDate"
};


/* ================= LIVE UPDATE ================= */

Object.keys(fields).forEach(id => {

    const input = document.getElementById(id);

    input.addEventListener("input", updatePreview);

});


function updatePreview() {

    const type =
        document.getElementById("type").value;

    const reportNo =
        document.getElementById("reportNo").value;

    document.getElementById("pType").textContent =
        type + "-" + reportNo;


    document.getElementById("pCourseTitle").innerHTML =
        "<b>Course Title:</b> " +
        getValue("courseTitle");


    document.getElementById("pCourseCode").innerHTML =
        "<b>Course Code:</b> " +
        getValue("courseCode");


    document.getElementById("pFacultyName").textContent =
        getValue("facultyName");

    document.getElementById("pDesignation").textContent =
        getValue("designation");

    document.getElementById("pFacultyDept").textContent =
        getValue("facultyDept");

    document.getElementById("pFacultyUniversity").textContent =
        getValue("facultyUniversity");


    document.getElementById("pStudentName").textContent =
        getValue("studentName");

    document.getElementById("pStudentId").textContent =
        getValue("studentId");

    document.getElementById("pBatch").textContent =
        getValue("batch");

    document.getElementById("pStudentDept").textContent =
        getValue("studentDept");

    document.getElementById("pStudentUniversity").textContent =
        getValue("studentUniversity");


    const date =
        document.getElementById("date").value;

    document.getElementById("pDate").textContent =
        formatDate(date);
}


function getValue(id) {

    const value =
        document.getElementById(id).value.trim();

    return value || " ";
}


/* ================= DATE ================= */

function formatDate(date) {

    if (!date) return "";

    const d = new Date(date);

    const day =
        String(d.getDate()).padStart(2, "0");

    const month =
        String(d.getMonth() + 1).padStart(2, "0");

    const year =
        d.getFullYear();

    return `${day}/${month}/${year}`;
}


/* ================= JPG ================= */

async function downloadJPG() {

    const cover =
        document.getElementById("cover");

    const canvas =
        await html2canvas(cover, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff"
        });

    const link =
        document.createElement("a");

    link.download =
        "cover-page.jpg";

    link.href =
        canvas.toDataURL("image/jpeg", 0.98);

    link.click();
}


/* ================= PDF ================= */

async function downloadPDF() {

    const cover =
        document.getElementById("cover");

    const canvas =
        await html2canvas(cover, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff"
        });

    const image =
        canvas.toDataURL("image/jpeg", 1.0);

    const { jsPDF } =
        window.jspdf;

    const pdf =
        new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4"
        });

    pdf.addImage(
        image,
        "JPEG",
        0,
        0,
        210,
        297
    );

    pdf.save(
        "cover-page.pdf"
    );
}


/* Initial */

updatePreview();
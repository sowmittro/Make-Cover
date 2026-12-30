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
    input.addEventListener("change", updatePreview);

});


function updatePreview() {

    const type =
        document.getElementById("type").value;

    const reportNo =
        document.getElementById("reportNo").value;

    document.getElementById("pType").textContent =
        reportNo ? (type + "-" + reportNo) : type;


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

function getTodayInputValue() {

    const now = new Date();

    const year =
        now.getFullYear();

    const month =
        String(now.getMonth() + 1).padStart(2, "0");

    const day =
        String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function formatDate(date) {

    if (!date) return "";

    const parts = date.split("-");
    if (parts.length === 3) {
        const [year, month, day] = parts;
        return `${day}/${month}/${year}`;
    }

    const d = new Date(date);

    const day =
        String(d.getDate()).padStart(2, "0");

    const month =
        String(d.getMonth() + 1).padStart(2, "0");

    const year =
        d.getFullYear();

    return `${day}/${month}/${year}`;
}


/* ================= CAPTURE HELPER ================= */

/*
   On mobile, #coverScaler is shrunk down with a CSS transform
   so it fits the screen. html2canvas can't be trusted to capture
   a transformed element correctly, which is what was throwing the
   text out of alignment in the downloaded JPG/PDF.

   Fix: temporarily switch #coverScaler back to full, untransformed
   size (scale = 1) right before capturing, then restore whatever
   scale the screen needs afterwards.
*/

function captureCover() {

    const scaler =
        document.getElementById("coverScaler");

    const cover =
        document.getElementById("cover");

    // Remember current (possibly shrunk) state
    const prevTransform = scaler.style.transform;
    const prevWidth = scaler.style.width;
    const prevHeight = scaler.style.height;

    // Reset to true, full-resolution size
    scaler.style.transform = "scale(1)";
    scaler.style.width = COVER_WIDTH + "px";
    scaler.style.height = COVER_HEIGHT + "px";

    return html2canvas(cover, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff"
    }).then(canvas => {

        // Restore the mobile-friendly scale
        scaler.style.transform = prevTransform;
        scaler.style.width = prevWidth;
        scaler.style.height = prevHeight;

        return canvas;
    });
}


/* ================= JPG ================= */

async function downloadJPG() {

    const canvas =
        await captureCover();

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

    const canvas =
        await captureCover();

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


/* ================= RESPONSIVE SCALE ================= */

const COVER_WIDTH = 1086;
const COVER_HEIGHT = 1536;

function scaleCover() {

    const scaler =
        document.getElementById("coverScaler");

    const area =
        document.querySelector(".preview-area");

    // Available width inside the preview area (minus a little padding)
    const availableWidth =
        area.clientWidth - 20;

    // Never scale up past 1 (full size) on large screens
    const scale =
        Math.min(1, availableWidth / COVER_WIDTH);

    scaler.style.transform =
        `scale(${scale})`;

    // Collapse the wrapper to the scaled size so it doesn't
    // leave leftover blank space below/beside the cover
    scaler.style.width = (COVER_WIDTH * scale) + "px";
    scaler.style.height = (COVER_HEIGHT * scale) + "px";
}

window.addEventListener("resize", scaleCover);
window.addEventListener("orientationchange", scaleCover);


/* Initial */

document.getElementById("date").value = getTodayInputValue();
updatePreview();
scaleCover();

/* ---------- CAPTCHA ---------- */
let generatedCaptcha = "";
function generateCaptcha() {
    const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    generatedCaptcha="";
    for(let i=0;i<5;i++){
        generatedCaptcha+=chars[Math.floor(Math.random()*chars.length)];
    }
    let ct=document.getElementById("captcha-text");
    if(ct) ct.textContent=generatedCaptcha;
}
generateCaptcha();

/* ---------- LOGIN ---------- */
let loginBtn=document.getElementById("loginBtn");
if(loginBtn){
    loginBtn.onclick=()=>{
        let u=document.getElementById("username").value;
        let p=document.getElementById("password").value;
        let c=document.getElementById("captcha-input").value;

        if(!u||!p||!c) return alert("Fill all fields");
        if(c!==generatedCaptcha) return alert("Wrong CAPTCHA");

        if(u==="admin"&&p==="admin123") location.href="admin.html";
        else if(u==="student"&&p==="1234") location.href="activities.html";
        else alert("Invalid login");
    };
}

/* ---------- REGISTRATION ---------- */
function submitRegistration(){
    let r={
        name:document.getElementById("stu-name").value,
        roll:document.getElementById("stu-roll").value,
        dept:document.getElementById("stu-dept").value,
        year:document.getElementById("stu-year").value,
        activity:document.getElementById("activity-select").value
    };

    if(!r.name||!r.roll||!r.dept||!r.year||!r.activity){
        alert("Fill all fields!"); return;
    }

    // save list for admin
    let reg=JSON.parse(localStorage.getItem("registrations")||"[]");
    reg.push(r);
    localStorage.setItem("registrations",JSON.stringify(reg));

    // save last student
    localStorage.setItem("lastStudent",JSON.stringify(r));

    // go to student-details page
    location.href="student-details.html";
}

/* ---------- ACTIVITIES PAGE ---------- */
function renderStudentActivities(){
    let body=document.getElementById("student-activity-body");
    if(!body) return;

    body.innerHTML=`
        <tr><td>Football</td><td>Sports</td><td>2025-02-05</td><td>Mr. Kumar</td><td>Planned</td></tr>
        <tr><td>Cricket</td><td>Sports</td><td>2025-02-10</td><td>Mrs. Latha</td><td>Ongoing</td></tr>
        <tr><td>Robotics Workshop</td><td>Technical</td><td>2025-02-20</td><td>Dr. Ravi</td><td>Planned</td></tr>
    `;
}
renderStudentActivities();

/* ---------- FEEDBACK ---------- */
function submitFeedback(){
    let fb={
        name:document.getElementById("fb-name").value,
        roll:document.getElementById("fb-roll").value,
        rating:document.getElementById("fb-rating").value,
        message:document.getElementById("fb-message").value
    };

    if(!fb.name||!fb.roll||!fb.rating||!fb.message)
        return alert("Fill all fields");

    let all=JSON.parse(localStorage.getItem("feedbacks")||"[]");
    all.push(fb);
    localStorage.setItem("feedbacks",JSON.stringify(all));

    alert("Feedback submitted!");
    location.href="activities.html";
}

/* ---------- ADMIN: REGISTRATIONS ---------- */
function renderRegistrations(){
    let body=document.getElementById("registration-body");
    if(!body) return;

    let list=JSON.parse(localStorage.getItem("registrations")||"[]");
    body.innerHTML="";

    list.forEach(r=>{
        body.innerHTML+=`
            <tr>
               <td>${r.name}</td>
               <td>${r.roll}</td>
               <td>${r.dept}</td>
               <td>${r.year}</td>
               <td>${r.activity}</td>
            </tr>
        `;
    });
}
renderRegistrations();

/* ---------- ADMIN: FEEDBACK ---------- */
function renderFeedbacks(){
    let body=document.getElementById("feedback-body");
    if(!body) return;

    let list=JSON.parse(localStorage.getItem("feedbacks")||"[]");
    body.innerHTML="";

    list.forEach(f=>{
        body.innerHTML+=`
            <tr>
               <td>${f.name}</td>
               <td>${f.roll}</td>
               <td>${f.rating}</td>
               <td>${f.message}</td>
            </tr>
        `;
    });
}
renderFeedbacks();

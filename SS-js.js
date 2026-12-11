const studentType = document.getElementById("studentType");
const shsFields = document.getElementById("shsFields");
const collegeFields = document.getElementById("collegeFields");

studentType.addEventListener("change", function () {

    if(this.value === "shs"){

        shsFields.style.display = "block";
        collegeFields.style.display = "none";

    }
    else if(this.value === "college"){

        shsFields.style.display = "none";
        collegeFields.style.display = "block";

    }
    else{

        shsFields.style.display = "none";
        collegeFields.style.display = "none";

    }

});
const username = document.getElementById("username").value.trim();
const fullname = document.getElementById("fullname").value.trim();
const email = document.getElementById("email").value.trim();
const regex = /^[a-zA-Z0-9_]{4,20}$/;
const user = {
    username: username,
    fullname: fullname,
    email: email
    
};
localStorage.setItem("currentUser", JSON.stringify(user));

if (!regex.test(username)) {
    alert("Username must be 4–20 characters and can only contain letters, numbers, and underscores.");
}
const sidebar = document.getElementById("sidebar");
const main = document.getElementById("main");
const toggle = document.getElementById("toggleBtn");

toggle.onclick = () =>{

    sidebar.classList.toggle("collapsed");
    main.classList.toggle("expand");

}

const greeting = document.getElementById("greeting");

const hour = new Date().getHours();

let text = "Good Evening";

if(hour < 12){

    text = "Good Morning";

}
else if(hour < 18){

    text = "Good Afternoon";

}

greeting.innerHTML = `${text},👋`;








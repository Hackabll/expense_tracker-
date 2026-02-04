const signupdetails = document.getElementById("signup");

signupdetails.addEventListener("submit", function(e){

  e.preventDefault();


    const usersignup = document.getElementById("signupuser").value;
    const userpass = document.getElementById("signuppass").value;

    if(userpass == "" || usersignup == ""){
        alert("all fileds are mandatory");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = {
        username : usersignup,
        password : userpass
    };

    const userexist = users.find(user => user.username === usersignup);

    if(userexist){
        alert("User already Exist !! , Try logging in");
        window.location.href="login.html";
        return;
    }

    users.push(user); 

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentuser", JSON.stringify(user.username));
    alert("Singup Successfull");
    alert("redirecting to home page");

    window.location.href="index.html";
});
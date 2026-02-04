const logindetails = document.getElementById("login");

logindetails.addEventListener("submit", function(e){

  e.preventDefault();


    const userlogin = document.getElementById("userlogin").value;
    const userloginpass = document.getElementById("loginpass").value;

    if(userlogin == "" || userloginpass == ""){
        alert("all fileds are mandatory");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const userexist = users.find(user => user.username === userlogin &&  user.password === userloginpass);

    if(userexist){
        alert("Login Successfull");
        alert("redirecting to home page");
        localStorage.setItem("currentuser", JSON.stringify(userexist.username));
        window.location.href="index.html";
    }
    else{
        alert("Invalid login");
    }

});
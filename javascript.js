// my data
var data = [
    {username:'test', password:'test'},
    {username:'test2', password:'test2'},
    {username:'test3', password:'test3'},
    ];
    function login(username,password)
    {
    data.forEach(function(index){
    if(index.username==username && index.password==password){
    alert("Welcome to Portal"+ username );
    document.body.classList.add("success");

    return;
    }
    });
        document.body.classList.add("error");
         alert("Error:invalid Password or Username");
    }
    function validate(){
        var username=document.getElementById("username").value;
        var password=document.getElementById("password").value;
        // alert(username);
        login(username,password);

    }
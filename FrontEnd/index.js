var users=[
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png",           
    },
    {
        "name":"Jane Smith ",
        "gender":"Female",
        "image":"jane.png",           
    }
];
    var curId = 0;

function toggleUser(){
curId = (curId +1) % users.length;
    var userImage = document.querySelector(".card img");
    var userName = document.querySelector(".card h3");
    var userGender = document.querySelector(" .card p");

    userImage.src=users [curId].image;
    userName.innerHTML=users [curId].name;
    userGender.innerHTML=users [curId].gender;
}
function randomUser(){
    fetch("https://randomuser.me/api/").then(function(res){
        return res.json();
    })
    .then(function(data){
        var userImage = document.querySelector(".card img");
        var userName = document.querySelector(".card h3");
        var userGender = document.querySelector(" .card p");
        
        userImage.src=data.results[0].picture.large;
        userName.innerHTML=data.results[0].name.first+" "+data.results[0].name.last;
        userGender.innerHTML=data.results[0].gender;
        
    })
    .catch(function(err){
        console.log(err);
    })
}
function MyrandomUser(){
    console.log("func is called");
    fetch("/api/users/randomuser").then(function(res){
        return res.json();
    })
    .then(function(data){
        var userImage = document.querySelector(".card img");
        var userName = document.querySelector(".card h3");
        var userGender = document.querySelector(" .card p");
        
        userImage.src=data.RandomUser.image;
        userName.innerHTML=data.RandomUser.name;
        userGender.innerHTML=data.RandomUser.gender;
   
    })
    .catch(function(err){
        console.log(err);
    })
}

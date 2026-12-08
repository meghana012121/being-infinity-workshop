// alert("Hello from JS");
const Users= [
    {
        "name": "John",
        "gender": "male",
        "image": "john.jpeg"
    },

    {
        "name": "Jane",
        "gender": "female",
        "image": "jane.jpeg"
    }
]

var curId=0;
 function toggleUser() {
    if(curId==0) curId=1;
    else curId=0;

    const UserImage = document.getElementById("user-image")
    UserImage.src=Users[curId].image;

    const UserName = document.getElementById("user-name")
    UserName.innerText=Users[curId].name;
    
    const UserGender = document.getElementById("user-gender")
    UserGender.innerText=Users[curId].gender;
 }

 function randomUser() {
    fetch("https://randomuser.me/api/")
    .then(response => response.json())
    .then(data => {
        const user = data.results[0];
        const UserImage = document.getElementById("user-image")
        UserImage.src=user.picture.large;
        const UserName = document.getElementById("user-name")
        UserName.innerText=user.name.first + " " + user.name.last;
        const UserGender = document.getElementById("user-gender")
        UserGender.innerText=user.gender;
    });
 }
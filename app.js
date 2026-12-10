const app = Vue.createApp({

data(){

return{


page:"login",



users:JSON.parse(localStorage.getItem("users")) || [],



currentUser:JSON.parse(localStorage.getItem("currentUser")) || null,





login:{

email:"",

password:""

},




register:{

name:"",

email:"",

password:""

},






favorites:JSON.parse(localStorage.getItem("favorites")) || [],





albums:[


{
id:1,

title:"After Hours",

artist:"The Weeknd",

genre:"Pop",

year:2020,

image:"https://picsum.photos/400/400?1"

},



{
id:2,

title:"DAMN.",

artist:"Kendrick Lamar",

genre:"Rap",

year:2017,

image:"https://picsum.photos/400/400?2"

},



{
id:3,

title:"1989",

artist:"Taylor Swift",

genre:"Pop",

year:2014,

image:"https://picsum.photos/400/400?3"

}


]




}

},






methods:{



registerUser(){



if(

!this.register.name ||

!this.register.email ||

!this.register.password

){

alert("Please fill all fields");

return;

}





let exists=this.users.find(

u=>u.email===this.register.email

);



if(exists){


alert("Account already exists");


return;


}




let newUser={


name:this.register.name,


email:this.register.email,


password:this.register.password,


favorites:[]

};





this.users.push(newUser);





localStorage.setItem(

"users",

JSON.stringify(this.users)

);





alert("Account created !");





this.page="login";





this.register={

name:"",

email:"",

password:""

};




},






loginUser(){



let user=this.users.find(


u=>


u.email===this.login.email

&&

u.password===this.login.password



);





if(!user){


alert("Wrong email or password");


return;


}





this.currentUser=user;





localStorage.setItem(

"currentUser",

JSON.stringify(user)

);





this.page="home";





},








logout(){



this.currentUser=null;



localStorage.removeItem(

"currentUser"

);



this.page="login";



},






}





});







app.mount("#app");

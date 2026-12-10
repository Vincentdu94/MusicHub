const app = Vue.createApp({

data(){

return{


page:"login",


// USER SYSTEM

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





// SEARCH / DISCOVER

search:"",

selectedGenre:"",

sort:"recent",





// MUSIC PLAYER

currentTrack:null,

playing:false,

progress:0,

timer:null,






// ARTISTS


selectedArtist:null,

selectedAlbum:null,

newComment:"",





artists:[


{
name:"The Weeknd",

image:"https://picsum.photos/500/500?10",

bio:"Canadian artist known for pop and R&B sounds."

},


{
name:"Kendrick Lamar",

image:"https://picsum.photos/500/500?11",

bio:"American rapper famous for storytelling."

},


{
name:"Taylor Swift",

image:"https://picsum.photos/500/500?12",

bio:"Pop singer and songwriter."

},


{
name:"Travis Scott",

image:"https://picsum.photos/500/500?13",

bio:"Rapper known for energetic performances."

}


],








// ALBUMS


albums:[


{
id:1,

title:"After Hours",

artist:"The Weeknd",

genre:"Pop",

year:2020,

image:"https://picsum.photos/400/400?1",

tracks:[
"Blinding Lights",
"Save Your Tears",
"After Hours"
],

rating:5,

comments:[]

},



{
id:2,

title:"DAMN.",

artist:"Kendrick Lamar",

genre:"Rap",

year:2017,

image:"https://picsum.photos/400/400?2",

tracks:[
"HUMBLE.",
"DNA.",
"LOVE."
],

rating:4,

comments:[]

},




{
id:3,

title:"1989",

artist:"Taylor Swift",

genre:"Pop",

year:2014,

image:"https://picsum.photos/400/400?3",

tracks:[
"Style",
"Blank Space"
],

rating:5,

comments:[]

},



{
id:4,

title:"Astroworld",

artist:"Travis Scott",

genre:"Rap",

year:2018,

image:"https://picsum.photos/400/400?4",

tracks:[
"SICKO MODE"
],

rating:4,

comments:[]

},



{
id:5,

title:"Random Access Memories",

artist:"Daft Punk",

genre:"Electronic",

year:2013,

image:"https://picsum.photos/400/400?5",

tracks:[
"Get Lucky"
],

rating:5,

comments:[]

},



{
id:6,

title:"AM",

artist:"Arctic Monkeys",

genre:"Rock",

year:2013,

image:"https://picsum.photos/400/400?6",

tracks:[
"Do I Wanna Know?"
],

rating:5,

comments:[]

}



]



}

},

computed:{



favorites(){


if(!this.currentUser){

return [];

}


return this.currentUser.favorites || [];


},





filteredAlbums(){


let result=[...this.albums];


if(this.search){


let text=this.search.toLowerCase();


result=result.filter(album=>


album.title.toLowerCase().includes(text)

||

album.artist.toLowerCase().includes(text)

||

album.genre.toLowerCase().includes(text)


);


}



return result;


},





discoverAlbums(){


let result=[...this.albums];



if(this.search){


let text=this.search.toLowerCase();


result=result.filter(album=>


album.title.toLowerCase().includes(text)

||

album.artist.toLowerCase().includes(text)

||

album.genre.toLowerCase().includes(text)


);


}





if(this.selectedGenre){


result=result.filter(album=>

album.genre===this.selectedGenre

);


}





if(this.sort==="recent"){


result.sort((a,b)=>b.year-a.year);


}



if(this.sort==="old"){


result.sort((a,b)=>a.year-b.year);


}



if(this.sort==="name"){


result.sort((a,b)=>

a.title.localeCompare(b.title)

);


}



return result;


},





artistAlbums(){


if(!this.selectedArtist){

return [];

}


return this.albums.filter(album=>

album.artist===this.selectedArtist.name

);


},





favoriteArtist(){


if(this.favorites.length===0){

return "None";

}



let artists={};



this.favorites.forEach(album=>{


artists[album.artist]=

(artists[album.artist] || 0)+1;


});



return Object.keys(artists).reduce((a,b)=>

artists[a]>artists[b] ? a:b

);



}




},







methods:{





registerUser(){


if(

!this.register.name ||

!this.register.email ||

!this.register.password

){

alert("Complete all fields");

return;

}



if(this.users.some(u=>

u.email===this.register.email

)){


alert("Account already exists");

return;

}





let user={


name:this.register.name,

email:this.register.email,

password:this.register.password,


avatar:"🎧",

bio:"",


createdAt:new Date().toLocaleDateString(),


favorites:[]


};



this.users.push(user);



localStorage.setItem(

"users",

JSON.stringify(this.users)

);



alert("Account created");


this.page="login";


},







loginUser(){



let user=this.users.find(u=>

u.email===this.login.email

&&

u.password===this.login.password

);





if(!user){


alert("Wrong login");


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


this.saveUser();



this.currentUser=null;


localStorage.removeItem(

"currentUser"

);


this.page="login";


},








saveUser(){


if(!this.currentUser){

return;

}



let index=this.users.findIndex(u=>

u.email===this.currentUser.email

);



if(index!==-1){


this.users[index]=this.currentUser;


}



localStorage.setItem(

"users",

JSON.stringify(this.users)

);



localStorage.setItem(

"currentUser",

JSON.stringify(this.currentUser)

);


},








handleFavorite(album,status){



if(!this.currentUser){


alert("Login required");


return;


}





if(status){


if(!this.currentUser.favorites.some(f=>

f.id===album.id

)){


this.currentUser.favorites.push(album);


}



}

else{


this.currentUser.favorites=

this.currentUser.favorites.filter(f=>

f.id!==album.id

);


}





this.saveUser();


},








goFavorites(){



if(!this.currentUser){


this.page="login";


return;


}



this.page="favorites";


},







openArtist(artist){


this.selectedArtist=artist;


this.page="artistDetail";


},







openAlbum(album){


this.selectedAlbum=album;


this.page="albumDetail";


},









// MUSIC PLAYER


playMusic(album){



this.currentTrack=album;


this.playing=true;


this.progress=0;



if(this.timer){

clearInterval(this.timer);

}





this.timer=setInterval(()=>{


if(this.playing){



this.progress++;



if(this.progress>=100){


this.progress=0;


this.playing=false;


clearInterval(this.timer);


}



}


},1000);



},








toggleMusic(){


this.playing=!this.playing;


},











rateAlbum(star){


if(this.selectedAlbum){


this.selectedAlbum.rating=star;


}


},








addComment(){


if(

this.newComment.trim()===""

){

return;

}



this.selectedAlbum.comments.push(

this.newComment

);



this.newComment="";


}







}





});










// COMPONENT ALBUM


app.component("album-card",{


props:{


album:Object


},



data(){


return{


favorite:false


}


},





template:`


<div class="card album-card">


<img :src="album.image">



<div class="card-body">


<h4>

{{album.title}}

</h4>



<p class="artist">

{{album.artist}}

</p>



<p>

🎵 {{album.genre}}

</p>




<button

class="btn btn-primary w-100 mb-2"

@click="$emit('play',album)"

>

▶️ Play

</button>




<button

class="btn btn-success w-100"

@click="favorite=!favorite; $emit('favorite-change',album,favorite)"

>

❤️ Favorite

</button>



</div>


</div>


`



});






app.mount("#app");

const { createApp } = Vue;


createApp({

data(){


return{


// =====================
// NAVIGATION
// =====================

page:"home",




// =====================
// USER
// =====================

currentUser:null,

users:[],



login:{


email:"",

password:""


},



register:{


name:"",

email:"",

password:""


},





// =====================
// SEARCH
// =====================


globalSearch:"",





// =====================
// SELECTED
// =====================


selectedAlbum:null,

selectedArtist:null,





// =====================
// PLAYER
// =====================


currentTrack:null,

showPlayer:false,

playing:false,

progress:0,

currentTime:"0:00",

duration:"0:00",

playlist:[],






// =====================
// DATA
// =====================


albums:[


{


id:1,

title:"After Hours",

artist:"The Weeknd",

genre:"Pop",

image:"https://picsum.photos/400/400?1",


description:"Album The Weeknd",



tracks:[


{

title:"Blinding Lights",

artist:"The Weeknd",

audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"


},


{


title:"Save Your Tears",

artist:"The Weeknd",

audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"


}


],


comments:[],


ratings:[]



},







{


id:2,

title:"DAMN.",

artist:"Kendrick Lamar",

genre:"Rap",

image:"https://picsum.photos/400/400?2",


description:"Album Kendrick Lamar",



tracks:[


{


title:"DNA",

artist:"Kendrick Lamar",

audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"


},



{


title:"HUMBLE",

artist:"Kendrick Lamar",

audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"


}


],


comments:[],


ratings:[]


},







{


id:3,

title:"Astroworld",

artist:"Travis Scott",

genre:"Rap",

image:"https://picsum.photos/400/400?3",


description:"Album Travis Scott",




tracks:[


{


title:"STARGAZING",

artist:"Travis Scott",

audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"


}



],



comments:[],


ratings:[]


}



],







artists:[



{


name:"The Weeknd",

genre:"Pop",

image:"https://picsum.photos/500/500?10",

bio:"Canadian singer."

},





{


name:"Kendrick Lamar",

genre:"Rap",

image:"https://picsum.photos/500/500?11",

bio:"American rapper."

},






{


name:"Travis Scott",

genre:"Rap",

image:"https://picsum.photos/500/500?12",

bio:"American rapper."

}



],





favorites:[],


history:[]




}


},



computed:{



// =====================
// FAVORITES
// =====================


favorites(){


if(!this.currentUser){

return [];

}



return this.currentUser.favorites || [];


},







// =====================
// SEARCH ALBUMS
// =====================


searchAlbums(){



if(!this.globalSearch){


return this.albums;


}




let text=this.globalSearch.toLowerCase();




return this.albums.filter(album=>


album.title.toLowerCase().includes(text)

||

album.artist.toLowerCase().includes(text)


);



},







// =====================
// SEARCH ARTISTS
// =====================


searchArtists(){



if(!this.globalSearch){


return this.artists;


}





let text=this.globalSearch.toLowerCase();






return this.artists.filter(artist=>


artist.name.toLowerCase().includes(text)


);



},







// =====================
// ARTIST ALBUMS
// =====================


artistAlbums(){



if(!this.selectedArtist){


return [];


}





return this.albums.filter(album=>


album.artist===this.selectedArtist.name


);



},







// =====================
// RECOMMENDATIONS
// =====================


recommendedAlbums(){



return this.albums.slice(0,3);



}






},







methods:{





// =====================
// SAVE USER
// =====================


saveUser(){



localStorage.setItem(

"users",

JSON.stringify(this.users)

);




if(this.currentUser){


localStorage.setItem(

"currentUser",

JSON.stringify(this.currentUser)

);


}



},







// =====================
// REGISTER
// =====================


registerUser(){



let exists=this.users.find(


u=>u.email===this.register.email


);





if(exists){


alert("Email déjà utilisé");


return;


}






let user={



name:this.register.name,


email:this.register.email,


password:this.register.password,


favorites:[],


history:[],


bio:""



};






this.users.push(user);



this.currentUser=user;



this.saveUser();





this.page="home";






this.register={


name:"",

email:"",

password:""


};



},







// =====================
// LOGIN
// =====================


loginUser(){



let user=this.users.find(


u=>


u.email===this.login.email

&&

u.password===this.login.password



);






if(!user){


alert("Identifiants incorrects");


return;


}





this.currentUser=user;



this.page="home";



this.saveUser();




},







// =====================
// LOGOUT
// =====================


logout(){



this.currentUser=null;



localStorage.removeItem(

"currentUser"

);



this.page="home";



},







// =====================
// OPEN ALBUM
// =====================


openAlbum(album){



this.selectedAlbum=album;



this.page="albumDetail";



},







// =====================
// OPEN ARTIST
// =====================


openArtist(artist){



this.selectedArtist=artist;



this.page="artistDetail";



},







// =====================
// FAVORITES
// =====================


handleFavorite(album){



if(!this.currentUser){


alert("Connecte-toi pour ajouter un favori");


return;


}







if(!this.currentUser.favorites){



this.currentUser.favorites=[];


}







let index=this.currentUser.favorites.findIndex(


fav=>fav.id===album.id


);







if(index!==-1){



this.currentUser.favorites.splice(index,1);



}

else{


this.currentUser.favorites.push(album);



}






this.saveUser();



},




// =====================
// PLAY MUSIC
// =====================


playMusic(track){



this.currentTrack=track;


this.showPlayer=true;



this.playlist=[];





this.albums.forEach(album=>{



album.tracks.forEach(song=>{



this.playlist.push(song);



});



});







if(this.currentUser){



if(!this.currentUser.history){



this.currentUser.history=[];



}






let already=this.currentUser.history.find(


song=>song.title===track.title


);







if(!already){



this.currentUser.history.push(track);



}






this.saveUser();



}






this.$nextTick(()=>{



if(this.$refs.audio){



this.$refs.audio.play();



this.playing=true;



}



});



},







// =====================
// PLAY / PAUSE
// =====================


toggleMusic(){



if(!this.$refs.audio){


return;


}







if(this.playing){



this.$refs.audio.pause();



}

else{



this.$refs.audio.play();



}







this.playing=!this.playing;



},







// =====================
// NEXT TRACK
// =====================


nextTrack(){



if(!this.playlist.length){


return;


}







let index=this.playlist.findIndex(


track=>

track.title===this.currentTrack.title



);






let next=this.playlist[index+1];







if(!next){



next=this.playlist[0];



}







this.playMusic(next);



},







// =====================
// PREVIOUS TRACK
// =====================


previousTrack(){



if(!this.playlist.length){


return;


}






let index=this.playlist.findIndex(


track=>

track.title===this.currentTrack.title



);







let previous=this.playlist[index-1];








if(!previous){



previous=this.playlist[this.playlist.length-1];



}






this.playMusic(previous);



},







// =====================
// AUDIO TIME
// =====================


updateProgress(){



let audio=this.$refs.audio;





if(!audio){



return;



}







if(audio.duration){



this.progress=(

audio.currentTime /

audio.duration

)*100;



}







this.currentTime=this.formatTime(

audio.currentTime

);







this.duration=this.formatTime(

audio.duration

);



},







// =====================
// CHANGE POSITION
// =====================


changeProgress(){



let audio=this.$refs.audio;






if(audio && audio.duration){



audio.currentTime=

(this.progress/100)

*

audio.duration;



}



},







// =====================
// FORMAT TIME
// =====================


formatTime(seconds){



if(isNaN(seconds)){



return "0:00";



}





let minutes=Math.floor(seconds/60);



let secs=Math.floor(seconds%60);






if(secs<10){



secs="0"+secs;



}





return minutes+":"+secs;



},





// =====================
// CLOSE METHODS
// =====================


},







// =====================
// CREATED
// =====================


created(){





// Charger les utilisateurs


let savedUsers = localStorage.getItem("users");



if(savedUsers){



this.users = JSON.parse(savedUsers);



}








// Charger utilisateur connecté


let savedUser = localStorage.getItem("currentUser");






if(savedUser){



this.currentUser = JSON.parse(savedUser);



}







},







}).mount("#app");

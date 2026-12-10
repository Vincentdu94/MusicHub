

const { createApp } = Vue;




createApp({



data(){



return{



// ======================
// NAVIGATION
// ======================


page:"home",







// ======================
// USER
// ======================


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







// ======================
// SEARCH
// ======================


globalSearch:"",


search:"",







// ======================
// SELECTED
// ======================


selectedAlbum:null,


selectedArtist:null,







// ======================
// MUSIC PLAYER
// ======================


currentTrack:null,


showPlayer:false,


playing:false,


progress:0,


currentTime:"0:00",


duration:"0:00",



playlist:[],








// ======================
// COMMENTS
// ======================


newComment:"",







// ======================
// HISTORY
// ======================


history:[],







// ======================
// ALBUMS
// ======================


albums:[



{


id:1,


title:"After Hours",


artist:"The Weeknd",


genre:"Pop",


year:2020,


image:"https://picsum.photos/400/400?1",


description:"Album de The Weeknd.",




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


year:2017,


image:"https://picsum.photos/400/400?2",


description:"Album Kendrick Lamar.",



tracks:[


{


title:"DNA.",


artist:"Kendrick Lamar",


audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"


},


{


title:"HUMBLE.",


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


year:2018,


image:"https://picsum.photos/400/400?3",


description:"Album Travis Scott.",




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







// ======================
// ARTISTS
// ======================


artists:[


{


name:"The Weeknd",


genre:"Pop",


image:"https://picsum.photos/500/500?10",


bio:"Artiste canadien.",


followers:250000


},




{


name:"Kendrick Lamar",


genre:"Rap",


image:"https://picsum.photos/500/500?11",


bio:"Rappeur américain.",


followers:180000


},




{


name:"Travis Scott",


genre:"Rap",


image:"https://picsum.photos/500/500?12",


bio:"Rappeur américain.",


followers:220000


}



],






favorites:[]



}



},



computed:{



// ======================
// FAVORITES
// ======================


favorites(){



if(!this.currentUser){


return [];


}



return this.currentUser.favorites || [];



},







// ======================
// FILTER ALBUMS
// ======================


filteredAlbums(){



let result=this.albums;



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







// ======================
// SEARCH ALBUMS
// ======================


searchAlbums(){



if(!this.globalSearch){


return [];

}



let text=this.globalSearch.toLowerCase();





return this.albums.filter(album=>



album.title.toLowerCase().includes(text)

||

album.artist.toLowerCase().includes(text)



);



},







// ======================
// SEARCH ARTISTS
// ======================


searchArtists(){



if(!this.globalSearch){


return [];

}



let text=this.globalSearch.toLowerCase();





return this.artists.filter(artist=>



artist.name.toLowerCase().includes(text)



);



},







// ======================
// ARTIST ALBUMS
// ======================


artistAlbums(){



if(!this.selectedArtist){


return [];


}







return this.albums.filter(album=>



album.artist===this.selectedArtist.name



);



},







// ======================
// RECOMMENDATIONS
// ======================


recommendedAlbums(){



if(!this.history.length){



return this.albums.slice(0,3);



}






let genres=this.history.map(album=>album.genre);






let result=this.albums.filter(album=>



genres.includes(album.genre)



);






return result.slice(0,6);



},







// ======================
// TOP ALBUMS
// ======================


topAlbums(){



return this.albums.slice(0,5);



},







// ======================
// ARTIST STATS
// ======================


artistStats(){



if(!this.selectedArtist){



return {

albums:0,

tracks:0,

followers:0

};



}






let albums=this.artistAlbums;






return {



albums:albums.length,


tracks:albums.reduce(

(total,album)=>

total+album.tracks.length

,0),


followers:this.selectedArtist.followers



};



},







// ======================
// SIMILAR ARTISTS
// ======================


similarArtists(){



if(!this.selectedArtist){



return [];



}






return this.artists.filter(artist=>



artist.genre===this.selectedArtist.genre

&&

artist.name!==this.selectedArtist.name



);



},







// ======================
// RATING
// ======================


averageRating(){



if(!this.selectedAlbum){



return 0;



}






if(this.selectedAlbum.ratings.length===0){



return 0;



}






let total=

this.selectedAlbum.ratings.reduce(

(sum,r)=>sum+r.note,

0

);






return (

total /

this.selectedAlbum.ratings.length

).toFixed(1);



}



},



methods:{





// ======================
// SAVE
// ======================


saveUser(){



if(!this.currentUser){

return;

}



localStorage.setItem(

"currentUser",

JSON.stringify(this.currentUser)

);



localStorage.setItem(

"users",

JSON.stringify(this.users)

);



},







// ======================
// REGISTER
// ======================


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


bio:"",


favorites:[],


history:[],


playlists:[]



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







// ======================
// LOGIN
// ======================


loginUser(){



let user=this.users.find(



u=>

u.email===this.login.email

&&

u.password===this.login.password



);







if(!user){



alert("Email ou mot de passe incorrect");


return;


}







this.currentUser=user;


this.history=user.history || [];





this.saveUser();





this.page="home";



},







// ======================
// LOGOUT
// ======================


logout(){



this.currentUser=null;



localStorage.removeItem(

"currentUser"

);



this.page="home";



},







// ======================
// NAVIGATION
// ======================


goFavorites(){



if(!this.currentUser){



this.page="login";

return;


}





this.page="favorites";



},






openAlbum(album){



this.selectedAlbum=album;


this.page="albumDetail";



},






openArtist(artist){



this.selectedArtist=artist;


this.page="artistDetail";



},







// ======================
// FAVORITES
// ======================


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


// retirer des favoris

this.currentUser.favorites.splice(index,1);



}

else{


// ajouter aux favoris


this.currentUser.favorites.push({


id:album.id,

title:album.title,

artist:album.artist,

image:album.image,

genre:album.genre,

tracks:album.tracks


});



}







this.favorites=this.currentUser.favorites;



this.saveUser();



}







// ======================
// PLAY MUSIC
// ======================


playMusic(track){



this.currentTrack=track;



this.showPlayer=true;



this.playlist=[];



this.albums.forEach(album=>{



album.tracks.forEach(t=>{



this.playlist.push(t);



});



});








if(this.currentUser){



if(!this.currentUser.history){



this.currentUser.history=[];



}







let exist=this.currentUser.history.some(



t=>t.title===track.title



);






if(!exist){



this.currentUser.history.push(track);



}






this.history=this.currentUser.history;



this.saveUser();



}







this.$nextTick(()=>{



if(this.$refs.audio){



this.$refs.audio.play();



this.playing=true;



}



});



},







// ======================
// PLAY PAUSE
// ======================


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







// ======================
// PROGRESS
// ======================


updateProgress(){



let audio=this.$refs.audio;



if(!audio){

return;

}



this.progress=

(audio.currentTime/audio.duration)*100 || 0;





this.currentTime=

this.formatTime(audio.currentTime);





this.duration=

this.formatTime(audio.duration);



},







changeProgress(){



if(this.$refs.audio){



this.$refs.audio.currentTime=

(this.progress/100)*this.$refs.audio.duration;



}



},







// ======================
// NEXT
// ======================


nextTrack(){



let index=this.playlist.findIndex(



t=>t.title===this.currentTrack.title



);






let next=this.playlist[index+1];






if(!next){



next=this.playlist[0];



}






this.playMusic(next);



},







// ======================
// PREVIOUS
// ======================


previousTrack(){



let index=this.playlist.findIndex(



t=>t.title===this.currentTrack.title



);






let previous=this.playlist[index-1];







if(!previous){



previous=this.playlist[this.playlist.length-1];



}






this.playMusic(previous);



},







// ======================
// TIME
// ======================


formatTime(seconds){



if(isNaN(seconds)){



return "0:00";



}



let min=Math.floor(seconds/60);


let sec=Math.floor(seconds%60);





if(sec<10){



sec="0"+sec;



}





return min+":"+sec;



},






// ======================
// CLOSE METHODS
// ======================


},







// ======================
// CREATED
// ======================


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





this.history = this.currentUser.history || [];



}





}






}).mount("#app");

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


search:"",

globalSearch:"",


selectedGenre:"",


sort:"recent",







// ======================
// PLAYLIST
// ======================


newPlaylist:"",


commentText:"",







// ======================
// MUSIC
// ======================


currentTrack:null,


playing:false,


progress:0,


currentTime:"0:00",


duration:"0:00",


volume:0.8,



playlist:[],







// ======================
// RECOMMENDATIONS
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


audio:"music/afterhours.mp3"


},



{


id:2,


title:"DAMN.",


artist:"Kendrick Lamar",


genre:"Rap",


year:2017,


image:"https://picsum.photos/400/400?2",


audio:"music/damn.mp3"


},



{


id:3,


title:"Astroworld",


artist:"Travis Scott",


genre:"Rap",


year:2018,


image:"https://picsum.photos/400/400?3",


audio:"music/astro.mp3"


}



],







// ======================
// ARTISTS
// ======================


artists:[


{


name:"The Weeknd",


image:"https://picsum.photos/500/500?10",


bio:"Canadian artist known worldwide."


},



{


name:"Kendrick Lamar",


image:"https://picsum.photos/500/500?11",


bio:"American rapper and songwriter."


},



{


name:"Travis Scott",


image:"https://picsum.photos/500/500?12",


bio:"American rapper and producer."


}



]



}


},

// ======================
// COMPUTED
// ======================


computed:{







// FAVORITES


favorites(){


if(!this.currentUser){


return [];

}


return this.currentUser.favorites || [];


},







// ALBUM FILTER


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







// DISCOVER FILTER


discoverAlbums(){



let result=[...this.albums];





if(this.selectedGenre){



result=result.filter(album=>


album.genre===this.selectedGenre


);



}







if(this.sort==="name"){



result.sort((a,b)=>

a.title.localeCompare(b.title)

);



}






if(this.sort==="old"){



result.sort((a,b)=>

a.year-b.year

);



}






if(this.sort==="recent"){



result.sort((a,b)=>

b.year-a.year

);



}





return result;



},









// ARTIST ALBUMS


artistAlbums(){


if(!this.selectedArtist){


return [];

}



return this.albums.filter(album=>

album.artist===this.selectedArtist.name

);



},









// USER PUBLIC


publicUsers(){



return this.users;



},







// PUBLIC PLAYLISTS


publicPlaylists(){



let playlists=[];





this.users.forEach(user=>{



if(user.playlists){



user.playlists.forEach(playlist=>{



if(playlist.public){



playlists.push({


...playlist,


owner:user.name,


ownerEmail:user.email



});



}



});



}



});





return playlists;



},









// FAVORITE GENRES


favoriteGenres(){



let genres={};





this.history.forEach(album=>{



if(album.genre){



genres[album.genre]=

(genres[album.genre]||0)+1;



}



});






return Object.keys(genres).sort(

(a,b)=>genres[b]-genres[a]

).slice(0,3);



},









// RECOMMENDATIONS


recommendedAlbums(){



let genres=this.favoriteGenres;





let result=this.albums.filter(album=>


genres.includes(album.genre)


);





result=result.filter(album=>


!this.history.some(h=>

h.id===album.id

)


);







if(result.length===0){



return this.albums.slice(0,3);



}






return result.slice(0,6);



},







// SEARCH ALBUMS


searchAlbums(){



if(!this.globalSearch){



return [];

}



let text=this.globalSearch.toLowerCase();





return this.albums.filter(album=>



album.title.toLowerCase().includes(text)

||

album.artist.toLowerCase().includes(text)

||

album.genre.toLowerCase().includes(text)



);



},







// SEARCH ARTISTS


searchArtists(){



if(!this.globalSearch){



return [];

}





let text=this.globalSearch.toLowerCase();





return this.artists.filter(artist=>



artist.name.toLowerCase().includes(text)



);



},







// SEARCH USERS


searchUsers(){



if(!this.globalSearch){



return [];

}





let text=this.globalSearch.toLowerCase();





return this.users.filter(user=>



user.name.toLowerCase().includes(text)

||

user.email.toLowerCase().includes(text)



);



}





},

methods:{







// ======================
// REGISTER
// ======================


registerUser(){



let user={


name:this.register.name,


email:this.register.email,


password:this.register.password,


avatar:"🎧",


bio:"",


createdAt:new Date().toLocaleDateString(),



favorites:[],


playlists:[],


followers:[],


following:[],


history:[]


};






this.users.push(user);



localStorage.setItem(

"users",

JSON.stringify(this.users)

);





alert("Account created 🎵");



this.page="login";



},









// ======================
// LOGIN
// ======================


loginUser(){



let user=this.users.find(u=>



u.email===this.login.email

&&

u.password===this.login.password



);






if(!user){



alert("Wrong credentials");


return;


}






this.currentUser=user;



this.history=user.history || [];




localStorage.setItem(

"currentUser",

JSON.stringify(user)

);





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



this.page="login";



},









// ======================
// SAVE USER
// ======================


saveUser(){



if(!this.currentUser){

return;

}





let index=this.users.findIndex(

u=>u.email===this.currentUser.email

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









// ======================
// FAVORITES
// ======================


handleFavorite(album){



if(!this.currentUser){



alert("Login required");


return;


}





let index=this.currentUser.favorites.findIndex(

a=>a.id===album.id

);





if(index===-1){



this.currentUser.favorites.push(album);



}

else{



this.currentUser.favorites.splice(index,1);



}





this.saveUser();



},









// ======================
// NAV FAVORITES
// ======================


goFavorites(){



this.page="favorites";



},









// ======================
// OPEN ARTIST
// ======================


openArtist(artist){



this.selectedArtist=artist;



this.page="artistDetail";



},









// ======================
// CREATE PLAYLIST
// ======================


createPlaylist(){



if(!this.currentUser){


alert("Login required");


return;


}






if(!this.newPlaylist.trim()){


return;


}







this.currentUser.playlists.push({



name:this.newPlaylist,


albums:[],


public:false,


likes:0,


comments:[]



});







this.newPlaylist="";



this.saveUser();



},









// ======================
// ADD TO PLAYLIST
// ======================


addToPlaylist(album){



if(!this.currentUser){



alert("Login required");


return;


}





if(this.currentUser.playlists.length===0){



alert("Create playlist first");


return;


}





let playlist=this.currentUser.playlists[0];






if(!playlist.albums.some(a=>a.id===album.id)){



playlist.albums.push(album);



}







this.saveUser();



},









// REMOVE PLAYLIST ITEM
// ======================


removeFromPlaylist(playlist,album){



playlist.albums=

playlist.albums.filter(a=>

a.id!==album.id

);





this.saveUser();



},





// ======================
// SOCIAL FOLLOW
// ======================


followUser(user){



if(!this.currentUser){

return;

}






let already=this.currentUser.following.some(

u=>u.email===user.email

);







if(already){



this.currentUser.following=

this.currentUser.following.filter(

u=>u.email!==user.email

);



user.followers=

user.followers.filter(

u=>u.email!==this.currentUser.email

);



}

else{



this.currentUser.following.push({


email:user.email,


name:user.name


});





user.followers.push({


email:this.currentUser.email,


name:this.currentUser.name


});



}






this.saveUser();



localStorage.setItem(

"users",

JSON.stringify(this.users)

);



},










// CHECK FOLLOW
// ======================


isFollowing(user){



if(!this.currentUser){



return false;


}





return this.currentUser.following.some(

u=>u.email===user.email

);



},










// PUBLIC PLAYLIST
// ======================


makePlaylistPublic(playlist){



playlist.public=true;



playlist.likes=0;



playlist.comments=[];




this.saveUser();



},










// LIKE PLAYLIST
// ======================


likePlaylist(playlist){



playlist.likes++;



},










// COMMENT
// ======================


commentPlaylist(playlist){



if(!this.commentText.trim()){


return;


}





playlist.comments.push(


this.currentUser.name

+

" : "

+

this.commentText



);





this.commentText="";



},










// ======================
// MUSIC PLAYER
// ======================


playMusic(album){



this.currentTrack=album;



this.playlist=this.albums;





// HISTORY


if(this.currentUser){



if(!this.currentUser.history){



this.currentUser.history=[];



}





this.currentUser.history.push(album);



this.history=this.currentUser.history;



this.saveUser();



}







this.$nextTick(()=>{



if(this.$refs.audio){



this.$refs.audio.volume=this.volume;



this.$refs.audio.play();



this.playing=true;



}



});



},










// PLAY / PAUSE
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










// UPDATE BAR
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










// CHANGE POSITION
// ======================


changeProgress(){



let audio=this.$refs.audio;



if(audio){



audio.currentTime=

(this.progress/100)*audio.duration;



}



},










// VOLUME
// ======================


changeVolume(){



if(this.$refs.audio){



this.$refs.audio.volume=this.volume;



}



},










// NEXT TRACK
// ======================


nextTrack(){



let index=this.playlist.findIndex(

a=>a.id===this.currentTrack.id

);





let next=this.playlist[index+1];






if(!next){



next=this.playlist[0];



}





this.playMusic(next);



},










// PREVIOUS TRACK
// ======================


previousTrack(){



let index=this.playlist.findIndex(

a=>a.id===this.currentTrack.id

);





let previous=this.playlist[index-1];






if(!previous){



previous=this.playlist[this.playlist.length-1];



}






this.playMusic(previous);



},










// TIME FORMAT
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



}





},










// ======================
// CREATED
// ======================


created(){



let users=

localStorage.getItem("users");



if(users){



this.users=JSON.parse(users);



}






let current=

localStorage.getItem("currentUser");





if(current){



this.currentUser=

JSON.parse(current);



this.history=this.currentUser.history || [];



}





}




}).mount("#app");

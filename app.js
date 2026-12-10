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
// PROFILE / ARTIST / ALBUM
// ======================


selectedAlbum:null,


selectedArtist:null,


newComment:"",


userRating:0,







// ======================
// PLAYLIST
// ======================


newPlaylist:"",


commentText:"",







// ======================
// MUSIC PLAYER
// ======================


currentTrack:null,


playing:false,


playlist:[],


progress:0,


currentTime:"0:00",


duration:"0:00",


volume:0.8,







// ======================
// RECOMMENDATION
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


audio:"music/afterhours.mp3",


description:"Fourth studio album by The Weeknd.",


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


audio:"music/damn.mp3",


description:"A famous Kendrick Lamar album.",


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


audio:"music/astro.mp3",


description:"Popular Travis Scott album.",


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


image:"https://picsum.photos/500/500?10",


bio:"Canadian singer known worldwide.",


followers:2500000,


following:false,


genre:"Pop"


},




{


name:"Kendrick Lamar",


image:"https://picsum.photos/500/500?11",


bio:"American rapper and songwriter.",


followers:1800000,


following:false,


genre:"Rap"


},




{


name:"Travis Scott",


image:"https://picsum.photos/500/500?12",


bio:"American rapper and producer.",


followers:2200000,


following:false,


genre:"Rap"


}



]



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
// DISCOVER
// ======================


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

||

album.genre.toLowerCase().includes(text)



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
// SEARCH USERS
// ======================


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



},







// ======================
// PUBLIC USERS
// ======================


publicUsers(){



return this.users;



},







// ======================
// PUBLIC PLAYLISTS
// ======================


publicPlaylists(){



let result=[];




this.users.forEach(user=>{



if(user.playlists){



user.playlists.forEach(playlist=>{



if(playlist.public){



result.push({


...playlist,


owner:user.name


});



}



});



}



});





return result;



},







// ======================
// FAVORITE GENRES
// ======================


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







// ======================
// RECOMMENDATION
// ======================


recommendedAlbums(){



let genres=this.favoriteGenres;





let result=this.albums.filter(album=>



genres.includes(album.genre)



);





result=result.filter(album=>



!this.history.some(h=>h.id===album.id)



);






if(result.length===0){



return this.albums.slice(0,3);



}





return result.slice(0,6);



},







// ======================
// ALBUM RATING
// ======================


averageRating(){



if(!this.selectedAlbum){



return 0;


}





if(this.selectedAlbum.ratings.length===0){



return 0;



}





let total=this.selectedAlbum.ratings.reduce(

(sum,r)=>sum+r.note,

0

);





return (

total /

this.selectedAlbum.ratings.length

).toFixed(1);



},







// ======================
// TOP ALBUMS
// ======================


topAlbums(){



return [...this.albums].sort((a,b)=>{





let aScore=

a.ratings.length ?

a.ratings.reduce(

(x,y)=>x+y.note,

0

)/a.ratings.length

:

0;







let bScore=

b.ratings.length ?

b.ratings.reduce(

(x,y)=>x+y.note,

0

)/b.ratings.length

:

0;






return bScore-aScore;



}).slice(0,5);



},







// ======================
// ARTIST STATS
// ======================


artistStats(){



if(!this.selectedArtist){



return {};



}





let albums=this.albums.filter(album=>



album.artist===this.selectedArtist.name



);





return{


albums:albums.length,


tracks:albums.length*10,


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



artist.name!==this.selectedArtist.name

&&

artist.genre===this.selectedArtist.genre



);



}





},






methods:{







// ======================
// SAVE USER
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



alert("Email already used");


return;


}







let user={



name:this.register.name,


email:this.register.email,


password:this.register.password,


avatar:"🎧",


bio:"",


favorites:[],


history:[],


following:[],


followers:[],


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



alert("Wrong credentials");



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
// FAVORITES
// ======================


handleFavorite(album){



if(!this.currentUser){



alert("Login required");



return;


}







if(!this.currentUser.favorites){



this.currentUser.favorites=[];



}






let index=this.currentUser.favorites.findIndex(


a=>a.id===album.id



);







if(index!==-1){



this.currentUser.favorites.splice(

index,

1

);



}

else{



this.currentUser.favorites.push(album);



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







// ======================
// PLAYLIST
// ======================


createPlaylist(){



if(!this.currentUser){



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







addToPlaylist(album){



if(!this.currentUser){



alert("Login required");



return;


}







let playlist=this.currentUser.playlists[0];






if(!playlist){



alert("Create playlist first");



return;


}







let exists=playlist.albums.some(

a=>a.id===album.id

);







if(!exists){



playlist.albums.push(album);



}






this.saveUser();



},







removeFromPlaylist(playlist,album){



playlist.albums=

playlist.albums.filter(

a=>a.id!==album.id

);





this.saveUser();



},







makePlaylistPublic(playlist){



playlist.public=true;



this.saveUser();



},







// ======================
// OPEN PAGES
// ======================


openAlbum(album){



this.selectedAlbum=album;



this.page="albumDetail";



},







openArtist(artist){



this.selectedArtist=artist;



this.page="artistDetail";



},







// ======================
// COMMENTS
// ======================


addAlbumComment(){



if(!this.currentUser){



return;


}






if(!this.newComment.trim()){



return;


}







this.selectedAlbum.comments.push(



this.currentUser.name

+

" : "

+

this.newComment



);







this.newComment="";



},







commentPlaylist(playlist){



if(!this.commentText.trim()){



return;


}







playlist.comments.push(



this.commentText



);






this.commentText="";



},









// ======================
// RATING
// ======================


rateAlbum(note){



if(!this.currentUser){



alert("Login required");



return;


}







let existing=this.selectedAlbum.ratings.find(



r=>r.email===this.currentUser.email



);






if(existing){



existing.note=note;



}

else{



this.selectedAlbum.ratings.push({



email:this.currentUser.email,


name:this.currentUser.name,


note:note



});



}






this.userRating=note;



},







// ======================
// FOLLOW USER
// ======================


followUser(user){



if(!this.currentUser){



alert("Login required");



return;


}






if(user.email===this.currentUser.email){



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






if(!user.followers){



user.followers=[];



}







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







// ======================
// FOLLOW ARTIST
// ======================


followArtist(){



if(!this.currentUser){



alert("Login required");



return;


}






this.selectedArtist.following=

!this.selectedArtist.following;








if(this.selectedArtist.following){



this.selectedArtist.followers++;



}

else{



this.selectedArtist.followers--;



}



},







// ======================
// PLAY MUSIC
// ======================


playMusic(album){



if(!album.audio){



alert("No audio available");



return;


}







this.currentTrack=album;



this.playlist=this.albums;







if(this.currentUser){



if(!this.currentUser.history){



this.currentUser.history=[];



}








let exists=this.currentUser.history.some(



a=>a.id===album.id



);







if(!exists){



this.currentUser.history.push(album);



}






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







// ======================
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







// ======================
// AUDIO PROGRESS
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



let audio=this.$refs.audio;





if(audio){



audio.currentTime=

(this.progress/100)*audio.duration;



}



},







changeVolume(){



if(this.$refs.audio){



this.$refs.audio.volume=this.volume;



}



},







// ======================
// NEXT / PREVIOUS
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
// CREATED
// ======================


},






created(){



// Charger les utilisateurs sauvegardés


let savedUsers=

localStorage.getItem("users");





if(savedUsers){



this.users=

JSON.parse(savedUsers);



}







// Charger utilisateur connecté


let savedUser=

localStorage.getItem("currentUser");






if(savedUser){



this.currentUser=

JSON.parse(savedUser);






this.history=

this.currentUser.history || [];



}






},






// ======================
// END APP
// ======================


}).mount("#app");

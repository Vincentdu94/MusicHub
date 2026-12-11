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
// ALBUM DETAIL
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
// ALBUMS
// =====================


albums:[



{


id:1,


title:"After Hours",


artist:"The Weeknd",


genre:"Pop",


image:"https://picsum.photos/400/400?1",


description:"Album The Weeknd.",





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



]



},








{


id:2,


title:"DAMN.",


artist:"Kendrick Lamar",


genre:"Rap",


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



]



},








{


id:3,


title:"Astroworld",


artist:"Travis Scott",


genre:"Rap",


image:"https://picsum.photos/400/400?3",


description:"Album Travis Scott.",






tracks:[


{


title:"STARGAZING",


artist:"Travis Scott",


audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"


}



]



}



],







// =====================
// ARTISTS
// =====================


artists:[



{


name:"The Weeknd",


genre:"Pop",


image:"https://picsum.photos/500/500?10",


bio:"Artiste canadien."

},




{


name:"Kendrick Lamar",


genre:"Rap",


image:"https://picsum.photos/500/500?11",


bio:"Rappeur américain."

},





{


name:"Travis Scott",


genre:"Rap",


image:"https://picsum.photos/500/500?12",


bio:"Rappeur américain."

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



if(this.globalSearch===""){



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



if(this.globalSearch===""){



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



return this.albums;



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



let exist=this.users.find(


user=>user.email===this.register.email


);






if(exist){



alert("Cet email existe déjà");


return;



}






let user={



name:this.register.name,


email:this.register.email,


password:this.register.password,


bio:"",


favorites:[],


history:[]



};







this.users.push(user);




this.currentUser = this.users.find(
    u => u.email === this.login.email &&
         u.password === this.login.password
);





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




this.saveUser();



this.page="home";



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
// FAVORITES
// =====================


handleFavorite(album){

    if(!this.currentUser){
        alert("Connecte-toi pour ajouter un favori");
        return;
    }

    if(!this.currentUser.favorites){
        this.currentUser.favorites = [];
    }

    const index = this.currentUser.favorites.findIndex(
        fav => fav.id === album.id
    );

    if(index === -1){
        this.currentUser.favorites.push(album);
    }else{
        this.currentUser.favorites.splice(index,1);
    }

    // mettre à jour le tableau users
    const userIndex = this.users.findIndex(
        u => u.email === this.currentUser.email
    );

    if(userIndex !== -1){
        this.users[userIndex] = this.currentUser;
    }

    localStorage.setItem("users", JSON.stringify(this.users));
    localStorage.setItem("currentUser", JSON.stringify(this.currentUser));

    console.log(this.currentUser.favorites);
}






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
// PLAY MUSIC
// =====================


playMusic(track){



this.currentTrack=track;



this.showPlayer=true;





// création playlist complète


this.playlist=[];






this.albums.forEach(album=>{



album.tracks.forEach(song=>{



this.playlist.push(song);



});



});








// historique


if(this.currentUser){





if(!this.currentUser.history){



this.currentUser.history=[];



}






let exists=this.currentUser.history.find(



song=>song.title===track.title



);







if(!exists){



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
// NEXT
// =====================


nextTrack(){



if(this.playlist.length===0){



return;



}






let index=this.playlist.findIndex(



song=>song.title===this.currentTrack.title



);







let next=this.playlist[index+1];






if(!next){



next=this.playlist[0];



}






this.playMusic(next);



},









// =====================
// PREVIOUS
// =====================


previousTrack(){



if(this.playlist.length===0){



return;



}







let index=this.playlist.findIndex(



song=>song.title===this.currentTrack.title



);







let previous=this.playlist[index-1];







if(!previous){



previous=this.playlist[this.playlist.length-1];



}






this.playMusic(previous);



},









// =====================
// UPDATE PROGRESS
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





let sec=Math.floor(seconds%60);







if(sec<10){



sec="0"+sec;



}







return minutes+":"+sec;



},




// =====================
// CLOSE METHODS
// =====================


},







// =====================
// CREATED
// =====================


created(){





// récupérer les utilisateurs


let savedUsers = localStorage.getItem("users");




if(savedUsers){



this.users = JSON.parse(savedUsers);



}









// récupérer utilisateur connecté


let savedUser = localStorage.getItem("currentUser");






if(savedUser){



this.currentUser = JSON.parse(savedUser);



}







},







}).mount("#app");

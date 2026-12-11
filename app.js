
// =========================
// CREATION VUE
// =========================


const { createApp } = Vue;




createApp({



// =========================
// DATA
// =========================


data(){


return {



// PAGE ACTUELLE

page:"home",






// USERS


users:[],


currentUser:null,






// LOGIN


login:{


email:"",


password:""


},






// REGISTER


register:{


name:"",


email:"",


password:""


},







// ALBUMS SELECTION


selectedAlbum:null,



selectedArtist:null,







// SEARCH


searchText:"",






// MUSIQUE


currentTrack:null,


showPlayer:false,


playing:false,


progress:0,


currentTime:"0:00",


duration:"0:00",






playlist:[],


currentIndex:0,








// =========================
// ALBUM DATA
// =========================



albums:[



{


id:1,


title:"After Hours",


artist:"The Weeknd",


genre:"Pop",


description:"Album After Hours.",


image:"images/afterhours.jpeg",


tracks:[


{


title:"Blinding Lights",


artist:"The Weeknd",


audio:"audio/The Weeknd - Blinding Lights (Lyrics).mp3"


},



{


title:"Save Your Tears",


artist:"The Weeknd",


audio:"audio/The Weeknd - Save Your Tears (Lyrics).mp3"


}



]



},







{


id:2,


title:"UTOPIA",


artist:"Travis Scott",


genre:"Rap",


description:"Album UTOPIA.",


image:"images/utopia.jpg",


tracks:[



{


title:"FE!N",


artist:"Travis Scott",


audio:"audio/Travis Scott - FE!N (Lyrics).mp3"


},



{


title:"MELTDOWN",


artist:"Travis Scott",


audio:"audio/meltdown.mp3"


}



]


},

{
    title:"GUTS",
    artist:"Olivia Rodrigo",
    genre:"Pop",
    image:"images/Olivia-Rodrigo-Guts.webp",
    tracks:[
        {
            title:"vampire",
            audio:"audio/Olivia Rodrigo - vampire (Official Lyric Video).mp3"
        },
        {
            title:"bad idea right?",
            audio:"audio/Olivia Rodrigo - bad idea right.mp3"
        },
        {
            title:"get him back!",
            audio:"audio/Olivia Rodrigo - get him back! (Official Lyric Video).mp3"
        }
    ]
}






],







// =========================
// ARTISTS
// =========================



artists:[



{


name:"The Weeknd",


genre:"Pop / R&B",


bio:"Artiste canadien.",


image:"images/og1.jpg"

},




{


name:"Travis Scott",


genre:"Rap",


bio:"Rappeur américain.",


image:"images/Travis_Scott.webp"

},

{
    name:"Olivia Rodrigo",
    genre:"Pop",
    bio:"Chanteuse et actrice américaine connue pour ses titres comme drivers license, good 4 u et vampire.",
    image:"images/olivia.jpeg"
}




]






}



},






// =========================
// CREATION
// =========================


created(){



const savedUsers = localStorage.getItem("users");



if(savedUsers){


this.users=JSON.parse(savedUsers);


}






const savedUser = localStorage.getItem("currentUser");



if(savedUser){


this.currentUser=JSON.parse(savedUser);


}





},



// =========================
// COMPUTED
// =========================


computed:{



// =========================
// FAVORITES
// =========================


favorites(){



if(!this.currentUser){


return [];

}



return this.currentUser.favorites || [];



},







// =========================
// SEARCH
// =========================


searchResults(){



if(!this.searchText){


return [];

}



return this.albums.filter(album =>



album.title
.toLowerCase()
.includes(
this.searchText.toLowerCase()
)



||
album.artist
.toLowerCase()
.includes(
this.searchText.toLowerCase()
)



);



},








// =========================
// RECOMMENDATIONS
// =========================


recommendedAlbums(){



return this.albums.slice(0,2);



},







// =========================
// ARTIST ALBUMS
// =========================


artistAlbums(){



if(!this.selectedArtist){


return [];

}



return this.albums.filter(album =>



album.artist === this.selectedArtist.name



);



}



},









// =========================
// METHODS
// =========================


methods:{







// =========================
// SAVE USER
// =========================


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







// =========================
// REGISTER
// =========================


registerUser(){





if(!this.register.email || !this.register.password){


alert("Remplis tous les champs");


return;


}







const user={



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







alert("Compte créé");






this.page="home";





},









// =========================
// LOGIN
// =========================


loginUser(){





const user=this.users.find(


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






localStorage.setItem(


"currentUser",


JSON.stringify(user)



);







this.page="home";





},







// =========================
// LOGOUT
// =========================


logout(){



this.currentUser=null;



localStorage.removeItem("currentUser");



this.page="home";



},







// =========================
// FAVORITES
// =========================


handleFavorite(album){

alert("bouton favori détecté");

if(!this.currentUser){


alert("Connecte-toi pour ajouter un favori");


return;


}







if(!this.currentUser.favorites){



this.currentUser.favorites=[];


}







const index=this.currentUser.favorites.findIndex(


fav=>fav.id===album.id


);







if(index!==-1){



this.currentUser.favorites.splice(index,1);



}else{



this.currentUser.favorites.push({



id:album.id,


title:album.title,


artist:album.artist,


image:album.image,


description:album.description,


tracks:album.tracks



});



}






const userIndex=this.users.findIndex(


u=>u.email===this.currentUser.email


);







if(userIndex!==-1){



this.users[userIndex]=this.currentUser;



}







this.saveUser();



},




// =========================
// OPEN ALBUM
// =========================


openAlbum(album){



this.selectedAlbum=album;



this.page="albumDetail";



},







// =========================
// OPEN ARTIST
// =========================


openArtist(artist){



this.selectedArtist=artist;



this.page="artistDetail";



},







// =========================
// PLAY MUSIC
// =========================


playMusic(track){

    // Construire la playlist une seule fois
    this.playlist = [];

    this.albums.forEach(album=>{
        album.tracks.forEach(song=>{
            this.playlist.push(song);
        });
    });

    // Trouver l'index de la musique actuelle
    this.currentIndex = this.playlist.findIndex(
        song => song.title === track.title
    );

    this.currentTrack = track;
    this.showPlayer = true;

    this.$nextTick(() => {

        const audio = this.$refs.audio;

        audio.pause();
        audio.load();
        audio.play();

        this.playing = true;

    });

},







// =========================
// PLAY / PAUSE
// =========================


toggleMusic(){



if(!this.$refs.audio){



return;


}







if(this.playing){



this.$refs.audio.pause();



this.playing=false;



}else{



this.$refs.audio.play();



this.playing=true;



}



},







// =========================
// NEXT TRACK
// =========================


nextTrack(){

    if(!this.playlist.length) return;

    this.currentIndex++;

    if(this.currentIndex >= this.playlist.length){
        this.currentIndex = 0;
    }

    const next = this.playlist[this.currentIndex];
    this.playMusic(next);

    this.$nextTick(()=>{

        const audio = this.$refs.audio;

        audio.pause();

        audio.load();

        audio.play();

    });

},


// =========================
// PREVIOUS TRACK
// =========================


previousTrack(){

    if(!this.playlist.length) return;

    this.currentIndex--;

    if(this.currentIndex < 0){
        this.currentIndex = this.playlist.length - 1;
    }

    const previous = this.playlist[this.currentIndex];
    this.playMusic(previous);

    this.$nextTick(()=>{

        const audio = this.$refs.audio;

        audio.pause();

        audio.load();

        audio.play();

    });

},






// =========================
// AUDIO PROGRESS
// =========================


updateProgress(){





if(!this.$refs.audio){


return;


}







const audio=this.$refs.audio;







this.progress=(


audio.currentTime /

audio.duration

)*100;







this.currentTime=this.formatTime(


audio.currentTime


);






this.duration=this.formatTime(


audio.duration


);






},







// =========================
// CHANGE PROGRESS
// =========================


changeProgress(){





if(!this.$refs.audio){


return;


}







const audio=this.$refs.audio;







audio.currentTime=(



this.progress / 100



)

*

audio.duration;






},







// =========================
// TIME FORMAT
// =========================


formatTime(seconds){





if(isNaN(seconds)){



return "0:00";


}







const min=Math.floor(seconds/60);



const sec=Math.floor(seconds%60)

.toString()

.padStart(2,"0");







return `${min}:${sec}`;



},




// =========================
// ADD HISTORY
// =========================


addToHistory(track){



if(!this.currentUser){



return;



}






if(!this.currentUser.history){



this.currentUser.history=[];



}






this.currentUser.history.unshift(track);






// éviter trop de musiques


if(this.currentUser.history.length>20){



this.currentUser.history.pop();



}







this.saveUser();



},










// =========================
// SAVE CURRENT TRACK HISTORY
// =========================


saveTrackHistory(){



if(this.currentTrack){



this.addToHistory(this.currentTrack);



}



},










// =========================
// CLEAR FAVORITES
// =========================


clearFavorites(){



if(!this.currentUser){



return;



}







this.currentUser.favorites=[];



this.saveUser();



},










// =========================
// END METHODS
// =========================


}




}).mount("#app");

const app = Vue.createApp({

data(){

return{


page:"artists",

search:"",


favorites:JSON.parse(localStorage.getItem("favorites")) || [],



profile:JSON.parse(localStorage.getItem("profile")) || {

name:"",

avatar:"🎧"

},



selectedArtist:null,



artists:[


{
name:"The Weeknd",

image:"https://picsum.photos/500/500?10",

bio:"The Weeknd is a Canadian artist known for his unique mix of pop, R&B and atmospheric sounds."

},



{
name:"Kendrick Lamar",

image:"https://picsum.photos/500/500?11",

bio:"Kendrick Lamar is a famous rapper known for his storytelling and powerful lyrics."

},



{
name:"Taylor Swift",

image:"https://picsum.photos/500/500?12",

bio:"Taylor Swift is a worldwide pop artist known for her songwriting and successful albums."

},



{
name:"Travis Scott",

image:"https://picsum.photos/500/500?13",

bio:"Travis Scott is a rapper known for his energetic performances and unique style."

}


],




albums:[


{
id:1,

title:"After Hours",

artist:"The Weeknd",

year:2020,

genre:"Pop",

image:"https://picsum.photos/400/400?1"

},



{
id:2,

title:"DAMN.",

artist:"Kendrick Lamar",

year:2017,

genre:"Rap",

image:"https://picsum.photos/400/400?2"

},



{
id:3,

title:"1989",

artist:"Taylor Swift",

year:2014,

genre:"Pop",

image:"https://picsum.photos/400/400?3"

},



{
id:4,

title:"Astroworld",

artist:"Travis Scott",

year:2018,

genre:"Rap",

image:"https://picsum.photos/400/400?4"

}



]


}

},






computed:{



artistAlbums(){


if(!this.selectedArtist){

return [];

}


return this.albums.filter(

album => album.artist === this.selectedArtist.name

);


}



},





methods:{



openArtist(artist){


this.selectedArtist = artist;


this.page="artistDetail";


},




saveProfile(){


localStorage.setItem(

"profile",

JSON.stringify(this.profile)

);


},




handleFavorite(album,status){



if(status){


if(!this.favorites.some(f=>f.id===album.id)){


this.favorites.push(album);


}


}

else{


this.favorites=this.favorites.filter(

f=>f.id!==album.id

);


}



localStorage.setItem(

"favorites",

JSON.stringify(this.favorites)

);


}




}




});









app.mount("#app");

const app = Vue.createApp({

data(){

return{


page:"albums",

search:"",

favorites:JSON.parse(localStorage.getItem("favorites")) || [],

selectedAlbum:null,


albums:[


{
id:1,
title:"After Hours",
artist:"The Weeknd",
genre:"Pop",
year:2020,
image:"https://picsum.photos/400/400?1",
description:"Dark pop album with a cinematic atmosphere.",
tracks:[
"Blinding Lights",
"Save Your Tears",
"After Hours"
]
},


{
id:2,
title:"DAMN.",
artist:"Kendrick Lamar",
genre:"Rap",
year:2017,
image:"https://picsum.photos/400/400?2",
description:"A powerful rap album with deep lyrics.",
tracks:[
"HUMBLE.",
"DNA.",
"LOVE."
]
},


{
id:3,
title:"1989",
artist:"Taylor Swift",
genre:"Pop",
year:2014,
image:"https://picsum.photos/400/400?3",
description:"A successful pop album.",
tracks:[
"Blank Space",
"Style",
"Wildest Dreams"
]
}


]


}

},



computed:{


filteredAlbums(){


let text=this.search.toLowerCase();


return this.albums.filter(album=>


album.title.toLowerCase().includes(text)

||

album.artist.toLowerCase().includes(text)

||

album.genre.toLowerCase().includes(text)


);


},



artists(){


return [...new Set(this.albums.map(a=>a.artist))];


}


},




methods:{


openAlbum(album){

this.selectedAlbum=album;

this.page="detail";

},



countAlbums(artist){

return this.albums.filter(
a=>a.artist===artist
).length;

},



searchArtist(artist){

this.page="albums";

this.search=artist;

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







app.component("album-card",{


props:{

album:Object

},



data(){

return{

favorite:false

}

},



mounted(){

this.favorite=false;

},



methods:{


toggleFavorite(){


this.favorite=!this.favorite;


this.$emit(

"favorite-change",

this.album,

this.favorite

);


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

@click="$emit('click')"

>

View details

</button>


<button

class="btn w-100"

:class="favorite?'btn-danger':'btn-success'"

@click="toggleFavorite"

>

{{favorite?"💔 Remove":"❤️ Favorite"}}

</button>


</div>


</div>


`


});




app.mount("#app");

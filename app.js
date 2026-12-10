const app = Vue.createApp({

data(){

return{


page:"albums",

search:"",

favorites:[],

selectedAlbum:null,


albums:[


{
id:1,
title:"After Hours",
artist:"The Weeknd",
genre:"Pop",
year:2020,
image:"https://picsum.photos/400/400?1",

description:"A dark and atmospheric album mixing pop and R&B influences.",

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

description:"A powerful rap album with deep storytelling.",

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

description:"A famous pop album with many worldwide hits.",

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


return this.albums.filter(album=>{


return (

album.title.toLowerCase().includes(text)

||

album.artist.toLowerCase().includes(text)

||

album.genre.toLowerCase().includes(text)

);


});


}


},





methods:{


openAlbum(album){


this.selectedAlbum=album;

this.page="detail";


},




handleFavorite(album,status){


if(status){


if(!this.favorites.includes(album)){


this.favorites.push(album);


}


}

else{


this.favorites=this.favorites.filter(

fav=>fav.id!==album.id

);


}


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

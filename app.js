const app = Vue.createApp({

data(){

return{


search:"",

favorites:[],


albums:[


{
id:1,
title:"After Hours",
artist:"The Weeknd",
genre:"Pop",
year:2020,
image:"https://picsum.photos/400/400?1"
},


{
id:2,
title:"DAMN.",
artist:"Kendrick Lamar",
genre:"Rap",
year:2017,
image:"https://picsum.photos/400/400?2"
},


{
id:3,
title:"1989",
artist:"Taylor Swift",
genre:"Pop",
year:2014,
image:"https://picsum.photos/400/400?3"
},


{
id:4,
title:"Future Nostalgia",
artist:"Dua Lipa",
genre:"Pop",
year:2020,
image:"https://picsum.photos/400/400?4"
},


{
id:5,
title:"Astroworld",
artist:"Travis Scott",
genre:"Rap",
year:2018,
image:"https://picsum.photos/400/400?5"
}


]


}

},



computed:{


filteredAlbums(){


let search = this.search.toLowerCase();


return this.albums.filter(album=>{


return (

album.title.toLowerCase().includes(search)

||

album.artist.toLowerCase().includes(search)

||

album.genre.toLowerCase().includes(search)


);


});


}


},



methods:{


handleFavorite(album,status){


if(status){


this.favorites.push(album);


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


<p>

📅 {{album.year}}

</p>


<button

class="btn btn-success w-100"

@click="toggleFavorite"

>


{{favorite ? "💔 Remove Favorite":"❤️ Favorite"}}


</button>


</div>


</div>


`


});




app.mount("#app");

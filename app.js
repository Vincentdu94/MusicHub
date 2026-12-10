const app = Vue.createApp({

data(){

return{


page:"dashboard",

search:"",


favorites:JSON.parse(localStorage.getItem("favorites")) || [],



profile:JSON.parse(localStorage.getItem("profile")) || {

name:"",

avatar:"🎧"

},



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

);


},



artists(){


return [...new Set(this.albums.map(a=>a.artist))];


},



averageYear(){


let total=this.albums.reduce(

(sum,a)=>sum+a.year,

0

);


return Math.round(total/this.albums.length);


}


},




methods:{



saveProfile(){


localStorage.setItem(

"profile",

JSON.stringify(this.profile)

);


alert("Profile saved");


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

class="btn btn-success w-100"

@click="toggleFavorite"

>

❤️ Favorite

</button>


</div>


</div>


`



});




app.mount("#app");

const app = Vue.createApp({

    data() {

        return {

            search: "",

            favorites: [],


            albums: [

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
                }

            ]

        }

    },


    computed:{


        filteredAlbums(){


            let searchText = this.search.trim().toLowerCase();


            if(searchText === ""){

                return this.albums;

            }



            return this.albums.filter(album => {


                return (

                    album.title.toLowerCase().includes(searchText)

                    ||

                    album.artist.toLowerCase().includes(searchText)

                    ||

                    album.genre.toLowerCase().includes(searchText)

                );


            });


        }


    },


    methods:{


        handleFavorite(album,status){


            if(status){


                if(!this.favorites.some(fav => fav.id === album.id)){


                    this.favorites.push(album);


                }


            }


            else{


                this.favorites = this.favorites.filter(

                    fav => fav.id !== album.id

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


            this.favorite = !this.favorite;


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


            <h4>{{album.title}}</h4>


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

            class="btn w-100"

            :class="favorite ? 'btn-danger':'btn-success'"

            @click="toggleFavorite"

            >

            {{favorite ? "💔 Remove Favorite":"❤️ Favorite"}}

            </button>


        </div>


    </div>


    `


});



app.mount("#app");

</html>

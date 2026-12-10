console.log("MusicHub chargé");

const app = Vue.createApp({

    data() {
        return {

            favorites: [],

            search: "",

            albums: [

                {
                    id: 1,
                    title: "After Hours",
                    artist: "The Weeknd",
                    genre: "Pop",
                    year: 2020,
                    image: "https://picsum.photos/400/400?1"
                },

                {
                    id: 2,
                    title: "DAMN.",
                    artist: "Kendrick Lamar",
                    genre: "Rap",
                    year: 2017,
                    image: "https://picsum.photos/400/400?2"
                },

                {
                    id: 3,
                    title: "1989",
                    artist: "Taylor Swift",
                    genre: "Pop",
                    year: 2014,
                    image: "https://picsum.photos/400/400?3"
                },

                {
                    id: 4,
                    title: "Future Nostalgia",
                    artist: "Dua Lipa",
                    genre: "Pop",
                    year: 2020,
                    image: "https://picsum.photos/400/400?4"
                },

                {
                    id: 5,
                    title: "Astroworld",
                    artist: "Travis Scott",
                    genre: "Rap",
                    year: 2018,
                    image: "https://picsum.photos/400/400?5"
                },

                {
                    id: 6,
                    title: "Divide",
                    artist: "Ed Sheeran",
                    genre: "Pop",
                    year: 2017,
                    image: "https://picsum.photos/400/400?6"
                }

            ]

        }
    },


    computed: {

        filteredAlbums() {

            if (this.search.trim() === "") {

                return this.albums;

            }


            return this.albums.filter(album => {

                return (

                    album.title.toLowerCase()
                    .includes(this.search.toLowerCase())

                    ||

                    album.artist.toLowerCase()
                    .includes(this.search.toLowerCase())

                    ||

                    album.genre.toLowerCase()
                    .includes(this.search.toLowerCase())

                );

            });

        }

    },


    methods: {

        addFavorite(album) {

            if (!this.favorites.some(fav => fav.id === album.id)) {

                this.favorites.push(album);

            }

        },


        removeFavorite(album) {

            this.favorites = this.favorites.filter(
                fav => fav.id !== album.id
            );

        },


        handleFavorite(album, status) {

            if (status) {

                this.addFavorite(album);

            }

            else {

                this.removeFavorite(album);

            }

        }

    }


});



app.component("album-card", {

    props: {

        album: Object

    },


    data() {

        return {

            favorite:false

        }

    },


    methods: {

        toggleFavorite() {

            this.favorite = !this.favorite;


            this.$emit(
                "favorite-change",
                this.album,
                this.favorite
            );

        }

    },


    template:`

    <div class="card album-card shadow">

        <img 
        :src="album.image"
        class="card-img-top"
        :alt="album.title">


        <div class="card-body">


            <h4>
                {{ album.title }}
            </h4>


            <p class="artist">
                {{ album.artist }}
            </p>


            <span class="badge bg-success">
                {{ album.genre }}
            </span>


            <p class="mt-3">
                Released : {{ album.year }}
            </p>


            <button

            class="btn w-100"

            :class="favorite ? 'btn-danger':'btn-success'"

            @click="toggleFavorite">


            {{favorite ? "💔 Remove Favorite":"❤️ Add Favorite"}}


            </button>


        </div>

    </div>

    `

});



app.mount("#app");

app.mount("#app")

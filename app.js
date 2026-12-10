const app = Vue.createApp({

    data() {
        return {

            favorites: [],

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
    }

})

app.component("album-card", {

    props: {
        album: Object
    },

    template: `

        <div class="card shadow h-100">

            <img :src="album.image" class="card-img-top">

            <div class="card-body">

                <h4>{{ album.title }}</h4>

                <p><strong>Artist :</strong> {{ album.artist }}</p>

                <p><strong>Genre :</strong> {{ album.genre }}</p>

                <p><strong>Year :</strong> {{ album.year }}</p>

            </div>

        </div>

    `

})

app.mount("#app")

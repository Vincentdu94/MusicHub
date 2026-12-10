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
        <div class="card shadow-sm h-100" style="max-width:400px;margin:auto;">

            <img :src="album.image" class="card-img-top">

            <div class="card-body">

                <h4>{{ album.title }}</h4>

                <p>{{ album.artist }}</p>

                <p>{{ album.genre }}</p>

                <p>{{ album.year }}</p>

            </div>

        </div>
    `

})

app.mount("#app")

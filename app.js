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

app.mount("#app")

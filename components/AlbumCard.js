app.component("album-card", {
    props: {
        album: Object
    },

    template: `
        <div class="card shadow-sm h-100">

            <img :src="album.image" class="card-img-top" :alt="album.title">

            <div class="card-body">

                <h5>{{ album.title }}</h5>

                <p><strong>Artist:</strong> {{ album.artist }}</p>

                <p><strong>Genre:</strong> {{ album.genre }}</p>

                <p><strong>Year:</strong> {{ album.year }}</p>

            </div>

        </div>
    `
})

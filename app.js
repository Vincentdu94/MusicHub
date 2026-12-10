<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>MusicHub</title>


    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css" rel="stylesheet">

    <link rel="stylesheet" href="style.css">


    <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>


</head>


<body>


<div id="app">


    <nav class="navbar navbar-dark bg-black">

        <div class="container">

            <span class="navbar-brand fw-bold">
                🎵 MusicHub
            </span>


            <span class="text-white">
                ❤️ Favorites ({{ favorites.length }})
            </span>

        </div>

    </nav>




    <section class="hero">

        <div class="container text-center">

            <h1>
                Discover Your Favorite Music
            </h1>


            <p>
                Search albums and create your collection.
            </p>


        </div>

    </section>




    <div class="container my-5">


        <input

        class="form-control form-control-lg mb-5"

        placeholder="🔍 Search..."

        v-model="search"


        >




        <div class="row">


            <div

            class="col-lg-4 col-md-6 mb-4"

            v-for="album in filteredAlbums"

            :key="album.id"


            >


                <album-card

                :album="album"

                @favorite-change="handleFavorite"

                >

                </album-card>


            </div>


        </div>


    </div>



</div>



<script src="app.js"></script>


<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js"></script>


</body>

</html>

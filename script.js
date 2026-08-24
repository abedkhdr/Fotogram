const images = [
    {
        src: "./assets/img/bild1.jpg",
        alt: "View of big Icebergs"
    },
    {
        src: "./assets/img/bild2.jpg",
        alt: "Sea in front of Mountains"
    },
    {
        src: "./assets/img/bild3.jpg",
        alt: "A Little House on a Sea"
    },
    {
        src: "./assets/img/bild4.jpg",
        alt: "Plant in a Forest"
    },
    {
        src: "./assets/img/bild5.jpg",
        alt: "Mountains with Clouds"
    },
    {
        src: "./assets/img/bild6.jpg",
        alt: "Landscape with a lot of Grass"
    },
    {
        src: "./assets/img/bild7.jpg",
        alt: "Landscape with Mountains"
    },
    {
        src: "./assets/img/bild8.jpg",
        alt: "Sunrise with Mountains "
    },
    {
        src: "./assets/img/bild9.jpg",
        alt: "A Big Island with Water"
    },
    {
        src: "./assets/img/bild10.jpg",
        alt: "Top view of a Forest"
    },
    {
        src: "./assets/img/bild11.jpg",
        alt: "Landscape with a Sunset"
    },
    {
        src: "./assets/img/bild12.jpg",
        alt: "Sea, boats and Mountains"
    },
]

function getPhotos() {
    for (let i = 0; i < images.length; i++) {
        document.getElementById("get-images").innerHTML += /*html*/`
        <img class="pictures" src="${images[i].src}" alt="${images[i].alt}" onclick="openDialog(${i})"> `
    }
}
getPhotos();

let currentIndex = 0;

function renderDialog() {
    return /*html*/`
    <div class="inner-Dialog">
        <div class="top-dialog">
        <p>${images[currentIndex].alt}</p>
        <button class="close-button" onclick="closeDialog()">X</button>
        </div>
        <img class="pictures-big" src="${images[currentIndex].src}" alt="${images[currentIndex].alt}" />
        <div class="buttons">
          <button class="buttons-bot" onclick="buttonLeft()"><</button>
          <p>${currentIndex + 1} / ${images.length}</p>
          <button class="buttons-bot" onclick="buttonRight()">></button>
        </div>
    </div>
    `
}





function openDialog(i) {     //es soll bei klick auf einen Bild dieses eine Bild in Gross anzeigen
    currentIndex = i;
    document.getElementById("Big_Picture").innerHTML = renderDialog(i);
    document.getElementById("Big_Picture").showModal();
}

function closeDialog() {    // es soll das geoeffnete Bild schliessen 
    document.getElementById("Big_Picture").close();
}



function buttonLeft() {
    
    if (currentIndex <= 0) {
        currentIndex = images.length - 1
    }else{
        currentIndex--;
    }

    document.getElementById("Big_Picture").innerHTML = renderDialog(currentIndex);

}


function buttonRight() {
    currentIndex++;
    if (currentIndex >= images.length ) {
        currentIndex = 0;
    }
    document.getElementById("Big_Picture").innerHTML = renderDialog(currentIndex);

}






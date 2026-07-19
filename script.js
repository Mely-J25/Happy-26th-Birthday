let currentPage = 0;

const pages = document.querySelectorAll(".page");


// cacher toutes les pages sauf la première

pages.forEach((page, index) => {
    if (index !== 0) {
        page.style.display = "none";
    }
});


// page suivante

function nextPage() {

    if (currentPage < pages.length - 1) {

        pages[currentPage].style.display = "none";

        currentPage++;

        pages[currentPage].style.display = "flex";
    }

}


// page précédente

function previousPage() {

    if (currentPage > 0) {

        pages[currentPage].style.display = "none";

        currentPage--;

        pages[currentPage].style.display = "flex";
    }

}


// bouton de couverture

function openBook() {

    nextPage();

}
// =======================
// Jeu d'échecs romantique
// =======================


const board = [
    ["♜","♞","♝","♛","♚","♝","♞","♜"],
    ["♟","♟","♟","♟","♟","♟","♟","♟"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["♙","♙","♙","♙","♙","♙","♙","♙"],
    ["♖","♘","♗","♕","♔","♗","♘","♖"]
];


const chessContainer = document.getElementById("real-chessboard");


let selectedSquare = null;


let moveNumber = 0;


const movesPlayed = [];


const secret = [
    "I",
    "L",
    "O",
    "V",
    "E",
    "Y",
    "O",
    "U"
];


// Coups du puzzle

const solution = [

    {from:[6,4], to:[4,4]}, // 1. e4
    {from:[1,4], to:[3,4]}, // ...e5
    {from:[7,6], to:[5,5]}, // 2. Nf3
    {from:[0,1], to:[2,2]}, // ...Nc6
    {from:[7,5], to:[3,1]}, // 3. Bb5
    {from:[0,6], to:[2,5]}, // ...Nf6
    {from:[6,3], to:[4,3]}, // 4. d4
    {from:[1,3], to:[3,3]}  // ...d5

];


const notation = [

    "e4",
    "...e5",
    "Nf3",
    "...Nc6",
    "Bb5",
    "...Nf6",
    "d4",
    "...d5"

];



function drawBoard(){


    chessContainer.innerHTML="";


    for(let row=0; row<8; row++){


        for(let col=0; col<8; col++){


            let square=document.createElement("div");


            square.classList.add("square");


            if((row+col)%2===0){

                square.classList.add("light");

            } else {

                square.classList.add("dark");

            }


            square.innerHTML=board[row][col];


            square.onclick=function(){

                playSquare(row,col,square);

            };


            chessContainer.appendChild(square);

        }

    }

}



drawBoard();




function playSquare(row,col,square){


    if(selectedSquare===null){


        selectedSquare=[row,col];

        square.classList.add("selected");


    }

    else{


        let move={

            from:selectedSquare,
            to:[row,col]

        };


        checkMove(move);


        selectedSquare=null;


        drawBoard();

    }

}




function checkMove(move){


    let correct = solution[moveNumber];


    if(


        move.from[0]===correct.from[0] &&
        move.from[1]===correct.from[1] &&
        move.to[0]===correct.to[0] &&
        move.to[1]===correct.to[1]


    ){


        // déplacement de la pièce

        board[move.to[0]][move.to[1]] =
        board[move.from[0]][move.from[1]];


        board[move.from[0]][move.from[1]]="";



        // retirer le message d'erreur

        document.getElementById("chess-result").innerHTML="";



        // ajouter la lettre

        document.getElementById("love-message").innerHTML +=

        `
        <span class="love-letter">
        ${secret[moveNumber]}
        </span>
        `;



        // ajouter la notation du coup

        movesPlayed.push(notation[moveNumber]);


        document.getElementById("moves-list").innerHTML =

        movesPlayed
        .map(move => `<li>${move}</li>`)
        .join("");



        moveNumber++;



        // message final

        if(moveNumber===secret.length){


            document.getElementById("chess-result").innerHTML =


            `
            <div class="heart-final">
                ❤️
            </div>

            <div class="final-message">
                You solved my little secret ♟️✨
                <br>
                I LOVE YOU ❤️
            </div>
            `;


        }


    }


    else{


        document.getElementById("chess-result").innerHTML =

        "Not this move, my chess master ♟️ Try again 😊";


    }

}
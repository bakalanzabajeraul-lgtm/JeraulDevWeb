let message = "Salut! je suis Jeraul";
let index = 0;
function afficherTexte(){
    if(index < message.length){
        document.getElementById("texte").textContent +=message[index];
        index++;
        setTimeout(afficherTexte, 70);
    }  
}
        afficherTexte();
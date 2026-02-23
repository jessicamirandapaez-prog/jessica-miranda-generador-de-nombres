let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon'];
let extensiones = [".com", ".net", ".io", ".us"]
let hacks = ["supe.rs", "meg.as", "ultr.as", "be.st"];

for (let i=0; i < pronoun.length; i++){ 
    for (let j=0; j < adj.length; j++){ 
        for (let k = 0; k < noun.length; k++){
            for (let l = 0; l < extensiones.length; l++){
            console.log(pronoun[i] + adj[j] + noun[k] + extensiones[l]);
            }
        } 
    }
}





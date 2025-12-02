
// var h1 = document.querySelector("h1");
// var body = document.body;
// var aud1 = new Audio("28.mp3");
// var aud2 = new Audio("29.mp3");
// var aud3 = new Audio("30.mp3");
// var aud4 = new Audio("31.mp3");
// var aud5 = new Audio("32.mp3");
// var aud6 = new Audio("33.mp3");
// var aud7 = new Audio("34.mp3");
// var aud8 = new Audio("35.mp3");
// var aud9 = new Audio("36.mp3");
// var aud10 = new Audio("37.mp3");
// var aud11 = new Audio("38.mp3");
// var aud12 = new Audio("39.mp3");
// var aud13 = new Audio("40.mp3");
// var aud14 = new Audio("41.mp3");
// var aud15 = new Audio("42.mp3");
// var aud16 = new Audio("51.mp3");
// var aud17 = new Audio("52.mp3");
// var aud18 = new Audio("61.mp3");
// var aud19 = new Audio("62.mp3");
// var aud20 = new Audio("63.mp3");

// body.addEventListener("keydown", (dets) => {
//   h1.innerHTML = dets.key;
//   console.log(dets.key);
//   if (dets.key === "a") {
//     aud1.play();
//   }
//   else if (dets.key === "s") {
//     aud2.play();
//   }
//    else if (dets.key === "d") {
//     aud3.play();
//   }
//    else if (dets.key === "f") {
//     aud4.play();
//   }
//    else if (dets.key === "g") {
//     aud5.play();
//   }
//    else if (dets.key === "h") {
//     aud6.play();
//   }
//    else if (dets.key === "j") {
//     aud7.play();
//   }
//    else if (dets.key === "k") {
//     aud8.play();
//   }
//    else if (dets.key === "l") {
//     aud9.play();
//   }
//    else if (dets.key === "z") {
//     aud10.play();
//   }
//    else if (dets.key === "x") {
//     aud11.play();
//   }
//    else if (dets.key === "c") {
//     aud12.play();
//   }
//    else if (dets.key === "v") {
//     aud13.play();
//   }
//    else if (dets.key === "b") {
//     aud14.play();
//   }
//    else if (dets.key === "n") {
//     aud15.play();
//   }
//    else if (dets.key === "m") {
//     aud16.play();
//   }
//    else if (dets.key === "m") {
//     aud17.play();
//   }
//    else if (dets.key === " ") {
//     aud18.play();
//   }
//    else if (dets.key === "q") {
//     aud19.play();
//   }
//    else if (dets.key === "w") {
//     aud20.play();
//   }
//    else if (dets.key === "e") {
//     aud2.play();
//   }
//    else if (dets.key === "r") {
//     aud2.play();
//   }
//    else if (dets.key === "t") {
//     aud2.play();
//   }
//    else if (dets.key === "y") {
//     aud2.play();
//   }
//    else if (dets.key === "u") {
//     aud20.play();
//   }
//    else if (dets.key === "i") {
//     aud62.play();
//   }
//    else if (dets.key === "o") {
//     aud34.play();
//   }
//    else if (dets.key === "p") {
//     .play();
//   }
// });

var h1=document.querySelector('h1')
var body=document.body
const audio={
    "a":"28.mp3",
    "s":"29.mp3",
    "d":"30.mp3",
    "f":"31.mp3",
    "g":"32.mp3",
    "h":"33.mp3",
    "j":"34.mp3",
    "k":"35.mp3",
    "l":"36.mp3",
    "z":"37.mp3",
    "x":"38.mp3",
    "c":"39.mp3",
    "v":"40.mp3",
    "b":"41.mp3",
    "n":"42.mp3",
    "m":"51.mp3",
    "q":"61.mp3",
    "w":"62.mp3",
    "e":"63.mp3"
}

body.addEventListener('keydown',(dets)=>{
    h1.innerHTML=dets.code

    let key =dets.key.toLowerCase()
    if(audio[key]){
        let aud1 = new Audio(`./music/${audio[key]}`)
      aud1.play();
    }

})

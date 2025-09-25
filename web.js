const PI = 3.141592;
let radius;
let circumference = 2 * radius * PI;

document.getElementById("btn").onclick = function(){
    radius = document.getElementById("radius").value;
    radius = Number(radius);
    circumference = 2 * radius * PI;
    document.getElementById("result").textContent = circumference + " cm";
    result.style.display = "block";

    if(radius == 10 || radius == 20){
      document.getElementById("result").textContent = "STUPID BITCH ASS PINOY INDIO";
    }
    else if(radius == 67){
      result.style.display = "none";
      meme.style.display = "block";
      meme2.style.display = "none";
    }
    else if(radius == 41){
      result.style.display = "none";
      meme2.style.display = "block";
      meme.style.display = "none";
    }
    else{
      result.textContent = circumference + "cm";
      result.style.display = "block";
      meme.style.display = "none";
      meme2.style.display = "none";
    }
    document.getElementById("radius").value = "";
};
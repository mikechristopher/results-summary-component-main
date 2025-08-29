document.addEventListener("DOMContentLoaded", function () {
  //Fetch data
  fetch("./data.json")
    .then((response) => response.json())
    .then((json) => {
      //Output the JSON to the console to see the structure
      console.log(json);

      //Populate the HTML against the right sections
      document.getElementById("icon1").src = json[0].icon;
      document.querySelector(".reaction .title").innerHTML = json[0].category;
      document.querySelector(".reaction .score").innerHTML = json[0].score;

      document.getElementById("icon2").src = json[1].icon;
      document.querySelector(".memory .title").innerHTML = json[1].category;
      document.querySelector(".memory .score").innerHTML = json[1].score;

      document.getElementById("icon3").src = json[2].icon;
      document.querySelector(".verbal .title").innerHTML = json[2].category;
      document.querySelector(".verbal .score").innerHTML = json[2].score;

      document.getElementById("icon4").src = json[3].icon;
      document.querySelector(".visual .title").innerHTML = json[3].category;
      document.querySelector(".visual .score").innerHTML = json[3].score;

      //TODO: Review this further down the line to loop through the data rather than hard coding each item
      document.querySelector(".reaction .outof").innerHTML = " / 100";
      document.querySelector(".memory .outof").innerHTML = " / 100";
      document.querySelector(".verbal .outof").innerHTML = " / 100";
      document.querySelector(".visual .outof").innerHTML = " / 100";
    });
});

const themeButtons = document.querySelectorAll(".themeBtn");


// Page load par saved theme check karo
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
}


// Theme button click
themeButtons.forEach(function(btn){

    btn.addEventListener("click", function(){

        document.body.classList.toggle("dark");


        if(document.body.classList.contains("dark")){

            localStorage.setItem("theme","dark");

        }
        else{

            localStorage.setItem("theme","light");

        }

    });

});
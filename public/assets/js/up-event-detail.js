/*---------- Up-Event-Details Nav Toggler ----------*/
$(document).ready(function() {

     //Champion Club
    $("#championclub").click(function(){
         $(".strikers-content").hide();
         $(".champion-content").show();
         $(this).addClass("active").siblings().removeClass("active");
    });

    // Strikers Club
    $("#strikersclub").click(function() {
        $(".champion-content").hide();
        $(".strikers-content").show();
        $(this).addClass("active").siblings().removeClass("active");
    });

})
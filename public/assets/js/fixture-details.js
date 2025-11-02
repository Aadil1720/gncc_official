/*---------- Fixture-Details Nav Toggler ----------*/
$(document).ready(function() {

    // Score Card
    $("#scorecard").click(function() {
        $(".match-commentry, .match-details").hide();
        $(".team-innings").show();
        $(this).addClass("active").siblings().removeClass("active");
    });

    // Match Details
    $("#matchinfo").click(function() {
        $(".match-commentry, .team-innings").hide();
        $(".match-details").show();
        $(this).addClass("active").siblings().removeClass("active");
    });

    // Commentry
    $("#commentry").click(function() {
        $(".team-innings, .match-details").hide();
        $(".match-commentry").show();
        $(this).addClass("active").siblings().removeClass("active");
    });


    // All Commentry
    $("#all").click(function(){
         $(".balltoball-content").hide();
         $(".all-content").show();
         $(this).addClass("active").siblings().removeClass("active");
    });

    // Ball to Ball Commentry
    $("#balltoball").click(function() {
        $(".all-content").hide();
        $(".balltoball-content").show();
        $(this).addClass("active").siblings().removeClass("active");
    });
  
})
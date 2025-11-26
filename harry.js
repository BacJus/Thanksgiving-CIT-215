$(document).ready(function() {
  $("#loadData").click(function() {
    $.ajax({
      url: "movies.json",
      dataType: "json",
      success: function(response) {
        $("#movieList").empty();
        response.Search.forEach(function(movie) {
          $("#movieList").append(
            `<div style="margin:10px; display:inline-block; text-align:center; width:200px;">
               <h3>${movie.Title} (${movie.Year})</h3>
               <p><strong>IMDb Rating:</strong> ${movie.Rating}</p>
             </div>`
          );
        });
      },
      error: function() {
        $("#movieList").html("<p>Could not load local data. Are you running through Live Server?</p>");
      }
    });
  });
});

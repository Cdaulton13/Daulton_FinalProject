let fullData = [];
let filteredData = [];

d3.csv("data/top_rated_2000webseries.csv").then(data => {
  data.forEach(d => {
    d.rating = +d.rating;
    d.votes = +d.votes;
    d.year = +d.premiere_date.substring(0,4);
    d.genreList = d.genre.split(",").map(g => g.trim());
  });

  fullData = data;
  filteredData = data;

  initializeFilters(fullData);
  updateAll();
});

function updateAll(){
  drawScatter(filteredData);
  drawBarChart(filteredData);
  drawTimeline(filteredData);
  updateTable(filteredData);
}

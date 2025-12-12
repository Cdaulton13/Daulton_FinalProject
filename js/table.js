function updateTable(data){
  const tbody=d3.select("#detailsTable tbody");
  tbody.selectAll("*").remove();
  data.slice(0,50).forEach(d=>{
    const row=tbody.append("tr");
    row.append("td").text(d.title);
    row.append("td").text(d.genreList.join(", "));
    row.append("td").text(d.rating);
    row.append("td").text(d.votes);
    row.append("td").text(d.year);
    row.append("td").text(d.country_origin);
  });
}

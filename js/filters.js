function initializeFilters(data){
  const genreSet=new Set(); const countrySet=new Set();
  data.forEach(d=>{
    d.genreList.forEach(g=>genreSet.add(g));
    if(d.country_origin) countrySet.add(d.country_origin);
  });

  genreSet.forEach(g=>{
    d3.select("#genreFilter").append("option").attr("value",g).text(g);
  });

  d3.select("#countryFilter").append("option").attr("value","all").text("All");
  countrySet.forEach(c=>{
    d3.select("#countryFilter").append("option").attr("value",c).text(c);
  });

  d3.selectAll("#genreFilter,#countryFilter,#yearMin,#yearMax").on("change",applyFilters);
}

function applyFilters(){
  const selectedGenres=Array.from(d3.select("#genreFilter").node().selectedOptions,o=>o.value);
  const selectedCountry=d3.select("#countryFilter").property("value");
  const minYear=+d3.select("#yearMin").property("value");
  const maxYear=+d3.select("#yearMax").property("value");

  d3.select("#yearDisplay").text(minYear+"–"+maxYear);

  filteredData=fullData.filter(d=>{
    const gOK=selectedGenres.length===0 || d.genreList.some(g=>selectedGenres.includes(g));
    const cOK=selectedCountry==="all" || d.country_origin===selectedCountry;
    const yOK=d.year>=minYear && d.year<=maxYear;
    return gOK && cOK && yOK;
  });

  updateAll();
}

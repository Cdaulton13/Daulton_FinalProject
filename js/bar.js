function drawBarChart(data){
  const svg=d3.select("#barChart"); svg.selectAll("*").remove();
  const m={top:30,right:20,bottom:100,left:60};
  const w=svg.node().clientWidth-m.left-m.right;
  const h=svg.node().clientHeight-m.top-m.bottom;
  const g=svg.append("g").attr("transform",`translate(${m.left},${m.top})`);

  const genreRatings=d3.rollups(data,v=>d3.mean(v,d=>d.rating),d=>d.genreList[0])
    .sort((a,b)=>d3.descending(a[1],b[1]));

  const x=d3.scaleBand().domain(genreRatings.map(d=>d[0])).range([0,w]).padding(0.2);
  const y=d3.scaleLinear().domain([0,d3.max(genreRatings,d=>d[1])]).range([h,0]);

  g.append("g").attr("transform",`translate(0,${h})`).call(d3.axisBottom(x))
   .selectAll("text").attr("transform","rotate(-45)").style("text-anchor","end");
  g.append("g").call(d3.axisLeft(y));

  g.selectAll("rect").data(genreRatings).enter().append("rect")
    .attr("x",d=>x(d[0])).attr("y",d=>y(d[1]))
    .attr("width",x.bandwidth()).attr("height",d=>h-y(d[1]))
    .attr("fill","#2a5599");
}

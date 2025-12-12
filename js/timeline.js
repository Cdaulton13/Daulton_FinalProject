function drawTimeline(data){
  const svg=d3.select("#timeline"); svg.selectAll("*").remove();
  const m={top:30,right:40,bottom:60,left:60};
  const w=svg.node().clientWidth-m.left-m.right;
  const h=svg.node().clientHeight-m.top-m.bottom;
  const g=svg.append("g").attr("transform",`translate(${m.left},${m.top})`);

  const yearly=d3.rollups(data,v=>({rating:d3.mean(v,d=>d.rating),votes:d3.mean(v,d=>d.votes)}),d=>d.year)
    .sort((a,b)=>a[0]-b[0]);

  const years=yearly.map(d=>d[0]);
  const x=d3.scaleLinear().domain(d3.extent(years)).range([0,w]);
  const y=d3.scaleLinear().domain([0,d3.max(yearly,d=>d[1].votes)]).range([h,0]);

  g.append("g").attr("transform",`translate(0,${h})`).call(d3.axisBottom(x).tickFormat(d3.format("d")));
  g.append("g").call(d3.axisLeft(y));

  const lineVotes=d3.line().x(d=>x(d[0])).y(d=>y(d[1].votes));

  g.append("path").datum(yearly).attr("fill","none").attr("stroke","tomato").attr("stroke-width",2).attr("d",lineVotes);
}

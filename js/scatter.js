function drawScatter(data){
  const svg=d3.select("#scatter"); svg.selectAll("*").remove();
  const m={top:30,right:30,bottom:60,left:70};
  const w=svg.node().clientWidth-m.left-m.right;
  const h=svg.node().clientHeight-m.top-m.bottom;
  const g=svg.append("g").attr("transform",`translate(${m.left},${m.top})`);

  const x=d3.scaleLinear().domain(d3.extent(data,d=>d.votes)).range([0,w]);
  const y=d3.scaleLinear().domain(d3.extent(data,d=>d.rating)).range([h,0]);
  const color=d3.scaleOrdinal(d3.schemeTableau10);

  g.append("g").attr("transform",`translate(0,${h})`).call(d3.axisBottom(x));
  g.append("g").call(d3.axisLeft(y));

  const tooltip=d3.select("body").append("div").attr("class","tooltip");

  g.selectAll("circle").data(data).enter().append("circle")
    .attr("cx",d=>x(d.votes)).attr("cy",d=>y(d.rating))
    .attr("r",4).attr("fill",d=>color(d.genreList[0]))
    .on("mouseover",(ev,d)=>{tooltip.style("opacity",1).html(`<b>${d.title}</b><br>Rating:${d.rating}<br>Votes:${d.votes}`);})
    .on("mousemove",ev=>{tooltip.style("left",ev.pageX+15+"px").style("top",ev.pageY-20+"px");})
    .on("mouseout",()=>tooltip.style("opacity",0));
}

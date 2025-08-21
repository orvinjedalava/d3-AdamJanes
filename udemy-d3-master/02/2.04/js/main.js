/*
*    main.js
*    Mastering Data Visualization with D3.js
*    2.4 - Adding SVGs with D3
*/

const svg = d3.select("#chart-area").append("svg")
  .attr("width", 400)
  .attr("height", 400)

svg.append("circle")
  .attr("cx", 100)
  .attr("cy", 250)
  .attr("r", 70)
  .attr("fill", "red")

const svgExercise = d3.select('#chart-area').append('svg')
  .attr("width", 500)
  .attr("height", 400)

// Draw a blue triangle
svgExercise.append("polygon")
  .attr("points", "60,60 120,60 90,120")
  .attr("fill", "blue")

// Draw a green rectangle
svgExercise.append("rect")
  .attr("x", 150)
  .attr("y", 60)
  .attr("width", 100)
  .attr("height", 60)
  .attr("fill", "green")

// Draw a purple ellipse
svgExercise.append("ellipse")
  .attr("cx", 350)
  .attr("cy", 90)
  .attr("rx", 50)
  .attr("ry", 30)
  .attr("fill", "purple")


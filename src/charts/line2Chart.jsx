import * as d3 from "d3";
import { useEffect, useRef } from "react";

export default function LineChart1() {
  const ref = useRef();
  const data = [10, 20, 15, 30, 25, 40, 35, 50, 45, 60, 55, 70];
  useEffect(() => {
    const width = 800;
    const height = 500;
    const padding = 50;

    d3.select(ref.current).selectAll("*").remove();

    const svg = d3.select(ref.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height);

    const xScale = d3.scaleLinear()
      .domain([0, data.length - 1]) 
      .range([padding, width - padding]);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data)])
      .range([height - padding, padding]); 

    svg.append("g")
      .attr("transform", `translate(0, ${height - padding})`)
      .call(d3.axisBottom(xScale));

    svg.append("g")
      .attr("transform", `translate(${padding}, 0)`)
      .call(d3.axisLeft(yScale));

    svg.append("g")
      .attr("class", "grid")
      .attr("transform", `translate(${padding},0)`)
      .call(
        d3.axisLeft(yScale)
          .tickSize(-(width - 2 * padding)) 
          .tickFormat("") 
      )
      .attr("stroke-opacity", 0.1);

    const line = d3.line()
      .x((d, i) => xScale(i))
      .y(d => yScale(d));

    svg.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "green")
      .attr("stroke-width", 2)
      .attr("d", line);

    svg.selectAll("circle")
      .data(data)
      .enter()
      .append("circle")
      .attr("cx", (d, i) => xScale(i))
      .attr("cy", d => yScale(d))
      .attr("r", 6)
      .attr("fill", "red")
      .attr("stroke", "black");

    svg.append("text")
      .attr("x", width / 2)
      .attr("y", height - 10)
      .attr("text-anchor", "middle")
      .text("X Axis (Data Index)")
      .style("font-size", "14px");

    svg.append("text")
      .attr("x", -height / 2)
      .attr("y", 15)
      .attr("transform", "rotate(-90)")
      .attr("text-anchor", "middle")
      .text("Y Axis (Data Values)")
      .style("font-size", "14px");

    svg.append("text")
      .attr("x", width / 2)
      .attr("y", 30)
      .attr("text-anchor", "middle")
      .text("Big Line Chart with Axis, Dots & Grid")
      .style("font-size", "18px")
      .style("font-weight", "bold");

  }, [data]);

  return <div ref={ref}></div>;
}

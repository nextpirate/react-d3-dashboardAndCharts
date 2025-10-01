import React, { useRef, useEffect, useState } from "react";
import * as d3 from "d3";

export default function DynamicLineChart() {
  const ref = useRef();
  const [data, setData] = useState([10, 20, 15, 30, 25]);

  useEffect(() => {
    const width = 600;
    const height = 300;
    const padding = 40;
    console.log('data',data);
    

    d3.select(ref.current).selectAll("*").remove();

    const svg = d3
      .select(ref.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height);

    const xScale = d3
      .scaleLinear()
      .domain([0, data.length - 1])
      .range([0 + padding, width - padding]);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(data)])
      .range([height - padding, 0 + padding]);

    const line = d3
      .line()
      .x((d, i) => xScale(i))
      .y((d) => yScale(d));

    svg
      .append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "green")
      .attr("stroke-width", 2)
      .attr("d", line);

    svg
      .append("g")
      .attr("transform", `translate(0, ${height - padding})`)
      .call(d3.axisBottom(xScale));

    // ✅ Y-axis
    svg
      .append("g")
      .attr("transform", `translate(${padding}, 0)`)
      .call(d3.axisLeft(yScale));

    svg
      .selectAll("circle")
      .data(data)
      .enter()
      .append("circle")
      .attr("cx", (d, i) => xScale(i))
      .attr("cy", (d) => yScale(d))
      .attr("r", 4)
      .attr("fill", "red");
  }, [data]); 

  const addData = () => {
    const newValue = Math.floor(Math.random() * 50) + 5;
    setData((prev) => [...prev, newValue]);
  };

  return (
    <div>
      <div ref={ref}></div>
      <button onClick={addData} style={{ marginTop: "10px" }}>
        Add Data
      </button>
    </div>
  );
}

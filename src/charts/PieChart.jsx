import { useEffect, useRef } from "react";
import * as d3 from "d3";

export default function PieChart() {
  const ref = useRef();

  useEffect(() => {
    const data = [10, 20, 30];
    const width = 300, height = 300, radius = 150;

    const svg = d3.select(ref.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

    const color = d3.scaleOrdinal(["#ff6384", "#36a2eb", "#ffce56"]);
    const pie = d3.pie()(data);
    const arc = d3.arc().innerRadius(0).outerRadius(radius);

    svg.selectAll("path")
      .data(pie)
      .enter()
      .append("path")
      .attr("d", arc)
      .attr("fill", (d, i) => color(i));
  }, []);

  return <div ref={ref}></div>;
}

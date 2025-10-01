import { useEffect, useRef } from "react";
import * as d3 from "d3";

export default function BarChart() {
  const ref = useRef();

  useEffect(() => {
    const data = [70, 20, 30, 40, 100];
    const width = 600, height = 800;

    const svg = d3.select(ref.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height);

    svg.selectAll("rect")
      .data(data)
      .enter()
      .append("rect")
      .attr("x", (d, i) => i * 80)
      .attr("y", d => height - d * 10)
      .attr("width", 40)
      .attr("height", d => d * 10)
      .attr("fill", "steelblue");
  }, []);

  return <div ref={ref}></div>;
}

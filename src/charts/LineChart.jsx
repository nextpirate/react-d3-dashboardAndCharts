import { useEffect, useRef } from "react";
import * as d3 from "d3";

export default function LineChart() {
  const ref = useRef();

  useEffect(() => {
    const data = [10, 20, 15, 30, 25, 40];
    const width = 400, height = 200;

    const svg = d3.select(ref.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height);

    const x = d3.scaleLinear().domain([0, data.length - 1]).range([0, width]);
    const y = d3.scaleLinear().domain([0, d3.max(data)]).range([height, 0]);

    const line = d3.line()
      .x((d, i) => x(i))
      .y(d => y(d));

    svg.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "green")
      .attr("stroke-width", 2)
      .attr("d", line);
  }, []);

  return <div ref={ref}></div>;
}

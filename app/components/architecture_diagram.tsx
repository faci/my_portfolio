"use client";

import "./architecture.css";

export default function ArchitectureDiagram() {
  return (
    <div className="diagram">
      <Node label="Web client" />

      <Arrow />

      <Node label="Routing Layer" variant="warning" />

      <Arrow />

      <div className="split">
        <Node label="Existing System" />

        <div className="right">
          <Node label="Communication Service" variant="success" />

          <Arrow />

          <Node label="Message Queue" />

          <Arrow />

          <Node label="Email / SMS Providers" />
        </div>
      </div>
    </div>
  );
}

function Node({
  label,
  variant,
}: {
  label: string;
  variant?: "success" | "warning";
}) {
  return (
    <div
      className={[
        "diagram-node",
        variant ? `diagram-node--${variant}` : "",
      ].join(" ")}
    >
      {label}
    </div>
  );
}

function Arrow() {
  return <div className="diagram-arrow">↓</div>;
}
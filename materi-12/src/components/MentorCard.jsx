import React from 'react';

export default function MentorCard({ name, expertise, color }) {
  return <section className="mentor-card" style={{ borderTop: '4px solid ' + color }}>
    <h3>{name}</h3><p>{expertise}</p>
  </section>;
}

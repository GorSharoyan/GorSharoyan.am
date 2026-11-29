import React from "react";

export default function SkillBox({ skills }) {
  console.log("skillbox resvied this skills", skills);

  return skills.map((skill) => {
    return (
      <div>
        <p>Chek What I know, and show me what I should learn next </p>
        <div>{skill.name}</div>
        <div>{skill.image}</div>
        <div>{skill.area}</div>
      </div>
    );
  });
}

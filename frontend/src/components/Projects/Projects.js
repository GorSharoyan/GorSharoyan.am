import React from "react";

//components imports
import CardArray from "../CardArray/CardArray";

export default function Projects({ projects, canEdit }) {
  return (
    <div>
      <div>
        <p>Check my proffestional journey! </p>
      </div>
      <div>
        <CardArray
          collections={projects}
          canEdit={canEdit}
          selectedCollectionName={"projects"}
        />
      </div>
    </div>
  );
}

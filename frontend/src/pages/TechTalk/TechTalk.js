import React from "react";
//library inports
import { useState, useEffect } from "react";

//component imports
import CardArray from "../../components/CardArray/CardArray";

//API imports
import { TechTalk_API } from "../../config/api";

//services imports
import { postNewTechTalk } from "../../services/tech.talk.service";
import { getData } from "../../services/fetch.service";

export default function TechTalk() {
  const [techTalks, setTechTalcks] = useState([]);

  useEffect(() => {
    async function parseTechTalks() {
      const parsedTechTalks = await getData(TechTalk_API);
      setTechTalcks(parsedTechTalks);
    }
    parseTechTalks();
  }, []);

  //Debugging log
  console.log("This are my tech talks", techTalks);

  return (
    <div>
      <p> This is a dedicated page for a tech talk agenda </p>
      <CardArray
        collections={techTalks}
        canEdit={true}
        selectedCollectionName={"techTalks"}
      />
    </div>
  );
}

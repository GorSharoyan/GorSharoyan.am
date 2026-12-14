//generic imports
import { TechTalk_API } from "../config/api";
import { getData, editData, deleteData, postData } from "./fetch.service";

//This function is dedicated to get all the tech talks
export default function getAllTechTalk() {
  return getData(TechTalk_API);
}

//this function is dedicated to uploadnew data to the backend

export function postNewTechTalk(body) {
  return postData(TechTalk_API, body);
}

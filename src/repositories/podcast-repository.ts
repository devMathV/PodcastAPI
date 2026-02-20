import fs from "fs";
import path from "path";
import * as p from "../models/podcast-model.ts";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pathData = path.join(__dirname, "../repositories/podcasts.json");

export const repositoryPodcast = async (
    podcastName?:string
): Promise<p.PodcastModel[]> =>{
    const language = "utf-8"

    const rawData = fs.readFileSync(pathData, language);
    let jsonFile = JSON.parse(rawData);

    if(podcastName){
        jsonFile = jsonFile.filter((podcast: p.PodcastModel) => podcast.podcastName === podcastName)
    }

    return jsonFile;
};
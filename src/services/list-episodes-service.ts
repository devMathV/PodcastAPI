import * as p from "../models/filter-podcast-model.ts";
import { repositoryPodcast } from "../repositories/podcast-repository.ts";
import { StatusCode } from "../utils/status-code.ts";

export const serviceListEpisodes = async()=>{

    let responseFormat: p.FilterPodCastModel = {
        statusCode: 0,
        body: []
    }
    
    const data = await repositoryPodcast();

    responseFormat = {
        statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NoContent,
        body: data
    }
    
    return responseFormat;
}
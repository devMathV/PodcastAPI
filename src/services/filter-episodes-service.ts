import { repositoryPodcast } from "../repositories/podcast-repository.ts"
import * as p from "../models/filter-podcast-model.ts";
import { StatusCode } from "../utils/status-code.ts";

export const serviceFilterEpisodes = async (podcastName: string | undefined):Promise<p.FilterPodCastModel> =>{

    // define a interface de retorno
    let responseFormat: p.FilterPodCastModel = {
        statusCode: 0,
        body: []
    }

    // buscando os dados
    const queryString = podcastName?.split("?p=")[1] || "";
    const data = await repositoryPodcast(queryString);

    responseFormat = {
        statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NoContent,
        body: data
    }

    return responseFormat;
}
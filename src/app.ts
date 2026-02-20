import * as http from "http";
import { getFilterEpisodes, getListEpisodes } from './controllers/podcasts-controller.ts';
import { Routes } from "./routes/routes.ts";
import { HttpMethod } from "./utils/http-methods.ts";

export const app = async (request: http.IncomingMessage, response: http.ServerResponse) => {
    //queryString
    const baseUrl = request.url?.split("?")[0];

    // listar podcasts
    if(request.method === HttpMethod.GET && baseUrl === Routes.LIST){
        await getListEpisodes(request, response);
    }

    if(request.method === HttpMethod.GET && baseUrl === Routes.EPISODE){
        await getFilterEpisodes(request, response);
    }
}
import { IncomingMessage, ServerResponse } from "http";
import { serviceListEpisodes } from "../services/list-episodes-service.ts";
import { serviceFilterEpisodes } from "../services/filter-episodes-service.ts";
import { ContentType } from "../utils/content-type.ts";
import * as p from "../models/filter-podcast-model.ts";

const DEFAULT_CONTENT = {"Content-Type": ContentType.JSON};

export const getListEpisodes = async (
    req: IncomingMessage, 
    res: ServerResponse
) => {
    const content: p.FilterPodCastModel = await serviceListEpisodes();

    res.writeHead(content.statusCode, DEFAULT_CONTENT);
    res.write(JSON.stringify(content.body));

    res.end();
};

export const getFilterEpisodes = async (
    req: IncomingMessage,
    res: ServerResponse
) => {

    const content:p.FilterPodCastModel = await serviceFilterEpisodes(req.url)

    res.writeHead(content.statusCode, DEFAULT_CONTENT);
    res.write(JSON.stringify(content.body))

    res.end();
}
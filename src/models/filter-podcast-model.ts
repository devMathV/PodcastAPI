import * as p from "./podcast-model.ts";

export interface FilterPodCastModel {
    statusCode: number,
    body: p.PodcastModel[]
}
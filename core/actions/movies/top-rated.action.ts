import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBMoviesResponse } from "@/infrastructure/interfaces/moviedb-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";
import { movieApi } from "../../api/movie-api";

interface Options {
  page?: number;
  limit?: number;
}

export const topRatedMoviesAction = async ({ page = 1, limit = 10 }: Options): Promise<Movie[]> => {
  try {
    const { data } = await movieApi.get<MovieDBMoviesResponse>("/top_rated", {
      params: {
        page,
        limit
      }
    })
  
    const movies = data.results.map( movie => MovieMapper.fromTheMovieDBToMovie(movie))
    return movies
  } catch (error) {
    console.log(error)
    throw (error as Error).message
  }
}
import { Movie } from "@/infrastructure/interfaces/movie.interface"
import { MovieDBMoviesResponse } from "@/infrastructure/interfaces/moviedb-response"
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper"
import { movieApi } from "../../api/movie-api"

export const upcomingMoviesAction = async (): Promise<Movie[]> => {
  try {
    const { data } = await movieApi.get<MovieDBMoviesResponse>("/upcoming")
  
    const movies = data.results.map( movie => MovieMapper.fromTheMovieDBToMovie(movie))
    return movies
  } catch (error) {
    console.log(error)
    throw (error as Error).message
  }
}
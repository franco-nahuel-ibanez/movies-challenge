import { movieApi } from "@/core/api/movie-api";
import { CompleteMovie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBDetailResponse } from "@/infrastructure/interfaces/moviedb-detail-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const getMovieByIdAction = async (id: number): Promise<CompleteMovie> => {
  try {
    const { data } = await movieApi.get<MovieDBDetailResponse>(`/${id}`);
    const movie = MovieMapper.fromTheMovieDBToCompleteMovie(data)
    return movie
  } catch (error) {
    console.log(error)
    throw (error as Error).message
  }
}
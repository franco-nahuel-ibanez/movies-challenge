import { movieApi } from "@/core/api/movie-api"
import { Cast } from "@/infrastructure/interfaces/cast.interface"
import { CreditsResponse, Department } from "@/infrastructure/interfaces/moviedb-credits-response"
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper"

export const getMovieCastAction = async (movieId: number): Promise<Cast[]> => {
  try {
    const { data } = await movieApi.get<CreditsResponse>(`/${movieId}/credits`)

    const cast = data.cast
      .filter(c => c.department !== Department.Acting)
      .map( actor => MovieMapper.fromCreditsResponseToActor(actor) )

    return cast
  } catch (error) {
    console.log(error)
    throw (error as Error).message
  }
}
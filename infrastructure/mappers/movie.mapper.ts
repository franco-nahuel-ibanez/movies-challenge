import { Cast } from "../interfaces/cast.interface";
import { CompleteMovie, Movie } from "../interfaces/movie.interface";
import { CastResponse } from "../interfaces/moviedb-credits-response";
import { MovieDBDetailResponse } from "../interfaces/moviedb-detail-response";
import { Result } from "../interfaces/moviedb-response";

export class MovieMapper {
  static fromTheMovieDBToMovie = (movie: Result | MovieDBDetailResponse): Movie => {
    return {
      id: movie.id,
      title: movie.title,
      description: movie.overview,
      releaseDate: new Date(movie.release_date),
      rating: movie.vote_average,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
    }
  }

  static fromTheMovieDBToCompleteMovie = (movie: MovieDBDetailResponse): CompleteMovie => {
    const detail = this.fromTheMovieDBToMovie(movie)

    return {
      ...detail,
      budget: movie.budget,
      duration: movie.runtime,
      genres: movie.genres.map( g => g.name ),
      originalTitle: movie.original_title,
      productionCompanies: movie.production_companies.map(c => c.name)
    }
  }

  static fromCreditsResponseToActor = (cast: CastResponse): Cast => {
    return {
      id: cast.id,
      name: cast.original_name,
      character: cast.character!,
      avatar: `https://image.tmdb.org/t/p/w500${cast.profile_path}`
    }
  }
}
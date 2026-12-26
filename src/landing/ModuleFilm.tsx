import { filmSeconds, moduleFilms } from "../data/moduleFilms"

export const moduleFilmSrc = (id: string) => ({
  mp4: `/video/modules/${id}.mp4`,
  poster: `/video/modules/${id}.jpg`,
})

const length = (id: string) => {
  const s = filmSeconds(id)
  return `${Math.floor(s / 60)} min ${s % 60} s`
}

/** Silent walkthrough made from app screens. `id` is a module id or "process". See README, "Re-render the films". */
export function ModuleFilm({ id, name }: { id: string; name: string }) {
  const { mp4, poster } = moduleFilmSrc(id)
  return (
    <figure className="product-film">
      <video
        key={id}
        controls
        muted
        playsInline
        preload="none"
        poster={poster}
        width={1600}
        height={900}
        aria-label={`Silent video of ${name}, step by step. The same ${moduleFilms[id].length} steps are written on this page.`}
      >
        <source src={mp4} type="video/mp4" />
      </video>
      <figcaption>
        {moduleFilms[id].length} steps in {length(id)}, no sound. Screens from the Nexsyst app with sample data.
      </figcaption>
    </figure>
  )
}

/** The steps of the video as text, for people who cannot or do not want to watch it. */
export function FilmSteps({ id }: { id: string }) {
  return (
    <ol className="film-steps">
      {moduleFilms[id].map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  )
}

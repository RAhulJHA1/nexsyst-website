import type { ErpModule } from "../data/erp"
import { moduleFilms } from "../data/moduleFilms"

export const moduleFilmSrc = (id: string) => ({
  mp4: `/video/modules/${id}.mp4`,
  poster: `/video/modules/${id}.jpg`,
})

/** Short silent film made from app screens. See README, "Re-render the films". */
export function ModuleFilm({ mod }: { mod: ErpModule }) {
  const { mp4, poster } = moduleFilmSrc(mod.id)
  const captions = moduleFilms[mod.id].map((s) => s.caption)
  return (
    <figure className="product-film">
      <video
        key={mod.id}
        controls
        muted
        playsInline
        preload="none"
        poster={poster}
        width={1600}
        height={900}
        aria-label={`Silent film of ${mod.name} screens: ${captions.join(". ")}.`}
      >
        <source src={mp4} type="video/mp4" />
      </video>
      <figcaption>17 seconds, no sound. Screens from the Nexsyst app with sample data.</figcaption>
    </figure>
  )
}

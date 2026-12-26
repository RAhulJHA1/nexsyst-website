import { Link } from "react-router-dom"
import { erpModules } from "../data/erp"

export function ModulesGrid() {
  return (
    <section id="modules" className="section-space bg-white">
      <div className="wrap">
        <h2 className="h-section">Start with two modules, add the rest later</h2>
        <p className="lead">All twelve share one login and one set of permissions. Each page has a short video from the app.</p>
        <ul className="modules">
          {erpModules.map((mod) => {
            const Icon = mod.icon
            return (
              <li key={mod.id}>
                <Link to={`/modules/${mod.id}`}>
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                  <span>
                    <strong>{mod.name}</strong>
                    {mod.description}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

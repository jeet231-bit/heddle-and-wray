import { CallToAction } from '../components/Layout'
import { PageHead } from '../components/PageHead'
import { Portrait } from '../components/Portrait'
import { Weave } from '../components/Weave'
import { people, values } from '../content'

export function About() {
  return (
    <>
      <PageHead title="A small firm, on purpose">
        <p>Four partners, three offices, and no more mandates than the partners can run themselves.</p>
      </PageHead>
      <div className="pull-on h-40 lg:h-64"><Weave draft="twill" look="dark" cell={24} gold={480} /></div>

      <section className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="max-w-[12ch] text-heading">Named after two people and part of a loom</h2>
        <div className="max-w-[40rem] space-y-6 text-[1.1875rem] leading-[1.65]">
          <p>Nandini Wray grew up around looms. Tobias Heddle has been told since school that his surname is part of one. It is the piece that lifts each thread so that another can pass through.</p>
          <p>They met on opposite sides of the sale of a Mumbai textile mill. The deal took fourteen months, and both of them thought the family who owned it had been advised by too many people and helped by too few. They opened an office together the following spring.</p>
          <p>The firm still works in the way that sale should have gone. One partner answers for the whole mandate. The owners hear the difficult part early. And the work is to bring separate interests together until they hold, which is more or less what a heddle does.</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap section">
          <h2 className="text-heading">What we hold to</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title}>
                <dt className="font-sans text-sub font-medium">{v.title}</dt>
                <dd className="mt-3 text-slate">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="text-heading">The partners</h2>
        <p className="mt-4 max-w-xl text-slate">Everyone here is fictional. The portraits are cut from two pieces of cloth and are not based on anyone.</p>
        <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {people.map((p) => (
            <li key={p.slug}>
              <Portrait slug={p.slug} />
              <h3 className="mt-5 text-sub">{p.name}</h3>
              <p className="font-sans text-[1.0625rem] text-slate">{p.role}, {p.city}</p>
              <p className="mt-3 text-[1.0625rem]">{p.bio}</p>
            </li>
          ))}
        </ul>
      </section>
      <CallToAction />
    </>
  )
}

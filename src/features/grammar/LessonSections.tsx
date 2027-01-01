import { RichText, Speak } from '../../components/ui'
import { plainExample } from '../../content/clips'
import type { Lesson } from '../../content/schema'
import type { Table } from '../../domain/extra-words'

export function DataTable({ table }: { table: Table }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-surface">
      <table className="w-full border-collapse text-left">
        <thead><tr>{table.head.map((h, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: başlıklar boş veya eş olabilir, sıra sabit
          <th key={i} scope="col" className="border-b-2 border-line px-3 py-2 text-sm text-muted"><RichText text={h} /></th>))}</tr></thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join('|')} className="border-b border-line last:border-0">
              {/* biome-ignore lint/suspicious/noArrayIndexKey: hücreler eş olabilir, sıra sabit */}
              {row.map((cell, i) => <td key={i} className="px-3 py-2.5"><RichText text={cell} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Ders anlatımının bölümleri; hem ders sayfasında hem Koç yanıtında kullanılır. */
export const LessonSections = ({ lesson }: { lesson: Lesson }) => lesson.sections.map((section) => (
  <section key={section.heading} className="grid gap-3">
    <h2 className="text-3xl"><RichText text={section.heading} /></h2>
    {section.body.map((p) => <p key={p} className="max-w-prose"><RichText text={p} /></p>)}
    {section.table && <DataTable table={section.table} />}
    {section.examples && (
      <ul className="grid gap-1">
        {section.examples.map((ex) => (
          <li key={ex.de} className="flex items-center gap-1 border-l-4 border-accent pl-3">
            <span className="flex-1"><span lang="de" className="block font-semibold"><RichText text={ex.de} /></span><span className="text-muted">{ex.tr}</span></span>
            <Speak text={plainExample(ex.de)} />
          </li>
        ))}
      </ul>
    )}
  </section>
))

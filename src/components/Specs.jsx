export default function Specs({ specs }) {
  return (
    <section aria-labelledby="specs-title">
      <h2 id="specs-title" className="mb-4 text-2xl font-bold">
        Technical specifications
      </h2>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm sm:text-base">
          <tbody className="divide-y divide-slate-200">
            {specs.map((spec) => (
              <tr key={spec.label} className="transition-colors duration-200 hover:bg-slate-50">
                <th scope="row" className="w-1/2 px-4 py-3 font-semibold text-slate-700 md:w-1/3">
                  {spec.label}
                </th>
                <td className="px-4 py-3 text-slate-600">{spec.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

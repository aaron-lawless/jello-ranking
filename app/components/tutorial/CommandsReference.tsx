import { commands, steps, TUTORIAL_URL } from "./data";

export function CommandsReference() {
  return (
    <div className="mb-12">
      <h2 className="mb-4 text-2xl font-bold text-gray-900">
        Commands Reference
      </h2>
      <p className="mb-4 text-sm text-gray-600">
        All terminal commands used throughout the tutorial series.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-600 border border-gray-200 rounded">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 font-semibold text-gray-700">Command</th>
              <th className="px-3 py-2 font-semibold text-gray-700">Purpose</th>
              <th className="px-3 py-2 font-semibold text-gray-700">
                Tutorial Step(s)
              </th>
            </tr>
          </thead>
          <tbody>
            {commands.map((c, i) => (
              <tr key={i} className="border-t border-gray-100">
                <td className="px-3 py-2 font-mono text-xs">{c.command}</td>
                <td className="px-3 py-2">{c.purpose}</td>
                <td className="px-3 py-2 space-x-1">
                  {c.steps.map((stepNum) => {
                    const s = steps.find((st) => st.step === stepNum);
                    return s ? (
                      <a
                        key={stepNum}
                        href={`${TUTORIAL_URL}/${s.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-600 hover:underline"
                      >
                        Step {stepNum}
                      </a>
                    ) : (
                      <span key={stepNum}>Step {stepNum}</span>
                    );
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

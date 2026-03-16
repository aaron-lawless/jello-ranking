import { REPO_URL, steps, TUTORIAL_URL } from "./data";

export function HowItWasBuilt() {
  return (
    <div className="mb-12">
      <h2 className="mb-4 text-2xl font-bold text-gray-900">
        How This App Was Built
      </h2>
      <p className="mb-4 text-sm text-gray-600">
        This application was created following a{" "}
        <a
          href={TUTORIAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-600 hover:underline"
        >
          31-step tutorial series
        </a>
        . Each step builds on the previous one — from an empty Next.js project
        to a fully deployed CRUD application with authentication.
      </p>
      <p className="mb-6 text-sm text-gray-600">
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-600 hover:underline"
        >
          View the source code on GitHub
        </a>{" "}
        — each step has its own branch.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-600 border border-gray-200 rounded">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 font-semibold text-gray-700">Step</th>
              <th className="px-3 py-2 font-semibold text-gray-700">Topic</th>
              <th className="px-3 py-2 font-semibold text-gray-700">Links</th>
            </tr>
          </thead>
          <tbody>
            {steps.map((s) => (
              <tr key={s.step} className="border-t border-gray-100">
                <td className="px-3 py-2 font-mono text-xs text-gray-400">
                  {String(s.step).padStart(2, "0")}
                </td>
                <td className="px-3 py-2">{s.title}</td>
                <td className="px-3 py-2 space-x-3">
                  <a
                    href={`${TUTORIAL_URL}/${s.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:underline"
                  >
                    Tutorial
                  </a>
                  {s.step !== 9 && s.step !== 30 && s.step !== 31 && (
                    <a
                      href={`${REPO_URL}/tree/step${s.step}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:underline"
                    >
                      Branch
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

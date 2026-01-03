export default function App() {
  return (
    <div className="bg-gray-100 text-gray-800 min-h-screen">

      {/* NAVBAR */}
      <nav className="bg-white shadow p-4">
        <ul className="flex flex-col md:flex-row md:space-x-6 items-center">
          <li className="hover:text-blue-600 cursor-pointer">Home</li>
          <li className="hover:text-blue-600 cursor-pointer">Features</li>
          <li className="hover:text-blue-600 cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* HERO SECTION */}
      <section className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-xl md:text-3xl lg:text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            Tailwind CSS with React
          </h2>

          <p className="mt-4 text-gray-600">
            Utility-first CSS with Vite + React.
          </p>

          {/* BUTTON */}
          <button className="mt-6 px-6 py-2 rounded bg-gray-200 hover:bg-gray-300 active:bg-gray-400 transition">
            Get Started
          </button>
        </div>

        {/* IMAGE */}
        <div className="overflow-hidden rounded shadow-lg">
          <img
            src="https://source.unsplash.com/600x400/?technology"
            className="rounded hover:scale-105 transition duration-300"
          />
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="p-8">
        <h3 className="text-2xl font-bold mb-6">Features</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {["Fast", "Responsive", "Modern"].map((item) => (
            <div key={item} className="bg-white rounded shadow p-4">
              <img
                src="https://source.unsplash.com/400x200/?code"
                className="rounded mb-3"
              />
              <h4 className="font-bold text-lg">{item}</h4>
              <p className="text-sm text-gray-600">
                Built using Tailwind utilities.
              </p>
              <button className="mt-3 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 active:bg-gray-400">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* LIST */}
      <section className="p-8">
        <ul className="list-disc list-inside pl-5 space-y-2">
          <li className="hover:text-blue-600">Utility Classes</li>
          <li className="hover:text-blue-600">Responsive Design</li>
          <li className="hover:text-blue-600">Fast Development</li>
        </ul>
      </section>

      {/* TABLE */}
      <section className="p-8 overflow-x-auto">
        <table className="w-full border bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Feature</th>
              <th className="border p-2">Tailwind</th>
              <th className="border p-2">CSS</th>
            </tr>
          </thead>
          <tbody>
            <tr className="odd:bg-gray-100 hover:bg-blue-50">
              <td className="border p-2">Speed</td>
              <td className="border p-2">Fast</td>
              <td className="border p-2">Slow</td>
            </tr>
            <tr className="odd:bg-gray-100 hover:bg-blue-50">
              <td className="border p-2">Responsive</td>
              <td className="border p-2">Yes</td>
              <td className="border p-2">Manual</td>
            </tr>
            <tr className="odd:bg-gray-100 hover:bg-blue-50">
              <td className="border p-2">Ease</td>
              <td className="border p-2">Easy</td>
              <td className="border p-2">Hard</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* FORM */}
      <section className="p-8 bg-white shadow max-w-xl mx-auto rounded mb-10">
        <form className="space-y-4">
          <input
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Name"
          />
          <input
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Email"
          />
          <input
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Password"
          />
          <button className="w-full bg-gray-200 py-2 rounded hover:bg-gray-300 active:bg-gray-400">
            Submit
          </button>
        </form>
      </section>

    </div>
  );
}

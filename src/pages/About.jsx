function About() {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-8 mt-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">About Me</h2>

      <p className="text-gray-700 mb-6 leading-relaxed">
        Hello! I'm <span className="font-semibold text-blue-600">a Python Full Stack Developer</span> with a strong
        foundation in both frontend and backend development. I love building scalable web applications,
        writing clean code, and learning new technologies.
      </p>

      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">💻 Technical Skills</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-3 px-4 border-b">Category</th>
                <th className="py-3 px-4 border-b">Technologies</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b font-medium">Languages</td>
                <td className="py-2 px-4 border-b">Python, JavaScript (ES6+), HTML, CSS</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b font-medium">Frontend</td>
                <td className="py-2 px-4 border-b">React, Tailwind CSS, Next.js</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b font-medium">Backend</td>
                <td className="py-2 px-4 border-b">Django, Flask, FastAPI</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b font-medium">Databases</td>
                <td className="py-2 px-4 border-b">PostgreSQL, MySQL, MongoDB</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b font-medium">Tools</td>
                <td className="py-2 px-4 border-b">Git, Docker, Postman, VS Code</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b font-medium">Others</td>
                <td className="py-2 px-4 border-b">REST APIs, JWT Auth, Unit Testing</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-800 mb-2">🚀 Projects</h3>
        <p className="text-gray-700">
          I’ve built several full stack applications including:
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Task Manager App using Django + React</li>
            <li>Blog Platform with Next.js and MongoDB</li>
            <li>RESTful API services with FastAPI</li>
          </ul>
        </p>
      </div>

      <div>
        <h3 className="text-2xl font-semibold text-gray-800 mb-2">🎯 Career Goals</h3>
        <p className="text-gray-700">
          I'm seeking opportunities where I can contribute to impactful products,
          collaborate with talented teams, and continue improving my full stack skills.
        </p>
      </div>
    </div>
  );
}

export default About;

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-6 py-12">
      <div className="bg-white shadow-xl rounded-lg max-w-3xl w-full p-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-6 border-b pb-2 border-gray-300">
          👋 Welcome to My Portfolio
        </h2>
        <p className="text-gray-700 leading-relaxed text-lg">
          I'm a <span className="font-semibold text-blue-600">results-driven Python Full Stack Developer</span> with experience in designing, developing, and deploying dynamic web applications from front to back.
        </p>
        <p className="text-gray-700 leading-relaxed text-lg mt-4">
          Skilled in both frontend technologies like <span className="font-medium text-gray-900">HTML, CSS, JavaScript (React.js/Angular)</span>, and backend development using Python frameworks such as <span className="font-medium text-gray-900">Django</span> and <span className="font-medium text-gray-900">Flask</span>. 
          I have a strong foundation in <span className="font-medium">REST APIs</span>, database management (<span className="italic">MySQL, PostgreSQL, MongoDB</span>), and version control systems like <span className="font-medium">Git</span>.
        </p>
        <p className="text-gray-700 leading-relaxed text-lg mt-4">
          With a passion for writing clean, maintainable code and solving real-world problems, I enjoy building <span className="font-medium text-green-600">scalable, secure, and user-friendly applications</span>. I thrive in collaborative environments and am constantly learning new tools and technologies to stay up-to-date in the fast-paced world of web development.
        </p>
      </div>
    </div>
  );
}

export default Home;

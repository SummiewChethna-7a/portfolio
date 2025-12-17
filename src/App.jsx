import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-12">
          <h1 className="text-4xl font-bold">G. S. Summiew Chethna</h1>
          <p className="text-xl mt-2 text-gray-300">
            Frontend / Full-Stack Developer
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <a
              href="https://www.linkedin.com/in/summiew-chethna-g-s-08a13b256/"
              target="_blank"
              className="underline"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/SummiewChethna-7a"
              target="_blank"
              className="underline"
            >
               GitHub
            </a>
            <span> 📧 summiewchethna2006@gmail.com</span>
          </div>
        </header>

        {/* About */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-3">About Me</h2>
          <p className="text-gray-300 leading-relaxed">
            I am a BCA student with hands-on experience in building real-world
            web applications using React, Redux Toolkit, Node.js, Express, and
            SQL databases. I enjoy creating secure, responsive, and user-friendly
            applications and am currently open to freelance and paid opportunities.
          </p>
        </section>

        {/* Skills */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-3">Skills</h2>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-300">
            <li>HTML5, CSS3, JavaScript (ES6+)</li>
            <li>React, React Router</li>
            <li>Redux Toolkit</li>
            <li>Node.js, Express.js</li>
            <li>REST APIs, JWT Auth</li>
            <li>PostgreSQL, MySQL</li>
            <li>Git & GitHub</li>
            <li>Cloudinary</li>
          </ul>
        </section>

        {/* Projects */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-3">Projects</h2>
          <div className="bg-gray-900 p-5 rounded-xl">
            <h3 className="text-xl font-medium">Company Onboarding Portal</h3>
            <p className="text-gray-300 mt-2">
              A full-stack application with user authentication, protected
              dashboard, company profile management, and image uploads.
            </p>
            <ul className="list-disc list-inside text-gray-400 mt-3">
              <li>React + Redux Toolkit frontend</li>
              <li>Node.js & Express backend with JWT authentication</li>
              <li>PostgreSQL/MySQL database integration</li>
              <li>Cloudinary for image uploads</li>
            </ul>
            <div className="mt-4 flex gap-4">
              <a
                href="https://github.com/SummiewChethna-7a/company-frontend"
                target="_blank"
                className="underline"
              >
                Frontend Repo
              </a>
              <a
                href="https://github.com/SummiewChethna-7a/company-backend.git"
                target="_blank"
                className="underline"
              >
                Backend Repo
              </a>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-3">Freelance Services</h2>
          <ul className="list-disc list-inside text-gray-300">
            <li>Responsive website development (React)</li>
            <li>Login / Register systems with JWT authentication</li>
            <li>Admin dashboards and CRUD applications</li>
            <li>Frontend bug fixing and UI improvements</li>
          </ul>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-2xl font-semibold mb-3">Contact</h2>
          <p className="text-gray-300">
            Interested in working together? Feel free to reach out via email or
            LinkedIn.
          </p>
        </section>
      </div>
    </div>
  );
}







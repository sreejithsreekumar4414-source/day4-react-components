// Home Page
// Day 4 Practice - Assembling Components

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Card from '../components/Card';

function Home() {
  // Job data with Kerala companies
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Tech Solutions Kerala",
      description: "Build modern web applications using React",
      salary: "45000"
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Code Labs Kochi",
      description: "Develop server-side applications with Node.js",
      salary: "50000"
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "Creative Studio Thrissur",
      description: "Design beautiful and user-friendly interfaces",
      salary: "40000"
    },
    {
      id: 4,
      title: "Full Stack Developer",
      company: "Digital Agency Trivandrum",
      description: "Work on both frontend and backend technologies",
      salary: "60000"
    }
  ];

  return (
    <div className="app">
      <Navbar />
      
      <main className="main-content">
        <div className="hero">
          <h1>Find Your Dream Job in Kerala</h1>
          <p>Connect with top companies and start your career journey</p>
        </div>

        <div className="jobs-section">
          <h2>Available Jobs</h2>
          <div className="jobs-grid">
            {jobs.map(job => (
              <Card
                key={job.id}
                title={job.title}
                company={job.company}
                description={job.description}
                salary={job.salary}
              />
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default Home;

import './App.css'
import Header from './components/Header'
import Footer from './components/Footer';
import JobCard from './components/JobCard';
import { useState, useEffect } from 'react';
import { getJobList } from './services/jobService';

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [savedJobs, setSavedJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState([]);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSaved = !showSavedOnly || savedJobs.includes(job.id);

    return matchesSearch && matchesSaved;
  });


  const handleApply = (jobId) => {
    setAppliedJobs((prevAppliedJobs) => [...prevAppliedJobs, jobId]);
  };

  const handleToggleSave = (jobId) => {
    setSavedJobs((prevSavedJobs) =>
      prevSavedJobs.includes(jobId)
        ? prevSavedJobs.filter(id => id !== jobId)
        : [...prevSavedJobs, jobId]
    );
  };

  useEffect(() => {
    if (appliedJobs.length > 0) {
      document.title = "Application Submitted!";
    } else {
      document.title = "Job Portal";
    }
  }, [appliedJobs]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {

        const data = await getJobList();

        setJobs(data);
      } catch (error) {

        setError(error.message);
      } finally {
        
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return <p>Loading jobs...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="app">
      <Header />
      <div className="top-bar">
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search by job title or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <label className="saved-filter">
          <input
            type="checkbox"
            checked={showSavedOnly}
            onChange={(e) => setShowSavedOnly(e.target.checked)}
          />
          Saved Only
        </label>
        <p className="saved-count">
          Saved Jobs: {savedJobs.length}
        </p>

      </div>

      <div className="job-list">
        {filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isSaved={savedJobs.includes(job.id)}
            onToggleSave={handleToggleSave}
            onApply={handleApply}
            isApplied={appliedJobs.includes(job.id)}
          />
        ))}
      </div>
      <Footer />
    </div>
  )
}

export default App

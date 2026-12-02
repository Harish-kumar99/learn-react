import { MdBookmark, MdBookmarkBorder } from 'react-icons/md';
import { useState } from 'react';

function JobCard({ job, isSaved, onToggleSave, onApply, isApplied }) {


    return (
        <div className="job-card">

            <div className="job-card-header">
                <div className="company-logo">
                    <img src={job.companyLogo} alt={`${job.company} Logo`} />
                </div>
                <button className={`save-btn ${isSaved ? "saved" : ""}`}
                    onClick={() => onToggleSave(job.id)}>
                    {isSaved ? "Saved" : "Save"}
                    {isSaved ? <MdBookmark size={20} /> : <MdBookmarkBorder size={20} />}</button>
            </div>

            <div className="job-posted">
                <p>{job.company}</p>
                <span>{job.posted}</span>
            </div>

            <div className="job-details">
                <h3>{job.title}</h3>
                <div className="job-tags">
                    <span>{job.type}</span>
                    <span>{job.experience}</span>
                    <span>{job.workingMode}</span>
                </div>
            </div>

            <div className="job-card-footer">
                <div className="job-info">
                    <p>{job.salary}</p>
                    <span>{job.location}</span>
                </div>

                <button
                    className={isApplied ? "applied-btn" : "apply-btn"}
                    onClick={() => onApply(job.id)}
                    disabled={isApplied}
                >
                    {isApplied ? "Applied ✓" : "Apply"}
                </button>
            </div>

        </div>
    );
}

export default JobCard;
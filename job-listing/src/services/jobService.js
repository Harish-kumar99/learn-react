const API_BASE_URL = "http://localhost:5001";

export const getJobList = async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const response = await fetch(`${API_BASE_URL}/get-job-list`);

    if (!response.ok) {
        throw new Error("Failed to fetch jobs");
    }

    return response.json();
};
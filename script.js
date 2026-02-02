// TVMaze API base URL
const TVMAZE_API_BASE = 'https://api.tvmaze.com';

// Get today's date in YYYY-MM-DD format
function getTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Fetch TV schedule from TVMaze API
async function fetchSchedule(country = 'US', date = null) {
    const dateParam = date || getTodayDate();
    const url = `${TVMAZE_API_BASE}/schedule?country=${country}&date=${dateParam}`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching schedule:', error);
        throw error;
    }
}

// Display schedule data on the page
function displaySchedule(scheduleData) {
    const scheduleContainer = document.getElementById('schedule');
    
    if (!scheduleData || scheduleData.length === 0) {
        scheduleContainer.innerHTML = '<p class="placeholder">No shows scheduled for today.</p>';
        return;
    }
    
    let html = '';
    scheduleData.forEach(episode => {
        const show = episode.show || {};
        const network = show.network || show.webChannel || {};
        const airtime = episode.airtime || 'TBA';
        const episodeName = episode.name || 'Untitled Episode';
        const showName = show.name || 'Unknown Show';
        const networkName = network.name || 'Unknown Network';
        
        html += `
            <div class="schedule-item">
                <div class="time">${airtime}</div>
                <div class="show-name">${showName}</div>
                <div class="episode-name">${episodeName}</div>
                <div class="network">${networkName}</div>
            </div>
        `;
    });
    
    scheduleContainer.innerHTML = html;
}

// Handle errors
function displayError(error) {
    const scheduleContainer = document.getElementById('schedule');
    scheduleContainer.innerHTML = `
        <div class="error">
            <p><strong>Error loading schedule:</strong></p>
            <p>${error.message}</p>
        </div>
    `;
}

// Main function to load and display schedule
async function loadSchedule() {
    const loadButton = document.getElementById('loadSchedule');
    const loading = document.getElementById('loading');
    const scheduleContainer = document.getElementById('schedule');
    
    // Show loading state
    loadButton.disabled = true;
    loading.classList.remove('hidden');
    scheduleContainer.innerHTML = '';
    
    try {
        const scheduleData = await fetchSchedule();
        displaySchedule(scheduleData);
    } catch (error) {
        displayError(error);
    } finally {
        // Hide loading state
        loadButton.disabled = false;
        loading.classList.add('hidden');
    }
}

// Set up event listener when page loads
document.addEventListener('DOMContentLoaded', () => {
    const loadButton = document.getElementById('loadSchedule');
    loadButton.addEventListener('click', loadSchedule);
});


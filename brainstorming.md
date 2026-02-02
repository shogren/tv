# TV Schedule Site - Brainstorming

## Project Overview
A simple web application that uses the TVMaze API to fetch and display TV schedule data.

## TVMaze API Information
- **Base URL**: `https://api.tvmaze.com`
- **Schedule Endpoint**: `https://api.tvmaze.com/schedule`
- **Country-specific**: `https://api.tvmaze.com/schedule?country=US`
- **Date-specific**: `https://api.tvmaze.com/schedule?date=YYYY-MM-DD`
- No API key required (public API)

## Features to Consider

### Core Features
- [ ] Display today's TV schedule
- [ ] Filter by country (US, UK, etc.)
- [ ] Filter by date (today, tomorrow, specific date)
- [ ] Show show name, episode name, air time, network
- [ ] Display show images/thumbnails if available

### Nice-to-Have Features
- [ ] Search for specific shows
- [ ] Filter by genre
- [ ] Filter by network/channel
- [ ] Show episode summary/description
- [ ] Link to show details on TVMaze
- [ ] Responsive design for mobile/tablet
- [ ] Time zone handling
- [ ] "My Shows" favorites list

## Technical Stack Ideas

### Simple Approach
- **Frontend**: HTML, CSS, JavaScript (vanilla)
- **No build tools needed** - just static files
- Fetch API for API calls

### Modern Approach
- **Frontend Framework**: React, Vue, or Svelte
- **Styling**: Tailwind CSS or CSS Modules
- **Build Tool**: Vite or Create React App

### Backend (if needed)
- Could be fully client-side (no backend needed)
- Or use a simple Node.js/Express server for CORS handling if needed

## Project Structure Ideas

```
tv-schedule/
├── index.html
├── styles.css
├── script.js
├── README.md
└── brainstorming.md
```

Or for a framework approach:
```
tv-schedule/
├── src/
│   ├── components/
│   ├── services/
│   │   └── tvmaze-api.js
│   ├── styles/
│   └── index.js
├── index.html
└── package.json
```

## API Response Structure (from TVMaze Schedule)
```json
[
  {
    "id": 12345,
    "url": "https://www.tvmaze.com/episodes/12345/...",
    "name": "Episode Name",
    "season": 1,
    "number": 1,
    "type": "regular",
    "airdate": "2024-01-15",
    "airtime": "20:00",
    "airstamp": "2024-01-15T20:00:00+00:00",
    "runtime": 60,
    "rating": { "average": 8.5 },
    "image": { "medium": "...", "original": "..." },
    "summary": "<p>Episode summary...</p>",
    "show": {
      "id": 123,
      "url": "https://www.tvmaze.com/shows/123/...",
      "name": "Show Name",
      "type": "Scripted",
      "language": "English",
      "genres": ["Drama", "Thriller"],
      "status": "Running",
      "runtime": 60,
      "premiered": "2020-01-01",
      "officialSite": "https://...",
      "schedule": { "time": "20:00", "days": ["Monday"] },
      "rating": { "average": 8.5 },
      "weight": 95,
      "network": {
        "id": 1,
        "name": "HBO",
        "country": { "name": "United States", "code": "US", "timezone": "America/New_York" }
      },
      "webChannel": null,
      "image": { "medium": "...", "original": "..." },
      "summary": "<p>Show summary...</p>"
    }
  }
]
```

## UI/UX Ideas

### Layout Options
1. **List View**: Simple chronological list of shows
2. **Grid View**: Card-based layout with show images
3. **Timeline View**: Hour-by-hour schedule view
4. **Network View**: Grouped by network/channel

### Design Elements
- Clean, modern interface
- Color coding by genre or network
- Time-based filtering (morning, afternoon, evening, prime time)
- Show images/thumbnails
- Episode summaries (expandable/collapsible)

## Implementation Steps

1. **Phase 1: Basic Setup**
   - Create HTML structure
   - Set up basic styling
   - Implement API fetch function
   - Display raw data

2. **Phase 2: Data Display**
   - Format and display schedule data nicely
   - Add basic filtering (date, country)
   - Style the UI

3. **Phase 3: Enhancements**
   - Add search functionality
   - Improve filtering options
   - Add error handling
   - Optimize performance

4. **Phase 4: Polish**
   - Responsive design
   - Loading states
   - Error messages
   - Accessibility improvements

## Questions to Consider
- What country's schedule should be the default?
- Should we show all shows or filter by time of day?
- How should we handle shows without images?
- Do we need pagination for long lists?
- Should we cache API responses?
- How to handle API rate limits/errors?

## Next Steps
1. Decide on tech stack (simple vanilla JS vs framework)
2. Set up project structure
3. Create basic HTML/CSS layout
4. Implement API integration
5. Display data
6. Add filtering/search features
7. Polish and test


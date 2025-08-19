# Full-Stack Calendar Application

A modern, colorful calendar application with drag-and-drop functionality built with Node.js TypeScript frontend and Python FastAPI backend.

## Features

- 🎨 **Colorful UI**: Beautiful gradient backgrounds and animations
- 📅 **Interactive Calendar**: Click on dates to add events
- 🖱️ **Drag & Drop**: Reschedule events by dragging them to different dates  
- ✨ **Click to Add/Delete**: Easy event management with mouse clicks
- 🔄 **Real-time Updates**: Events are immediately synced with the backend
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🧪 **Automated Tests**: Comprehensive test suites for both frontend and backend

## Project Structure

```
calendar-app-fullstack/
├── backend/                 # Python FastAPI backend
│   ├── main.py             # Main FastAPI application
│   ├── test_main.py        # Backend tests
│   └── requirements.txt    # Python dependencies
├── frontend/               # Node.js TypeScript React frontend  
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── __tests__/      # Frontend tests
│   │   ├── App.tsx         # Main app component
│   │   ├── api.ts          # API client
│   │   └── types.ts        # TypeScript types
│   ├── package.json        # Node.js dependencies
│   └── vite.config.ts      # Vite configuration
└── README.md               # This file
```

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install Python dependencies:
   ```bash
   pip install fastapi uvicorn pytest httpx
   ```

3. Start the backend server:
   ```bash
   python main.py
   ```
   The API will be available at `http://localhost:8000`

4. Run backend tests:
   ```bash
   python -m pytest test_main.py -v
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

4. Run frontend tests:
   ```bash
   npm test
   ```

## API Endpoints

- `GET /events` - Get all events
- `POST /events` - Create a new event
- `PUT /events/{id}` - Update an event
- `DELETE /events/{id}` - Delete an event
- `GET /events/date/{date}` - Get events for a specific date

## Usage

1. **Adding Events**: Click on any date in the calendar to open the event creation modal
2. **Editing Events**: Click on an existing event to edit its details
3. **Deleting Events**: Hover over an event and click the × button
4. **Rescheduling**: Drag and drop events to different dates
5. **Navigation**: Use the Previous/Next buttons to navigate between months

## Technologies Used

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **@dnd-kit** - Drag and drop functionality
- **Axios** - HTTP client
- **Vitest** - Testing framework

### Backend
- **FastAPI** - Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation
- **Pytest** - Testing framework

## Features in Detail

### Drag and Drop
Events can be dragged from one date to another to reschedule them. The drag operation provides visual feedback and automatically updates the backend.

### Colorful Design
- Gradient backgrounds
- Smooth animations
- Hover effects
- Modern UI components
- Color-coded elements

### Event Management
- Create events with title, date, time, and description
- Edit existing events inline
- Delete events with a single click
- View events organized by date

### Responsive Layout
The calendar adapts to different screen sizes and provides an optimal viewing experience on both desktop and mobile devices.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is open source and available under the MIT License.
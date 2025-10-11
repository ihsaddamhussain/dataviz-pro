# DataViz Pro

A modern, web-based data visualization platform that allows users to upload CSV files and create interactive charts without any coding knowledge.

## Features

- **CSV File Upload**: Drag-and-drop or click to upload CSV files
- **Multiple Chart Types**: Create bar, line, area, pie, and scatter charts
- **Interactive Visualizations**: Hover over data points for detailed information
- **Dataset Management**: View all uploaded datasets with metadata
- **Dashboard**: Organize and manage all your visualizations in one place
- **User Authentication**: Secure sign-up and sign-in functionality
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dataviz-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**

   The application uses Supabase for authentication and data persistence. Environment variables are already configured in the `.env` file.

## Running the Application

Start the development server:

```bash
npm run dev
```

The application will open automatically in your default browser at `http://localhost:5173`

## Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## How to Use

### 1. Create an Account

- Open the application in your browser
- Enter your email address and a password (minimum 6 characters)
- Click "Sign Up" to create your account
- You'll be automatically logged in

### 2. Upload a Dataset

- Navigate to the "Datasets" page from the top menu
- Drag and drop a CSV file onto the upload area, or click to browse
- Your CSV file will be parsed and stored automatically
- You'll see your dataset listed with metadata (rows, columns, upload date)

### 3. Create a Visualization

- On the Datasets page, click the "Create Chart" button on any dataset
- In the modal that appears:
  - Enter a title for your visualization
  - Select a chart type (Bar, Line, Area, Pie, or Scatter)
  - Choose which column to use for the X-axis
  - Choose which column to use for the Y-axis
- Click "Create Visualization"

### 4. View Your Dashboard

- Navigate to the "Dashboard" page
- See all your created visualizations in a grid layout
- Hover over data points to see detailed information
- Click the delete button to remove visualizations
- Click the export button for export options (demo placeholder)

### 5. Manage Your Data

- Return to the "Datasets" page anytime to:
  - Upload more CSV files
  - View dataset details
  - Create additional visualizations
  - Delete datasets (this will also delete associated visualizations)

## CSV File Requirements

- Files must have a `.csv` extension
- First row should contain column headers
- Data should be properly formatted with consistent columns
- Numeric data is automatically detected for chart axes

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom inline styles
- **Charts**: Recharts library
- **CSV Parsing**: Papa Parse
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Build Tool**: Vite

## Project Structure

```
src/
├── components/
│   ├── Auth.tsx                 # Authentication UI
│   ├── ChartRenderer.tsx        # Chart rendering logic
│   ├── CreateVizModal.tsx       # Visualization creation modal
│   └── Header.tsx               # Navigation header
├── contexts/
│   └── AuthContext.tsx          # Authentication state management
├── views/
│   ├── Home.tsx                 # Home page with statistics
│   ├── Datasets.tsx             # Dataset management page
│   └── Dashboard.tsx            # Visualization dashboard
├── lib/
│   └── supabase.ts              # Supabase client configuration
├── App.tsx                      # Main application component
└── main.tsx                     # Application entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Support

For issues or questions, please refer to the documentation or create an issue in the repository.

## License

This project is licensed under the MIT License.

import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Auth } from './components/Auth';
import { Header } from './components/Header';
import { Home } from './views/Home';
import { Datasets } from './views/Datasets';
import { Dashboard } from './views/Dashboard';
import { CreateVizModal } from './components/CreateVizModal';
import { supabase } from './lib/supabase';

interface Dataset {
  id: string;
  name: string;
  data: any[];
  columns: string[];
  row_count: number;
  upload_date: string;
}

interface Visualization {
  id: string;
  dataset_id: string;
  title: string;
  chart_type: string;
  x_axis: string;
  y_axis: string;
  created_at: string;
}

function MainApp() {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = useState('home');
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [visualizations, setVisualizations] = useState<Visualization[]>([]);
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null);
  const [showCreateViz, setShowCreateViz] = useState(false);

  useEffect(() => {
    if (user) {
      loadDatasets();
      loadVisualizations();
    }
  }, [user]);

  const loadDatasets = async () => {
    const { data, error } = await supabase
      .from('datasets')
      .select('*')
      .order('upload_date', { ascending: false });

    if (!error && data) {
      setDatasets(data);
    }
  };

  const loadVisualizations = async () => {
    const { data, error } = await supabase
      .from('visualizations')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setVisualizations(data);
    }
  };

  const handleCreateVisualization = (dataset: Dataset) => {
    setSelectedDataset(dataset);
    setShowCreateViz(true);
  };

  const handleCloseModal = () => {
    setShowCreateViz(false);
    setSelectedDataset(null);
  };

  const handleVizSuccess = () => {
    loadVisualizations();
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ color: 'white', fontSize: '24px', fontWeight: 'bold' }}>
          Loading...
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #f7fafc 0%, #edf2f7 100%)'
    }}>
      <Header currentView={currentView} onViewChange={setCurrentView} />

      {currentView === 'home' && (
        <Home
          datasetsCount={datasets.length}
          visualizationsCount={visualizations.length}
        />
      )}

      {currentView === 'datasets' && (
        <Datasets
          datasets={datasets}
          onDatasetsChange={loadDatasets}
          onCreateVisualization={handleCreateVisualization}
        />
      )}

      {currentView === 'dashboard' && (
        <Dashboard
          visualizations={visualizations}
          datasets={datasets}
          onVisualizationsChange={loadVisualizations}
        />
      )}

      {showCreateViz && selectedDataset && (
        <CreateVizModal
          dataset={selectedDataset}
          onClose={handleCloseModal}
          onSuccess={handleVizSuccess}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;

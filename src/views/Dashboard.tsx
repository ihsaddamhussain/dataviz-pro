import { BarChart3, Trash2, Download, Calendar } from 'lucide-react';
import { ChartRenderer } from '../components/ChartRenderer';
import { supabase } from '../lib/supabase';

interface Visualization {
  id: string;
  dataset_id: string;
  title: string;
  chart_type: string;
  x_axis: string;
  y_axis: string;
  created_at: string;
}

interface Dataset {
  id: string;
  data: any[];
}

interface DashboardProps {
  visualizations: Visualization[];
  datasets: Dataset[];
  onVisualizationsChange: () => void;
}

export function Dashboard({ visualizations, datasets, onVisualizationsChange }: DashboardProps) {
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this visualization?')) {
      return;
    }

    const { error } = await supabase
      .from('visualizations')
      .delete()
      .eq('id', id);

    if (error) {
      alert('Error deleting visualization: ' + error.message);
    } else {
      onVisualizationsChange();
    }
  };

  const handleExport = (viz: Visualization) => {
    alert('Export functionality would save this chart as PNG/SVG. This is a demo placeholder.');
  };

  const getChartTypeName = (type: string) => {
    const types: { [key: string]: string } = {
      bar: 'Bar Chart',
      line: 'Line Chart',
      area: 'Area Chart',
      pie: 'Pie Chart',
      scatter: 'Scatter Plot'
    };
    return types[type] || type;
  };

  return (
    <div style={{
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '32px'
    }}>
      <h1 style={{
        fontSize: '36px',
        fontWeight: 'bold',
        color: '#2d3748',
        marginBottom: '32px'
      }}>
        My Dashboard
      </h1>

      {visualizations.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '64px',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          <BarChart3 size={64} color="#cbd5e0" style={{ margin: '0 auto 24px' }} />
          <h3 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#2d3748',
            marginBottom: '12px'
          }}>
            No visualizations yet
          </h3>
          <p style={{
            fontSize: '16px',
            color: '#718096'
          }}>
            Go to Datasets and create your first visualization
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(500px, 1fr))',
          gap: '24px'
        }}>
          {visualizations.map((viz) => {
            const dataset = datasets.find(d => d.id === viz.dataset_id);

            if (!dataset) return null;

            return (
              <div
                key={viz.id}
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '24px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s',
                  display: 'flex',
                  flexDirection: 'column'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '16px'
                }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      fontSize: '20px',
                      fontWeight: 'bold',
                      color: '#2d3748',
                      marginBottom: '8px'
                    }}>
                      {viz.title}
                    </h3>
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '12px',
                      alignItems: 'center'
                    }}>
                      <span style={{
                        fontSize: '12px',
                        color: 'white',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontWeight: '600'
                      }}>
                        {getChartTypeName(viz.chart_type)}
                      </span>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '12px',
                        color: '#718096'
                      }}>
                        <Calendar size={12} />
                        {new Date(viz.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => handleExport(viz)}
                      style={{
                        background: '#e6fffa',
                        color: '#234e52',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = '#b2f5ea';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = '#e6fffa';
                      }}
                    >
                      <Download size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(viz.id)}
                      style={{
                        background: '#fed7d7',
                        color: '#c53030',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = '#fc8181';
                        e.currentTarget.style.color = 'white';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = '#fed7d7';
                        e.currentTarget.style.color = '#c53030';
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div style={{
                  background: '#f7fafc',
                  borderRadius: '8px',
                  padding: '12px',
                  marginBottom: '16px'
                }}>
                  <div style={{
                    display: 'flex',
                    gap: '16px',
                    fontSize: '14px'
                  }}>
                    <div>
                      <span style={{ color: '#718096' }}>X-Axis: </span>
                      <span style={{ color: '#4a5568', fontWeight: '600' }}>{viz.x_axis}</span>
                    </div>
                    <div>
                      <span style={{ color: '#718096' }}>Y-Axis: </span>
                      <span style={{ color: '#4a5568', fontWeight: '600' }}>{viz.y_axis}</span>
                    </div>
                  </div>
                </div>

                <div style={{
                  flex: 1,
                  minHeight: '350px',
                  background: 'white',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  padding: '16px'
                }}>
                  <ChartRenderer
                    type={viz.chart_type}
                    data={dataset.data}
                    xAxis={viz.x_axis}
                    yAxis={viz.y_axis}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

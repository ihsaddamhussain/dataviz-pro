import { useState } from 'react';
import { X, BarChart3, LineChart as LineIcon, AreaChart as AreaIcon, PieChart as PieIcon, ScatterChart as ScatterIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface Dataset {
  id: string;
  name: string;
  data: any[];
  columns: string[];
}

interface CreateVizModalProps {
  dataset: Dataset;
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateVizModal({ dataset, onClose, onSuccess }: CreateVizModalProps) {
  const [title, setTitle] = useState('');
  const [chartType, setChartType] = useState('bar');
  const [xAxis, setXAxis] = useState(dataset.columns[0] || '');
  const [yAxis, setYAxis] = useState(dataset.columns[1] || '');
  const [creating, setCreating] = useState(false);
  const { user } = useAuth();

  const chartTypes = [
    { id: 'bar', label: 'Bar Chart', icon: BarChart3 },
    { id: 'line', label: 'Line Chart', icon: LineIcon },
    { id: 'area', label: 'Area Chart', icon: AreaIcon },
    { id: 'pie', label: 'Pie Chart', icon: PieIcon },
    { id: 'scatter', label: 'Scatter Plot', icon: ScatterIcon }
  ];

  const handleCreate = async () => {
    if (!title.trim()) {
      alert('Please enter a title for your visualization');
      return;
    }

    setCreating(true);

    const { error } = await supabase
      .from('visualizations')
      .insert({
        user_id: user?.id,
        dataset_id: dataset.id,
        title: title.trim(),
        chart_type: chartType,
        x_axis: xAxis,
        y_axis: yAxis
      });

    if (error) {
      alert('Error creating visualization: ' + error.message);
      setCreating(false);
    } else {
      onSuccess();
      onClose();
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '12px',
          maxWidth: '600px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '24px',
          borderBottom: '1px solid #e2e8f0'
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#2d3748',
            margin: 0
          }}>
            Create Visualization
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#f7fafc';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'none';
            }}
          >
            <X size={24} color="#718096" />
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#4a5568',
              marginBottom: '8px'
            }}>
              Dataset
            </label>
            <div style={{
              padding: '12px',
              background: '#f7fafc',
              borderRadius: '8px',
              fontSize: '14px',
              color: '#718096'
            }}>
              {dataset.name}
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#4a5568',
              marginBottom: '8px'
            }}>
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter visualization title"
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#4a5568',
              marginBottom: '12px'
            }}>
              Chart Type
            </label>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
              gap: '12px'
            }}>
              {chartTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = chartType === type.id;

                return (
                  <button
                    key={type.id}
                    onClick={() => setChartType(type.id)}
                    style={{
                      padding: '16px 12px',
                      border: isSelected ? '2px solid #667eea' : '1px solid #e2e8f0',
                      borderRadius: '8px',
                      background: isSelected ? 'rgba(102, 126, 234, 0.05)' : 'white',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.3s'
                    }}
                    onMouseOver={(e) => {
                      if (!isSelected) e.currentTarget.style.background = '#f7fafc';
                    }}
                    onMouseOut={(e) => {
                      if (!isSelected) e.currentTarget.style.background = 'white';
                    }}
                  >
                    <Icon size={24} color={isSelected ? '#667eea' : '#718096'} />
                    <span style={{
                      fontSize: '12px',
                      fontWeight: isSelected ? '600' : '400',
                      color: isSelected ? '#667eea' : '#718096',
                      textAlign: 'center'
                    }}>
                      {type.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            marginBottom: '24px'
          }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '8px'
              }}>
                X-Axis
              </label>
              <select
                value={xAxis}
                onChange={(e) => setXAxis(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '16px',
                  boxSizing: 'border-box',
                  background: 'white',
                  cursor: 'pointer'
                }}
              >
                {dataset.columns.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '8px'
              }}>
                Y-Axis
              </label>
              <select
                value={yAxis}
                onChange={(e) => setYAxis(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '16px',
                  boxSizing: 'border-box',
                  background: 'white',
                  cursor: 'pointer'
                }}
              >
                {dataset.columns.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'flex-end'
          }}>
            <button
              onClick={onClose}
              style={{
                padding: '12px 24px',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                background: 'white',
                color: '#4a5568',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#f7fafc';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'white';
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleCreate}
              disabled={creating}
              style={{
                padding: '12px 24px',
                border: 'none',
                borderRadius: '8px',
                background: creating ? '#a0aec0' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                fontSize: '16px',
                fontWeight: '600',
                cursor: creating ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                if (!creating) e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {creating ? 'Creating...' : 'Create Visualization'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

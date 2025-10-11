import { useState, useRef } from 'react';
import { Upload, Database, Trash2, BarChart3, Calendar, Layers } from 'lucide-react';
import Papa from 'papaparse';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface Dataset {
  id: string;
  name: string;
  data: any[];
  columns: string[];
  row_count: number;
  upload_date: string;
}

interface DatasetsProps {
  datasets: Dataset[];
  onDatasetsChange: () => void;
  onCreateVisualization: (dataset: Dataset) => void;
}

export function Datasets({ datasets, onDatasetsChange, onCreateVisualization }: DatasetsProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuth();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.name.endsWith('.csv')) {
      alert('Please upload a CSV file');
      return;
    }

    setUploading(true);

    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: async (results) => {
        if (results.data.length === 0) {
          alert('The CSV file is empty');
          setUploading(false);
          return;
        }

        const columns = Object.keys(results.data[0]);

        const { error } = await supabase
          .from('datasets')
          .insert({
            user_id: user?.id,
            name: file.name,
            data: results.data,
            columns: columns,
            row_count: results.data.length,
            upload_date: new Date().toISOString()
          });

        if (error) {
          alert('Error uploading dataset: ' + error.message);
        } else {
          onDatasetsChange();
        }

        setUploading(false);
      },
      error: (error) => {
        alert('Error parsing CSV: ' + error.message);
        setUploading(false);
      }
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this dataset? All associated visualizations will also be deleted.')) {
      return;
    }

    const { error } = await supabase
      .from('datasets')
      .delete()
      .eq('id', id);

    if (error) {
      alert('Error deleting dataset: ' + error.message);
    } else {
      onDatasetsChange();
    }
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
        My Datasets
      </h1>

      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        style={{
          border: dragActive ? '3px dashed #667eea' : '3px dashed #cbd5e0',
          borderRadius: '12px',
          padding: '64px',
          textAlign: 'center',
          cursor: 'pointer',
          background: dragActive ? 'rgba(102, 126, 234, 0.05)' : 'white',
          transition: 'all 0.3s',
          marginBottom: '48px'
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleChange}
          style={{ display: 'none' }}
        />

        <Upload
          size={64}
          color={dragActive ? '#667eea' : '#cbd5e0'}
          style={{ margin: '0 auto 24px' }}
        />

        <h3 style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#2d3748',
          marginBottom: '12px'
        }}>
          {uploading ? 'Uploading...' : 'Upload CSV File'}
        </h3>

        <p style={{
          fontSize: '16px',
          color: '#718096'
        }}>
          {uploading ? 'Please wait while we process your file' : 'Drag and drop your CSV file here, or click to browse'}
        </p>
      </div>

      {datasets.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '64px',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          <Database size={64} color="#cbd5e0" style={{ margin: '0 auto 24px' }} />
          <h3 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#2d3748',
            marginBottom: '12px'
          }}>
            No datasets yet
          </h3>
          <p style={{
            fontSize: '16px',
            color: '#718096'
          }}>
            Upload your first CSV file to get started
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '24px'
        }}>
          {datasets.map((dataset) => (
            <div
              key={dataset.id}
              style={{
                background: 'white',
                borderRadius: '12px',
                padding: '24px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '20px'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Database size={24} color="white" />
                </div>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#2d3748',
                  margin: 0,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {dataset.name}
                </h3>
              </div>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                marginBottom: '20px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Layers size={16} color="#718096" />
                  <span style={{ fontSize: '14px', color: '#718096' }}>
                    {dataset.row_count} rows, {dataset.columns.length} columns
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={16} color="#718096" />
                  <span style={{ fontSize: '14px', color: '#718096' }}>
                    {new Date(dataset.upload_date).toLocaleString()}
                  </span>
                </div>
              </div>

              <div style={{
                background: '#f7fafc',
                borderRadius: '8px',
                padding: '12px',
                marginBottom: '20px'
              }}>
                <p style={{
                  fontSize: '12px',
                  color: '#718096',
                  marginBottom: '8px',
                  fontWeight: '600'
                }}>
                  Columns:
                </p>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '6px'
                }}>
                  {dataset.columns.map((col, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: 'white',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        color: '#4a5568',
                        border: '1px solid #e2e8f0'
                      }}
                    >
                      {col}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{
                display: 'flex',
                gap: '12px'
              }}>
                <button
                  onClick={() => onCreateVisualization(dataset)}
                  style={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <BarChart3 size={16} />
                  Create Chart
                </button>
                <button
                  onClick={() => handleDelete(dataset.id)}
                  style={{
                    background: '#fed7d7',
                    color: '#c53030',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px',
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
          ))}
        </div>
      )}
    </div>
  );
}

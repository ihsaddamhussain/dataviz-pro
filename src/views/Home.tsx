import { BarChart3, Database, TrendingUp, Zap } from 'lucide-react';

interface HomeProps {
  datasetsCount: number;
  visualizationsCount: number;
}

export function Home({ datasetsCount, visualizationsCount }: HomeProps) {
  const features = [
    {
      icon: Database,
      title: 'Upload CSV Files',
      description: 'Drag and drop CSV files or click to upload. Support for multiple datasets.'
    },
    {
      icon: BarChart3,
      title: '5+ Chart Types',
      description: 'Create bar, line, area, pie, and scatter charts with just a few clicks.'
    },
    {
      icon: TrendingUp,
      title: 'Interactive Visualizations',
      description: 'Hover over data points to see detailed information and insights.'
    },
    {
      icon: Zap,
      title: 'No Coding Required',
      description: 'Build professional data visualizations without writing a single line of code.'
    }
  ];

  return (
    <div style={{
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '32px'
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '48px'
      }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          color: '#2d3748',
          marginBottom: '16px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Welcome to DataViz Pro
        </h1>
        <p style={{
          fontSize: '20px',
          color: '#718096',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          Transform your data into beautiful, interactive visualizations in minutes
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '24px',
        marginBottom: '48px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '12px',
          padding: '32px',
          color: 'white',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          <Database size={40} style={{ marginBottom: '16px' }} />
          <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>
            {datasetsCount}
          </div>
          <div style={{ fontSize: '16px', opacity: 0.9 }}>
            Datasets Uploaded
          </div>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          borderRadius: '12px',
          padding: '32px',
          color: 'white',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          <BarChart3 size={40} style={{ marginBottom: '16px' }} />
          <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>
            {visualizationsCount}
          </div>
          <div style={{ fontSize: '16px', opacity: 0.9 }}>
            Visualizations Created
          </div>
        </div>
      </div>

      <div>
        <h2 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#2d3748',
          marginBottom: '32px',
          textAlign: 'center'
        }}>
          Key Features
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '32px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                }}
              >
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px'
                }}>
                  <Icon size={30} color="white" />
                </div>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: '#2d3748',
                  marginBottom: '12px'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  fontSize: '16px',
                  color: '#718096',
                  lineHeight: '1.6'
                }}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

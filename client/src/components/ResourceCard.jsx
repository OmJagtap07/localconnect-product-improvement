import React from 'react';

const ResourceCard = ({ resource, onToggleStatus }) => {
    return (
        <div className="card" style={{ opacity: resource.isAvailable ? 1 : 0.6 }}>
            <h3 className="card-title">{resource.title}</h3>
            <p className="card-description">{resource.description}</p>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
                <strong>Contact:</strong> {resource.contactInfo}
            </p>
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    backgroundColor: resource.isAvailable ? '#dcfce7' : '#f1f5f9',
                    color: resource.isAvailable ? '#166534' : '#475569'
                }}>
                    {resource.isAvailable ? 'Available' : 'Currently Borrowed'}
                </span>
                <button
                    onClick={() => onToggleStatus(resource.id, !resource.isAvailable)}
                    style={{
                        padding: '0.25rem 0.5rem',
                        background: 'none',
                        border: '1px solid #cbd5e1',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Mark as {resource.isAvailable ? 'Unavailable' : 'Available'}
                </button>
            </div>
        </div>
    );
};

export default ResourceCard;

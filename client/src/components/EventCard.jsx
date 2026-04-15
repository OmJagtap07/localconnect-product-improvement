import React from 'react';

const EventCard = ({ event }) => {
    return (
        <div className="card">
            <h3 className="card-title">{event.title}</h3>
            <p className="card-description">{event.description}</p>
            <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#64748b' }}>
                <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
                <p><strong>Location:</strong> {event.location}</p>
            </div>
        </div>
    );
};

export default EventCard;

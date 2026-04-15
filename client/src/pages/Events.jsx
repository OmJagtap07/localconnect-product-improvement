import React, { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import { getEvents, createEvent } from '../services/api';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [location, setLocation] = useState('');

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const { data } = await getEvents();
            setEvents(data);
        } catch (error) {
            console.error('Failed to fetch events:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || !date.trim()) return;
        try {
            await createEvent(title, description, date, location);
            setTitle('');
            setDescription('');
            setDate('');
            setLocation('');
            fetchEvents();
        } catch (error) {
            console.error('Failed to create event:', error);
        }
    };

    return (
        <div>
            <h1 className="page-title">Community Events</h1>
            <div className="card">
                <h2 className="card-title" style={{ marginBottom: '1rem' }}>Plan a New Event</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group" style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
                        <input
                            className="input-field"
                            placeholder="Event Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                        <textarea
                            className="input-field"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                        <input
                            type="date"
                            className="input-field"
                            placeholder="Date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                        <input
                            className="input-field"
                            placeholder="Location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Create Event</button>
                </form>
            </div>
            <div className="grid">
                {events.map(event => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
};

export default Events;

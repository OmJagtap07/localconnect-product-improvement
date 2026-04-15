import React, { useState, useEffect } from 'react';
import ResourceCard from '../components/ResourceCard';
import { getResources, createResource, updateResourceStatus } from '../services/api';

const Resources = () => {
    const [resources, setResources] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [contactInfo, setContactInfo] = useState('');

    useEffect(() => {
        fetchResources();
    }, []);

    const fetchResources = async () => {
        try {
            const { data } = await getResources();
            setResources(data);
        } catch (error) {
            console.error('Failed to fetch resources:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || !contactInfo.trim()) return;
        try {
            await createResource(title, description, contactInfo);
            setTitle('');
            setDescription('');
            setContactInfo('');
            fetchResources();
        } catch (error) {
            console.error('Failed to create resource:', error);
        }
    };

    const handleToggleStatus = async (id, newStatus) => {
        try {
            await updateResourceStatus(id, newStatus);
            fetchResources();
        } catch (error) {
            console.error('Failed to update resource status:', error);
        }
    };

    return (
        <div>
            <h1 className="page-title">Shared Resources</h1>
            <div className="card">
                <h2 className="card-title" style={{ marginBottom: '1rem' }}>Offer a Resource</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group" style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
                        <input
                            className="input-field"
                            placeholder="Resource Name"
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
                            className="input-field"
                            placeholder="Contact Info (Email/Phone)"
                            value={contactInfo}
                            onChange={(e) => setContactInfo(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Share Resource</button>
                </form>
            </div>
            <div className="grid">
                {resources.map(resource => (
                    <ResourceCard
                        key={resource.id}
                        resource={resource}
                        onToggleStatus={handleToggleStatus}
                    />
                ))}
            </div>
        </div>
    );
};

export default Resources;

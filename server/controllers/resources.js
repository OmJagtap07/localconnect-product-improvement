const prisma = require('../prismaClient');

exports.getResources = async (req, res) => {
    try {
        const resources = await prisma.resource.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(resources);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch resources' });
    }
};

exports.createResource = async (req, res) => {
    try {
        const { title, description, contactInfo } = req.body;
        const newResource = await prisma.resource.create({
            data: { title, description, contactInfo }
        });
        res.status(201).json(newResource);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create resource' });
    }
};

exports.updateResourceStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { isAvailable } = req.body;
        const updatedResource = await prisma.resource.update({
            where: { id: parseInt(id) },
            data: { isAvailable }
        });
        res.json(updatedResource);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update resource status' });
    }
};

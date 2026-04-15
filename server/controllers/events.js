const prisma = require('../prismaClient');

exports.getEvents = async (req, res) => {
    try {
        const events = await prisma.event.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(events);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch events' });
    }
};

exports.createEvent = async (req, res) => {
    try {
        const { title, description, date, location } = req.body;
        const newEvent = await prisma.event.create({
            data: { title, description, date: new Date(date), location }
        });
        res.status(201).json(newEvent);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create event' });
    }
};

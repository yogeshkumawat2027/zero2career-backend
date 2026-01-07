import GovtUpdate from '../model/GovtUpdate.js';

// Create Government Update (Admin only)
export const createGovtUpdate = async (req, res) => {
    try {
        const { category, title, description, applyLink, viewMoreLink } = req.body;

        if (!category || !title) {
            return res.status(400).json({
                success: false,
                message: 'Category and title are required'
            });
        }

        const validCategories = ['job', 'admit card', 'result'];
        if (!validCategories.includes(category)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid category. Must be: job, admit card, or result'
            });
        }

        // Generate slug from title
        let slug = title
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');

        // Ensure slug is unique
        let uniqueSlug = slug;
        let counter = 1;
        while (await GovtUpdate.findOne({ slug: uniqueSlug })) {
            uniqueSlug = `${slug}-${counter}`;
            counter++;
        }

        const govtUpdate = new GovtUpdate({
            category,
            title,
            slug: uniqueSlug,
            description,
            applyLink,
            viewMoreLink
        });

        await govtUpdate.save();

        res.status(201).json({
            success: true,
            message: 'Government update created successfully',
            data: govtUpdate
        });
    } catch (error) {
        console.error('Create govt update error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating government update'
        });
    }
};

// Get All Government Updates
export const getAllGovtUpdates = async (req, res) => {
    try {
        const { category } = req.query;

        const filter = category ? { category } : {};
        const govtUpdates = await GovtUpdate.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: govtUpdates.length,
            data: govtUpdates
        });
    } catch (error) {
        console.error('Get govt updates error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching government updates'
        });
    }
};

// Get Government Update by Slug
export const getGovtUpdateBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const govtUpdate = await GovtUpdate.findOne({ slug });
        if (!govtUpdate) {
            return res.status(404).json({
                success: false,
                message: 'Government update not found'
            });
        }

        res.status(200).json({
            success: true,
            data: govtUpdate
        });
    } catch (error) {
        console.error('Get govt update by slug error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching government update'
        });
    }
};


export const updateGovtUpdate = async (req, res) => {
    try {
        const { slug } = req.params;
        const { category, title, description, applyLink, viewMoreLink } = req.body;

        const govtUpdate = await GovtUpdate.findOne({ slug });
        if (!govtUpdate) {
            return res.status(404).json({
                success: false,
                message: 'Government update not found'
            });
        }

        if (category) {
            const validCategories = ['job', 'admit card', 'result'];
            if (!validCategories.includes(category)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid category. Must be: job, admit card, or result'
                });
            }
            govtUpdate.category = category;
        }

        if (title) {
            govtUpdate.title = title;
            // Update slug if title changes
            let newSlug = title
                .toLowerCase()
                .trim()
                .replace(/[^\w\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-');

            // Ensure new slug is unique
            let uniqueSlug = newSlug;
            let counter = 1;
            while (await GovtUpdate.findOne({ slug: uniqueSlug, _id: { $ne: govtUpdate._id } })) {
                uniqueSlug = `${newSlug}-${counter}`;
                counter++;
            }
            govtUpdate.slug = uniqueSlug;
        }
        if (description !== undefined) govtUpdate.description = description;
        if (applyLink !== undefined) govtUpdate.applyLink = applyLink;
        if (viewMoreLink !== undefined) govtUpdate.viewMoreLink = viewMoreLink;

        await govtUpdate.save();

        res.status(200).json({
            success: true,
            message: 'Government update updated successfully',
            data: govtUpdate
        });
    } catch (error) {
        console.error('Update govt update error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating government update'
        });
    }
};

// Delete Government Update (Admin only)
export const deleteGovtUpdate = async (req, res) => {
    try {
        const { slug } = req.params;

        const govtUpdate = await GovtUpdate.findOne({ slug });
        if (!govtUpdate) {
            return res.status(404).json({
                success: false,
                message: 'Government update not found'
            });
        }

        await GovtUpdate.findOneAndDelete({ slug });

        res.status(200).json({
            success: true,
            message: 'Government update deleted successfully'
        });
    } catch (error) {
        console.error('Delete govt update error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting government update'
        });
    }
};

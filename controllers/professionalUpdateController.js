import ProfessionalUpdate from '../model/ProfessionalUpdate.js';

// Create Professional Update (Admin only)
export const createProfessionalUpdate = async (req, res) => {
    try {
        const { category, title, description, applyLink, viewMoreLink } = req.body;

        if (!category || !title) {
            return res.status(400).json({
                success: false,
                message: 'Category and title are required'
            });
        }

        const validCategories = ['job', 'internship', 'other'];
        if (!validCategories.includes(category)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid category. Must be: job, internship, or other'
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
        while (await ProfessionalUpdate.findOne({ slug: uniqueSlug })) {
            uniqueSlug = `${slug}-${counter}`;
            counter++;
        }

        const professionalUpdate = new ProfessionalUpdate({
            category,
            title,
            slug: uniqueSlug,
            description,
            applyLink,
            viewMoreLink
        });

        await professionalUpdate.save();

        res.status(201).json({
            success: true,
            message: 'Professional update created successfully',
            data: professionalUpdate
        });
    } catch (error) {
        console.error('Create professional update error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating professional update'
        });
    }
};

// Get All Professional Updates
export const getAllProfessionalUpdates = async (req, res) => {
    try {
        const { category } = req.query;

        const filter = category ? { category } : {};
        const professionalUpdates = await ProfessionalUpdate.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: professionalUpdates.length,
            data: professionalUpdates
        });
    } catch (error) {
        console.error('Get professional updates error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching professional updates'
        });
    }
};

// Get Professional Update by Slug
export const getProfessionalUpdateBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const professionalUpdate = await ProfessionalUpdate.findOne({ slug });
        if (!professionalUpdate) {
            return res.status(404).json({
                success: false,
                message: 'Professional update not found'
            });
        }

        res.status(200).json({
            success: true,
            data: professionalUpdate
        });
    } catch (error) {
        console.error('Get professional update by slug error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching professional update'
        });
    }
};

// Update Professional Update (Admin only)
export const updateProfessionalUpdate = async (req, res) => {
    try {
        const { slug } = req.params;
        const { category, title, description, applyLink, viewMoreLink } = req.body;

        const professionalUpdate = await ProfessionalUpdate.findOne({ slug });
        if (!professionalUpdate) {
            return res.status(404).json({
                success: false,
                message: 'Professional update not found'
            });
        }

        if (category) {
            const validCategories = ['job', 'internship', 'other'];
            if (!validCategories.includes(category)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid category. Must be: job, internship, or other'
                });
            }
            professionalUpdate.category = category;
        }

        if (title) {
            professionalUpdate.title = title;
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
            while (await ProfessionalUpdate.findOne({ slug: uniqueSlug, _id: { $ne: professionalUpdate._id } })) {
                uniqueSlug = `${newSlug}-${counter}`;
                counter++;
            }
            professionalUpdate.slug = uniqueSlug;
        }
        if (description !== undefined) professionalUpdate.description = description;
        if (applyLink !== undefined) professionalUpdate.applyLink = applyLink;
        if (viewMoreLink !== undefined) professionalUpdate.viewMoreLink = viewMoreLink;

        await professionalUpdate.save();

        res.status(200).json({
            success: true,
            message: 'Professional update updated successfully',
            data: professionalUpdate
        });
    } catch (error) {
        console.error('Update professional update error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating professional update'
        });
    }
};

// Delete Professional Update (Admin only)
export const deleteProfessionalUpdate = async (req, res) => {
    try {
        const { slug } = req.params;

        const professionalUpdate = await ProfessionalUpdate.findOne({ slug });
        if (!professionalUpdate) {
            return res.status(404).json({
                success: false,
                message: 'Professional update not found'
            });
        }

        await ProfessionalUpdate.findOneAndDelete({ slug });

        res.status(200).json({
            success: true,
            message: 'Professional update deleted successfully'
        });
    } catch (error) {
        console.error('Delete professional update error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting professional update'
        });
    }
};

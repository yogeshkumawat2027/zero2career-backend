import mongoose from "mongoose";

const professionalUpdateSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true,
        enum: ['job', 'internship', 'other'],
        trim: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String
    },
    applyLink: {
        type: String,
        trim: true
    },
    viewMoreLink: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

const ProfessionalUpdate = mongoose.model('ProfessionalUpdate', professionalUpdateSchema);

export default ProfessionalUpdate;

import mongoose from "mongoose";

const govtUpdateSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true,
        enum: ['job', 'admit card', 'result'],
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

const GovtUpdate = mongoose.model('GovtUpdate', govtUpdateSchema);

export default GovtUpdate;

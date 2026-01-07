import mongoose from 'mongoose';
import dotenv from 'dotenv';
import GovtUpdate from '../model/GovtUpdate.js';
import ProfessionalUpdate from '../model/ProfessionalUpdate.js';
import connectDB from '../config/db.js';

// Load environment variables
dotenv.config();

const generateSlug = (title) => {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
};

const addSlugsToGovtUpdates = async () => {
    try {
        const updates = await GovtUpdate.find({ $or: [{ slug: null }, { slug: '' }, { slug: { $exists: false } }] });
        
        console.log(`Found ${updates.length} government updates without slugs`);

        for (const update of updates) {
            let slug = generateSlug(update.title);
            
            // Ensure slug is unique
            let uniqueSlug = slug;
            let counter = 1;
            while (await GovtUpdate.findOne({ slug: uniqueSlug, _id: { $ne: update._id } })) {
                uniqueSlug = `${slug}-${counter}`;
                counter++;
            }

            update.slug = uniqueSlug;
            await update.save();
            console.log(`✅ Added slug to: ${update.title} -> ${uniqueSlug}`);
        }

        console.log(`\n✅ Successfully added slugs to ${updates.length} government updates`);
    } catch (error) {
        console.error('❌ Error adding slugs to government updates:', error);
    }
};

const addSlugsToProfessionalUpdates = async () => {
    try {
        const updates = await ProfessionalUpdate.find({ $or: [{ slug: null }, { slug: '' }, { slug: { $exists: false } }] });
        
        console.log(`Found ${updates.length} professional updates without slugs`);

        for (const update of updates) {
            let slug = generateSlug(update.title);
            
            // Ensure slug is unique
            let uniqueSlug = slug;
            let counter = 1;
            while (await ProfessionalUpdate.findOne({ slug: uniqueSlug, _id: { $ne: update._id } })) {
                uniqueSlug = `${slug}-${counter}`;
                counter++;
            }

            update.slug = uniqueSlug;
            await update.save();
            console.log(`✅ Added slug to: ${update.title} -> ${uniqueSlug}`);
        }

        console.log(`\n✅ Successfully added slugs to ${updates.length} professional updates`);
    } catch (error) {
        console.error('❌ Error adding slugs to professional updates:', error);
    }
};

const runMigration = async () => {
    try {
        console.log('🚀 Starting slug migration...\n');
        
        await connectDB();
        
        console.log('📝 Adding slugs to Government Updates...');
        await addSlugsToGovtUpdates();
        
        console.log('\n📝 Adding slugs to Professional Updates...');
        await addSlugsToProfessionalUpdates();
        
        console.log('\n✅ Migration completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
};

runMigration();

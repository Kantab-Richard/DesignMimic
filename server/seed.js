require('dotenv').config();
const bcrypt = require('bcrypt');
const sequelize = require('./models/db'); // Your Sequelize instance

// Import Sequelize models
const User = require('./models/User');
const Category = require('./models/Category');
const Design = require('./models/Design');

async function seedDatabase() {
  try {
    // 1️⃣ Sync database (drop & recreate tables)
    await sequelize.sync({ force: true });
    console.log('🗑️ Database cleared and tables recreated');

    // 2️⃣ Seed categories
    const categories = [
      { id: '1', name: 'All Designs', slug: 'all', icon: '🎨' },
      { id: '2', name: 'UI Kits', slug: 'ui-kits', icon: '📱' },
      { id: '3', name: 'Templates', slug: 'templates', icon: '📄' },
      { id: '4', name: 'Graphics', slug: 'graphics', icon: '✨' },
      { id: '5', name: 'Illustrations', slug: 'illustrations', icon: '🎭' },
      { id: '6', name: 'Icons', slug: 'icons', icon: '⭐' },
      { id: '7', name: 'Photos', slug: 'photos', icon: '📸' },
    ];

    await Category.bulkCreate(categories);
    console.log('✅ Categories seeded');

    // 3️⃣ Seed users
    const users = [
      {
        id: 'user1',
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        password: 'password123',
        username: 'sarahdesigns',
        avatar:
          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      },
      {
        id: 'user2',
        name: 'Mike Chen',
        email: 'mike@example.com',
        password: 'password123',
        username: 'mikechen',
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      },
    ];

    for (const user of users) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(user.password, salt);
      await User.create({ ...user, password: hashedPassword });
    }
    console.log('✅ Users seeded');

    // 4️⃣ Seed designs
    const designs = [
      {
        id: '1',
        title: 'Modern Dashboard UI Kit',
        description:
          'Complete dashboard UI kit with 50+ screens and components. Perfect for SaaS applications.',
        preview_image:
          'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80',
        category: 'UI Kits',
        tags: ['dashboard', 'ui-kit', 'saas', 'admin'],
        designer_name: 'Sarah Johnson',
        designer_avatar:
          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
        designer_username: 'sarahdesigns',
        downloads: 2847,
        views: 12430,
        likes: 892,
        isPremium: true,
        price: 49,
        file_size: '125 MB',
        created_at: new Date('2025-01-15'),
      },
      {
        id: '2',
        title: 'Instagram Story Templates',
        description:
          'Pack of 30 Instagram story templates for social media marketing.',
        preview_image:
          'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
        category: 'Templates',
        tags: ['instagram', 'social-media', 'stories'],
        designer_name: 'Mike Chen',
        designer_avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
        designer_username: 'mikechen',
        downloads: 5234,
        views: 18920,
        likes: 1456,
        isPremium: false,
        price: 0,
        file_size: '85 MB',
        created_at: new Date('2025-01-20'),
      },
    ];

    await Design.bulkCreate(designs);
    console.log('✅ Designs seeded');

    console.log('\n🎉 Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await sequelize.close();
  }
}

seedDatabase();
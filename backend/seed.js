require('dotenv').config();
const mongoose = require('mongoose');
const Deal = require('./models/Deal');

const sampleDeals = [
  {
    title: 'AWS Activate Credits',
    description: 'Get up to $100,000 in AWS credits for your startup. Perfect for cloud infrastructure, hosting, and scalable computing resources.',
    partner: {
      name: 'Amazon Web Services',
      logo: 'https://logo.clearbit.com/aws.amazon.com',
      website: 'https://aws.amazon.com/activate'
    },
    category: 'cloud',
    discount: '$100,000 in credits',
    value: '$100,000',
    isLocked: true,
    eligibilityCriteria: 'Must be a registered startup with funding or part of an accelerator program'
  },
  {
    title: 'Google Cloud Credits',
    description: 'Access Google Cloud Platform with $5,000 in credits. Includes compute, storage, and AI/ML services.',
    partner: {
      name: 'Google Cloud',
      logo: 'https://logo.clearbit.com/cloud.google.com',
      website: 'https://cloud.google.com/startup'
    },
    category: 'cloud',
    discount: '$5,000 in credits',
    value: '$5,000',
    isLocked: false
  },
  {
    title: 'Notion Pro Plan',
    description: 'Get 6 months free of Notion Team plan for your startup. Collaborate on docs, wikis, and project management.',
    partner: {
      name: 'Notion',
      logo: 'https://logo.clearbit.com/notion.so',
      website: 'https://notion.so'
    },
    category: 'productivity',
    discount: '6 months free',
    value: '$480',
    isLocked: false
  },
  {
    title: 'HubSpot for Startups',
    description: 'Up to 90% off HubSpot CRM, Marketing, and Sales tools. Scale your customer relationships from day one.',
    partner: {
      name: 'HubSpot',
      logo: 'https://logo.clearbit.com/hubspot.com',
      website: 'https://hubspot.com/startups'
    },
    category: 'marketing',
    discount: '90% off for 1 year',
    value: '$5,400',
    isLocked: true,
    eligibilityCriteria: 'Must be less than 2 years old and funded by a partner accelerator or VC'
  },
  {
    title: 'Figma Professional',
    description: 'Free Figma Professional plan for 1 year. Design, prototype, and collaborate with your team.',
    partner: {
      name: 'Figma',
      logo: 'https://logo.clearbit.com/figma.com',
      website: 'https://figma.com'
    },
    category: 'design',
    discount: '1 year free',
    value: '$180',
    isLocked: false
  },
  {
    title: 'Mixpanel Growth Plan',
    description: 'Get $50,000 in Mixpanel credits for product analytics. Track user behavior and optimize your product.',
    partner: {
      name: 'Mixpanel',
      logo: 'https://logo.clearbit.com/mixpanel.com',
      website: 'https://mixpanel.com'
    },
    category: 'analytics',
    discount: '$50,000 in credits',
    value: '$50,000',
    isLocked: true,
    eligibilityCriteria: 'Early-stage startup with less than $8M in funding'
  },
  {
    title: 'GitHub Enterprise',
    description: 'Free GitHub Team for qualified startups. Advanced collaboration, security, and code management.',
    partner: {
      name: 'GitHub',
      logo: 'https://logo.clearbit.com/github.com',
      website: 'https://github.com'
    },
    category: 'development',
    discount: '1 year free',
    value: '$450',
    isLocked: false
  },
  {
    title: 'Mailchimp Standard Plan',
    description: 'Get 50% off Mailchimp Standard for 6 months. Email marketing and automation for growing businesses.',
    partner: {
      name: 'Mailchimp',
      logo: 'https://logo.clearbit.com/mailchimp.com',
      website: 'https://mailchimp.com'
    },
    category: 'marketing',
    discount: '50% off for 6 months',
    value: '$180',
    isLocked: false
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/startup-benefits', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('Connected to MongoDB');

    await Deal.deleteMany({});
    console.log('Cleared existing deals');

    await Deal.insertMany(sampleDeals);
    console.log(`Inserted ${sampleDeals.length} sample deals`);

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

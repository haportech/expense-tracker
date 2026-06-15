import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.expense.deleteMany();
  await prisma.budget.deleteMany();

  // Seed budgets
  const budgets = await Promise.all([
    prisma.budget.create({
      data: { category: 'Cloud Hosting', amount: 100, alertThresholdPercent: 80 },
    }),
    prisma.budget.create({
      data: { category: 'AI APIs', amount: 500, alertThresholdPercent: 80 },
    }),
    prisma.budget.create({
      data: { category: 'SaaS Subscriptions', amount: 100, alertThresholdPercent: 80 },
    }),
    prisma.budget.create({
      data: { category: 'Domains', amount: 50, alertThresholdPercent: 80 },
    }),
    prisma.budget.create({
      data: { category: 'Development Tools', amount: 100, alertThresholdPercent: 80 },
    }),
  ]);
  console.log(`Seeded ${budgets.length} budgets`);

  // Seed expenses
  const expenses = await Promise.all([
    prisma.expense.create({
      data: {
        amount: 20,
        description: 'Vercel Pro Hosting',
        billingCycle: 'monthly_recurring',
        category: 'Cloud Hosting',
        status: 'active',
        tags: JSON.stringify(['vercel', 'hosting']),
        nextBillingDate: new Date('2026-07-15'),
      },
    }),
    prisma.expense.create({
      data: {
        amount: 30,
        description: 'AWS EC2 t3.medium',
        billingCycle: 'monthly_recurring',
        category: 'Cloud Hosting',
        status: 'active',
        tags: JSON.stringify(['aws', 'compute']),
        nextBillingDate: new Date('2026-07-01'),
      },
    }),
    prisma.expense.create({
      data: {
        amount: 5,
        description: 'AWS S3 Storage',
        billingCycle: 'monthly_recurring',
        category: 'Cloud Hosting',
        status: 'active',
        tags: JSON.stringify(['aws', 'storage']),
        nextBillingDate: new Date('2026-07-01'),
      },
    }),
    prisma.expense.create({
      data: {
        amount: 12,
        description: 'DigitalOcean Droplet',
        billingCycle: 'monthly_recurring',
        category: 'Cloud Hosting',
        status: 'active',
        tags: JSON.stringify(['digitalocean', 'vps']),
        nextBillingDate: new Date('2026-07-05'),
      },
    }),
    prisma.expense.create({
      data: {
        amount: 20,
        description: 'Cloudflare Pro',
        billingCycle: 'monthly_recurring',
        category: 'Cloud Hosting',
        status: 'active',
        tags: JSON.stringify(['cloudflare', 'cdn']),
        nextBillingDate: new Date('2026-07-10'),
      },
    }),
    prisma.expense.create({
      data: {
        amount: 200,
        description: 'OpenAI API Credits',
        billingCycle: 'pay_as_you_go',
        category: 'AI APIs',
        status: 'active',
        tags: JSON.stringify(['openai', 'gpt', 'llm']),
        totalCreditsPurchased: 500,
        creditsUsed: 420,
        warningThresholdPercent: 20,
      },
    }),
    prisma.expense.create({
      data: {
        amount: 200,
        description: 'Anthropic API Credits',
        billingCycle: 'pay_as_you_go',
        category: 'AI APIs',
        status: 'active',
        tags: JSON.stringify(['anthropic', 'claude', 'llm']),
        totalCreditsPurchased: 400,
        creditsUsed: 250,
        warningThresholdPercent: 20,
      },
    }),
    prisma.expense.create({
      data: {
        amount: 150,
        description: 'OpenRouter API Usage',
        billingCycle: 'pay_as_you_go',
        category: 'AI APIs',
        status: 'active',
        tags: JSON.stringify(['openrouter', 'multi-model']),
        totalCreditsPurchased: 300,
        creditsUsed: 290,
        warningThresholdPercent: 20,
      },
    }),
    prisma.expense.create({
      data: {
        amount: 10,
        description: 'GitHub Copilot',
        billingCycle: 'monthly_recurring',
        category: 'Development Tools',
        status: 'active',
        tags: JSON.stringify(['github', 'copilot', 'ai']),
        nextBillingDate: new Date('2026-07-12'),
      },
    }),
    prisma.expense.create({
      data: {
        amount: 8,
        description: 'Linear Team Plan',
        billingCycle: 'monthly_recurring',
        category: 'Development Tools',
        status: 'active',
        tags: JSON.stringify(['linear', 'project-management']),
        nextBillingDate: new Date('2026-07-08'),
      },
    }),
    prisma.expense.create({
      data: {
        amount: 26,
        description: 'Sentry Team Plan',
        billingCycle: 'monthly_recurring',
        category: 'Development Tools',
        status: 'active',
        tags: JSON.stringify(['sentry', 'monitoring']),
        nextBillingDate: new Date('2026-07-20'),
      },
    }),
    prisma.expense.create({
      data: {
        amount: 10,
        description: 'Vercel Domain (.com)',
        billingCycle: 'annual_recurring',
        category: 'Domains',
        status: 'active',
        tags: JSON.stringify(['vercel', 'domain']),
        nextBillingDate: new Date('2026-09-01'),
      },
    }),
    prisma.expense.create({
      data: {
        amount: 12,
        description: 'Namecheap Domain (.dev)',
        billingCycle: 'annual_recurring',
        category: 'Domains',
        status: 'active',
        tags: JSON.stringify(['namecheap', 'domain']),
        nextBillingDate: new Date('2026-08-15'),
      },
    }),
    prisma.expense.create({
      data: {
        amount: 15,
        description: 'Netlify Team Plan',
        billingCycle: 'monthly_recurring',
        category: 'SaaS Subscriptions',
        status: 'active',
        tags: JSON.stringify(['netlify', 'hosting']),
        nextBillingDate: new Date('2026-07-03'),
      },
    }),
    prisma.expense.create({
      data: {
        amount: 12,
        description: 'Supabase Pro',
        billingCycle: 'monthly_recurring',
        category: 'SaaS Subscriptions',
        status: 'active',
        tags: JSON.stringify(['supabase', 'database']),
        nextBillingDate: new Date('2026-07-07'),
      },
    }),
  ]);

  console.log(`Seeded ${expenses.length} expenses`);
  console.log('Database seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

import { PrismaClient, EmployeeStatus, PaymentStatus, ProjectStatus } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import 'dotenv/config';

const connectionString = process.env.DATABASE_URL;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data to prevent unique constraint errors
  await prisma.projectEmployee.deleteMany();
  await prisma.salary.deleteMany();
  await prisma.project.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.designation.deleteMany();
  await prisma.company.deleteMany();

  // 1. Create Companies (At least 2 companies)
  const techCorp = await prisma.company.create({
    data: {
      name: 'TechCorp Global',
      email: 'hr@techcorp.com',
      phone: '+1-555-0199',
      address: '100 Silicon Valley, CA, USA',
      website: 'https://techcorpglobal.com',
      status: true,
    },
  });

  const nexusInnovations = await prisma.company.create({
    data: {
      name: 'Nexus Innovations',
      email: 'contact@nexusinno.com',
      phone: '+44-20-7946-0921',
      address: '42 Tech Street, London, UK',
      website: 'https://nexusinno.com',
      status: true,
    },
  });

  // 2. Create Designations (At least 6 designations across companies)
  const desTech1 = await prisma.designation.create({
    data: { title: 'Senior Software Engineer', description: 'Full stack development', companyId: techCorp.id },
  });
  const desTech2 = await prisma.designation.create({
    data: { title: 'HR Manager', description: 'Human resources management', companyId: techCorp.id },
  });
  const desTech3 = await prisma.designation.create({
    data: { title: 'Project Manager', description: 'Managing tech projects', companyId: techCorp.id },
  });

  const desNexus1 = await prisma.designation.create({
    data: { title: 'Frontend Developer', description: 'React and Next.js development', companyId: nexusInnovations.id },
  });
  const desNexus2 = await prisma.designation.create({
    data: { title: 'UI/UX Designer', description: 'Figma and product design', companyId: nexusInnovations.id },
  });
  const desNexus3 = await prisma.designation.create({
    data: { title: 'Finance Officer', description: 'Accounts and payroll', companyId: nexusInnovations.id },
  });

  // 3. Create Employees (At least 12 employees, including managers with subordinates)
  const techManager = await prisma.employee.create({
    data: {
      employeeCode: 'TC-101',
      firstName: 'Alice',
      lastName: 'Vance',
      email: 'alice.vance@techcorp.com',
      phone: '+1-555-1111',
      address: 'San Jose, CA',
      joiningDate: new Date('2024-01-15'),
      status: EmployeeStatus.ACTIVE,
      companyId: techCorp.id,
      designationId: desTech3.id,
    },
  });

  const techEmp1 = await prisma.employee.create({
    data: {
      employeeCode: 'TC-102',
      firstName: 'Bob',
      lastName: 'Smith',
      email: 'bob.smith@techcorp.com',
      phone: '+1-555-2222',
      address: 'San Francisco, CA',
      joiningDate: new Date('2024-03-10'),
      status: EmployeeStatus.ACTIVE,
      companyId: techCorp.id,
      designationId: desTech1.id,
      managerId: techManager.id,
    },
  });

  const techEmp2 = await prisma.employee.create({
    data: {
      employeeCode: 'TC-103',
      firstName: 'Charlie',
      lastName: 'Brown',
      email: 'charlie.brown@techcorp.com',
      phone: '+1-555-3333',
      address: 'Oakland, CA',
      joiningDate: new Date('2024-05-20'),
      status: EmployeeStatus.ACTIVE,
      companyId: techCorp.id,
      designationId: desTech2.id,
      managerId: techManager.id,
    },
  });

  for (let i = 4; i <= 6; i++) {
    await prisma.employee.create({
      data: {
        employeeCode: `TC-10${i}`,
        firstName: `Employee${i}`,
        lastName: `Tech`,
        email: `employee${i}@techcorp.com`,
        phone: `+1-555-000${i}`,
        address: 'California, USA',
        joiningDate: new Date('2025-01-01'),
        status: EmployeeStatus.ACTIVE,
        companyId: techCorp.id,
        designationId: desTech1.id,
        managerId: techManager.id,
      },
    });
  }

  const nexusManager = await prisma.employee.create({
    data: {
      employeeCode: 'NX-201',
      firstName: 'Diana',
      lastName: 'Prince',
      email: 'diana.prince@nexusinno.com',
      phone: '+44-20-8888-1111',
      address: 'London, UK',
      joiningDate: new Date('2023-11-01'),
      status: EmployeeStatus.ACTIVE,
      companyId: nexusInnovations.id,
      designationId: desNexus1.id,
    },
  });

  const nexusEmp1 = await prisma.employee.create({
    data: {
      employeeCode: 'NX-202',
      firstName: 'Ethan',
      lastName: 'Hunt',
      email: 'ethan.hunt@nexusinno.com',
      phone: '+44-20-8888-2222',
      address: 'London, UK',
      joiningDate: new Date('2024-02-14'),
      status: EmployeeStatus.ACTIVE,
      companyId: nexusInnovations.id,
      designationId: desNexus2.id,
      managerId: nexusManager.id,
    },
  });

  for (let i = 3; i <= 6; i++) {
    await prisma.employee.create({
      data: {
        employeeCode: `NX-20${i}`,
        firstName: `Staff${i}`,
        lastName: `Nexus`,
        email: `staff${i}@nexusinno.com`,
        phone: '+44-20-9999-000' + i,
        address: 'London, UK',
        joiningDate: new Date('2025-02-01'),
        status: EmployeeStatus.ACTIVE,
        companyId: nexusInnovations.id,
        designationId: desNexus3.id,
        managerId: nexusManager.id,
      },
    });
  }

  // 4. Create Projects
  const project1 = await prisma.project.create({
    data: {
      name: 'Cloud Migration',
      description: 'Migrating legacy servers to AWS',
      startDate: new Date('2026-01-01'),
      endDate: new Date('2026-06-30'),
      status: ProjectStatus.IN_PROGRESS,
      companyId: techCorp.id,
    },
  });

  const project2 = await prisma.project.create({
    data: {
      name: 'AI Analytics Dashboard',
      description: 'Building machine learning predictive models',
      startDate: new Date('2026-03-01'),
      status: ProjectStatus.PLANNED,
      companyId: techCorp.id,
    },
  });

  const project3 = await prisma.project.create({
    data: {
      name: 'SaaS E-Commerce Redesign',
      description: 'Modernizing frontend layout using Next.js and Tailwind',
      startDate: new Date('2026-02-01'),
      endDate: new Date('2026-07-01'),
      status: ProjectStatus.COMPLETED,
      companyId: nexusInnovations.id,
    },
  });

  const project4 = await prisma.project.create({
    data: {
      name: 'Mobile App Integration',
      description: 'Developing React Native cross-platform app sync',
      startDate: new Date('2026-04-01'),
      status: ProjectStatus.IN_PROGRESS,
      companyId: nexusInnovations.id,
    },
  });

  // 5. Assign Employees to Projects
  await prisma.projectEmployee.createMany({
    data: [
      { projectId: project1.id, employeeId: techEmp1.id, role: 'Lead Backend Engineer' },
      { projectId: project1.id, employeeId: techEmp2.id, role: 'DevOps Specialist' },
      { projectId: project2.id, employeeId: techManager.id, role: 'Project Director' },
      { projectId: project3.id, employeeId: nexusEmp1.id, role: 'UI/UX Lead' },
      { projectId: project4.id, employeeId: nexusManager.id, role: 'Mobile Architect' },
    ],
  });

  // 6. Create Monthly Salary Records
  const employeesList = await prisma.employee.findMany();
  
  for (const emp of employeesList) {
    const basic = 4000.0;
    const allowances = 500.0;
    const bonus = 300.0;
    const deductions = 200.0;
    const netSalary = basic + allowances + bonus - deductions;

    await prisma.salary.create({
      data: {
        employeeId: emp.id,
        companyId: emp.companyId,
        month: 7,
        year: 2026,
        basicSalary: basic,
        allowances: allowances,
        bonus: bonus,
        deductions: deductions,
        netSalary: netSalary,
        paymentStatus: PaymentStatus.PAID,
        paidAt: new Date(),
      },
    });
  }

  console.log('✅ Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
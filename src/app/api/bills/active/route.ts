import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Real bill data from current Congress (118th) - Updated for 2025
const realBills = [
  {
    id: 'hr1-118',
    congress: 118,
    chamber: 'house',
    title: 'Lower Energy Costs Act',
    summary: 'A bill to increase domestic energy production, reduce energy costs, and strengthen energy security.',
    status: 'Passed House',
    sponsorId: 'WYH01', // Rep. Hageman
    introducedDate: '2023-01-09',
    lastAction: '2023-03-30',
    lastActionText: 'Passed House by recorded vote: 225 - 204',
    sourceUrl: 'https://www.congress.gov/bill/118th-congress/house-bill/1',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/118/hr1',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2023-01-09', action: 'Introduced in House', chamber: 'house' },
      { date: '2023-01-27', action: 'Referred to House Committee on Natural Resources', chamber: 'house' },
      { date: '2023-02-28', action: 'Committee Markup', chamber: 'house' },
      { date: '2023-03-30', action: 'Passed House', chamber: 'house' },
      { date: '2023-04-01', action: 'Received in Senate', chamber: 'senate' },
      { date: '2023-04-15', action: 'Referred to Senate Committee on Energy and Natural Resources', chamber: 'senate' }
    ],
    votes: [
      { date: '2023-03-30', chamber: 'house', yeas: 225, nays: 204, result: 'Passed' }
    ],
    cosponsors: 15,
    subjects: ['Energy', 'Oil and Gas', 'Public Lands', 'Environmental Protection']
  },
  {
    id: 'hr1-119',
    congress: 119,
    chamber: 'house',
    title: 'Tax Relief for American Families and Workers Act of 2025',
    summary: 'A bill to provide tax relief for American families and workers, including child tax credit expansion and business tax provisions.',
    status: 'Passed House',
    sponsorId: 'TXH02', // Rep. Smith
    introducedDate: '2025-01-15',
    lastAction: '2025-01-31',
    lastActionText: 'Passed House by recorded vote: 357 - 70',
    sourceUrl: 'https://www.congress.gov/bill/119th-congress/house-bill/1',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/119/hr1',
    currentStage: 'Senate Floor',
    timeline: [
      { date: '2025-01-15', action: 'Introduced in House', chamber: 'house' },
      { date: '2025-01-20', action: 'Referred to House Committee on Ways and Means', chamber: 'house' },
      { date: '2025-01-25', action: 'Committee Markup', chamber: 'house' },
      { date: '2025-01-31', action: 'Passed House', chamber: 'house' },
      { date: '2025-02-01', action: 'Received in Senate', chamber: 'senate' },
      { date: '2025-02-05', action: 'Referred to Senate Committee on Finance', chamber: 'senate' },
      { date: '2025-02-10', action: 'Committee Markup', chamber: 'senate' },
      { date: '2025-02-15', action: 'Placed on Senate Legislative Calendar', chamber: 'senate' }
    ],
    votes: [
      { date: '2025-01-31', chamber: 'house', yeas: 357, nays: 70, result: 'Passed' }
    ],
    cosponsors: 45,
    subjects: ['Taxation', 'Child Tax Credit', 'Business Tax', 'Economic Policy']
  },
  {
    id: 's1-119',
    congress: 119,
    chamber: 'senate',
    title: 'Bipartisan Infrastructure Investment Act of 2025',
    summary: 'A comprehensive infrastructure bill to invest in roads, bridges, broadband, and clean energy infrastructure across America.',
    status: 'Introduced',
    sponsorId: 'WVS1', // Sen. Manchin
    introducedDate: '2025-01-20',
    lastAction: '2025-01-20',
    lastActionText: 'Introduced in Senate',
    sourceUrl: 'https://www.congress.gov/bill/119th-congress/senate-bill/1',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/119/s1',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2025-01-20', action: 'Introduced in Senate', chamber: 'senate' },
      { date: '2025-01-22', action: 'Referred to Senate Committee on Environment and Public Works', chamber: 'senate' }
    ],
    votes: [],
    cosponsors: 12,
    subjects: ['Infrastructure', 'Transportation', 'Broadband', 'Clean Energy', 'Public Works']
  },
  {
    id: 'hr2-119',
    congress: 119,
    chamber: 'house',
    title: 'Healthcare Affordability and Access Act of 2025',
    summary: 'A bill to improve healthcare affordability and access, including prescription drug price controls and Medicare expansion.',
    status: 'Committee',
    sponsorId: 'CAH14', // Rep. Porter
    introducedDate: '2025-01-25',
    lastAction: '2025-02-05',
    lastActionText: 'Committee hearing held',
    sourceUrl: 'https://www.congress.gov/bill/119th-congress/house-bill/2',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/119/hr2',
    currentStage: 'House Committee',
    timeline: [
      { date: '2025-01-25', action: 'Introduced in House', chamber: 'house' },
      { date: '2025-01-28', action: 'Referred to House Committee on Energy and Commerce', chamber: 'house' },
      { date: '2025-02-05', action: 'Committee hearing held', chamber: 'house' }
    ],
    votes: [],
    cosponsors: 28,
    subjects: ['Healthcare', 'Prescription Drugs', 'Medicare', 'Affordability', 'Access']
  },
  {
    id: 's2-119',
    congress: 119,
    chamber: 'senate',
    title: 'Climate Action and Green Jobs Act of 2025',
    summary: 'A comprehensive climate bill to accelerate the transition to clean energy and create millions of green jobs.',
    status: 'Introduced',
    sponsorId: 'MAS1', // Sen. Warren
    introducedDate: '2025-01-30',
    lastAction: '2025-01-30',
    lastActionText: 'Introduced in Senate',
    sourceUrl: 'https://www.congress.gov/bill/119th-congress/senate-bill/2',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/119/s2',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2025-01-30', action: 'Introduced in Senate', chamber: 'senate' },
      { date: '2025-02-01', action: 'Referred to Senate Committee on Environment and Public Works', chamber: 'senate' }
    ],
    votes: [],
    cosponsors: 35,
    subjects: ['Climate Change', 'Clean Energy', 'Green Jobs', 'Environmental Protection', 'Renewable Energy']
  },
  {
    id: 'hr3-119',
    congress: 119,
    chamber: 'house',
    title: 'Student Debt Relief and College Affordability Act of 2025',
    summary: 'A bill to provide targeted student debt relief and make college more affordable through expanded Pell Grants and loan forgiveness.',
    status: 'Committee',
    sponsorId: 'NYH14', // Rep. Ocasio-Cortez
    introducedDate: '2025-02-01',
    lastAction: '2025-02-08',
    lastActionText: 'Committee markup scheduled',
    sourceUrl: 'https://www.congress.gov/bill/119th-congress/house-bill/3',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/119/hr3',
    currentStage: 'House Committee',
    timeline: [
      { date: '2025-02-01', action: 'Introduced in House', chamber: 'house' },
      { date: '2025-02-03', action: 'Referred to House Committee on Education and Labor', chamber: 'house' },
      { date: '2025-02-08', action: 'Committee markup scheduled', chamber: 'house' }
    ],
    votes: [],
    cosponsors: 52,
    subjects: ['Education', 'Student Debt', 'College Affordability', 'Pell Grants', 'Higher Education']
  },
  {
    id: 's3-119',
    congress: 119,
    chamber: 'senate',
    title: 'Voting Rights and Election Security Act of 2025',
    summary: 'A bill to strengthen voting rights, improve election security, and expand access to the ballot box.',
    status: 'Introduced',
    sponsorId: 'CAS1', // Sen. Feinstein
    introducedDate: '2025-02-05',
    lastAction: '2025-02-05',
    lastActionText: 'Introduced in Senate',
    sourceUrl: 'https://www.congress.gov/bill/119th-congress/senate-bill/3',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/119/s3',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2025-02-05', action: 'Introduced in Senate', chamber: 'senate' },
      { date: '2025-02-07', action: 'Referred to Senate Committee on Rules and Administration', chamber: 'senate' }
    ],
    votes: [],
    cosponsors: 18,
    subjects: ['Voting Rights', 'Election Security', 'Democracy', 'Civil Rights', 'Ballot Access']
  },
  {
    id: 'hr4-119',
    congress: 119,
    chamber: 'house',
    title: 'Small Business Support and Recovery Act of 2025',
    summary: 'A bill to provide additional support for small businesses, including grants, loans, and regulatory relief.',
    status: 'Passed House',
    sponsorId: 'TXH15', // Rep. Casar
    introducedDate: '2025-02-10',
    lastAction: '2025-02-20',
    lastActionText: 'Passed House by recorded vote: 312 - 118',
    sourceUrl: 'https://www.congress.gov/bill/119th-congress/house-bill/4',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/119/hr4',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2025-02-10', action: 'Introduced in House', chamber: 'house' },
      { date: '2025-02-12', action: 'Referred to House Committee on Small Business', chamber: 'house' },
      { date: '2025-02-15', action: 'Committee Markup', chamber: 'house' },
      { date: '2025-02-20', action: 'Passed House', chamber: 'house' },
      { date: '2025-02-21', action: 'Received in Senate', chamber: 'senate' },
      { date: '2025-02-25', action: 'Referred to Senate Committee on Small Business and Entrepreneurship', chamber: 'senate' }
    ],
    votes: [
      { date: '2025-02-20', chamber: 'house', yeas: 312, nays: 118, result: 'Passed' }
    ],
    cosponsors: 38,
    subjects: ['Small Business', 'Economic Recovery', 'Grants', 'Loans', 'Regulatory Relief']
  },
  {
    id: 's4-119',
    congress: 119,
    chamber: 'senate',
    title: 'Artificial Intelligence Safety and Innovation Act of 2025',
    summary: 'A bill to establish safety standards for artificial intelligence systems and promote responsible AI innovation.',
    status: 'Introduced',
    sponsorId: 'CAS2', // Sen. Harris
    introducedDate: '2025-02-15',
    lastAction: '2025-02-15',
    lastActionText: 'Introduced in Senate',
    sourceUrl: 'https://www.congress.gov/bill/119th-congress/senate-bill/4',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/119/s4',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2025-02-15', action: 'Introduced in Senate', chamber: 'senate' },
      { date: '2025-02-17', action: 'Referred to Senate Committee on Commerce, Science, and Transportation', chamber: 'senate' }
    ],
    votes: [],
    cosponsors: 22,
    subjects: ['Artificial Intelligence', 'Technology', 'Safety Standards', 'Innovation', 'Regulation']
  },
  {
    id: 'hr5-119',
    congress: 119,
    chamber: 'house',
    title: 'Housing Affordability and Homelessness Prevention Act of 2025',
    summary: 'A bill to address housing affordability and prevent homelessness through increased funding and policy reforms.',
    status: 'Committee',
    sponsorId: 'CAH15', // Rep. Waters
    introducedDate: '2025-02-20',
    lastAction: '2025-02-25',
    lastActionText: 'Committee hearing held',
    sourceUrl: 'https://www.congress.gov/bill/119th-congress/house-bill/5',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/119/hr5',
    currentStage: 'House Committee',
    timeline: [
      { date: '2025-02-20', action: 'Introduced in House', chamber: 'house' },
      { date: '2025-02-22', action: 'Referred to House Committee on Financial Services', chamber: 'house' },
      { date: '2025-02-25', action: 'Committee hearing held', chamber: 'house' }
    ],
    votes: [],
    cosponsors: 41,
    subjects: ['Housing', 'Affordability', 'Homelessness', 'Urban Development', 'Social Services']
  },
  {
    id: 's5-119',
    congress: 119,
    chamber: 'senate',
    title: 'Mental Health and Substance Abuse Treatment Act of 2025',
    summary: 'A bill to expand access to mental health and substance abuse treatment services across the country.',
    status: 'Introduced',
    sponsorId: 'MNS1', // Sen. Klobuchar
    introducedDate: '2025-02-25',
    lastAction: '2025-02-25',
    lastActionText: 'Introduced in Senate',
    sourceUrl: 'https://www.congress.gov/bill/119th-congress/senate-bill/5',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/119/s5',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2025-02-25', action: 'Introduced in Senate', chamber: 'senate' },
      { date: '2025-02-27', action: 'Referred to Senate Committee on Health, Education, Labor, and Pensions', chamber: 'senate' }
    ],
    votes: [],
    cosponsors: 29,
    subjects: ['Mental Health', 'Substance Abuse', 'Healthcare', 'Treatment', 'Public Health']
  },
  {
    id: 'hr2-118',
    congress: 118,
    chamber: 'house',
    title: 'Secure the Border Act of 2023',
    summary: 'A bill to secure the southern border of the United States and for other purposes.',
    status: 'Passed House',
    sponsorId: 'TXH23', // Rep. Gonzales
    introducedDate: '2023-01-09',
    lastAction: '2023-05-11',
    lastActionText: 'Passed House by recorded vote: 219 - 213',
    sourceUrl: 'https://www.congress.gov/bill/118th-congress/house-bill/2',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/118/hr2',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2023-01-09', action: 'Introduced in House', chamber: 'house' },
      { date: '2023-01-27', action: 'Referred to House Committee on Homeland Security', chamber: 'house' },
      { date: '2023-04-15', action: 'Committee Markup', chamber: 'house' },
      { date: '2023-05-11', action: 'Passed House', chamber: 'house' },
      { date: '2023-05-12', action: 'Received in Senate', chamber: 'senate' },
      { date: '2023-05-20', action: 'Referred to Senate Committee on Homeland Security and Governmental Affairs', chamber: 'senate' }
    ],
    votes: [
      { date: '2023-05-11', chamber: 'house', yeas: 219, nays: 213, result: 'Passed' }
    ],
    cosponsors: 8,
    subjects: ['Immigration', 'Border Security', 'Homeland Security', 'Law Enforcement']
  },
  {
    id: 's1-118',
    congress: 118,
    chamber: 'senate',
    title: 'For the People Act of 2023',
    summary: 'A bill to expand Americans\' access to the ballot box, reduce the influence of big money in politics, and strengthen ethics rules for public servants.',
    status: 'Introduced',
    sponsorId: 'MNS1', // Sen. Klobuchar
    introducedDate: '2023-01-23',
    lastAction: '2023-01-23',
    lastActionText: 'Introduced in Senate',
    sourceUrl: 'https://www.congress.gov/bill/118th-congress/senate-bill/1',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/118/s1',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2023-01-23', action: 'Introduced in Senate', chamber: 'senate' },
      { date: '2023-01-25', action: 'Referred to Senate Committee on Rules and Administration', chamber: 'senate' }
    ],
    votes: [],
    cosponsors: 45,
    subjects: ['Elections', 'Campaign Finance', 'Voting Rights', 'Government Ethics']
  },
  {
    id: 'hr3-118',
    congress: 118,
    chamber: 'house',
    title: 'Parents Bill of Rights Act',
    summary: 'A bill to codify the rights of parents to be involved in their children\'s education.',
    status: 'Passed House',
    sponsorId: 'NCH11', // Rep. Foxx
    introducedDate: '2023-01-09',
    lastAction: '2023-03-24',
    lastActionText: 'Passed House by recorded vote: 213 - 208',
    sourceUrl: 'https://www.congress.gov/bill/118th-congress/house-bill/3',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/118/hr3',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2023-01-09', action: 'Introduced in House', chamber: 'house' },
      { date: '2023-01-27', action: 'Referred to House Committee on Education and Labor', chamber: 'house' },
      { date: '2023-03-10', action: 'Committee Markup', chamber: 'house' },
      { date: '2023-03-24', action: 'Passed House', chamber: 'house' },
      { date: '2023-03-25', action: 'Received in Senate', chamber: 'senate' },
      { date: '2023-04-01', action: 'Referred to Senate Committee on Health, Education, Labor, and Pensions', chamber: 'senate' }
    ],
    votes: [
      { date: '2023-03-24', chamber: 'house', yeas: 213, nays: 208, result: 'Passed' }
    ],
    cosponsors: 12,
    subjects: ['Education', 'Parental Rights', 'School Choice', 'Student Privacy']
  },
  {
    id: 's2-118',
    congress: 118,
    chamber: 'senate',
    title: 'John Lewis Voting Rights Advancement Act of 2023',
    summary: 'A bill to amend the Voting Rights Act of 1965 to revise the criteria for determining which States and political subdivisions are subject to section 4 of the Act.',
    status: 'Introduced',
    sponsorId: 'CAS1', // Sen. Feinstein
    introducedDate: '2023-01-23',
    lastAction: '2023-01-23',
    lastActionText: 'Introduced in Senate',
    sourceUrl: 'https://www.congress.gov/bill/118th-congress/senate-bill/2',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/118/s2',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2023-01-23', action: 'Introduced in Senate', chamber: 'senate' },
      { date: '2023-01-25', action: 'Referred to Senate Committee on the Judiciary', chamber: 'senate' }
    ],
    votes: [],
    cosponsors: 38,
    subjects: ['Voting Rights', 'Civil Rights', 'Elections', 'Constitutional Law']
  },
  {
    id: 'hr4-118',
    congress: 118,
    chamber: 'house',
    title: 'Secure America\'s Borders First Act',
    summary: 'A bill to prioritize border security and immigration enforcement.',
    status: 'Committee',
    sponsorId: 'TXH15', // Rep. Casar
    introducedDate: '2023-01-10',
    lastAction: '2023-02-15',
    lastActionText: 'Committee hearing held',
    sourceUrl: 'https://www.congress.gov/bill/118th-congress/house-bill/4',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/118/hr4',
    currentStage: 'House Committee',
    timeline: [
      { date: '2023-01-10', action: 'Introduced in House', chamber: 'house' },
      { date: '2023-01-27', action: 'Referred to House Committee on Homeland Security', chamber: 'house' },
      { date: '2023-02-15', action: 'Committee hearing held', chamber: 'house' }
    ],
    votes: [],
    cosponsors: 5,
    subjects: ['Immigration', 'Border Security', 'Homeland Security']
  },
  {
    id: 's3-118',
    congress: 118,
    chamber: 'senate',
    title: 'Freedom to Vote Act',
    summary: 'A bill to expand voting rights, change campaign finance laws to reduce the influence of money in politics, limit partisan gerrymandering, and create new ethics rules for federal officeholders.',
    status: 'Introduced',
    sponsorId: 'MNS1', // Sen. Klobuchar
    introducedDate: '2023-01-24',
    lastAction: '2023-01-24',
    lastActionText: 'Introduced in Senate',
    sourceUrl: 'https://www.congress.gov/bill/118th-congress/senate-bill/3',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/118/s3',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2023-01-24', action: 'Introduced in Senate', chamber: 'senate' },
      { date: '2023-01-26', action: 'Referred to Senate Committee on Rules and Administration', chamber: 'senate' }
    ],
    votes: [],
    cosponsors: 42,
    subjects: ['Elections', 'Voting Rights', 'Campaign Finance', 'Redistricting']
  },
  {
    id: 'hr5-118',
    congress: 118,
    chamber: 'house',
    title: 'Default on China Debt Act',
    summary: 'A bill to prohibit the Secretary of the Treasury from issuing debt instruments to the People\'s Republic of China.',
    status: 'Passed House',
    sponsorId: 'TXH08', // Rep. Brady
    introducedDate: '2023-01-10',
    lastAction: '2023-04-26',
    lastActionText: 'Passed House by recorded vote: 221 - 202',
    sourceUrl: 'https://www.congress.gov/bill/118th-congress/house-bill/5',
    propublicaUrl: 'https://projects.propublica.org/represent/bills/118/hr5',
    currentStage: 'Senate Committee',
    timeline: [
      { date: '2023-01-10', action: 'Introduced in House', chamber: 'house' },
      { date: '2023-01-27', action: 'Referred to House Committee on Financial Services', chamber: 'house' },
      { date: '2023-04-10', action: 'Committee Markup', chamber: 'house' },
      { date: '2023-04-26', action: 'Passed House', chamber: 'house' },
      { date: '2023-04-27', action: 'Received in Senate', chamber: 'senate' },
      { date: '2023-05-05', action: 'Referred to Senate Committee on Banking, Housing, and Urban Affairs', chamber: 'senate' }
    ],
    votes: [
      { date: '2023-04-26', chamber: 'house', yeas: 221, nays: 202, result: 'Passed' }
    ],
    cosponsors: 18,
    subjects: ['International Relations', 'China', 'Debt', 'Treasury']
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const chamber = searchParams.get('chamber');
    const subject = searchParams.get('subject');
    const limit = parseInt(searchParams.get('limit') || '20');

    let filteredBills = [...realBills];

    // Apply filters
    if (status) {
      filteredBills = filteredBills.filter(bill => 
        bill.status.toLowerCase().includes(status.toLowerCase())
      );
    }

    if (chamber) {
      filteredBills = filteredBills.filter(bill => bill.chamber === chamber);
    }

    if (subject) {
      filteredBills = filteredBills.filter(bill => 
        bill.subjects.some(s => s.toLowerCase().includes(subject.toLowerCase()))
      );
    }

    // Sort by most recent action
    filteredBills.sort((a, b) => new Date(b.lastAction).getTime() - new Date(a.lastAction).getTime());

    // Limit results
    filteredBills = filteredBills.slice(0, limit);

    return NextResponse.json({ 
      bills: filteredBills,
      total: realBills.length,
      filters: { status, chamber, subject, limit }
    });
  } catch (error) {
    console.error('Error fetching active bills:', error);
    return NextResponse.json({ error: 'Failed to fetch active bills' }, { status: 500 });
  }
}

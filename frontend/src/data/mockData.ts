export const mockLeads = [
  {
    id: '1',
    name: 'Om Satyarthy',
    email: 'om@gynoveda.com',
    company: 'Gynoveda',
    campaign: 'Q4 Enterprise Outreach',
    status: 'pending_approval' as const,
    lastContact: '2024-01-15',
    phone: '+1 (555) 123-4567',
    notes: 'Regional Head interested in enterprise package.',
    createdAt: '2024-01-10',
    activityLevel: 1,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    additionalInfo: {
      connectionStatus: 'Pending Approval',
      invitationSent: true,
      messagesSent: 1
    }
  },
  {
    id: '2',
    name: 'Dr. Bhuvaneshwari',
    email: 'bhuvaneshwari@gynoveda.com',
    company: 'Gynoveda',
    campaign: 'Startup Growth Program',
    status: 'contacted' as const,
    lastContact: '2024-01-14',
    phone: '+1 (555) 234-5678',
    notes: 'Fertility & Women\'s Health specialist.',
    createdAt: '2024-01-08',
    activityLevel: 3,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b526?w=150&h=150&fit=crop&crop=face',
    additionalInfo: {
      connectionStatus: 'Sent 7 mins ago',
      invitationSent: true,
      messagesSent: 2
    }
  },
  {
    id: '3',
    name: 'Surdeep Singh',
    email: 'surdeep@gynoveda.com',
    company: 'Gynoveda',
    campaign: 'Creative Agencies Campaign',
    status: 'contacted' as const,
    lastContact: '2024-01-12',
    phone: '+1 (555) 345-6789',
    notes: 'Building Product-led SEO Growth strategies.',
    createdAt: '2024-01-05',
    activityLevel: 3,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    additionalInfo: {
      connectionStatus: 'Sent 7 mins ago',
      invitationSent: true,
      messagesSent: 1
    }
  },
  {
    id: '4',
    name: 'Dilbag Singh',
    email: 'dilbag@gynoveda.com',
    company: 'Gynoveda',
    campaign: 'Marketing Automation',
    status: 'contacted' as const,
    lastContact: '2024-01-13',
    phone: '+1 (555) 456-7890',
    notes: 'Manager Marketing & Communication specialist.',
    createdAt: '2024-01-13',
    activityLevel: 3,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    additionalInfo: {
      connectionStatus: 'Sent 7 mins ago',
      invitationSent: true,
      messagesSent: 1
    }
  },
  {
    id: '5',
    name: 'Vansky Jain',
    email: 'vansky@gynoveda.com',
    company: 'Gynoveda',
    campaign: 'Retail Analytics Suite',
    status: 'contacted' as const,
    lastContact: '2024-01-11',
    phone: '+1 (555) 567-8901',
    notes: 'Ayurveda primary infertility specialist.',
    createdAt: '2024-01-06',
    activityLevel: 3,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    additionalInfo: {
      connectionStatus: 'Sent 7 mins ago',
      invitationSent: true,
      messagesSent: 0
    }
  },
  {
    id: '6',
    name: 'Sunil Pal',
    email: 'sunil@digisidekick.com',
    company: 'Digi Sidekick',
    campaign: 'Financial Services Outreach',
    status: 'pending_approval' as const,
    lastContact: '2024-01-14',
    phone: '+1 (555) 678-9012',
    notes: 'Helping Fashion & Lifestyle Brands to Skyrocket their Revenues.',
    createdAt: '2024-01-09',
    activityLevel: 1,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    additionalInfo: {
      connectionStatus: 'Pending Approval',
      invitationSent: true,
      messagesSent: 3
    }
  },
  {
    id: '7',
    name: 'Utkarsh K.',
    email: 'utkarsh@theskinstory.com',
    company: 'The skin story',
    campaign: 'Healthcare Innovation',
    status: 'do_not_contact' as const,
    lastContact: '2024-01-10',
    phone: '+1 (555) 789-0123',
    notes: 'Airbnb Host | Ex-The Skin Story specialist.',
    createdAt: '2024-01-04',
    activityLevel: 5,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
    additionalInfo: {
      connectionStatus: 'Do Not Contact',
      invitationSent: false,
      messagesSent: 0
    }
  },
  {
    id: '8',
    name: 'Shreya Ramakrishna',
    email: 'shreya@pokonut.com',
    company: 'Pokonut',
    status: 'contacted' as const,
    campaign: 'Supply Chain Optimization',
    lastContact: '2024-01-15',
    phone: '+1 (555) 890-1234',
    notes: 'Deputy Manager - Founder\'s Office at Pokonut.',
    createdAt: '2024-01-12',
    activityLevel: 5,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
    additionalInfo: {
      connectionStatus: 'Followup 10 mins ago',
      invitationSent: true,
      messagesSent: 2
    }
  }
];

export const mockCampaigns = [
  {
    id: '1',
    name: 'Just Herbs',
    status: 'active' as const,
    totalLeads: 20,
    successfulLeads: 12,
    responseRate: 68,
    progress: 75,
    createdAt: '2023-12-01',
    description: 'Targeting enterprise clients for year-end procurement cycles',
    requestsSent: 0,
    requestsAccepted: 0,
    requestsReplied: 0,
    connectionRequests: 20,
    messages: 0
  },
  {
    id: '2',
    name: 'Juicy chemistry',
    status: 'active' as const,
    totalLeads: 11,
    successfulLeads: 8,
    responseRate: 45,
    progress: 60,
    createdAt: '2024-01-05',
    description: 'Focused on fast-growing startups needing scalable solutions',
    requestsSent: 0,
    requestsAccepted: 0,
    requestsReplied: 0,
    connectionRequests: 11,
    messages: 0
  },
  {
    id: '3',
    name: 'Hyugalife 2',
    status: 'active' as const,
    totalLeads: 19,
    successfulLeads: 15,
    responseRate: 82,
    progress: 100,
    createdAt: '2023-11-15',
    description: 'Marketing campaign for creative and design agencies',
    requestsSent: 0,
    requestsAccepted: 0,
    requestsReplied: 0,
    connectionRequests: 19,
    messages: 0
  },
  {
    id: '4',
    name: 'Honeyveda',
    status: 'active' as const,
    totalLeads: 3,
    successfulLeads: 5,
    responseRate: 35,
    progress: 40,
    createdAt: '2023-12-20',
    description: 'Promoting marketing automation tools and services',
    requestsSent: 0,
    requestsAccepted: 0,
    requestsReplied: 0,
    connectionRequests: 3,
    messages: 0
  },
  {
    id: '5',
    name: 'HempStreet',
    status: 'active' as const,
    totalLeads: 7,
    successfulLeads: 9,
    responseRate: 58,
    progress: 85,
    createdAt: '2024-01-08',
    description: 'Analytics solutions for retail and e-commerce businesses',
    requestsSent: 0,
    requestsAccepted: 0,
    requestsReplied: 0,
    connectionRequests: 7,
    messages: 0
  },
  {
    id: '6',
    name: 'HealthyHey 2',
    status: 'active' as const,
    totalLeads: 5,
    successfulLeads: 0,
    responseRate: 0,
    progress: 10,
    createdAt: '2024-01-14',
    description: 'Compliance-focused solutions for financial institutions',
    requestsSent: 0,
    requestsAccepted: 0,
    requestsReplied: 0,
    connectionRequests: 5,
    messages: 0
  },
  {
    id: '7',
    name: 'Herbal Chakra',
    status: 'active' as const,
    totalLeads: 19,
    successfulLeads: 0,
    responseRate: 0,
    progress: 20,
    createdAt: '2024-01-14',
    description: 'Herbal and wellness products campaign',
    requestsSent: 0,
    requestsAccepted: 0,
    requestsReplied: 0,
    connectionRequests: 19,
    messages: 0
  }
];

export const mockLinkedInAccounts = [
  {
    id: '1',
    name: 'Pulkit Garg',
    email: '1999pulkitgarg@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    status: 'connected' as const,
    requests: '17/30'
  },
  {
    id: '2', 
    name: 'Jivesh Lakhani',
    email: 'jivesh@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    status: 'connected' as const,
    requests: '19/30'
  }
];

export const mockUser = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex@linkbird.ai',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
};
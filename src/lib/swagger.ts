// ==============================================================================
// LOHWS OpenAPI 3.0 (Swagger) Specification
// ==============================================================================

export const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'LOHWS Social Impact API',
    version: '1.0.0',
    description:
      'Official REST API for Light of Human Welfare Society (Jabalpur, MP). Powers the public website, 4 operational workspaces (Super Admin, Field Ops, Donor, Beneficiary), and mobile app integrations.',
    contact: {
      name: 'Light of Human Welfare Society',
      phone: '+91 79998 54880',
      email: 'support@lohws.org',
      url: 'https://lohws.org',
    },
  },
  servers: [
    {
      url: 'http://localhost:3000/api',
      description: 'Local Development Server',
    },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter your JWT token obtained from OTP verification',
      },
    },
    schemas: {
      FundraiseRequest: {
        type: 'object',
        required: ['fullName', 'mobileNumber', 'address', 'nearestLandmark', 'amountRequired', 'story'],
        properties: {
          fullName: { type: 'string', example: 'Ramesh Kumar Patel' },
          mobileNumber: { type: 'string', example: '+919876543210' },
          address: { type: 'string', example: 'Ward 12, Ranjhi' },
          nearestLandmark: { type: 'string', example: 'Near Ranjhi Bus Stand, opposite Government School' },
          category: { type: 'string', enum: ['MEDICAL', 'EDUCATION', 'EMERGENCY_RELIEF', 'WINTER_AID'], example: 'MEDICAL' },
          amountRequired: { type: 'number', example: 50000 },
          story: { type: 'string', example: 'Urgent daughter surgery hospital assistance required' },
          proofPhotos: { type: 'array', items: { type: 'string' } },
          verificationVideoUrl: { type: 'string', example: 'https://media.lohws.org/videos/proof-123.mp4' },
        },
      },
      BeneficiaryRequest: {
        type: 'object',
        required: ['applicantName', 'applicantPhone', 'address', 'nearestLandmark', 'assistanceType', 'hardshipStory'],
        properties: {
          applicantName: { type: 'string', example: 'Sunita Bai' },
          applicantPhone: { type: 'string', example: '+919876543210' },
          address: { type: 'string', example: 'Garha, Jabalpur' },
          nearestLandmark: { type: 'string', example: 'Near Sharda Mandir' },
          assistanceType: { type: 'string', enum: ['PHYSICAL_GOODS', 'SERVICES_AND_FUNDS'], example: 'PHYSICAL_GOODS' },
          specificItems: { type: 'array', items: { type: 'string' }, example: ['2 warm fleece blankets', '1 school bag'] },
          hardshipStory: { type: 'string', example: 'Winter relief support needed for children' },
          routing: { type: 'string', enum: ['DIRECT_SUPER_ADMIN', 'LOCAL_PARTNER_NGO'], example: 'DIRECT_SUPER_ADMIN' },
        },
      },
    },
  },
  tags: [
    { name: 'Authentication', description: 'DLT Mobile OTP send and verify' },
    { name: 'Campaigns & Fundraising', description: 'Public fundraiser campaigns & admin approval queue' },
    { name: 'Donations & Receipts', description: 'UPI & Razorpay donation processing and automated official donation receipts' },
    { name: 'Beneficiary Requests', description: 'Need intake wizard & live tracking' },
    { name: 'Field Operations', description: 'Ground inspections & warehouse inventory ledger' },
  ],
  paths: {
    '/auth/otp/send': {
      post: {
        tags: ['Authentication'],
        summary: 'Send branded SMS OTP to Indian mobile number',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['phone'],
                properties: {
                  phone: { type: 'string', example: '+917999854880' },
                  purpose: { type: 'string', example: 'LOGIN' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'OTP sent successfully' },
        },
      },
    },
    '/auth/otp/verify': {
      post: {
        tags: ['Authentication'],
        summary: 'Verify 6-digit OTP code and issue JWT session token',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['phone', 'code'],
                properties: {
                  phone: { type: 'string', example: '+917999854880' },
                  code: { type: 'string', example: '482173' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Authenticated with JWT token' },
        },
      },
    },
    '/campaigns': {
      get: {
        tags: ['Campaigns & Fundraising'],
        summary: 'List verified public fundraiser campaigns with live progress',
        responses: {
          200: { description: 'List of live campaigns' },
        },
      },
      post: {
        tags: ['Campaigns & Fundraising'],
        summary: 'Submit a new fundraise request (requires verified mobile)',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/FundraiseRequest' },
            },
          },
        },
        responses: {
          201: { description: 'Fundraise request submitted for LOHWS review' },
        },
      },
    },
    '/donations/create-order': {
      post: {
        tags: ['Donations & Receipts'],
        summary: 'Create a Razorpay payment order or log a Direct UPI contribution',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['amount', 'donorName', 'donorPhone'],
                properties: {
                  amount: { type: 'number', example: 1000 },
                  donorName: { type: 'string', example: 'Aman Sharma' },
                  donorPhone: { type: 'string', example: '+919988776655' },
                  donorEmail: { type: 'string', example: 'aman@example.com' },
                  campaignId: { type: 'string', example: 'clxyz123' },
                  paymentMethod: { type: 'string', enum: ['UPI_DIRECT', 'RAZORPAY'], example: 'UPI_DIRECT' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Order created or UPI reference logged' },
        },
      },
    },
    '/requests': {
      post: {
        tags: ['Beneficiary Requests'],
        summary: 'Submit beneficiary assistance request (Goods / Services)',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/BeneficiaryRequest' },
            },
          },
        },
        responses: {
          201: { description: 'Request created with tracking code' },
        },
      },
    },
  },
};

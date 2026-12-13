import axios from 'axios';
import { handleSupabaseRequest } from './supabaseService';

const STORAGE_KEY = 'ayush_job_portal_demo_db_v1';

const initialSeed = {
  users: [
    {
      _id: 'user_ayush_seeker',
      name: 'Ayush',
      email: 'ayush.seeker@demo.com',
      password: 'demo123',
      role: 'jobseeker',
      phone: '+91 98765 43210',
      location: 'Noida, Uttar Pradesh',
      bio: 'Final-year B.Tech CSE student passionate about full-stack MERN development and building clean enterprise UIs with Ant Design.',
      skills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Ant Design', 'JavaScript'],
      experience: 'Fresher',
      education: 'B.Tech CSE, University',
    },
    {
      _id: 'user_ayush_employer',
      name: 'Ayush',
      email: 'ayush.employer@demo.com',
      password: 'demo123',
      role: 'employer',
      phone: '+91 98111 22334',
      location: 'Bangalore, Karnataka',
      companyName: 'Ayush Tech Solutions',
      companyDescription:
        'Ayush Tech Solutions is a modern software engineering company building scalable cloud platforms and developer tools.',
      companyWebsite: 'https://ayush-job-portal.vercel.app',
    },
  ],
  jobs: [
    {
      _id: 'job_1',
      title: 'Full Stack MERN Developer',
      company: 'Ayush Tech Solutions',
      location: 'Bangalore, Karnataka',
      jobType: 'Full-time',
      experience: 'Fresher',
      category: 'Technology',
      salary: { min: 600000, max: 900000 },
      skills: ['React', 'Node.js', 'MongoDB', 'Ant Design'],
      description:
        'We are looking for a motivated Full Stack MERN Developer to build responsive web applications using React, Ant Design, Node.js, Express, and MongoDB.\n\nResponsibilities:\n- Develop clean, reusable UI components with Ant Design\n- Design and maintain RESTful APIs in Express.js\n- Collaborate with product and design teams on new features',
      deadline: '2026-12-31',
      isActive: true,
      employerId: 'user_ayush_employer',
      applicants: ['user_ayush_seeker'],
      createdAt: '2026-12-10T10:00:00.000Z',
    },
    {
      _id: 'job_2',
      title: 'Frontend React Developer',
      company: 'Ayush Digital Labs',
      location: 'Remote',
      jobType: 'Remote',
      experience: '1-2 years',
      category: 'Technology',
      salary: { min: 500000, max: 800000 },
      skills: ['React', 'Ant Design', 'JavaScript', 'REST APIs'],
      description:
        'Join our remote frontend engineering team to craft fast, accessible dashboards and portals using React 18 and Ant Design.\n\nRequirements:\n- Strong proficiency in React Hooks and Context API\n- Experience with Ant Design component library\n- Understanding of responsive layouts and state management',
      deadline: '2026-12-28',
      isActive: true,
      employerId: 'user_ayush_employer',
      applicants: ['user_ayush_seeker'],
      createdAt: '2026-12-09T09:30:00.000Z',
    },
    {
      _id: 'job_3',
      title: 'Backend Node.js Engineer',
      company: 'CloudScale India',
      location: 'Noida, UP',
      jobType: 'Full-time',
      experience: '1-2 years',
      category: 'Technology',
      salary: { min: 700000, max: 1100000 },
      skills: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
      description:
        'Build high-throughput APIs, authentication systems, and database pipelines in Node.js and MongoDB.\n\nWhat you will do:\n- Architect secure JWT-based authentication and RBAC\n- Optimize MongoDB queries and indexing\n- Write clean, testable backend services',
      deadline: '2026-12-30',
      isActive: true,
      employerId: 'user_ayush_employer',
      applicants: [],
      createdAt: '2026-12-08T14:15:00.000Z',
    },
    {
      _id: 'job_4',
      title: 'UI/UX Product Designer',
      company: 'PixelCraft Studio',
      location: 'Pune, Maharashtra',
      jobType: 'Full-time',
      experience: '1-2 years',
      category: 'Design',
      salary: { min: 450000, max: 750000 },
      skills: ['Figma', 'Ant Design', 'Wireframing', 'Prototyping'],
      description:
        'Design intuitive enterprise workflows, design systems, and responsive interfaces for B2B SaaS products.',
      deadline: '2026-12-25',
      isActive: true,
      employerId: 'user_ayush_employer',
      applicants: ['user_ayush_seeker'],
      createdAt: '2026-12-07T11:20:00.000Z',
    },
    {
      _id: 'job_5',
      title: 'Data & Financial Analyst',
      company: 'FinEdge Advisory',
      location: 'Mumbai, Maharashtra',
      jobType: 'Full-time',
      experience: 'Fresher',
      category: 'Finance',
      salary: { min: 400000, max: 650000 },
      skills: ['SQL', 'Python', 'Excel', 'Power BI'],
      description:
        'Analyze financial datasets, build executive dashboards, and support data-driven business decisions.',
      deadline: '2026-12-29',
      isActive: true,
      employerId: 'user_ayush_employer',
      applicants: [],
      createdAt: '2026-12-06T08:45:00.000Z',
    },
    {
      _id: 'job_6',
      title: 'Digital Marketing Intern',
      company: 'GrowthWave Media',
      location: 'Delhi NCR',
      jobType: 'Internship',
      experience: 'Fresher',
      category: 'Marketing',
      salary: { min: 180000, max: 240000 },
      skills: ['SEO', 'Content Strategy', 'Analytics'],
      description:
        'Work closely with our growth team on SEO campaigns, social media analytics, and product launch outreach.',
      deadline: '2026-12-24',
      isActive: true,
      employerId: 'user_ayush_employer',
      applicants: [],
      createdAt: '2026-12-05T16:00:00.000Z',
    },
  ],
  applications: [
    {
      _id: 'app_1',
      jobId: 'job_1',
      applicantId: 'user_ayush_seeker',
      status: 'shortlisted',
      coverLetter:
        'Hi team, I am Ayush. I have built full-stack MERN applications using React, Ant Design, Express, and MongoDB, and would love to contribute to Ayush Tech Solutions.',
      createdAt: '2026-12-11T10:30:00.000Z',
    },
    {
      _id: 'app_2',
      jobId: 'job_2',
      applicantId: 'user_ayush_seeker',
      status: 'reviewed',
      coverLetter:
        'Hello! I am Ayush, passionate about frontend architecture with React and Ant Design. Looking forward to discussing how I can help your remote team.',
      createdAt: '2026-12-11T14:20:00.000Z',
    },
    {
      _id: 'app_3',
      jobId: 'job_4',
      applicantId: 'user_ayush_seeker',
      status: 'pending',
      coverLetter:
        'Hi PixelCraft team, I am Ayush and I enjoy crafting clean, user-centered interfaces following Ant Design guidelines.',
      createdAt: '2026-12-12T09:15:00.000Z',
    },
  ],
};

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  saveDB(initialSeed);
  return JSON.parse(JSON.stringify(initialSeed));
}

function saveDB(db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // ignore storage errors
  }
}

function getCurrentUser(db) {
  try {
    const saved = localStorage.getItem('user');
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    return db.users.find((u) => u._id === parsed._id) || parsed;
  } catch {
    return null;
  }
}

function sanitizeUser(user) {
  const { password, ...rest } = user;
  return { ...rest, token: `demo-jwt-${user._id}` };
}

function enrichJob(job, db) {
  const employer = db.users.find((u) => u._id === job.employerId);
  return {
    ...job,
    employer: employer
      ? {
          _id: employer._id,
          name: employer.name,
          companyName: employer.companyName,
          companyDescription: employer.companyDescription,
          companyWebsite: employer.companyWebsite,
        }
      : undefined,
  };
}

function handleMockRequest(config) {
  const db = loadDB();
  const method = (config.method || 'get').toLowerCase();
  const fullUrl = config.url || '';
  const [pathname, queryString] = fullUrl.split('?');
  const params = new URLSearchParams(queryString || '');
  let body = config.data;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  body = body || {};

  // AUTH
  if (method === 'post' && pathname === '/api/auth/login') {
    const user = db.users.find(
      (u) => u.email.toLowerCase() === (body.email || '').toLowerCase() && u.password === body.password
    );
    if (!user) {
      return { status: 401, data: { message: 'Invalid email or password' } };
    }
    return { status: 200, data: sanitizeUser(user) };
  }

  if (method === 'post' && pathname === '/api/auth/register') {
    const exists = db.users.find((u) => u.email.toLowerCase() === (body.email || '').toLowerCase());
    if (exists) {
      return { status: 400, data: { message: 'User already exists with this email' } };
    }
    const newUser = {
      _id: `user_${Date.now()}`,
      name: body.name || 'Ayush',
      email: body.email,
      password: body.password,
      role: body.role || 'jobseeker',
      companyName: body.companyName || '',
      skills: [],
    };
    db.users.push(newUser);
    saveDB(db);
    return { status: 201, data: sanitizeUser(newUser) };
  }

  if (method === 'post' && pathname === '/api/auth/google') {
    const email = (body.email || '').toLowerCase();
    if (!email) {
      return { status: 400, data: { message: 'Google account email is required' } };
    }
    let user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user && email === 'ayush.seeker@gmail.com') {
      user = db.users.find((u) => u._id === 'user_ayush_seeker');
    }
    if (!user && email === 'ayush.employer@gmail.com') {
      user = db.users.find((u) => u._id === 'user_ayush_employer');
    }
    if (!user) {
      const role = body.role === 'employer' ? 'employer' : 'jobseeker';
      user = {
        _id: `user_google_${Date.now()}`,
        name: body.name || 'Ayush',
        email,
        googleId: body.googleId || `google_${Date.now()}`,
        avatar: body.avatar || '',
        role,
        companyName: role === 'employer' ? (body.companyName || `${body.name || 'Ayush'} Tech Solutions`) : '',
        skills: role === 'jobseeker' ? ['React', 'Node.js', 'Ant Design'] : [],
      };
      db.users.push(user);
      saveDB(db);
    }
    return { status: 200, data: sanitizeUser(user) };
  }

  if (method === 'get' && pathname === '/api/auth/me') {
    const current = getCurrentUser(db);
    if (!current) return { status: 401, data: { message: 'Not authorized' } };
    return { status: 200, data: sanitizeUser(current) };
  }

  // JOBS
  if (method === 'get' && pathname === '/api/jobs') {
    let jobs = db.jobs.filter((j) => j.isActive);
    const search = (params.get('search') || '').toLowerCase();
    const location = (params.get('location') || '').toLowerCase();
    const jobType = params.get('jobType') || '';
    const category = params.get('category') || '';
    const experience = params.get('experience') || '';

    if (search) {
      jobs = jobs.filter(
        (j) =>
          j.title.toLowerCase().includes(search) ||
          j.company.toLowerCase().includes(search) ||
          j.skills.some((s) => s.toLowerCase().includes(search))
      );
    }
    if (location) {
      jobs = jobs.filter((j) => j.location.toLowerCase().includes(location));
    }
    if (jobType) {
      jobs = jobs.filter((j) => j.jobType === jobType);
    }
    if (category) {
      jobs = jobs.filter((j) => j.category === category);
    }
    if (experience) {
      jobs = jobs.filter((j) => j.experience === experience);
    }
    return { status: 200, data: jobs.map((j) => enrichJob(j, db)) };
  }

  if (method === 'get' && pathname === '/api/jobs/employer/myjobs') {
    const current = getCurrentUser(db);
    const myJobs = db.jobs.filter((j) => !current || j.employerId === current._id);
    return { status: 200, data: myJobs.map((j) => enrichJob(j, db)) };
  }

  if (method === 'get' && pathname.startsWith('/api/jobs/')) {
    const id = pathname.split('/').pop();
    const job = db.jobs.find((j) => j._id === id);
    if (!job) return { status: 404, data: { message: 'Job not found' } };
    return { status: 200, data: enrichJob(job, db) };
  }

  if (method === 'post' && pathname === '/api/jobs') {
    const current = getCurrentUser(db);
    const newJob = {
      _id: `job_${Date.now()}`,
      title: body.title,
      company: body.company || current?.companyName || 'Ayush Tech Solutions',
      location: body.location,
      jobType: body.jobType || 'Full-time',
      experience: body.experience || 'Fresher',
      category: body.category || 'Technology',
      salary: body.salary || { min: 0, max: 0 },
      skills: body.skills || [],
      description: body.description || '',
      deadline: body.deadline,
      isActive: true,
      employerId: current?._id || 'user_ayush_employer',
      applicants: [],
      createdAt: new Date().toISOString(),
    };
    db.jobs.unshift(newJob);
    saveDB(db);
    return { status: 201, data: enrichJob(newJob, db) };
  }

  if (method === 'delete' && pathname.startsWith('/api/jobs/')) {
    const id = pathname.split('/').pop();
    db.jobs = db.jobs.filter((j) => j._id !== id);
    db.applications = db.applications.filter((a) => a.jobId !== id);
    saveDB(db);
    return { status: 200, data: { message: 'Job deleted' } };
  }

  // APPLICATIONS
  if (method === 'get' && pathname === '/api/applications/my/applications') {
    const current = getCurrentUser(db);
    const apps = db.applications
      .filter((a) => !current || a.applicantId === current._id)
      .map((a) => ({
        ...a,
        job: db.jobs.find((j) => j._id === a.jobId),
      }));
    return { status: 200, data: apps };
  }

  if (method === 'get' && pathname.startsWith('/api/applications/job/')) {
    const jobId = pathname.split('/').pop();
    const apps = db.applications
      .filter((a) => a.jobId === jobId)
      .map((a) => {
        const applicant = db.users.find((u) => u._id === a.applicantId);
        return {
          ...a,
          applicant: applicant ? sanitizeUser(applicant) : { name: 'Ayush', email: 'ayush@example.com' },
        };
      });
    return { status: 200, data: apps };
  }

  if (method === 'post' && pathname.startsWith('/api/applications/')) {
    const jobId = pathname.split('/').pop();
    const current = getCurrentUser(db);
    if (!current) return { status: 401, data: { message: 'Please login to apply' } };
    const already = db.applications.find((a) => a.jobId === jobId && a.applicantId === current._id);
    if (already) {
      return { status: 400, data: { message: 'You have already applied to this job' } };
    }
    const newApp = {
      _id: `app_${Date.now()}`,
      jobId,
      applicantId: current._id,
      status: 'pending',
      coverLetter: body.coverLetter || '',
      createdAt: new Date().toISOString(),
    };
    db.applications.unshift(newApp);
    const job = db.jobs.find((j) => j._id === jobId);
    if (job && !job.applicants.includes(current._id)) {
      job.applicants.push(current._id);
    }
    saveDB(db);
    return { status: 201, data: newApp };
  }

  if (method === 'put' && pathname.startsWith('/api/applications/') && pathname.endsWith('/status')) {
    const parts = pathname.split('/');
    const appId = parts[parts.length - 2];
    const app = db.applications.find((a) => a._id === appId);
    if (!app) return { status: 404, data: { message: 'Application not found' } };
    app.status = body.status;
    saveDB(db);
    return { status: 200, data: app };
  }

  // PROFILE
  if (method === 'put' && pathname === '/api/users/profile') {
    const current = getCurrentUser(db);
    if (!current) return { status: 401, data: { message: 'Not authorized' } };
    const idx = db.users.findIndex((u) => u._id === current._id);
    if (idx !== -1) {
      db.users[idx] = { ...db.users[idx], ...body };
      saveDB(db);
      const updated = sanitizeUser(db.users[idx]);
      localStorage.setItem('user', JSON.stringify(updated));
      return { status: 200, data: updated };
    }
    return { status: 404, data: { message: 'User not found' } };
  }

  return { status: 404, data: { message: 'Endpoint not found' } };
}

function buildAxiosResponse(config, mockResult) {
  if (mockResult.status >= 400) {
    const err = new Error(mockResult.data?.message || 'Request failed');
    err.response = {
      status: mockResult.status,
      data: mockResult.data,
      config,
    };
    throw err;
  }
  return {
    data: mockResult.data,
    status: mockResult.status,
    statusText: 'OK',
    headers: {},
    config,
  };
}

async function resolveApiFallback(config) {
  let sbResult;
  try {
    sbResult = await handleSupabaseRequest(config);
  } catch {
    return buildAxiosResponse(config, handleMockRequest(config));
  }
  return buildAxiosResponse(config, sbResult);
}

export function setupMockFallback() {
  const useManagedApi = !process.env.REACT_APP_API_URL;

  axios.interceptors.request.use((config) => {
    const url = config?.url || '';
    if (useManagedApi && url.startsWith('/api/')) {
      config.adapter = async (cfg) => resolveApiFallback(cfg);
    }
    return config;
  });

  axios.interceptors.response.use(
    (response) => {
      const url = response.config?.url || '';
      const isApi = url.startsWith('/api/');
      const contentType = response.headers?.['content-type'] || '';
      const isHtmlFallback =
        contentType.includes('text/html') ||
        (typeof response.data === 'string' && response.data.toLowerCase().includes('<!doctype html'));
      if (isApi && isHtmlFallback) {
        return resolveApiFallback(response.config);
      }
      return response;
    },
    (error) => {
      const config = error.config || {};
      const url = config.url || '';
      const isApi = url.startsWith('/api/');
      const status = error.response?.status;
      if (isApi && (!error.response || status === 404 || status >= 500)) {
        return resolveApiFallback(config);
      }
      return Promise.reject(error);
    }
  );
}

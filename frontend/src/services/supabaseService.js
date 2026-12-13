const SUPABASE_URL =
  process.env.REACT_APP_SUPABASE_URL || 'https://vthwbddijvbvmpwtmtku.supabase.co';
const SUPABASE_KEY =
  process.env.REACT_APP_SUPABASE_ANON_KEY || 'sb_publishable_ndu4oIAOYmlikIso44-sPw_tgdWcDSx';

async function sbFetch(path, options = {}) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(options.headers || {}),
    },
  });

  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }
  if (!res.ok) {
    const msg = data?.message || data?.error_description || `Supabase error (${res.status})`;
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return data;
}

function mapUserFromDb(row) {
  if (!row) return null;
  return {
    _id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    googleId: row.google_id,
    avatar: row.avatar,
    phone: row.phone,
    location: row.location,
    bio: row.bio,
    skills: row.skills || [],
    experience: row.experience,
    education: row.education,
    companyName: row.company_name,
    companyDescription: row.company_description,
    companyWebsite: row.company_website,
    createdAt: row.created_at,
  };
}

function mapJobFromDb(row, employerRow) {
  if (!row) return null;
  return {
    _id: row.id,
    title: row.title,
    company: row.company,
    location: row.location,
    jobType: row.job_type,
    experience: row.experience,
    category: row.category,
    salary: { min: row.salary_min || 0, max: row.salary_max || 0 },
    skills: row.skills || [],
    description: row.description,
    deadline: row.deadline,
    isActive: row.is_active,
    employerId: row.employer_id,
    applicants: row.applicants || [],
    createdAt: row.created_at,
    employer: employerRow ? mapUserFromDb(employerRow) : undefined,
  };
}

function mapAppFromDb(row, jobRow, applicantRow) {
  return {
    _id: row.id,
    jobId: row.job_id,
    applicantId: row.applicant_id,
    status: row.status,
    coverLetter: row.cover_letter,
    createdAt: row.created_at,
    job: jobRow ? mapJobFromDb(jobRow) : undefined,
    applicant: applicantRow ? mapUserFromDb(applicantRow) : undefined,
  };
}

function getCurrentLocalUser() {
  try {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function withToken(user) {
  return { ...user, token: `sb-jwt-${user._id}` };
}

export async function handleSupabaseRequest(config) {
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

  // AUTH: LOGIN
  if (method === 'post' && pathname === '/api/auth/login') {
    const email = (body.email || '').trim().toLowerCase();
    const rows = await sbFetch(`/portal_users?email=eq.${encodeURIComponent(email)}&select=*`);
    const userRow = rows?.[0];
    if (!userRow || userRow.password !== body.password) {
      return { status: 401, data: { message: 'Invalid email or password' } };
    }
    return { status: 200, data: withToken(mapUserFromDb(userRow)) };
  }

  // AUTH: REGISTER
  if (method === 'post' && pathname === '/api/auth/register') {
    const email = (body.email || '').trim().toLowerCase();
    const existing = await sbFetch(`/portal_users?email=eq.${encodeURIComponent(email)}&select=id`);
    if (existing?.length > 0) {
      return { status: 400, data: { message: 'User already exists with this email' } };
    }
    const created = await sbFetch('/portal_users', {
      method: 'POST',
      body: JSON.stringify({
        id: `user_${Date.now()}`,
        name: body.name || 'Ayush',
        email,
        password: body.password,
        role: body.role === 'employer' ? 'employer' : 'jobseeker',
        company_name: body.companyName || null,
        skills: [],
      }),
    });
    return { status: 201, data: withToken(mapUserFromDb(created[0])) };
  }

  // AUTH: GOOGLE
  if (method === 'post' && pathname === '/api/auth/google') {
    const email = (body.email || '').trim().toLowerCase();
    if (!email) {
      return { status: 400, data: { message: 'Google account email is required' } };
    }
    let rows = await sbFetch(`/portal_users?email=eq.${encodeURIComponent(email)}&select=*`);
    let userRow = rows?.[0];

    if (!userRow && email === 'ayush.seeker@gmail.com') {
      const seeded = await sbFetch('/portal_users?id=eq.user_ayush_seeker&select=*');
      userRow = seeded?.[0];
    }
    if (!userRow && email === 'ayush.employer@gmail.com') {
      const seeded = await sbFetch('/portal_users?id=eq.user_ayush_employer&select=*');
      userRow = seeded?.[0];
    }

    if (!userRow) {
      const role = body.role === 'employer' ? 'employer' : 'jobseeker';
      const created = await sbFetch('/portal_users', {
        method: 'POST',
        body: JSON.stringify({
          id: `user_google_${Date.now()}`,
          name: body.name || 'Ayush',
          email,
          google_id: body.googleId || `google_${Date.now()}`,
          avatar: body.avatar || null,
          role,
          company_name: role === 'employer' ? body.companyName || `${body.name || 'Ayush'} Tech Solutions` : null,
          skills: role === 'jobseeker' ? ['React', 'Node.js', 'Ant Design'] : [],
        }),
      });
      userRow = created[0];
    }
    return { status: 200, data: withToken(mapUserFromDb(userRow)) };
  }

  // AUTH: ME
  if (method === 'get' && pathname === '/api/auth/me') {
    const current = getCurrentLocalUser();
    if (!current?._id) return { status: 401, data: { message: 'Not authorized' } };
    const rows = await sbFetch(`/portal_users?id=eq.${encodeURIComponent(current._id)}&select=*`);
    if (!rows?.[0]) return { status: 401, data: { message: 'Not authorized' } };
    return { status: 200, data: withToken(mapUserFromDb(rows[0])) };
  }

  // JOBS: LIST ALL ACTIVE
  if (method === 'get' && pathname === '/api/jobs') {
    const rows = await sbFetch('/jobs?is_active=eq.true&order=created_at.desc&select=*');
    let jobs = (rows || []).map((r) => mapJobFromDb(r));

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
    return { status: 200, data: jobs };
  }

  // JOBS: EMPLOYER MY JOBS
  if (method === 'get' && pathname === '/api/jobs/employer/myjobs') {
    const current = getCurrentLocalUser();
    const filter = current?._id ? `employer_id=eq.${encodeURIComponent(current._id)}&` : '';
    const rows = await sbFetch(`/jobs?${filter}order=created_at.desc&select=*`);
    return { status: 200, data: (rows || []).map((r) => mapJobFromDb(r)) };
  }

  // JOBS: GET ONE
  if (method === 'get' && pathname.startsWith('/api/jobs/')) {
    const id = pathname.split('/').pop();
    const rows = await sbFetch(`/jobs?id=eq.${encodeURIComponent(id)}&select=*`);
    const jobRow = rows?.[0];
    if (!jobRow) return { status: 404, data: { message: 'Job not found' } };
    let employerRow = null;
    if (jobRow.employer_id) {
      const empRows = await sbFetch(`/portal_users?id=eq.${encodeURIComponent(jobRow.employer_id)}&select=*`);
      employerRow = empRows?.[0];
    }
    return { status: 200, data: mapJobFromDb(jobRow, employerRow) };
  }

  // JOBS: CREATE
  if (method === 'post' && pathname === '/api/jobs') {
    const current = getCurrentLocalUser();
    const created = await sbFetch('/jobs', {
      method: 'POST',
      body: JSON.stringify({
        id: `job_${Date.now()}`,
        title: body.title,
        company: body.company || current?.companyName || 'Ayush Tech Solutions',
        location: body.location,
        job_type: body.jobType || 'Full-time',
        experience: body.experience || 'Fresher',
        category: body.category || 'Technology',
        salary_min: Number(body.salary?.min) || 0,
        salary_max: Number(body.salary?.max) || 0,
        skills: body.skills || [],
        description: body.description || '',
        deadline: body.deadline || null,
        is_active: true,
        employer_id: current?._id || 'user_ayush_employer',
        applicants: [],
      }),
    });
    return { status: 201, data: mapJobFromDb(created[0]) };
  }

  // JOBS: DELETE
  if (method === 'delete' && pathname.startsWith('/api/jobs/')) {
    const id = pathname.split('/').pop();
    await sbFetch(`/jobs?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
    return { status: 200, data: { message: 'Job deleted' } };
  }

  // APPLICATIONS: MY APPLICATIONS
  if (method === 'get' && pathname === '/api/applications/my/applications') {
    const current = getCurrentLocalUser();
    if (!current?._id) return { status: 200, data: [] };
    const appRows = await sbFetch(
      `/applications?applicant_id=eq.${encodeURIComponent(current._id)}&order=created_at.desc&select=*`
    );
    const jobRows = await sbFetch('/jobs?select=*');
    const jobsById = Object.fromEntries((jobRows || []).map((j) => [j.id, j]));
    return {
      status: 200,
      data: (appRows || []).map((a) => mapAppFromDb(a, jobsById[a.job_id])),
    };
  }

  // APPLICATIONS: JOB APPLICANTS
  if (method === 'get' && pathname.startsWith('/api/applications/job/')) {
    const jobId = pathname.split('/').pop();
    const appRows = await sbFetch(
      `/applications?job_id=eq.${encodeURIComponent(jobId)}&order=created_at.desc&select=*`
    );
    const userRows = await sbFetch('/portal_users?select=*');
    const usersById = Object.fromEntries((userRows || []).map((u) => [u.id, u]));
    return {
      status: 200,
      data: (appRows || []).map((a) => mapAppFromDb(a, null, usersById[a.applicant_id])),
    };
  }

  // APPLICATIONS: APPLY
  if (method === 'post' && pathname.startsWith('/api/applications/')) {
    const jobId = pathname.split('/').pop();
    const current = getCurrentLocalUser();
    if (!current?._id) return { status: 401, data: { message: 'Please login to apply' } };

    const existing = await sbFetch(
      `/applications?job_id=eq.${encodeURIComponent(jobId)}&applicant_id=eq.${encodeURIComponent(current._id)}&select=id`
    );
    if (existing?.length > 0) {
      return { status: 400, data: { message: 'You have already applied to this job' } };
    }

    const created = await sbFetch('/applications', {
      method: 'POST',
      body: JSON.stringify({
        id: `app_${Date.now()}`,
        job_id: jobId,
        applicant_id: current._id,
        status: 'pending',
        cover_letter: body.coverLetter || '',
      }),
    });

    // Add applicant ID to jobs.applicants array
    const jobRows = await sbFetch(`/jobs?id=eq.${encodeURIComponent(jobId)}&select=applicants`);
    const currentApplicants = jobRows?.[0]?.applicants || [];
    if (!currentApplicants.includes(current._id)) {
      await sbFetch(`/jobs?id=eq.${encodeURIComponent(jobId)}`, {
        method: 'PATCH',
        body: JSON.stringify({ applicants: [...currentApplicants, current._id] }),
      });
    }

    return { status: 201, data: mapAppFromDb(created[0]) };
  }

  // APPLICATIONS: UPDATE STATUS
  if (method === 'put' && pathname.startsWith('/api/applications/') && pathname.endsWith('/status')) {
    const parts = pathname.split('/');
    const appId = parts[parts.length - 2];
    const updated = await sbFetch(`/applications?id=eq.${encodeURIComponent(appId)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: body.status }),
    });
    if (!updated?.[0]) return { status: 404, data: { message: 'Application not found' } };
    return { status: 200, data: mapAppFromDb(updated[0]) };
  }

  // PROFILE: UPDATE
  if (method === 'put' && pathname === '/api/users/profile') {
    const current = getCurrentLocalUser();
    if (!current?._id) return { status: 401, data: { message: 'Not authorized' } };
    const updated = await sbFetch(`/portal_users?id=eq.${encodeURIComponent(current._id)}`, {
      method: 'PATCH',
      body: JSON.stringify({
        name: body.name ?? current.name,
        phone: body.phone ?? null,
        location: body.location ?? null,
        bio: body.bio ?? null,
        skills: body.skills ?? current.skills ?? [],
        experience: body.experience ?? null,
        education: body.education ?? null,
        company_name: body.companyName ?? null,
        company_description: body.companyDescription ?? null,
        company_website: body.companyWebsite ?? null,
      }),
    });
    if (!updated?.[0]) return { status: 404, data: { message: 'User not found' } };
    const mapped = withToken(mapUserFromDb(updated[0]));
    localStorage.setItem('user', JSON.stringify(mapped));
    return { status: 200, data: mapped };
  }

  return { status: 404, data: { message: 'Endpoint not found' } };
}

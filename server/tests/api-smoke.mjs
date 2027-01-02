import assert from 'node:assert/strict';

const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3001';
const RUN_ID = Date.now();
const PASSWORD = 'QaTestPass1';
const NEW_PASSWORD = 'QaNewPass2';

const founderEmail = `qa.founder.${RUN_ID}@example.com`;
const pro1Email = `qa.pro1.${RUN_ID}@example.com`;
const pro2Email = `qa.pro2.${RUN_ID}@example.com`;

function createClient() {
  let cookie = '';

  return async function request(path, { method = 'GET', body } = {}) {
    const headers = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (cookie) headers.Cookie = cookie;

    const res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const setCookie = res.headers.getSetCookie?.() || [];
    if (setCookie.length > 0) {
      const sessionCookie = setCookie.find((c) => c.startsWith('sidestake_session='));
      if (sessionCookie) {
        cookie = sessionCookie.split(';')[0];
      }
    }

    const data = await res.json().catch(() => null);
    return { status: res.status, data };
  };
}

let passed = 0;
let failed = 0;

async function test(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`PASS  ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`FAIL  ${name}`);
    console.error(`      ${err.message}`);
  }
}

const anon = createClient();
const founder = createClient();
const pro1 = createClient();
const pro2 = createClient();

let projectId = null;
let app1Id = null;
let app2Id = null;
let milestoneIds = [];
let founderCreated = false;
let pro1Created = false;
let pro2Created = false;

console.log(`Running SideStake API smoke suite against ${BASE_URL}\n`);

try {
  await test('GET /api/health returns 200 ok', async () => {
    const res = await anon('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.data?.ok, true);
  });

  await test('GET /api/auth/me without cookie returns 401', async () => {
    const res = await anon('/api/auth/me');
    assert.equal(res.status, 401);
  });

  await test('Founder signup succeeds (201)', async () => {
    const res = await founder('/api/auth/signup', {
      method: 'POST',
      body: { name: 'QA Founder', email: founderEmail, password: PASSWORD, role: 'founder' },
    });
    assert.equal(res.status, 201);
    assert.equal(res.data?.user?.role, 'founder');
    founderCreated = true;
  });

  await test('Duplicate signup returns 409', async () => {
    const res = await anon('/api/auth/signup', {
      method: 'POST',
      body: { name: 'QA Founder Dup', email: founderEmail, password: PASSWORD, role: 'founder' },
    });
    assert.equal(res.status, 409);
  });

  await test('Login with wrong password returns 401', async () => {
    const res = await anon('/api/auth/login', {
      method: 'POST',
      body: { email: founderEmail, password: 'WrongPassword1' },
    });
    assert.equal(res.status, 401);
  });

  await test('Pro 1 and Pro 2 signups succeed (201)', async () => {
    const r1 = await pro1('/api/auth/signup', {
      method: 'POST',
      body: { name: 'QA Pro One', email: pro1Email, password: PASSWORD, role: 'professional' },
    });
    assert.equal(r1.status, 201);
    pro1Created = true;

    const r2 = await pro2('/api/auth/signup', {
      method: 'POST',
      body: { name: 'QA Pro Two', email: pro2Email, password: PASSWORD, role: 'professional' },
    });
    assert.equal(r2.status, 201);
    pro2Created = true;
  });

  await test('Pro cannot create a project (403)', async () => {
    const res = await pro1('/api/projects', {
      method: 'POST',
      body: {
        title: 'Blocked Project',
        company: 'NoCo',
        category: 'Frontend',
        stage: 'MVP',
        description: 'This request should be rejected with 403 for professionals.',
        equityPct: 0.25,
        timeHours: '8-10 hours',
        timeframe: '1 weekend',
      },
    });
    assert.equal(res.status, 403);
  });

  await test('Founder creates a project (201) with 3 milestones', async () => {
    const res = await founder('/api/projects', {
      method: 'POST',
      body: {
        title: `QA Smoke Dashboard ${RUN_ID}`,
        company: 'QA Labs',
        category: 'Frontend',
        stage: 'MVP',
        description: 'Build a compact responsive analytics dashboard over a single weekend.',
        equityPct: 0.25,
        timeHours: '8-10 hours',
        timeframe: '1 weekend',
        requirements: ['React', 'Tailwind CSS'],
        deliverables: ['Responsive dashboard page'],
      },
    });
    assert.equal(res.status, 201);
    assert.ok(res.data?.project?.id);
    projectId = res.data.project.id;

    const detail = await anon(`/api/projects/${projectId}`);
    assert.equal(detail.status, 200);
    assert.equal(detail.data?.project?.milestones?.length, 3);
    milestoneIds = detail.data.project.milestones.map((m) => m.id);
  });

  await test('Invalid project UUID returns 404', async () => {
    const res = await anon('/api/projects/not-a-uuid');
    assert.equal(res.status, 404);
  });

  await test('GET /api/projects search finds created project', async () => {
    const res = await anon(`/api/projects?search=${encodeURIComponent(`QA Smoke Dashboard ${RUN_ID}`)}`);
    assert.equal(res.status, 200);
    assert.ok(res.data?.projects?.some((p) => p.id === projectId));
  });

  await test('Founder cannot apply to a project (403)', async () => {
    const res = await founder(`/api/projects/${projectId}/apply`, {
      method: 'POST',
      body: { pitch: 'I am a founder trying to apply.' },
    });
    assert.equal(res.status, 403);
  });

  await test('Pro 1 and Pro 2 apply; duplicate apply returns 409', async () => {
    const a1 = await pro1(`/api/projects/${projectId}/apply`, {
      method: 'POST',
      body: { pitch: 'I can ship this cleanly over one weekend.' },
    });
    assert.equal(a1.status, 201);
    app1Id = a1.data.application.id;

    const dup = await pro1(`/api/projects/${projectId}/apply`, {
      method: 'POST',
      body: { pitch: 'Duplicate application attempt.' },
    });
    assert.equal(dup.status, 409);

    const a2 = await pro2(`/api/projects/${projectId}/apply`, {
      method: 'POST',
      body: { pitch: 'Backup applicant for transactional accept test.' },
    });
    assert.equal(a2.status, 201);
    app2Id = a2.data.application.id;
  });

  await test('Founder accepts Pro 1 -> Pro 2 auto-rejected & project in_progress', async () => {
    const res = await founder(`/api/applications/${app1Id}`, {
      method: 'PATCH',
      body: { status: 'accepted' },
    });
    assert.equal(res.status, 200);
    assert.equal(res.data?.application?.status, 'accepted');

    const fd = await founder('/api/dashboard/founder');
    assert.equal(fd.status, 200);
    const proj = fd.data.projects.find((p) => p.id === projectId);
    assert.equal(proj?.status, 'in_progress');
    const rejectedApp = fd.data.applications.find((a) => a.id === app2Id);
    assert.equal(rejectedApp?.status, 'rejected');
  });

  await test('Founder cannot approve todo milestone (409)', async () => {
    const res = await founder(`/api/milestones/${milestoneIds[0]}`, {
      method: 'PATCH',
      body: { status: 'approved' },
    });
    assert.equal(res.status, 409);
  });

  await test('Unassigned Pro 2 cannot submit milestone (403)', async () => {
    const res = await pro2(`/api/milestones/${milestoneIds[0]}`, {
      method: 'PATCH',
      body: { status: 'in_review' },
    });
    assert.equal(res.status, 403);
  });

  await test('Pro 1 submits & Founder approves all milestones -> project completed', async () => {
    for (let i = 0; i < milestoneIds.length; i += 1) {
      const mId = milestoneIds[i];
      const submit = await pro1(`/api/milestones/${mId}`, {
        method: 'PATCH',
        body: { status: 'in_review' },
      });
      assert.equal(submit.status, 200);
      assert.equal(submit.data?.milestone?.status, 'in_review');

      const approve = await founder(`/api/milestones/${mId}`, {
        method: 'PATCH',
        body: { status: 'approved' },
      });
      assert.equal(approve.status, 200);
      assert.equal(approve.data?.milestone?.status, 'approved');
      assert.equal(approve.data?.projectCompleted, i === milestoneIds.length - 1);
    }

    const pd = await pro1('/api/dashboard/professional');
    assert.equal(pd.status, 200);
    assert.equal(pd.data?.stats?.completedProjects, 1);
    assert.equal(pd.data?.stats?.totalEarned, '0.25%');
  });

  await test('Notifications are created and can be marked read', async () => {
    const fNotifs = await founder('/api/notifications');
    assert.equal(fNotifs.status, 200);
    assert.ok(fNotifs.data?.unreadCount > 0, 'Founder should have unread notifications');

    const pNotifs = await pro1('/api/notifications');
    assert.equal(pNotifs.status, 200);
    assert.ok(pNotifs.data?.notifications?.some((n) => n.type === 'project_completed'));

    const markAll = await founder('/api/notifications/read-all', { method: 'POST' });
    assert.equal(markAll.status, 200);

    const after = await founder('/api/notifications');
    assert.equal(after.data?.unreadCount, 0);
  });

  await test('Profile update validation rejects invalid website (400)', async () => {
    const res = await pro1('/api/profiles/me', {
      method: 'PATCH',
      body: { website: 'not-a-url' },
    });
    assert.equal(res.status, 400);
  });

  await test('Profile update syncs to GET /api/professionals directory', async () => {
    const upd = await pro1('/api/profiles/me', {
      method: 'PATCH',
      body: {
        name: 'QA Pro Updated',
        bio: 'Automated QA test engineer',
        location: 'Remote',
        website: 'https://example.com',
        skills: ['React', 'Playwright'],
        hourlyRate: 85,
        availability: 'weekends',
      },
    });
    assert.equal(upd.status, 200);

    const list = await anon(`/api/professionals?search=${encodeURIComponent('QA Pro Updated')}`);
    assert.equal(list.status, 200);
    const found = list.data?.professionals?.find((p) => p.name === 'QA Pro Updated');
    assert.ok(found, 'Updated pro should appear in /api/professionals');
    assert.equal(found.completedProjects, 1);
  });

  await test('Change password works and allows login with new password', async () => {
    const chg = await pro1('/api/auth/change-password', {
      method: 'POST',
      body: { currentPassword: PASSWORD, newPassword: NEW_PASSWORD },
    });
    assert.equal(chg.status, 200);

    const loginNew = await anon('/api/auth/login', {
      method: 'POST',
      body: { email: pro1Email, password: NEW_PASSWORD },
    });
    assert.equal(loginNew.status, 200);
  });
} finally {
  // Always clean up throwaway test accounts & project
  if (projectId && founderCreated) {
    await founder(`/api/projects/${projectId}`, { method: 'DELETE' }).catch(() => {});
  }
  if (founderCreated) {
    const res = await founder('/api/auth/me', { method: 'DELETE' }).catch(() => null);
    if (res?.status === 200) passed += 1;
  }
  if (pro1Created) {
    const res = await pro1('/api/auth/me', { method: 'DELETE' }).catch(() => null);
    if (res?.status === 200) passed += 1;
  }
  if (pro2Created) {
    const res = await pro2('/api/auth/me', { method: 'DELETE' }).catch(() => null);
    if (res?.status === 200) passed += 1;
  }
}

console.log(`\nSummary: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);

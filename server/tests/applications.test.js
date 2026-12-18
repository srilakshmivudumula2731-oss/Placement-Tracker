const { describe, it, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = require('../server');
const { Application } = require('../models/Application');

let mongoServer;

describe('Campus Placement Tracker REST API', () => {
  before(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
  });

  after(async () => {
    await mongoose.disconnect();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  beforeEach(async () => {
    await Application.deleteMany({});
  });

  it('GET /api/health returns healthy status with connected database', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.database, 'connected');
  });

  it('POST /api/applications rejects empty and invalid payloads with 400', async () => {
    const emptyRes = await request(app).post('/api/applications').send({});
    assert.equal(emptyRes.status, 400);
    assert.equal(emptyRes.body.success, false);
    assert.ok(emptyRes.body.errors.companyName);
    assert.ok(emptyRes.body.errors.jobRole);
    assert.ok(emptyRes.body.errors.applicationDate);
    assert.ok(emptyRes.body.errors.packageLPA);

    const invalidRes = await request(app).post('/api/applications').send({
      companyName: 'Acme Corp',
      jobRole: 'SDE Intern',
      applicationDate: 'not-a-date',
      jobType: 'InvalidType',
      packageLPA: -5,
      status: 'UnknownStatus',
    });
    assert.equal(invalidRes.status, 400);
    assert.ok(invalidRes.body.errors.applicationDate);
    assert.ok(invalidRes.body.errors.jobType);
    assert.ok(invalidRes.body.errors.packageLPA);
    assert.ok(invalidRes.body.errors.status);
  });

  it('supports full CRUD lifecycle and MongoDB persistence', async () => {
    // 1. CREATE
    const createRes = await request(app).post('/api/applications').send({
      companyName: 'Atlassian',
      jobRole: 'Software Engineer',
      applicationDate: '2026-09-10',
      jobType: 'Full-Time',
      packageLPA: 28.5,
      assessmentDate: '2026-09-15',
      interviewDate: '2026-09-20',
      status: 'Applied',
      notes: 'Applied via campus placement portal.',
    });

    assert.equal(createRes.status, 201);
    assert.equal(createRes.body.success, true);
    const created = createRes.body.data;
    assert.ok(created._id);
    assert.equal(created.companyName, 'Atlassian');
    assert.equal(created.packageLPA, 28.5);

    // 2. READ BY ID
    const getByIdRes = await request(app).get(`/api/applications/${created._id}`);
    assert.equal(getByIdRes.status, 200);
    assert.equal(getByIdRes.body.data.jobRole, 'Software Engineer');

    // 3. UPDATE
    const updateRes = await request(app)
      .put(`/api/applications/${created._id}`)
      .send({
        companyName: 'Atlassian',
        jobRole: 'Software Engineer',
        applicationDate: '2026-09-10',
        jobType: 'Full-Time',
        packageLPA: 30,
        assessmentDate: '2026-09-15',
        interviewDate: '2026-09-22',
        status: 'Technical Round',
        notes: 'Cleared HackerRank OA, preparing system design.',
      });

    assert.equal(updateRes.status, 200);
    assert.equal(updateRes.body.data.status, 'Technical Round');
    assert.equal(updateRes.body.data.packageLPA, 30);

    // Verify persistence directly in MongoDB
    const persistedDoc = await Application.findById(created._id);
    assert.equal(persistedDoc.status, 'Technical Round');
    assert.equal(persistedDoc.packageLPA, 30);

    // 4. DELETE
    const deleteRes = await request(app).delete(`/api/applications/${created._id}`);
    assert.equal(deleteRes.status, 200);
    assert.equal(deleteRes.body.success, true);

    const afterDeleteRes = await request(app).get(`/api/applications/${created._id}`);
    assert.equal(afterDeleteRes.status, 404);
  });

  it('supports search, status filtering, and aggregated stats', async () => {
    await Application.insertMany([
      {
        companyName: 'Google',
        jobRole: 'SWE University Grad',
        applicationDate: new Date('2026-08-01'),
        jobType: 'Full-Time',
        packageLPA: 35,
        status: 'Selected',
      },
      {
        companyName: 'Microsoft',
        jobRole: 'Software Engineer',
        applicationDate: new Date('2026-08-05'),
        jobType: 'Full-Time',
        packageLPA: 26,
        status: 'Technical Round',
      },
      {
        companyName: 'Razorpay',
        jobRole: 'Backend Intern',
        applicationDate: new Date('2026-08-10'),
        jobType: 'Internship',
        packageLPA: 12,
        status: 'Applied',
      },
      {
        companyName: 'Flipkart',
        jobRole: 'SDE-1',
        applicationDate: new Date('2026-08-12'),
        jobType: 'Full-Time',
        packageLPA: 24,
        status: 'Rejected',
      },
    ]);

    // Search by company name
    const searchRes = await request(app).get('/api/applications?search=micro');
    assert.equal(searchRes.status, 200);
    assert.equal(searchRes.body.count, 1);
    assert.equal(searchRes.body.data[0].companyName, 'Microsoft');

    // Filter by status
    const statusRes = await request(app).get('/api/applications?status=Selected');
    assert.equal(statusRes.status, 200);
    assert.equal(statusRes.body.count, 1);
    assert.equal(statusRes.body.data[0].companyName, 'Google');

    // Stats endpoint
    const statsRes = await request(app).get('/api/applications/stats');
    assert.equal(statsRes.status, 200);
    assert.equal(statsRes.body.data.totalApplications, 4);
    assert.equal(statsRes.body.data.appliedCompanies, 1);
    assert.equal(statsRes.body.data.technicalRounds, 1);
    assert.equal(statsRes.body.data.selectedCompanies, 1);
    assert.equal(statsRes.body.data.rejectedApplications, 1);
    assert.equal(statsRes.body.data.highestPackageLPA, 35);
    assert.equal(statsRes.body.data.selectionRate, 25);
  });

  it('returns 400 for malformed IDs and 404 for nonexistent IDs', async () => {
    const badIdRes = await request(app).get('/api/applications/not-an-object-id');
    assert.equal(badIdRes.status, 400);

    const fakeId = new mongoose.Types.ObjectId();
    const notFoundRes = await request(app).get(`/api/applications/${fakeId}`);
    assert.equal(notFoundRes.status, 404);
  });
});

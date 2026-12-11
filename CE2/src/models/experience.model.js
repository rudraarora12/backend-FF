import { catalog } from './catalog.model.js';

const bundled = new Map(catalog.experiences.map(report => [report.id, report]));
const publicReports = { moderationStatus: { $ne: 'Flagged' } };
const projection = { _id: 0, ownerId: 0 };

export function createExperienceModel(db) {
  const reports = db.collection('experiences');
  const votes = db.collection('votes');

  return {
    async listPublic(before, limit) {
      const filter = before ? {
        ...publicReports,
        $or: [
          { createdAt: { $lt: before.createdAt } },
          { createdAt: before.createdAt, _id: { $lt: before.id } },
        ],
      } : publicReports;
      return reports.find(filter, { projection }).sort({ createdAt: -1, _id: -1 }).limit(limit).toArray();
    },

    getPublic(id) {
      return bundled.get(id) || reports.findOne({ _id: id, ...publicReports }, { projection });
    },

    async create(ownerId, report) {
      await reports.insertOne({ ...report, _id: report.id, ownerId });
      return report;
    },

    listOwned(ownerId) {
      return reports.find({ ownerId }, { projection }).sort({ createdAt: -1 }).limit(100).toArray();
    },

    listForModeration() {
      return reports.find({}, { projection }).sort({ createdAt: -1 }).limit(100).toArray();
    },

    setStatus(id, moderationStatus) {
      return reports.findOneAndUpdate({ _id: id }, { $set: { moderationStatus } }, {
        returnDocument: 'after',
        projection,
      });
    },

    countVotes(experienceId) {
      return votes.countDocuments({ experienceId });
    },

    async addVote(experienceId, ownerId) {
      const key = { experienceId, ownerId };
      try {
        await votes.updateOne(key, { $setOnInsert: key }, { upsert: true });
      } catch (error) {
        if (error.code !== 11000) throw error;
      }
      return votes.countDocuments({ experienceId });
    },
  };
}

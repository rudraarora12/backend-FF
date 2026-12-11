function profileFor(user, stored) {
  const profile = stored?.profile ?? {};
  return {
    id: user.uid,
    name: profile.name || user.name || 'Student',
    email: user.email || '',
    college: profile.college || '',
    graduationYear: profile.graduationYear || null,
    bookmarks: { companies: [], experiences: [], questions: [], ...stored?.bookmarks },
  };
}

export function createProfileModel(db) {
  const users = db.collection('users');

  return {
    async get(user) {
      return profileFor(user, await users.findOne({ _id: user.uid }));
    },

    async update(user, profile) {
      const stored = await users.findOneAndUpdate({ _id: user.uid }, { $set: { profile } }, {
        upsert: true,
        returnDocument: 'after',
      });
      return profileFor(user, stored);
    },

    async setBookmark(user, type, id, saved) {
      const field = 'bookmarks.' + type;
      const update = saved ? { $addToSet: { [field]: id } } : { $pull: { [field]: id } };
      const stored = await users.findOneAndUpdate({ _id: user.uid }, update, {
        upsert: saved,
        returnDocument: 'after',
      });
      return profileFor(user, stored);
    },
  };
}

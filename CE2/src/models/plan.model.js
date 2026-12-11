export function createPlanModel(db) {
  const plans = db.collection('plans');

  async function setProgress(ownerId, plan, field, item, completed) {
    const filter = { ownerId, plan };
    const update = completed ? { $addToSet: { [field]: item } } : { $pull: { [field]: item } };
    let result;
    try {
      result = await plans.findOneAndUpdate(filter, update, { upsert: completed, returnDocument: 'after' });
    } catch (error) {
      if (error.code !== 11000) throw error;
      result = await plans.findOneAndUpdate(filter, update, { returnDocument: 'after' });
    }
    return {
      plan,
      completedDays: result?.completedDays ?? [],
      completedExercises: result?.completedExercises ?? [],
    };
  }

  return {
    list(ownerId) {
      return plans.find({ ownerId }, { projection: { _id: 0, ownerId: 0 } }).toArray();
    },

    setDay(ownerId, plan, day, completed) {
      return setProgress(ownerId, plan, 'completedDays', day, completed);
    },

    setExercise(ownerId, plan, exercise, completed) {
      return setProgress(ownerId, plan, 'completedExercises', exercise, completed);
    },
  };
}

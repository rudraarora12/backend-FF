const projection = { _id: 0, ownerId: 0 };

export function createBookingModel(db) {
  const bookings = db.collection('bookings');

  return {
    async reserve(ownerId, booking) {
      const { candidateId, scheduledFor, time } = booking;
      try {
        await bookings.insertOne({ ...booking, _id: booking.id, ownerId });
        return { created: true, booking };
      } catch (error) {
        if (error.code !== 11000) throw error;
        const existing = await bookings.findOne({ candidateId, scheduledFor, time, ownerId }, { projection });
        return { created: false, booking: existing };
      }
    },

    list(ownerId) {
      return bookings.find({ ownerId }, { projection }).sort({ createdAt: -1 }).limit(100).toArray();
    },

    get(ownerId, id) {
      return bookings.findOne({ _id: id, ownerId }, { projection });
    },

    addReview(ownerId, id, review) {
      return bookings.findOneAndUpdate(
        { _id: id, ownerId, review: { $exists: false } },
        { $set: { review, status: 'Completed' } },
        { returnDocument: 'after', projection },
      );
    },
  };
}

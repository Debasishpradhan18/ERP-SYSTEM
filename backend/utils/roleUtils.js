export const normalizeRole = (role) => {
  if (!role) return 'student';
  const normalized = String(role).trim().toLowerCase();
  if (normalized === 'faculty') return 'teacher';
  return normalized;
};

export const sanitizeUser = (userDoc) => {
  if (!userDoc) return null;
  const plain = typeof userDoc.toObject === 'function'
    ? userDoc.toObject()
    : typeof userDoc.get === 'function'
      ? userDoc.get({ plain: true })
      : { ...userDoc };

  delete plain.password;
  plain.id = plain.id || plain._id;
  plain.role = normalizeRole(plain.role);
  return plain;
};

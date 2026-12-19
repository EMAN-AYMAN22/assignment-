// ==========================================
// READ OPERATIONS
// ==========================================

/**
 * Finds a single document matching `filter` with optional projection and query options.
 */
export const findOne = async ({
  model,
  filter = {},
  select = "",
  options = {},
}) => {
  const doc = model.findOne(filter).select(select); //if(select?.length) doc.select(select)
  if (options?.lean) doc.lean(options.lean);
  if (options?.populate) doc.populate(options.populate);
  return await doc.exec();
};

/**
 * Finds a single document by its `_id` with optional projection and query options.
 */
export const findById = async ({ model, id, select = "", options = {} }) => {
  const doc = model.findById(id).select(select);
  if (options?.lean) doc.lean(options.lean);
  if (options?.populate) doc.populate(options.populate);
  return await doc.exec();
};

/**
 * Finds multiple documents matching `filter` with support for projection,
 * population, sorting, pagination, and lean objects.
 */
export const find = async ({
  model,
  filter = {},
  select = "",
  options = {},
}) => {
  const doc = model.find(filter).select(select);
  if (options?.lean) doc.lean(options.lean);
  if (options?.populate) doc.populate(options.populate);
  if (options?.sort) doc.sort(options.sort);
  if (options?.limit) doc.limit(options.limit);
  if (options?.skip) doc.skip(options.skip);
  return await doc.exec();
};

// ==========================================
// CREATE OPERATIONS
// ==========================================

/**
 * Creates one or more documents and returns the first created document.
 */
export const create = async ({
  model,
  data = {},
  options = { validateBeforeSave: true },
}) => {
  const doc = await model.create(
    Array.isArray(data) ? data : [data],
    options,
  );
  return doc;
};

/**
 * Inserts multiple documents into the collection at once.
 */
export const insertMany = async ({ model, data }) => {
  return await model.create(data);
};

// ==========================================
// UPDATE OPERATIONS
// ==========================================

/**
 * Updates the first matching document and increments its version key (`__v`).
 */
export const updateOne = async ({
  model,
  filter = {},
  update,
  options = {},
}) => {
  return await model.updateOne(
    filter,
    { ...update, $inc: { __v: 1 } },
    options,
  );
};

/**
 * Finds a matching document, updates it, increments `__v`, runs validators,
 * and returns the updated document.
 */
export const findOneAndUpdate = async ({
  model,
  filter = {},
  update,
  options = {},
}) => {
  return await model.findOneAndUpdate(
    filter,
    { ...update, $inc: { __v: 1 } },
    { ...options, returnDocument: "after", runValidators: true },
  );
};

/**
 * Finds a document by `_id`, updates it, increments `__v`, runs validators,
 * and returns the updated document.
 */
export const findByIdAndUpdate = async ({
  model,
  id,
  update,
  options = {},
}) => {
  return await model.findByIdAndUpdate(
    id,
    { ...update, $inc: { __v: 1 } },
    { ...options, returnDocument: "after", runValidators: true },
  );
};

// ==========================================
// DELETE OPERATIONS
// ==========================================

/**
 * Deletes the first document matching `filter`.
 */
export const deleteOne = async ({ model, filter = {} }) => {
  return await model.deleteOne(filter);
};

/**
 * Finds and deletes a single document matching `filter`.
 */
export const findOneAndDelete = async ({ model, filter = {} }) => {
  return await model.findOneAndDelete(filter);
};

/**
 * Deletes all documents matching `filter`.
 */
export const deleteMany = async ({ model, filter = {} }) => {
  return await model.deleteMany(filter);
};
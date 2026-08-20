

const escapeRegex = (string = "") => {
  return String(string).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};


const buildSort = (sortBy, allowedFields = []) => {
  const defaultSort = { _id: -1 };
  if (!sortBy) return defaultSort;

  const sort = {};

  sortBy.split(",").forEach((part) => {
    const [field, order] = part.split(":");
    const cleanField = (field || "").trim();

    if (cleanField && allowedFields.includes(cleanField)) {
      sort[cleanField] = order === "desc" ? -1 : 1;
    }
  });

  return Object.keys(sort).length ? sort : defaultSort;
};


const buildPaginationMeta = ({ page, limit, totalResults }) => {
  const totalPages = Math.ceil(totalResults / limit) || 1;

  return {
    page,
    limit,
    totalResults,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};

module.exports = { escapeRegex, buildSort, buildPaginationMeta };

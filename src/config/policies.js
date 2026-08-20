module.exports = {
  updateProduct: ({ user, product }) => {
    return (
      user.role === "admin" || product.ownerId.toString() === user.id.toString()
    );
  },

  deleteProduct: ({ user, product }) => {
    return (
      user.role === "admin" || product.ownerId.toString() === user.id.toString()
    );
  },
};

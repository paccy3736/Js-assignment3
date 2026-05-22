async function saveToLocal(data) {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem("userPosts", serialized);
  } catch (err) {
    console.error(err);
  }
}

export default saveToLocal;
